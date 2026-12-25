export type TabId =
  | 'm1_lq'
  | 'm1_converter'
  | 'm1_gap'
  | 'm1_tcp_ntcp'
  | 'm2_constraints'
  | 'm2_quality'
  | 'm2_dvh'
  | 'm3_protocols'
  | 'm3_oar_quantec'
  | 'm4_targets'
  | 'm4_oars'
  | 'm4_tg263'
  | 'm5_beams'
  | 'm5_optimization'
  | 'm5_special'
  | 'm6_lessons'
  | 'm6_handbook'
  | 'm6_quiz';

export type SixRType =
  | 'repair'
  | 'redistribution'
  | 'reoxygenation'
  | 'repopulation'
  | 'radiosensitivity'
  | 'reactivation';

export interface QuantecConstraint {
  organ: string;
  limit: string;
  maxEqd2: number;
  endpoint?: string;
  source?: string;
}

export interface PlanCriterion {
  category: 'Khối u / Thể tích đích (Target)' | 'Cơ quan lành (OAR)';
  structure: string;
  metric: string;
  goal: string;
  acceptable?: string;
  source: string;
}

export interface PlanningGuide {
  simulation: string;
  beamSetup: string;
  optimization: string;
  igrtQa: string;
}

export interface ClinicalProtocol {
  id: string;
  name: string;
  stage: string;
  intent: string;
  technique: string;
  ref: string;
  D: number;
  n: number;
  d: number;
  schedule: string;
  targetVolumes: string;
  note: string;
  planningGuide?: PlanningGuide;
  planCriteria: PlanCriterion[];
}

export interface ClinicalSite {
  id: string;
  name: string;
  defaultAbTumor: number;
  abTumorRange: string;
  defaultAbOar: number;
  oarName: string;
  quantec: QuantecConstraint[];
  protocols: ClinicalProtocol[];
}

export interface GapParams {
  startDate: string; // YYYY-MM-DD
  nPlanned: number;
  dPlanned: number;
  Tk: number;
  K: number;
  gapStartDate: string; // YYYY-MM-DD
  gapDays: number;
  abTumor: number;
  abOar: number;
}

export type StrategyId = 'bid' | 'weekend' | 'hypo' | 'extra_fx';

export type CalendarDayStatus =
  | 'delivered'
  | 'gap'
  | 'weekend_off'
  | 'planned_remaining'
  | 'bid'
  | 'weekend_comp'
  | 'hypo'
  | 'extra_fx';

export interface CalendarDayEntry {
  date: string; // YYYY-MM-DD
  dayOfWeek: number; // 0=Sun..6=Sat
  dayIndex: number; // Days since startDate (0-based)
  status: CalendarDayStatus;
  fxNumbers: number[]; // e.g. [15] or [16, 17] for BID
  doseToday: number;
  cumBedTumor: number;
}

export interface CompensationStrategy {
  id: StrategyId;
  name: string;
  endDate: string;
  tFinal: number;
  dNew: number;
  nTotal: number;
  bedTumor: number;
  oarEqd2: number;
  oarDeltaPct: number;
  feasible: boolean;
  bidDays?: number;
  weekendDaysUsed?: number;
  bedShortfall?: number;
  nRemaining?: number;
  extraFx?: number;
  schedule: CalendarDayEntry[];
}

export interface GapCompensationResult {
  DPlanned: number;
  TPlanned: number;
  plannedEndDate: string;
  bedTarget: number;
  oarEqd2Planned: number;
  nDelivered: number;
  nRemaining: number;
  TDelayed: number;
  uncompEndDate: string;
  bedUncompensated: number;
  bedLoss: number;
  eqd2Loss: number;
  plannedSchedule: CalendarDayEntry[];
  uncompSchedule: CalendarDayEntry[];
  strategies: Record<StrategyId, CompensationStrategy>;
}

export interface QuizQuestion {
  category?: string;
  q: string;
  options: string[];
  correct: number;
  explanation: string;
}

export type StructureRole = 'PTV' | 'OAR_SERIAL' | 'OAR_PARALLEL';

export interface DvhPoint {
  doseGy: number;
  volumePct: number; // Cumulative volume % (0..100)
}

