import type {
  ClinicalPlanDataset,
  StructureDvhData,
  StructureEvaluationMetrics,
} from '../types/radiobiology';

export interface PlanScoreAxis {
  key: string;
  label: string;
  shortLabel: string;
  score: number; // 0..100
  weightPct: number;
  benchmark: number;
  detail: string;
}

export interface PlanQualityScoreResult {
  overallScore: number; // 0..100
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  verdict: string;
  colorTone: 'emerald' | 'cyan' | 'amber' | 'rose';
  hasComplexityData: boolean;
  axes: PlanScoreAxis[];
  strengths: string[];
  recommendations: string[];
}

function clamp(val: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, val));
}

/**
 * Piecewise linear interpolation between (x, score) anchor points.
 * Anchors must be sorted by x ascending.
 */
function interpScore(val: number, anchors: Array<[number, number]>): number {
  if (anchors.length === 0) return 0;
  if (val <= anchors[0][0]) return anchors[0][1];
  if (val >= anchors[anchors.length - 1][0]) return anchors[anchors.length - 1][1];
  for (let i = 0; i < anchors.length - 1; i++) {
    const [x0, y0] = anchors[i];
    const [x1, y1] = anchors[i + 1];
    if (val >= x0 && val <= x1) {
      const t = Math.abs(x1 - x0) < 1e-9 ? 0 : (val - x0) / (x1 - x0);
      return y0 + t * (y1 - y0);
    }
  }
  return anchors[anchors.length - 1][1];
}

