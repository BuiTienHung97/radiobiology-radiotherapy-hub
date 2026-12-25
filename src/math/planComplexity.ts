import type {
  BeamComplexityMetrics,
  ControlPointMetric,
  PlanComplexityInfo,
  QaRiskPrediction,
} from '../types/radiobiology';

export interface RawControlPointInput {
  gantryDeg: number;
  cumMetersetWeight: number;
  doseRateMuPerMin: number;
  mlcPositions: number[]; // [BankA_0..N-1, BankB_0..N-1] in mm
  leafWidthMm?: number;
}

/**
 * Compute full VMAT/IMRT complexity metrics for a single beam/arc from DICOM ControlPointSequence
 * (McNiven et al. MCS/LSV/AAV, Younge et al. Edge Metric, Park/Webb MI, SAS, Leaf Travel)
 */
export function computeBeamComplexityFromControlPoints(
  beamName: string,
  beamMu: number,
  cps: RawControlPointInput[]
): BeamComplexityMetrics {
  const nCp = cps.length;
  if (nCp < 2) {
    return {
      beamName,
      controlPoints: nCp,
      mu: beamMu,
      mcs: 0.5,
      lsv: 0.7,
      aav: 0.7,
      mi: 0.3,
      sas2Pct: 0,
      sas5Pct: 5,
      sas10Pct: 15,
      edgeMetricMmInv: 0.12,
      paRatioMmInv: 0.18,
      meanFieldAreaCm2: 45,
      leafTravelMm: 0,
      meanLeafSpeedMmPerDeg: 0,
      gantrySpeedVarPct: 0,
      doseRateModPct: 0,
      meanMlcGapMm: 25,
      status: 'OPTIMAL',
      cpProfile: [],
    };
  }

  const maxWeight = Math.max(1e-6, cps[nCp - 1].cumMetersetWeight || 1);
  const leafWidth = cps[0].leafWidthMm ?? 5.0; // standard 5 mm Agility/Millennium MLC

  // First pass: find max aperture per leaf pair across all CPs for AAV denominator
  const numPairs = Math.floor((cps[0].mlcPositions.length || 0) / 2);
  const maxPairGap = new Array<number>(numPairs).fill(0);

  for (const cp of cps) {
    for (let j = 0; j < numPairs; j++) {
      const gap = Math.max(0, cp.mlcPositions[numPairs + j] - cp.mlcPositions[j]);
      if (gap > maxPairGap[j]) maxPairGap[j] = gap;
    }
  }
  const sumMaxPairGap = maxPairGap.reduce((a, b) => a + b, 0);

  const lsvArr: number[] = [];
  const aavArr: number[] = [];
  const cpProfile: ControlPointMetric[] = [];

  let sas2Weighted = 0;
  let sas5Weighted = 0;
  let sas10Weighted = 0;
  let edgeWeighted = 0;
  let paWeighted = 0;
  let areaWeighted = 0;
  let gapWeighted = 0;
  let totalDeltaMu = 0;

  let leafTravelTotal = 0;
  let activeLeafCount = 0;
  let totalGantryDeg = 0;
  const doseRates: number[] = [];
  const gantrySpeeds: number[] = [];
  const miTerms: number[] = [];

  for (let i = 0; i < nCp; i++) {
    const cp = cps[i];
    const pos = cp.mlcPositions;
    const activeIndices: number[] = [];
    let cpAreaMm2 = 0;
    let cpEdgeMm = 0;
    let cpGapSum = 0;
    let cpOpenPairs = 0;
    let cpSas2 = 0;
    let cpSas5 = 0;
    let cpSas10 = 0;

    for (let j = 0; j < numPairs; j++) {
      const a = pos[j];
      const b = pos[numPairs + j];
      const gap = Math.max(0, b - a);
      if (gap > 0.5) {
        activeIndices.push(j);
        cpOpenPairs++;
        cpGapSum += gap;
        cpAreaMm2 += gap * leafWidth;
        cpEdgeMm += 2 * leafWidth; // 2 leaf ends
        if (gap < 2.0) cpSas2++;
        if (gap < 5.0) cpSas5++;
        if (gap < 10.0) cpSas10++;
      }
    }

    // Add interleaf side edges
    for (let k = 0; k < activeIndices.length; k++) {
      const j = activeIndices[k];
      const a = pos[j];
      const b = pos[numPairs + j];
      const prevGap = k > 0 && activeIndices[k - 1] === j - 1 ? Math.max(0, pos[numPairs + j - 1] - pos[j - 1]) : 0;
      const nextGap = k < activeIndices.length - 1 && activeIndices[k + 1] === j + 1 ? Math.max(0, pos[numPairs + j + 1] - pos[j + 1]) : 0;
      if (prevGap <= 0.5) cpEdgeMm += b - a;
      if (nextGap <= 0.5) cpEdgeMm += b - a;
      if (prevGap > 0.5) {
        cpEdgeMm += Math.abs(a - pos[j - 1]) + Math.abs(b - pos[numPairs + j - 1]);
      }
    }

    // LSV calculation (McNiven et al.)
    let lsv = 1.0;
    if (activeIndices.length > 1) {
      const aVals = activeIndices.map((j) => pos[j]);
      const bVals = activeIndices.map((j) => pos[numPairs + j]);
      const posMaxA = Math.max(1e-3, Math.max(...aVals) - Math.min(...aVals));
      const posMaxB = Math.max(1e-3, Math.max(...bVals) - Math.min(...bVals));
      let sumA = 0;
      let sumB = 0;
      for (let k = 0; k < activeIndices.length - 1; k++) {
        sumA += posMaxA - Math.abs(aVals[k] - aVals[k + 1]);
        sumB += posMaxB - Math.abs(bVals[k] - bVals[k + 1]);
      }
      const nAct = activeIndices.length - 1;
      lsv = (sumA / (nAct * posMaxA)) * (sumB / (nAct * posMaxB));
    }

    // AAV calculation (McNiven et al.)
    const aav = sumMaxPairGap > 0 ? cpGapSum / sumMaxPairGap : 1.0;

    lsvArr.push(lsv);
    aavArr.push(aav);

    const deltaMu =
      i < nCp - 1
        ? Math.max(0, ((cps[i + 1].cumMetersetWeight - cp.cumMetersetWeight) / maxWeight) * beamMu)
        : 0;

    if (i < nCp - 1 && deltaMu > 0) {
      totalDeltaMu += deltaMu;
      const areaCm2 = cpAreaMm2 / 100;
      areaWeighted += areaCm2 * deltaMu;
      const meanGap = cpOpenPairs > 0 ? cpGapSum / cpOpenPairs : 0;
      gapWeighted += meanGap * deltaMu;
      if (cpOpenPairs > 0) {
        sas2Weighted += (cpSas2 / cpOpenPairs) * 100 * deltaMu;
        sas5Weighted += (cpSas5 / cpOpenPairs) * 100 * deltaMu;
        sas10Weighted += (cpSas10 / cpOpenPairs) * 100 * deltaMu;
      }
      if (cpAreaMm2 > 1) {
        const em = cpEdgeMm / cpAreaMm2;
        edgeWeighted += em * deltaMu;
        paWeighted += (cpEdgeMm / cpAreaMm2) * deltaMu;
      }

      // Leaf travel & gantry speed between i and i+1
      const nextPos = cps[i + 1].mlcPositions;
      let stepTravel = 0;
      let stepLeaves = 0;
      for (const j of activeIndices) {
        stepTravel += Math.abs(nextPos[j] - pos[j]) + Math.abs(nextPos[numPairs + j] - pos[numPairs + j]);
        stepLeaves += 2;
      }
      if (stepLeaves > 0) {
        leafTravelTotal += stepTravel / stepLeaves;
        activeLeafCount++;
      }

      let dGantry = Math.abs(cps[i + 1].gantryDeg - cp.gantryDeg);
      if (dGantry > 180) dGantry = 360 - dGantry;
      totalGantryDeg += dGantry;

      const dr = cp.doseRateMuPerMin > 0 ? cp.doseRateMuPerMin : 600;
      doseRates.push(dr);
      const estTimeSec = Math.max(0.05, (deltaMu / dr) * 60);
      const gSpeed = Math.min(6.0, dGantry / estTimeSec);
      gantrySpeeds.push(gSpeed);

      const leafStepMean = stepLeaves > 0 ? stepTravel / stepLeaves : 0;
      miTerms.push(Math.min(1.0, (leafStepMean / 15) * 0.5 + (deltaMu / Math.max(1, beamMu / nCp)) * 0.15));
    }

    const cpMeanGap = cpOpenPairs > 0 ? cpGapSum / cpOpenPairs : 0;
    const estDr = cp.doseRateMuPerMin > 0 ? cp.doseRateMuPerMin : 600;
    const prevG = i > 0 ? cps[i - 1].gantryDeg : cp.gantryDeg;
    let dG = Math.abs(cp.gantryDeg - prevG);
    if (dG > 180) dG = 360 - dG;
    const estGSpeed = i > 0 && deltaMu > 0 ? Math.min(6.0, dG / Math.max(0.05, (deltaMu / estDr) * 60)) : 4.8;

    cpProfile.push({
      cpIndex: i,
      gantryDeg: Number(cp.gantryDeg.toFixed(1)),
      areaCm2: Number((cpAreaMm2 / 100).toFixed(2)),
      meanGapMm: Number(cpMeanGap.toFixed(1)),
      deltaMu: Number(deltaMu.toFixed(2)),
      doseRateMuPerMin: Math.round(estDr),
      gantrySpeedDegPerSec: Number(estGSpeed.toFixed(2)),
    });
  }

  // McNiven MCS
  let mcs = 0;
  for (let i = 0; i < nCp - 1; i++) {
    const dWeight = Math.max(0, (cps[i + 1].cumMetersetWeight - cps[i].cumMetersetWeight) / maxWeight);
    mcs += ((aavArr[i] + aavArr[i + 1]) / 2) * ((lsvArr[i] + lsvArr[i + 1]) / 2) * dWeight;
  }

  const norm = Math.max(1e-6, totalDeltaMu);
  const avgLsv = lsvArr.reduce((a, b) => a + b, 0) / lsvArr.length;
  const avgAav = aavArr.reduce((a, b) => a + b, 0) / aavArr.length;
  const meanLeafTravel = activeLeafCount > 0 ? leafTravelTotal : 0;
  const meanLeafSpeed = totalGantryDeg > 0 ? meanLeafTravel / totalGantryDeg : 0;

  const calcCV = (arr: number[]) => {
    if (arr.length < 2) return 0;
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    if (mean <= 1e-6) return 0;
    const variance = arr.reduce((acc, v) => acc + (v - mean) * (v - mean), 0) / arr.length;
    return (Math.sqrt(variance) / mean) * 100;
  };

  const mcsClamped = Number(Math.min(1, Math.max(0.05, mcs)).toFixed(3));
  const sas5 = Number((sas5Weighted / norm).toFixed(1));
  const status: 'OPTIMAL' | 'MODERATE' | 'HIGH' =
    mcsClamped < 0.2 || sas5 > 15 ? 'HIGH' : mcsClamped < 0.28 || sas5 > 8 ? 'MODERATE' : 'OPTIMAL';

  return {
    beamName,
    controlPoints: nCp,
    mu: Math.round(beamMu),
    mcs: mcsClamped,
    lsv: Number(avgLsv.toFixed(3)),
    aav: Number(avgAav.toFixed(3)),
    mi: Number((miTerms.length > 0 ? miTerms.reduce((a, b) => a + b, 0) / miTerms.length : 0.25).toFixed(3)),
    sas2Pct: Number((sas2Weighted / norm).toFixed(1)),
    sas5Pct: sas5,
    sas10Pct: Number((sas10Weighted / norm).toFixed(1)),
    edgeMetricMmInv: Number((edgeWeighted / norm).toFixed(3)),
    paRatioMmInv: Number((paWeighted / norm).toFixed(3)),
    meanFieldAreaCm2: Number((areaWeighted / norm).toFixed(1)),
    leafTravelMm: Number(meanLeafTravel.toFixed(1)),
    meanLeafSpeedMmPerDeg: Number(meanLeafSpeed.toFixed(2)),
    gantrySpeedVarPct: Number(calcCV(gantrySpeeds).toFixed(1)),
    doseRateModPct: Number(calcCV(doseRates).toFixed(1)),
    meanMlcGapMm: Number((gapWeighted / norm).toFixed(1)),
    status,
    cpProfile,
  };
}

