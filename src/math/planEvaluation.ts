import { calcEQD2 } from './radiobiology';
import type {
  ClinicalPlanDataset,
  DvhPoint,
  StructureDvhData,
  StructureEvaluationMetrics,
  StructureRole,
} from '../types/radiobiology';

/**
 * Error function erf(x) approximation (Abramowitz & Stegun 7.1.26, max error < 1.5e-7)
 */
function erf(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

/**
 * Interpolate dose (Gy) at a given cumulative volume percentage (0..100%)
 */
export function getDoseAtVolume(dvh: DvhPoint[], targetVolPct: number): number {
  if (dvh.length === 0) return 0;
  if (targetVolPct >= dvh[0].volumePct) return dvh[0].doseGy;
  if (targetVolPct <= dvh[dvh.length - 1].volumePct) return dvh[dvh.length - 1].doseGy;

  for (let i = 0; i < dvh.length - 1; i++) {
    const p1 = dvh[i];
    const p2 = dvh[i + 1];
    if (p1.volumePct >= targetVolPct && p2.volumePct <= targetVolPct) {
      const denom = p1.volumePct - p2.volumePct;
      if (Math.abs(denom) < 1e-9) return p1.doseGy;
      const frac = (p1.volumePct - targetVolPct) / denom;
      return p1.doseGy + frac * (p2.doseGy - p1.doseGy);
    }
  }
  return dvh[dvh.length - 1].doseGy;
}

/**
 * Interpolate cumulative volume (%) at a given dose (Gy)
 */
export function getVolumeAtDose(dvh: DvhPoint[], targetDoseGy: number): number {
  if (dvh.length === 0) return 0;
  if (targetDoseGy <= dvh[0].doseGy) return dvh[0].volumePct;
  if (targetDoseGy >= dvh[dvh.length - 1].doseGy) return dvh[dvh.length - 1].volumePct;

  for (let i = 0; i < dvh.length - 1; i++) {
    const p1 = dvh[i];
    const p2 = dvh[i + 1];
    if (p1.doseGy <= targetDoseGy && p2.doseGy >= targetDoseGy) {
      const denom = p2.doseGy - p1.doseGy;
      if (Math.abs(denom) < 1e-9) return p1.volumePct;
      const frac = (targetDoseGy - p1.doseGy) / denom;
      return p1.volumePct + frac * (p2.volumePct - p1.volumePct);
    }
  }
  return 0;
}

/**
 * Convert Physical Cumulative DVH to Biological EQD2-DVH bin-by-bin
 * using existing calcEQD2(D_i, d_i, alphaBeta) from radiobiology.ts
 */
export function convertDvhToEqd2(
  dvh: DvhPoint[],
  fractions: number,
  alphaBeta: number
): DvhPoint[] {
  const n = Math.max(1, fractions);
  return dvh.map((pt) => {
    const dPerFx = pt.doseGy / n;
    const eqd2 = calcEQD2(pt.doseGy, dPerFx, alphaBeta);
    return {
      doseGy: Number(eqd2.toFixed(2)),
      volumePct: pt.volumePct,
    };
  });
}

/**
 * Calculate Mean Dose and gEUD = (sum_i v_i * D_i^a)^(1/a) from cumulative DVH
 */
export function calcMeanAndGEUD(dvh: DvhPoint[], a: number): { dMean: number; geud: number } {
  if (dvh.length < 2) {
    const d = dvh[0]?.doseGy ?? 0;
    return { dMean: d, geud: d };
  }

  let meanSum = 0;
  let eudSum = 0;
  let totalWeight = 0;

  for (let i = 0; i < dvh.length - 1; i++) {
    const dv = Math.max(0, dvh[i].volumePct - dvh[i + 1].volumePct) / 100;
    if (dv <= 0) continue;
    const dMid = 0.5 * (dvh[i].doseGy + dvh[i + 1].doseGy);
    meanSum += dv * dMid;
    totalWeight += dv;

    // Guard against 0^negative when a < 0
    const safeD = Math.max(0.05, dMid);
    eudSum += dv * Math.pow(safeD, a);
  }

  if (totalWeight <= 1e-6) return { dMean: 0, geud: 0 };
  const dMean = meanSum / totalWeight;
  const geud = Math.pow(eudSum / totalWeight, 1 / a);
  return { dMean, geud };
}

/**
 * Logistic Tumor Control Probability (Niemierko / Webb):
 * TCP = 1 / (1 + (TCD50 / gEUD_EQD2)^(4 * gamma50))
 */
export function calcTCP(geudEqd2: number, tcd50: number, gamma50: number): number {
  if (geudEqd2 <= 0.1) return 0;
  const ratio = tcd50 / geudEqd2;
  const tcp = 1 / (1 + Math.pow(ratio, 4 * gamma50));
  return Math.min(100, Math.max(0, tcp * 100));
}

/**
 * Lyman-Kutcher-Burman (LKB) NTCP using gEUD_EQD2:
 * t = (gEUD_EQD2 - TD50) / (m * TD50)
 * NTCP = 0.5 * (1 + erf(t / sqrt(2)))
 */
export function calcNTCP(geudEqd2: number, td50: number, m: number): number {
  if (td50 <= 0 || m <= 0) return 0;
  const t = (geudEqd2 - td50) / (m * td50);
  const ntcp = 0.5 * (1 + erf(t / Math.SQRT2));
  return Math.min(100, Math.max(0, ntcp * 100));
}

export function evaluateStructure(
  structure: StructureDvhData,
  plan: ClinicalPlanDataset
): StructureEvaluationMetrics {
  const { dvh, alphaBeta, eudA, role, td50OrTcd50, gamma50OrM } = structure;
  const { rxDoseGy, fractions, pivCc, v50RxCc } = plan;

  const d98 = getDoseAtVolume(dvh, 98);
  const d95 = getDoseAtVolume(dvh, 95);
  const d50 = getDoseAtVolume(dvh, 50);
  const d5 = getDoseAtVolume(dvh, 5);
  const d2 = getDoseAtVolume(dvh, 2);
  const dMax = dvh[dvh.length - 1]?.doseGy ?? d2;

  const v95Pct = getVolumeAtDose(dvh, 0.95 * rxDoseGy);
  const v100Pct = getVolumeAtDose(dvh, rxDoseGy);

  // Homogeneity Indices
  const hi = d50 > 0 ? (d2 - d98) / d50 : 0; // ICRU 83
  const hiRtog = rxDoseGy > 0 ? dMax / rxDoseGy : 0; // RTOG Imax / RI
  const hiD5D95 = d95 > 0 ? d5 / d95 : 0;
  const hiD2D98 = d98 > 0 ? d2 / d98 : 0;

  // Conformity Indices
  const tv = Math.max(0.1, structure.volumeCc);
  const tvPiv = (v100Pct / 100) * tv;
  const ciPaddick = pivCc > 0 ? (tvPiv * tvPiv) / (tv * pivCc) : 0;
  const ciRtog = tv > 0 ? pivCc / tv : 0;
  const ciLomax = pivCc > 0 ? tvPiv / pivCc : 0;
  const ciCoverage = tv > 0 ? tvPiv / tv : 0;

  // Gradient Index: V50%Rx / V100%Rx
  const gi = pivCc > 0 ? v50RxCc / pivCc : 0;

  const { dMean, geud: geudPhysical } = calcMeanAndGEUD(dvh, eudA);
  const eqd2Dvh = convertDvhToEqd2(dvh, fractions, alphaBeta);
  const { dMean: eqd2Mean, geud: geudEqd2 } = calcMeanAndGEUD(eqd2Dvh, eudA);

  const tcpOrNtcpPct =
    role === 'PTV'
      ? calcTCP(geudEqd2, td50OrTcd50, gamma50OrM)
      : calcNTCP(geudEqd2, td50OrTcd50, gamma50OrM);

  // Automated QA Status
  let qaStatus: 'PASS' | 'WARNING' | 'FAIL' | 'INFO' = 'PASS';
  let qaDetail = 'Đạt tiêu chuẩn';

  if (role === 'PTV') {
    if (v95Pct >= 95 && hi <= 0.15) {
      qaStatus = 'PASS';
      qaDetail = `Phủ bia tốt (V95% = ${v95Pct.toFixed(1)}%, HI = ${hi.toFixed(2)})`;
    } else if (v95Pct >= 90) {
      qaStatus = 'WARNING';
      qaDetail = `Độ phủ/đồng nhất cận biên (V95% = ${v95Pct.toFixed(1)}%, HI = ${hi.toFixed(2)})`;
    } else {
      qaStatus = 'FAIL';
      qaDetail = `Thiếu liều bia (V95% = ${v95Pct.toFixed(1)}% < 90%)`;
    }
  } else {
    const eqd2Max = eqd2Dvh[eqd2Dvh.length - 1]?.doseGy ?? 0;
    const checks: string[] = [];
    let worst: 'PASS' | 'WARNING' | 'FAIL' = 'PASS';

    if (structure.maxPhysicalLimitGy !== undefined) {
      if (dMax > structure.maxPhysicalLimitGy) {
        worst = 'FAIL';
        checks.push(`Dmax vật lý ${dMax.toFixed(1)} > ${structure.maxPhysicalLimitGy} Gy`);
      } else if (dMax > structure.maxPhysicalLimitGy * 0.92) {
        if (worst === 'PASS') worst = 'WARNING';
        checks.push(`Dmax vật lý ${dMax.toFixed(1)} sát ngưỡng ${structure.maxPhysicalLimitGy} Gy`);
      }
    }

    if (structure.maxEqd2LimitGy !== undefined) {
      if (eqd2Max > structure.maxEqd2LimitGy) {
        worst = 'FAIL';
        checks.push(`EQD2 max ${eqd2Max.toFixed(1)} > ${structure.maxEqd2LimitGy} Gy`);
      } else if (eqd2Max > structure.maxEqd2LimitGy * 0.92) {
        if (worst === 'PASS') worst = 'WARNING';
        checks.push(`EQD2 max ${eqd2Max.toFixed(1)} sát ngưỡng ${structure.maxEqd2LimitGy} Gy`);
      }
    }

    if (structure.meanEqd2LimitGy !== undefined) {
      if (eqd2Mean > structure.meanEqd2LimitGy) {
        worst = 'FAIL';
        checks.push(`EQD2 mean ${eqd2Mean.toFixed(1)} > ${structure.meanEqd2LimitGy} Gy`);
      } else if (eqd2Mean > structure.meanEqd2LimitGy * 0.92) {
        if (worst === 'PASS') worst = 'WARNING';
        checks.push(`EQD2 mean ${eqd2Mean.toFixed(1)} sát ngưỡng ${structure.meanEqd2LimitGy} Gy`);
      }
    }

    qaStatus = worst;
    qaDetail =
      checks.length > 0
        ? checks.join(' • ')
        : `An toàn (Dmax = ${dMax.toFixed(1)} Gy, EQD2 max = ${eqd2Max.toFixed(1)} Gy)`;
  }

  return {
    d98,
    d95,
    d50,
    d5,
    d2,
    dMean,
    dMax,
    v95Pct,
    v100Pct,
    hi,
    hiRtog,
    hiD5D95,
    hiD2D98,
    ciPaddick,
    ciRtog,
    ciLomax,
    ciCoverage,
    gi,
    geudPhysical,
    geudEqd2,
    eqd2Dvh,
    tcpOrNtcpPct,
    qaStatus,
    qaDetail,
  };
}

export interface CriterionCheckItem {
  symbol: string;
  title: string;
  formula: string;
  description: string;
  targetLabel: string;
  actualLabel: string;
  marginLabel: string;
  status: 'PASS' | 'WARNING' | 'FAIL';
}

/**
 * Generate detailed per-criterion clinical scorecard rows for each PTV and OAR structure.
 */
export function evaluateStructureCriteria(
  structure: StructureDvhData,
  metrics: StructureEvaluationMetrics,
  plan: ClinicalPlanDataset
): CriterionCheckItem[] {
  const rows: CriterionCheckItem[] = [];
  const isSbrt =
    plan.complexity.technique.toUpperCase().includes('SBRT') ||
    plan.complexity.technique.toUpperCase().includes('SRS') ||
    plan.dosePerFxGy >= 5;

  if (structure.role === 'PTV') {
    const v95Delta = metrics.v95Pct - 95;
    rows.push({
      symbol: 'V95%',
      title: 'Độ phủ Thể tích Bia ở mức 95% Liều kê toa',
      formula: 'V_{95\\%} = \\%\\text{TV nhận } D \\ge 0.95\\,D_{\\text{Rx}}',
      description:
        'Phần trăm thể tích khối u (PTV) nhận được ít nhất 95% liều chỉ định. Chuẩn IMRT/VMAT thường yêu cầu V95% ≥ 95% để tránh tái phát tại rìa bia.',
      targetLabel: '≥ 95.0%',
      actualLabel: `${metrics.v95Pct.toFixed(1)}%`,
      marginLabel: `${v95Delta >= 0 ? '+' : ''}${v95Delta.toFixed(1)}%`,
      status: metrics.v95Pct >= 95 ? 'PASS' : metrics.v95Pct >= 90 ? 'WARNING' : 'FAIL',
    });

    const d98Target = 0.95 * plan.rxDoseGy;
    const d98Delta = metrics.d98 - d98Target;
    rows.push({
      symbol: 'D98%',
      title: 'Liều gần tối thiểu (Near-Minimum Dose — ICRU 83)',
      formula: 'D_{98\\%} \\ge 95\\%\\,D_{\\text{Rx}}',
      description:
        'Mức liều tối thiểu bao phủ 98% thể tích PTV. Theo ICRU 83, D98% phản ánh chính xác vùng lạnh (cold spot) bên trong khối u.',
      targetLabel: `≥ ${d98Target.toFixed(1)} Gy (95% Rx)`,
      actualLabel: `${metrics.d98.toFixed(1)} Gy`,
      marginLabel: `${d98Delta >= 0 ? '+' : ''}${d98Delta.toFixed(1)} Gy`,
      status:
        metrics.d98 >= d98Target
          ? 'PASS'
          : metrics.d98 >= 0.9 * plan.rxDoseGy
          ? 'WARNING'
          : 'FAIL',
    });

    const d2Limit = (isSbrt ? 1.3 : 1.07) * plan.rxDoseGy;
    const d2Delta = metrics.d2 - d2Limit;
    rows.push({
      symbol: 'D2%',
      title: 'Liều gần tối đa (Near-Maximum Dose — Điểm nóng)',
      formula: `D_{2\\%} \\le ${isSbrt ? '130\\%' : '107\\%'}\\,D_{\\text{Rx}}`,
      description:
        'Mức liều nhận bởi 2% thể tích PTV có liều cao nhất. Dùng để kiểm soát điểm nóng (hot spot) gây hoại tử mô lành xen kẽ trong bia.',
      targetLabel: `≤ ${d2Limit.toFixed(1)} Gy (${isSbrt ? '130%' : '107%'} Rx)`,
      actualLabel: `${metrics.d2.toFixed(1)} Gy`,
      marginLabel: `${d2Delta <= 0 ? '' : '+'}${d2Delta.toFixed(1)} Gy`,
      status:
        metrics.d2 <= d2Limit
          ? 'PASS'
          : metrics.d2 <= d2Limit * 1.05
          ? 'WARNING'
          : 'FAIL',
    });

    const hiLimit = isSbrt ? 0.25 : 0.15;
    const hiDelta = metrics.hi - hiLimit;
    rows.push({
      symbol: 'HI',
      title: 'Chỉ số Đồng nhất Liều (Homogeneity Index — ICRU 83)',
      formula: 'HI = \\frac{D_{2\\%} - D_{98\\%}}{D_{50\\%}}',
      description:
        'Đo độ đồng đều phân bố liều bên trong PTV. Giá trị càng gần 0 kế hoạch càng đồng nhất (thường quy ≤ 0.15; SBRT cho phép điểm nóng trung tâm cao hơn).',
      targetLabel: `≤ ${hiLimit.toFixed(2)}`,
      actualLabel: metrics.hi.toFixed(3),
      marginLabel: `${hiDelta <= 0 ? '' : '+'}${hiDelta.toFixed(3)}`,
      status:
        metrics.hi <= hiLimit
          ? 'PASS'
          : metrics.hi <= hiLimit + 0.08
          ? 'WARNING'
          : 'FAIL',
    });

    return rows;
  }

  // OAR physical dosimetric & volume criteria only (EQD2, gEUD, NTCP belong in Section 6)
  if (structure.maxPhysicalLimitGy !== undefined) {
    const limit = structure.maxPhysicalLimitGy;
    const delta = metrics.dMax - limit;
    rows.push({
      symbol: 'Dmax',
      title: 'Liều Tối đa Vật lý (Maximum Point Dose)',
      formula: 'D_{\\max} \\le D_{\\text{limit}}',
      description:
        'Liều vật lý cao nhất tại điểm nóng trong cơ quan lành. Đặc biệt quan trọng với cơ quan nối tiếp (OAR Serial) như Tủy sống, Thân não, Giao thoa thị giác.',
      targetLabel: `≤ ${limit.toFixed(1)} Gy`,
      actualLabel: `${metrics.dMax.toFixed(1)} Gy`,
      marginLabel: `${delta <= 0 ? '' : '+'}${delta.toFixed(1)} Gy`,
      status:
        metrics.dMax > limit
          ? 'FAIL'
          : metrics.dMax > limit * 0.92
          ? 'WARNING'
          : 'PASS',
    });
  }

  // Parse volume-dose constraints from constraintLabel like "V20 < 20%" or "V30 < 30 cm³"
  if (structure.constraintLabel) {
    const volRegex = /V(\d+(?:\.\d+)?)\s*(?:Gy)?\s*[<≤]\s*(\d+(?:\.\d+)?)\s*(%|cm³|cc)/gi;
    let match: RegExpExecArray | null;
    while ((match = volRegex.exec(structure.constraintLabel)) !== null) {
      const doseGy = Number(match[1]);
      const limitVal = Number(match[2]);
      const unit = match[3];
      const volPct = getVolumeAtDose(structure.dvh, doseGy);
      const actualVal = unit === '%' ? volPct : (volPct / 100) * structure.volumeCc;
      const delta = actualVal - limitVal;
      rows.push({
        symbol: `V${doseGy}Gy`,
        title: `Thể tích Cơ quan nhận ít nhất ${doseGy} Gy`,
        formula: `V_{${doseGy}\\text{Gy}} < ${limitVal}\\text{ ${unit}}`,
        description: `Phần thể tích (${unit}) của ${structure.name} chịu mức liều ≥ ${doseGy} Gy. Dùng để kiểm soát biến chứng phụ thuộc thể tích (như viêm phổi xạ trị, tổn thương trực tràng/thành ngực).`,
        targetLabel: `< ${limitVal} ${unit}`,
        actualLabel: `${actualVal.toFixed(1)} ${unit}`,
        marginLabel: `${delta <= 0 ? '' : '+'}${delta.toFixed(1)} ${unit}`,
        status:
          actualVal > limitVal
            ? 'FAIL'
            : actualVal > limitVal * 0.9
            ? 'WARNING'
            : 'PASS',
      });
    }
  }

  // Fallback if an OAR has no explicit physical/volume limits configured
  if (rows.length === 0) {
    rows.push({
      symbol: 'Dmean',
      title: 'Liều Trung bình Vật lý (Mean Dose)',
      formula: 'D_{\\text{mean}} = \\frac{1}{V} \\int D\\,dV',
      description:
        'Liều vật lý trung bình trên toàn bộ thể tích cơ quan lành (thường dùng để đánh giá các cơ quan cấu trúc song song như Phổi, Tuyến mang tai, Gan, Thận).',
      targetLabel: 'Theo dõi lâm sàng',
      actualLabel: `${metrics.dMean.toFixed(1)} Gy`,
      marginLabel: '—',
      status: 'PASS',
    });
    rows.push({
      symbol: 'Dmax',
      title: 'Liều Tối đa Vật lý (Maximum Point Dose)',
      formula: 'D_{\\max}\\;(\\text{Gy})',
      description:
        'Liều vật lý cao nhất tại điểm nóng trong cơ quan lành (thường dùng để theo dõi các cơ quan cấu trúc nối tiếp).',
      targetLabel: 'Theo dõi lâm sàng',
      actualLabel: `${metrics.dMax.toFixed(1)} Gy`,
      marginLabel: '—',
      status: 'PASS',
    });
  }

  return rows;
}

/**
 * Parse CSV/Text DVH table pasted or uploaded from Eclipse / Monaco:
 * Supports lines like "dose,volume" (e.g. "0,100" ... "70,95")
 */
export function parseManualCsvDvh(
  rawText: string,
  name: string,
  role: StructureRole,
  alphaBeta: number,
  volumeCc = 50
): StructureDvhData {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && !/[a-zA-Z]/.test(l.split(/[,\t;\s]+/)[0]));

  const points: DvhPoint[] = [];
  for (const line of lines) {
    const parts = line.split(/[,\t;\s]+/).map(Number);
    if (parts.length >= 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
      points.push({
        doseGy: Math.max(0, parts[0]),
        volumePct: Math.min(100, Math.max(0, parts[1])),
      });
    }
  }

  points.sort((a, b) => a.doseGy - b.doseGy);

  // Fallback if fewer than 2 valid rows
  const safeDvh: DvhPoint[] =
    points.length >= 2
      ? points
      : [
          { doseGy: 0, volumePct: 100 },
          { doseGy: 30, volumePct: 50 },
          { doseGy: 60, volumePct: 0 },
        ];

  const isPtv = role === 'PTV';
  const isSerial = role === 'OAR_SERIAL';

  return {
    id: `manual_${Date.now()}`,
    name: name || 'Custom_ROI',
    role,
    volumeCc,
    alphaBeta,
    eudA: isPtv ? -10 : isSerial ? 12 : 1,
    td50OrTcd50: isPtv ? 65 : isSerial ? 66 : 32,
    gamma50OrM: isPtv ? 2.5 : isSerial ? 0.16 : 0.3,
    dvh: safeDvh,
    constraintLabel: isPtv ? 'V95% ≥ 95%' : isSerial ? 'EQD2 Dmax ≤ 50–54 Gy' : 'EQD2 Mean ≤ 25 Gy',
    maxEqd2LimitGy: isSerial ? 50 : undefined,
    meanEqd2LimitGy: role === 'OAR_PARALLEL' ? 25 : undefined,
  };
}