export interface StructureDvhData {
  id: string;
  name: string;
  role: StructureRole;
  volumeCc: number;
  alphaBeta: number;
  eudA: number;
  td50OrTcd50: number;
  gamma50OrM: number;
  dvh: DvhPoint[]; // Sorted ascending by doseGy, cumulative volumePct descending 100 -> 0
  // Optional QUANTEC/HyTEC constraint for automated QA
  constraintLabel?: string;
  maxPhysicalLimitGy?: number;
  maxEqd2LimitGy?: number;
  meanEqd2LimitGy?: number;
}

export interface ControlPointMetric {
  cpIndex: number;
  gantryDeg: number;
  areaCm2: number;
  meanGapMm: number;
  deltaMu: number;
  doseRateMuPerMin: number;
  gantrySpeedDegPerSec: number;
}

export interface BeamComplexityMetrics {
  beamId?: string | number;
  beamName: string;
  technique?: string;
  gantryStartDeg?: number;
  gantryEndDeg?: number;
  gantryDirection?: 'CW' | 'CCW' | 'STATIC';
  collimatorDeg?: number;
  couchDeg?: number;
  energy?: string;
  controlPoints: number;
  mu: number;
  mcs: number;
  lsv: number;
  aav: number;
  mi: number;
  sas2Pct: number;
  sas5Pct: number;
  sas10Pct: number;
  edgeMetricMmInv: number;
  paRatioMmInv: number;
  meanFieldAreaCm2: number;
  leafTravelMm: number;
  meanLeafSpeedMmPerDeg: number;
  gantrySpeedVarPct: number;
  doseRateModPct: number;
  meanMlcGapMm: number;
  status: 'OPTIMAL' | 'MODERATE' | 'HIGH';
  cpProfile: ControlPointMetric[];
}

export interface QaRiskPrediction {
  compositeScore: number; // 0..100 (higher = more complex)
  predictedGammaPct: number; // e.g. 97.8%
  riskLevel: 'THẤP' | 'TRUNG BÌNH' | 'CAO';
  alerts: string[];
}

export interface PlanComplexityInfo {
  totalMu: number;
  controlPoints: number;
  meanMlcGapMm: number;
  smallAperturePct: number; // % segments < 10 mm
  technique: string;
  energy: string;
  particleType?: string; // Photon / Electron / Proton
  algorithm?: string;    // XVMC Monte Carlo / AAA / Acuros XB / Collapsed Cone
  doseGridMm?: string;   // e.g. "2.0 × 2.0 × 2.0 mm"
  machineName?: string;  // e.g. "Elekta Versa HD (Agility 160 MLC)"
  source: 'sample' | 'dicom' | 'manual';
  mcs: number;
  lsv: number;
  aav: number;
  mi: number;
  sas2Pct: number;
  sas5Pct: number;
  sas10Pct: number;
  edgeMetricMmInv: number;
  paRatioMmInv: number;
  meanFieldAreaCm2: number;
  leafTravelMm: number;
  meanLeafSpeedMmPerDeg: number;
  gantrySpeedVarPct: number;
  doseRateModPct: number;
  beams: BeamComplexityMetrics[];
  qaRisk: QaRiskPrediction;
}

export interface ClinicalPlanDataset {
  id: string;
  patientName: string;
  patientId: string;
  planLabel: string;
  siteLabel: string;
  rxDoseGy: number;
  fractions: number;
  dosePerFxGy: number;
  pivCc: number; // Prescription Isodose Volume (total body volume receiving >= Rx)
  v50RxCc: number; // Total body volume receiving >= 50% Rx (for Gradient Index)
  complexity: PlanComplexityInfo;
  structures: StructureDvhData[];
}

export interface StructureEvaluationMetrics {
  d98: number;
  d95: number;
  d50: number;
  d5: number;
  d2: number;
  dMean: number;
  dMax: number;
  v95Pct: number;
  v100Pct: number;
  hi: number; // ICRU 83: (D2 - D98) / D50
  hiRtog: number; // RTOG: Dmax / Rx
  hiD5D95: number; // D5 / D95
  hiD2D98: number; // D2 / D98
  ciPaddick: number; // (TV_PIV)^2 / (TV * PIV)
  ciRtog: number; // PIV / TV
  ciLomax: number; // TV_PIV / PIV (Healthy Tissue Conformity)
  ciCoverage: number; // TV_PIV / TV (Target Coverage Ratio)
  gi: number; // V50%Rx / V100%Rx
  geudPhysical: number;
  geudEqd2: number;
  eqd2Dvh: DvhPoint[];
  tcpOrNtcpPct: number;
  qaStatus: 'PASS' | 'WARNING' | 'FAIL' | 'INFO';
  qaDetail: string;
}