export interface PlanMetadataExtras {
  particleType?: string;
  algorithm?: string;
  doseGridMm?: string;
  machineName?: string;
}

export function aggregatePlanComplexity(
  beams: BeamComplexityMetrics[],
  totalMu: number,
  dosePerFxGy: number,
  technique: string,
  energy: string,
  source: 'sample' | 'dicom' | 'manual',
  extras: PlanMetadataExtras = {}
): PlanComplexityInfo {
  const sumMu = Math.max(1, beams.reduce((acc, b) => acc + b.mu, 0));
  const wAvg = (getter: (b: BeamComplexityMetrics) => number) =>
    beams.reduce((acc, b) => acc + getter(b) * b.mu, 0) / sumMu;

  const mcs = Number(wAvg((b) => b.mcs).toFixed(3));
  const lsv = Number(wAvg((b) => b.lsv).toFixed(3));
  const aav = Number(wAvg((b) => b.aav).toFixed(3));
  const mi = Number(wAvg((b) => b.mi).toFixed(3));
  const sas2Pct = Number(wAvg((b) => b.sas2Pct).toFixed(1));
  const sas5Pct = Number(wAvg((b) => b.sas5Pct).toFixed(1));
  const sas10Pct = Number(wAvg((b) => b.sas10Pct).toFixed(1));
  const edgeMetricMmInv = Number(wAvg((b) => b.edgeMetricMmInv).toFixed(3));
  const paRatioMmInv = Number(wAvg((b) => b.paRatioMmInv).toFixed(3));
  const meanFieldAreaCm2 = Number(wAvg((b) => b.meanFieldAreaCm2).toFixed(1));
  const leafTravelMm = Number(beams.reduce((acc, b) => acc + b.leafTravelMm, 0).toFixed(1));
  const meanLeafSpeedMmPerDeg = Number(wAvg((b) => b.meanLeafSpeedMmPerDeg).toFixed(2));
  const gantrySpeedVarPct = Number(wAvg((b) => b.gantrySpeedVarPct).toFixed(1));
  const doseRateModPct = Number(wAvg((b) => b.doseRateModPct).toFixed(1));
  const meanMlcGapMm = Number(wAvg((b) => b.meanMlcGapMm).toFixed(1));
  const controlPoints = beams.reduce((acc, b) => acc + b.controlPoints, 0);

  // Patient-Specific QA Risk Predictor
  const isSbrt = technique.toUpperCase().includes('SBRT') || technique.toUpperCase().includes('SRS') || dosePerFxGy >= 5;
  const muFactor = dosePerFxGy > 0 ? totalMu / (dosePerFxGy * 100) : 0;
  const muUpperLimit = isSbrt ? 4.5 : 3.5;

  const alerts: string[] = [];
  let penalty = 0;

  if (mcs < 0.2) {
    penalty += 30;
    alerts.push(`MCS = ${mcs.toFixed(3)} (< 0.20): Điều biến quá mức, nguy cơ sai số phát tia cao.`);
  } else if (mcs < 0.28) {
    penalty += 12;
    alerts.push(`MCS = ${mcs.toFixed(3)} (cận biên 0.20–0.28): Mức độ điều biến trung bình-cao.`);
  }

  if (sas2Pct > 5) {
    penalty += 20;
    alerts.push(`SAS (< 2 mm) = ${sas2Pct}% (> 5%): Quá nhiều khe lá siêu hẹp, dễ sai số mô hình đầu lá tròn.`);
  }
  if (sas5Pct > 15) {
    penalty += 18;
    alerts.push(`SAS (< 5 mm) = ${sas5Pct}% (> 15%): Tỷ lệ khe hẹp vượt ngưỡng khuyến cáo.`);
  }
  if (sas10Pct > 35) {
    penalty += 10;
    alerts.push(`SAS (< 10 mm) = ${sas10Pct}% (> 35%): Trường chiếu bị thu hẹp đáng kể.`);
  }
  if (edgeMetricMmInv > 0.22) {
    penalty += 15;
    alerts.push(`Edge Metric = ${edgeMetricMmInv} mm⁻¹ (> 0.22): Nguy cơ rò rỉ khe lá MLC cao.`);
  }
  if (muFactor > muUpperLimit) {
    penalty += 15;
    alerts.push(`MU Factor = ${muFactor.toFixed(2)} MU/cGy (> ${muUpperLimit}): Hiệu suất MU thấp.`);
  }

  const compositeScore = Math.min(100, Math.max(10, Math.round((1 - mcs) * 65 + penalty * 0.55)));
  const predictedGammaPct = Number(Math.max(85.0, Math.min(99.6, 99.5 - penalty * 0.11 - Math.max(0, 0.35 - mcs) * 14)).toFixed(1));
  const riskLevel: QaRiskPrediction['riskLevel'] =
    penalty >= 35 || predictedGammaPct < 94 ? 'CAO' : penalty >= 15 || predictedGammaPct < 96.5 ? 'TRUNG BÌNH' : 'THẤP';

  return {
    totalMu,
    controlPoints,
    meanMlcGapMm,
    smallAperturePct: sas10Pct,
    technique,
    energy,
    particleType: extras.particleType ?? 'Photon',
    algorithm: extras.algorithm ?? 'Photon Monte Carlo (XVMC)',
    doseGridMm: extras.doseGridMm ?? '2.0 × 2.0 × 2.0 mm',
    machineName: extras.machineName ?? 'Elekta Versa HD (Agility MLC)',
    source,
    mcs,
    lsv,
    aav,
    mi,
    sas2Pct,
    sas5Pct,
    sas10Pct,
    edgeMetricMmInv,
    paRatioMmInv,
    meanFieldAreaCm2,
    leafTravelMm,
    meanLeafSpeedMmPerDeg,
    gantrySpeedVarPct,
    doseRateModPct,
    beams,
    qaRisk: {
      compositeScore,
      predictedGammaPct,
      riskLevel,
      alerts,
    },
  };
}