export function computePlanQualityScore(
  plan: ClinicalPlanDataset,
  evaluatedList: Array<{ structure: StructureDvhData; metrics: StructureEvaluationMetrics }>,
  primaryPtv?: { structure: StructureDvhData; metrics: StructureEvaluationMetrics }
): PlanQualityScoreResult {
  const ptv = primaryPtv ?? evaluatedList.find((e) => e.structure.role === 'PTV') ?? evaluatedList[0];
  const oars = evaluatedList.filter((e) => e.structure.role !== 'PTV');

  const isSbrt =
    plan.complexity.technique.toUpperCase().includes('SBRT') ||
    plan.complexity.technique.toUpperCase().includes('SRS') ||
    plan.dosePerFxGy >= 5;

  const hasComplexityData =
    plan.complexity.source !== 'manual' && plan.complexity.beams.length > 0;

  // 1. Target Coverage Score (V95% & D95%/Rx)
  const v95Pct = ptv?.metrics.v95Pct ?? 0;
  const d95PctOfRx =
    ptv && plan.rxDoseGy > 0 ? (ptv.metrics.d95 / plan.rxDoseGy) * 100 : 0;

  const v95Score = interpScore(v95Pct, [
    [70, 15],
    [85, 50],
    [90, 68],
    [95, 88],
    [98, 97],
    [100, 100],
  ]);
  const d95Score = interpScore(d95PctOfRx, [
    [75, 20],
    [90, 65],
    [95, 84],
    [100, 98],
    [103, 100],
  ]);
  const coverageScore = clamp(0.65 * v95Score + 0.35 * d95Score);

  // 2. Homogeneity Score (HI ICRU 83 — SBRT allows steeper internal hotspot)
  const hi = ptv?.metrics.hi ?? 0.2;
  const homogeneityScore = clamp(
    isSbrt
      ? interpScore(hi, [
          [0.05, 100],
          [0.15, 95],
          [0.25, 82],
          [0.35, 65],
          [0.50, 30],
        ])
      : interpScore(hi, [
          [0.04, 100],
          [0.08, 95],
          [0.12, 86],
          [0.15, 76],
          [0.25, 50],
          [0.40, 20],
        ])
  );

  // 3. Conformity & Gradient Score (CI Paddick & GI)
  const ci = ptv?.metrics.ciPaddick ?? 0;
  const gi = ptv?.metrics.gi ?? 5;
  const ciScore = interpScore(ci, [
    [0.4, 20],
    [0.65, 60],
    [0.75, 76],
    [0.85, 92],
    [0.95, 100],
  ]);
  const giScore = interpScore(gi, [
    [2.2, 100],
    [3.0, 95],
    [3.8, 84],
    [4.8, 68],
    [6.5, 42],
    [9.0, 15],
  ]);
  const conformityGradientScore = clamp(
    isSbrt ? 0.6 * ciScore + 0.4 * giScore : ciScore
  );

  // 4. OAR Safety & Constraints Score
  const checkItems = oars.length > 0 ? oars : evaluatedList;
  let oarTotal = 0;
  let serialFailCount = 0;
  const warningOars: string[] = [];
  const failOars: string[] = [];

  for (const item of checkItems) {
    const st = item.metrics.qaStatus;
    if (st === 'PASS' || st === 'INFO') {
      oarTotal += 100;
    } else if (st === 'WARNING') {
      oarTotal += 68;
      warningOars.push(item.structure.name);
    } else {
      oarTotal += 20;
      failOars.push(item.structure.name);
      if (item.structure.role === 'OAR_SERIAL') {
        serialFailCount += 1;
      }
    }
  }
  const baseOarScore = checkItems.length > 0 ? oarTotal / checkItems.length : 80;
  const oarSafetyScore = clamp(baseOarScore - serialFailCount * 12);

  // 5. Radiobiology Efficacy Score (PTV TCP vs. Max OAR NTCP)
  const ptvTcp = ptv?.metrics.tcpOrNtcpPct ?? 0;
  const maxOarNtcp = oars.reduce(
    (max, item) => Math.max(max, item.metrics.tcpOrNtcpPct),
    0
  );
  const tcpScore = interpScore(ptvTcp, [
    [40, 20],
    [70, 62],
    [82, 82],
    [90, 94],
    [97, 100],
  ]);
  const ntcpScore = interpScore(maxOarNtcp, [
    [0.5, 100],
    [2.5, 95],
    [5.0, 86],
    [10.0, 66],
    [20.0, 35],
    [35.0, 10],
  ]);
  const radiobiologyScore = clamp(0.55 * tcpScore + 0.45 * ntcpScore);

  // 6. Deliverability & MLC Complexity Score
  const cGyPerFx = plan.dosePerFxGy * 100;
  const muPerCgy = cGyPerFx > 0 ? plan.complexity.totalMu / cGyPerFx : 0;
  const mcs = plan.complexity.mcs;
  const sas2 = plan.complexity.sas2Pct;
  const sas5 = plan.complexity.sas5Pct;
  const em = plan.complexity.edgeMetricMmInv;

  let deliverabilityScore = 80;
  if (hasComplexityData) {
    const mcsScore = interpScore(mcs, [
      [0.10, 25],
      [0.18, 58],
      [0.22, 74],
      [0.30, 88],
      [0.42, 98],
      [0.70, 100],
    ]);
    const sas2Score = interpScore(sas2, [
      [1.0, 100],
      [3.0, 94],
      [5.0, 84],
      [10.0, 58],
      [18.0, 25],
    ]);
    const sas5Score = interpScore(sas5, [
      [5.0, 100],
      [10.0, 94],
      [15.0, 84],
      [25.0, 58],
      [40.0, 25],
    ]);
    const emScore = interpScore(em, [
      [0.10, 100],
      [0.18, 92],
      [0.25, 80],
      [0.35, 58],
      [0.50, 25],
    ]);
    const muScore = isSbrt
      ? interpScore(muPerCgy, [
          [1.5, 92],
          [2.5, 100],
          [4.5, 92],
          [6.0, 65],
          [8.0, 35],
        ])
      : interpScore(muPerCgy, [
          [1.5, 95],
          [2.0, 100],
          [3.5, 92],
          [5.0, 62],
          [7.0, 30],
        ]);
    deliverabilityScore = clamp(
      0.30 * mcsScore +
        0.22 * sas2Score +
        0.18 * sas5Score +
        0.15 * emScore +
        0.15 * muScore
    );
  }

  // Raw weights
  const rawAxes: Array<Omit<PlanScoreAxis, 'weightPct'> & { rawWeight: number }> = [
    {
      key: 'coverage',
      label: 'Độ phủ Bia (V95% / D95%)',
      shortLabel: 'Độ phủ Bia',
      score: Math.round(coverageScore),
      rawWeight: 20,
      benchmark: 85,
      detail: `V95% = ${v95Pct.toFixed(1)}%, D95% = ${d95PctOfRx.toFixed(1)}% Rx`,
    },
    {
      key: 'homogeneity',
      label: 'Đồng nhất Liều (HI)',
      shortLabel: 'Đồng nhất HI',
      score: Math.round(homogeneityScore),
      rawWeight: 10,
      benchmark: 80,
      detail: `HI (ICRU 83) = ${hi.toFixed(3)}${isSbrt ? ' (Ngưỡng SBRT)' : ''}`,
    },
    {
      key: 'conformity',
      label: isSbrt ? 'Phù hợp & Dốc liều (CI / GI)' : 'Độ phù hợp Bia (CI Paddick)',
      shortLabel: isSbrt ? 'CI & GI' : 'Phù hợp CI',
      score: Math.round(conformityGradientScore),
      rawWeight: 15,
      benchmark: 80,
      detail: isSbrt
        ? `CI Paddick = ${ci.toFixed(3)}, GI = ${gi.toFixed(2)}`
        : `CI Paddick = ${ci.toFixed(3)} (Không xét GI cho thường quy)`,
    },
    {
      key: 'oar',
      label: 'An toàn Cơ quan lành (OAR)',
      shortLabel: 'An toàn OAR',
      score: Math.round(oarSafetyScore),
      rawWeight: 25,
      benchmark: 85,
      detail:
        failOars.length > 0
          ? `Vượt ngưỡng: ${failOars.join(', ')}`
          : warningOars.length > 0
          ? `Cận ngưỡng: ${warningOars.join(', ')}`
          : `Đạt 100% ràng buộc (${checkItems.length}/${checkItems.length})`,
    },
    {
      key: 'radiobiology',
      label: 'Sinh học (TCP / NTCP)',
      shortLabel: 'TCP / NTCP',
      score: Math.round(radiobiologyScore),
      rawWeight: 15,
      benchmark: 82,
      detail: `TCP = ${ptvTcp.toFixed(1)}%, NTCP max = ${maxOarNtcp.toFixed(1)}%`,
    },
  ];

  if (hasComplexityData) {
    rawAxes.push({
      key: 'deliverability',
      label: 'Khả thi Giao liều (MLC / QA)',
      shortLabel: 'Khả thi Máy',
      score: Math.round(deliverabilityScore),
      rawWeight: 15,
      benchmark: 80,
      detail: `MCS = ${mcs.toFixed(2)}, SAS<2mm = ${sas2.toFixed(1)}%, ${muPerCgy.toFixed(2)} MU/cGy`,
    });
  }

  const weightSum = rawAxes.reduce((s, a) => s + a.rawWeight, 0);
  const axes: PlanScoreAxis[] = rawAxes.map(({ rawWeight, ...rest }) => ({
    ...rest,
    weightPct: Math.round((rawWeight / weightSum) * 100),
  }));

  const overallScore = Math.round(
    rawAxes.reduce((acc, a) => acc + a.score * (a.rawWeight / weightSum), 0)
  );

  let grade: PlanQualityScoreResult['grade'] = 'D';
  let verdict = 'Không đạt — Cần lập kế hoạch lại';
  let colorTone: PlanQualityScoreResult['colorTone'] = 'rose';

  if (overallScore >= 90) {
    grade = 'A+';
    verdict = 'Xuất sắc — Kế hoạch tối ưu lâm sàng';
    colorTone = 'emerald';
  } else if (overallScore >= 80) {
    grade = 'A';
    verdict = 'Tốt — Đạt chuẩn phê duyệt điều trị';
    colorTone = 'cyan';
  } else if (overallScore >= 70) {
    grade = 'B';
    verdict = 'Khá — Chấp nhận được, cần lưu ý cảnh báo';
    colorTone = 'amber';
  } else if (overallScore >= 55) {
    grade = 'C';
    verdict = 'Trung bình — Khuyến nghị tối ưu hóa lại';
    colorTone = 'amber';
  }

  const strengths: string[] = [];
  const recommendations: string[] = [];

  if (coverageScore >= 85) {
    strengths.push(`Độ phủ bia PTV tốt (V95% = ${v95Pct.toFixed(1)}%).`);
  } else {
    recommendations.push(
      `Tăng trọng số tối ưu cho PTV để cải thiện độ phủ V95% (hiện tại ${v95Pct.toFixed(1)}%).`
    );
  }

  if (conformityGradientScore >= 80) {
    strengths.push(
      isSbrt
        ? `Hình học ôm sát bia và độ dốc liều tốt (CI Paddick = ${ci.toFixed(2)}, GI = ${gi.toFixed(2)}).`
        : `Hình học ôm sát bia tốt (CI Paddick = ${ci.toFixed(2)}).`
    );
  } else {
    recommendations.push(
      isSbrt
        ? `Siết các vòng ring/shell quanh PTV để cải thiện CI (${ci.toFixed(2)}) và độ rơi liều GI (${gi.toFixed(2)}).`
        : `Siết các vòng ring/shell quanh PTV để cải thiện độ phù hợp CI (${ci.toFixed(2)}).`
    );
  }

  if (failOars.length > 0) {
    recommendations.push(
      `Cần hạ liều khẩn cấp cho cơ quan vượt ngưỡng: ${failOars.join(', ')}.`
    );
  } else if (warningOars.length > 0) {
    recommendations.push(
      `Theo dõi sát các cơ quan cận ngưỡng: ${warningOars.join(', ')}.`
    );
  } else {
    strengths.push('Toàn bộ ràng buộc liều cơ quan lành (OAR) đều đạt chuẩn an toàn.');
  }

  if (ptvTcp >= 85 && maxOarNtcp <= 5) {
    strengths.push(
      `Cân bằng sinh học lý tưởng (TCP = ${ptvTcp.toFixed(1)}%, NTCP max = ${maxOarNtcp.toFixed(1)}%).`
    );
  } else {
    if (ptvTcp < 85) {
      recommendations.push(
        `TCP bia còn thấp (${ptvTcp.toFixed(1)}%); xem xét tăng liều hiệu dụng sinh học hoặc giảm vùng lạnh trong PTV.`
      );
    }
    if (maxOarNtcp > 5) {
      recommendations.push(
        `NTCP tối đa của OAR ở mức ${maxOarNtcp.toFixed(1)}% (> 5%); cân nhắc giảm liều/phân liều hoặc siết ràng buộc OAR.`
      );
    }
  }

  if (hasComplexityData) {
    if (deliverabilityScore >= 80) {
      strengths.push(
        `Độ phức tạp điều biến hợp lý (MCS = ${mcs.toFixed(2)}, SAS<2mm = ${sas2.toFixed(1)}%), thuận lợi cho QA trước điều trị.`
      );
    } else {
      if (mcs < 0.2) {
        recommendations.push(
          `MCS thấp (${mcs.toFixed(2)} < 0.20) cho thấy điều biến quá gắt; nên bật giới hạn Leaf Motion / Aperture Shape Controller.`
        );
      }
      if (sas2 > 5) {
        recommendations.push(
          `Tỷ lệ khe lá siêu hẹp SAS<2mm cao (${sas2.toFixed(1)}% > 5%); tăng nguy cơ sai số mô hình hóa đầu lá tròn và QA Gamma.`
        );
      }
    }
  }

  return {
    overallScore,
    grade,
    verdict,
    colorTone,
    hasComplexityData,
    axes,
    strengths,
    recommendations,
  };
}