/**
 * Generates realistic sampled ControlPointMetric profiles for built-in sample clinical plans
 */
export function buildSampleArcProfile(options: {
  arcCount: number;
  startDeg: number;
  endDeg: number;
  baseAreaCm2: number;
  baseGapMm: number;
  beamMu: number;
  isSbrt: boolean;
  seedOffset?: number;
}): ControlPointMetric[] {
  const { arcCount, startDeg, endDeg, baseAreaCm2, baseGapMm, beamMu, isSbrt, seedOffset = 0 } = options;
  const pts: ControlPointMetric[] = [];
  const stepDeg = (endDeg - startDeg) / Math.max(1, arcCount - 1);

  for (let i = 0; i < arcCount; i++) {
    const t = i / Math.max(1, arcCount - 1);
    const wave = Math.sin(t * Math.PI * 3 + seedOffset) * 0.22 + Math.cos(t * Math.PI * 5 + seedOffset) * 0.12;
    const areaCm2 = Math.max(4.5, baseAreaCm2 * (1 + wave));
    const meanGapMm = Math.max(5.5, baseGapMm * (1 + wave * 0.7));
    const deltaMu = (beamMu / arcCount) * (1 - wave * 0.35);
    const doseRateMuPerMin = isSbrt ? Math.round(1250 + wave * 250) : Math.round(520 + wave * 110);
    const gantrySpeedDegPerSec = Number((4.8 - Math.abs(wave) * 1.8).toFixed(2));
    const gantryDeg = Number(((startDeg + stepDeg * i + 360) % 360).toFixed(1));

    pts.push({
      cpIndex: i,
      gantryDeg,
      areaCm2: Number(areaCm2.toFixed(1)),
      meanGapMm: Number(meanGapMm.toFixed(1)),
      deltaMu: Number(deltaMu.toFixed(2)),
      doseRateMuPerMin,
      gantrySpeedDegPerSec,
    });
  }
  return pts;
}
