import React, { useMemo, useState } from 'react';
import type { ChartConfiguration } from 'chart.js';
import {
  Activity,
  AlertTriangle,
  Award,
  BarChart3,
  CheckCircle2,
  Cpu,
  Download,
  FileSpreadsheet,
  FolderUp,
  HelpCircle,
  Printer,
  ShieldCheck,
  Target,
  XCircle,
} from 'lucide-react';
import { SAMPLE_PLANS } from '../data/samplePlans';
import { calcMeanAndGEUD, evaluateStructure, evaluateStructureCriteria, parseManualCsvDvh } from '../math/planEvaluation';
import { computePlanQualityScore } from '../math/planScoring';
import type {
  ClinicalPlanDataset,
  StructureDvhData,
  StructureRole,
} from '../types/radiobiology';
import { parseDicomRtFiles } from '../utils/dicomRtParser';
import { ChartCanvas } from './ChartCanvas';
import {
  AavDiagramSvg,
  CiDiagramSvg,
  EdgeMetricDiagramSvg,
  GantryDoseRateDiagramSvg,
  GiDiagramSvg,
  HiDiagramSvg,
  LeafTravelDiagramSvg,
  LsvDiagramSvg,
  McsDiagramSvg,
  MiDiagramSvg,
  MuFactorDiagramSvg,
  PaRatioDiagramSvg,
  SasDiagramSvg,
} from './DosimetricTooltipDiagrams';
import { MathFormula } from './MathFormula';

interface Tab6Props {
  isDark: boolean;
}

const DEFAULT_CSV_SAMPLE = `0, 100
20, 98.5
40, 82.0
50, 45.0
60, 14.0
68, 2.5
71, 0`;

interface MetricTooltipCardProps {
  label: string;
  value: string;
  subLabel?: string;
  valueClassName?: string;
  cardClassName?: string;
  tooltipTitle: string;
  tooltipFormula: string;
  tooltipDesc: string;
  tooltipDiagram?: React.ReactNode;
  tooltipRefLabel?: string;
  tooltipRefUrl?: string;
}

const MetricTooltipCard: React.FC<MetricTooltipCardProps> = ({
  label,
  value,
  subLabel,
  valueClassName = 'text-slate-900 dark:text-slate-100',
  cardClassName = 'bg-slate-50 dark:bg-obsidian-800/70 border-slate-200/70 dark:border-slate-700/60',
  tooltipTitle,
  tooltipFormula,
  tooltipDesc,
  tooltipDiagram,
  tooltipRefLabel,
  tooltipRefUrl,
}) => (
  <div className={`relative p-3 rounded-xl border ${cardClassName}`}>
    <div className="group absolute top-2 right-2">
      <button
        type="button"
        aria-label={`Giải thích ${tooltipTitle}`}
        className="text-slate-400 hover:text-cyan-500 transition-colors focus:outline-none p-0.5"
      >
        <HelpCircle className="w-4 h-4" />
      </button>
      <div className="invisible opacity-0 pointer-events-none group-hover:visible group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-all duration-150 absolute right-0 top-6 z-40 w-80 sm:w-[26rem] max-w-[92vw] p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-obsidian-900 shadow-2xl text-left">
        <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400 mb-2">{tooltipTitle}</div>
        <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-obsidian-800 text-slate-800 dark:text-slate-100 mb-2.5 overflow-x-auto">
          <MathFormula tex={tooltipFormula} className="text-xs sm:text-sm" />
        </div>
        {tooltipDiagram && <div className="mb-2.5">{tooltipDiagram}</div>}
        <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{tooltipDesc}</div>
        {tooltipRefLabel && tooltipRefUrl && (
          <div className="mt-2.5 pt-2 border-t border-slate-200 dark:border-slate-700/80 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="font-semibold">Tài liệu tham khảo: </span>
            <a
              href={tooltipRefUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-600 dark:text-cyan-400 hover:underline font-medium"
            >
              {tooltipRefLabel} ↗
            </a>
          </div>
        )}
      </div>
    </div>

    <div className="text-[11px] text-slate-500 dark:text-slate-400 pr-5">{label}</div>
    <div className={`font-mono font-bold text-sm mt-0.5 ${valueClassName}`}>{value}</div>
    {subLabel && <div className="text-[10px] text-slate-400 mt-0.5">{subLabel}</div>}
  </div>
);

export const Tab6PlanQuality: React.FC<Tab6Props> = ({ isDark }) => {
  const [plan, setPlan] = useState<ClinicalPlanDataset>(SAMPLE_PLANS[1]); // Default to NSCLC SBRT 50Gy/5fx to highlight Phys vs EQD2 shift
  const [selectedStructId, setSelectedStructId] = useState<string>(SAMPLE_PLANS[1].structures[0].id);
  const [selectedBeamIdx, setSelectedBeamIdx] = useState<number>(0);
  const [inputMode, setInputMode] = useState<'sample' | 'dicom' | 'csv'>('sample');

  // DICOM upload states
  const [dicomLogs, setDicomLogs] = useState<string[]>([]);
  const [dicomError, setDicomError] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);

  // Manual CSV DVH import states
  const [csvName, setCsvName] = useState('Custom_OAR_or_PTV');
  const [csvRole, setCsvRole] = useState<StructureRole>('OAR_SERIAL');
  const [csvAb, setCsvAb] = useState(3.0);
  const [csvVolCc, setCsvVolCc] = useState(35);
  const [csvText, setCsvText] = useState(DEFAULT_CSV_SAMPLE);

  // Per-structure radiobiology overrides (alpha/beta & gEUD a)
  const [bioOverrides, setBioOverrides] = useState<Record<string, { alphaBeta: number; eudA: number }>>({});

  // Click-to-open explanation state for Section 4 criterion (?)
  const [openCriterionKey, setOpenCriterionKey] = useState<string | null>(null);

  // Patient-Specific QA (PSQA - AAPM TG-218) interactive states
  const [qaDevice, setQaDevice] = useState<string>('ArcCHECK (Sun Nuclear)');
  const [qaGamma32, setQaGamma32] = useState<number>(SAMPLE_PLANS[1].complexity.qaRisk.predictedGammaPct);
  const [qaGamma22, setQaGamma22] = useState<number>(
    Number(Math.max(80, SAMPLE_PLANS[1].complexity.qaRisk.predictedGammaPct - 3.6).toFixed(1))
  );
  const [qaPointDoseErr, setQaPointDoseErr] = useState<number>(1.4);
  const [qaSignoff, setQaSignoff] = useState<boolean>(false);

  const syncQaDefaultsFromPlan = (ds: ClinicalPlanDataset) => {
    const pred = ds.complexity.qaRisk.predictedGammaPct;
    setQaGamma32(pred);
    setQaGamma22(Number(Math.max(78, pred - 3.6).toFixed(1)));
    setQaPointDoseErr(ds.complexity.qaRisk.riskLevel === 'CAO' ? 2.6 : ds.complexity.qaRisk.riskLevel === 'TRUNG BÌNH' ? 1.5 : 0.9);
    setQaSignoff(false);
  };

  const loadSamplePlan = (sample: ClinicalPlanDataset) => {
    setPlan(sample);
    setSelectedStructId(sample.structures[0]?.id ?? '');
    setSelectedBeamIdx(0);
    setBioOverrides({});
    setDicomLogs([]);
    setDicomError('');
    syncQaDefaultsFromPlan(sample);
  };

  const handleDicomFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setDicomError('');
    try {
      const { dataset, summaryLog } = await parseDicomRtFiles(Array.from(fileList));
      setPlan(dataset);
      setSelectedStructId(dataset.structures[0]?.id ?? '');
      setSelectedBeamIdx(0);
      setBioOverrides({});
      setDicomLogs(summaryLog);
      syncQaDefaultsFromPlan(dataset);
    } catch (err) {
      setDicomError(err instanceof Error ? err.message : 'Lỗi đọc file DICOM-RT.');
    }
  };

  const handleAddCsvStructure = () => {
    const newStruct = parseManualCsvDvh(csvText, csvName, csvRole, csvAb, csvVolCc);
    setPlan((prev) => ({
      ...prev,
      complexity: { ...prev.complexity, source: 'manual' },
      structures: [...prev.structures, newStruct],
    }));
    setSelectedStructId(newStruct.id);
  };

  // Evaluate all structures with any active user overrides
  const evaluatedList = useMemo(() => {
    return plan.structures.map((s) => {
      const ov = bioOverrides[s.id];
      const effectiveStruct: StructureDvhData = ov
        ? { ...s, alphaBeta: ov.alphaBeta, eudA: ov.eudA }
        : s;
      return {
        structure: effectiveStruct,
        metrics: evaluateStructure(effectiveStruct, plan),
      };
    });
  }, [plan, bioOverrides]);

  const activeItem = useMemo(
    () => evaluatedList.find((e) => e.structure.id === selectedStructId) ?? evaluatedList[0],
    [evaluatedList, selectedStructId]
  );

  const primaryPtv = useMemo(
    () => evaluatedList.find((e) => e.structure.role === 'PTV') ?? evaluatedList[0],
    [evaluatedList]
  );

  // Plan complexity metrics
  const cGyPerFx = plan.dosePerFxGy * 100;
  const muPerCgy = cGyPerFx > 0 ? plan.complexity.totalMu / cGyPerFx : 0;
  const isSbrtPlan =
    plan.complexity.technique.toUpperCase().includes('SBRT') ||
    plan.complexity.technique.toUpperCase().includes('SRS') ||
    plan.dosePerFxGy >= 5;
  const activeBeam = plan.complexity.beams[selectedBeamIdx] ?? plan.complexity.beams[0];

  const textColor = isDark ? '#cbd5e1' : '#334155';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';

  // Control Point Profile Chart for selected Beam/Arc
  const cpChartConfig = useMemo<ChartConfiguration<'line'>>(() => {
    const profile = activeBeam?.cpProfile ?? [];
    return {
      type: 'line',
      data: {
        labels: profile.map((p) => `CP${p.cpIndex} (${p.gantryDeg}°)`),
        datasets: [
          {
            label: 'Diện tích mở (cm²)',
            data: profile.map((p) => p.areaCm2),
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.12)',
            fill: true,
            tension: 0.25,
            borderWidth: 2,
            yAxisID: 'y',
            pointRadius: 1.5,
          },
          {
            label: 'Khe hở MLC TB (mm)',
            data: profile.map((p) => p.meanGapMm),
            borderColor: '#10b981',
            tension: 0.25,
            borderWidth: 2,
            yAxisID: 'y',
            pointRadius: 1.5,
          },
          {
            label: 'Trọng số ΔMU',
            data: profile.map((p) => p.deltaMu),
            borderColor: '#f59e0b',
            borderDash: [4, 3],
            tension: 0.25,
            borderWidth: 2,
            yAxisID: 'y1',
            pointRadius: 1.5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } } },
        scales: {
          x: { ticks: { color: textColor, maxTicksLimit: 10, font: { size: 10 } }, grid: { color: gridColor } },
          y: {
            type: 'linear',
            position: 'left',
            ticks: { color: textColor },
            grid: { color: gridColor },
            title: { display: true, text: 'Diện tích (cm²) / Khe MLC (mm)', color: textColor },
          },
          y1: {
            type: 'linear',
            position: 'right',
            ticks: { color: '#f59e0b' },
            grid: { drawOnChartArea: false },
            title: { display: true, text: 'ΔMU / Control Point', color: '#f59e0b' },
          },
        },
      },
    };
  }, [activeBeam, textColor, gridColor]);

  // Dual Physical DVH vs Biological EQD2-DVH Chart for the selected structure
  const dvhChartConfig = useMemo<ChartConfiguration<'line'>>(() => {
    if (!activeItem) {
      return { type: 'line', data: { datasets: [] } };
    }
    const physPts = activeItem.structure.dvh.map((p) => ({ x: p.doseGy, y: p.volumePct }));
    const eqd2Pts = activeItem.metrics.eqd2Dvh.map((p) => ({ x: p.doseGy, y: p.volumePct }));
    const maxDoseX = Math.max(
      ...physPts.map((p) => p.x),
      ...eqd2Pts.map((p) => p.x),
      plan.rxDoseGy * 1.1
    );

    return {
      type: 'line',
      data: {
        datasets: [
          {
            label: `Physical DVH (${activeItem.structure.name})`,
            data: physPts,
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.10)',
            borderWidth: 2.5,
            borderDash: [6, 4],
            pointRadius: 2,
            tension: 0.15,
            fill: false,
          },
          {
            label: `Biological EQD2-DVH (α/β = ${activeItem.structure.alphaBeta.toFixed(1)} Gy)`,
            data: eqd2Pts,
            borderColor: '#f43f5e',
            backgroundColor: 'rgba(244, 63, 94, 0.14)',
            borderWidth: 3,
            pointRadius: 2,
            tension: 0.15,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'nearest', intersect: false },
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: (ctx) =>
                `${ctx.dataset.label}: Liều = ${(ctx.parsed.x ?? 0).toFixed(1)} Gy, Thể tích = ${(ctx.parsed.y ?? 0).toFixed(1)}%`,
            },
          },
        },
        scales: {
          x: {
            type: 'linear',
            min: 0,
            max: Math.ceil(maxDoseX / 5) * 5,
            ticks: { color: textColor },
            grid: { color: gridColor },
            title: { display: true, text: 'Liều (Gy) — Vật lý vs. EQD2', color: textColor },
          },
          y: {
            min: 0,
            max: 102,
            ticks: { color: textColor },
            grid: { color: gridColor },
            title: { display: true, text: 'Thể tích tích lũy (%)', color: textColor },
          },
        },
      },
    };
  }, [activeItem, plan.rxDoseGy, textColor, gridColor]);

  // Comprehensive Multi-Factor Plan Quality Score
  const planScore = useMemo(
    () => computePlanQualityScore(plan, evaluatedList, primaryPtv),
    [plan, evaluatedList, primaryPtv]
  );

  // Radar Chart: Current Plan vs. Clinical Benchmark
  const radarScoreChartConfig = useMemo<ChartConfiguration<'radar'>>(() => {
    const labels = planScore.axes.map((a) => a.shortLabel);
    return {
      type: 'radar',
      data: {
        labels,
        datasets: [
          {
            label: 'Kế hoạch hiện tại',
            data: planScore.axes.map((a) => a.score),
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.22)',
            borderWidth: 2.5,
            pointBackgroundColor: '#06b6d4',
            pointBorderColor: '#ffffff',
            pointRadius: 3.5,
          },
          {
            label: 'Ngưỡng Chuẩn Lâm sàng',
            data: planScore.axes.map((a) => a.benchmark),
            borderColor: '#f59e0b',
            backgroundColor: 'rgba(245, 158, 11, 0.06)',
            borderDash: [5, 4],
            borderWidth: 1.8,
            pointRadius: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: textColor, font: { size: 11 } },
          },
        },
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: {
              stepSize: 20,
              color: textColor,
              backdropColor: 'transparent',
              font: { size: 10 },
            },
            grid: { color: gridColor },
            angleLines: { color: gridColor },
            pointLabels: {
              color: textColor,
              font: { size: 11, weight: 'bold' },
            },
          },
        },
      },
    };
  }, [planScore, textColor, gridColor]);

  // Horizontal Bar Chart: Component Score Breakdown
  const barScoreChartConfig = useMemo<ChartConfiguration<'bar'>>(() => {
    const colors = planScore.axes.map((a) =>
      a.score >= 85
        ? 'rgba(16, 185, 129, 0.85)'
        : a.score >= 70
        ? 'rgba(6, 182, 212, 0.85)'
        : a.score >= 55
        ? 'rgba(245, 158, 11, 0.85)'
        : 'rgba(244, 63, 94, 0.85)'
    );
    const borderColors = planScore.axes.map((a) =>
      a.score >= 85
        ? '#10b981'
        : a.score >= 70
        ? '#06b6d4'
        : a.score >= 55
        ? '#f59e0b'
        : '#f43f5e'
    );

    return {
      type: 'bar',
      data: {
        labels: planScore.axes.map((a) => `${a.shortLabel} (${a.weightPct}%)`),
        datasets: [
          {
            label: 'Điểm thành phần (/100)',
            data: planScore.axes.map((a) => a.score),
            backgroundColor: colors,
            borderColor: borderColors,
            borderWidth: 1.5,
            borderRadius: 6,
            barThickness: 20,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              afterLabel: (ctx) => {
                const axis = planScore.axes[ctx.dataIndex];
                return axis ? `Chi tiết: ${axis.detail}` : '';
              },
            },
          },
        },
        scales: {
          x: {
            min: 0,
            max: 100,
            ticks: { color: textColor, stepSize: 20 },
            grid: { color: gridColor },
            title: { display: true, text: 'Thang điểm 0 – 100', color: textColor },
          },
          y: {
            ticks: { color: textColor, font: { size: 11 } },
            grid: { display: false },
          },
        },
      },
    };
  }, [planScore, textColor, gridColor]);

  const exportCsvReport = () => {
    const header = [
      'PatientID',
      'PlanLabel',
      'Structure',
      'Role',
      'Volume_cc',
      'AlphaBeta_Gy',
      'D98_Gy',
      'D95_Gy',
      'D50_Gy',
      'D2_Gy',
      'Dmean_Gy',
      'Dmax_Gy',
      'gEUD_Phys_Gy',
      'gEUD_EQD2_Gy',
      'TCP_or_NTCP_Pct',
      'QA_Status',
      'QA_Detail',
    ].join(',');

    const rows = evaluatedList.map(({ structure, metrics }) =>
      [
        plan.patientId,
        plan.planLabel,
        `"${structure.name}"`,
        structure.role,
        structure.volumeCc,
        structure.alphaBeta,
        metrics.d98.toFixed(2),
        metrics.d95.toFixed(2),
        metrics.d50.toFixed(2),
        metrics.d2.toFixed(2),
        metrics.dMean.toFixed(2),
        metrics.dMax.toFixed(2),
        metrics.geudPhysical.toFixed(2),
        metrics.geudEqd2.toFixed(2),
        metrics.tcpOrNtcpPct.toFixed(2),
        metrics.qaStatus,
        `"${metrics.qaDetail}"`,
      ].join(',')
    );

    const complexityHeader = [
      '',
      'PLAN COMPLEXITY & MODULATION METRICS',
      'TotalMU,MU_per_cGy,MCS,LSV,AAV,MI,SAS_2mm_Pct,SAS_5mm_Pct,SAS_10mm_Pct,EdgeMetric_mmInv,PA_Ratio_mmInv,MeanFieldArea_cm2,LeafTravel_mm,LeafSpeed_mmPerDeg,GantrySpeedVar_Pct,DoseRateMod_Pct,CompositeScore,PredictedGamma_Pct,QA_RiskLevel',
      [
        plan.complexity.totalMu,
        muPerCgy.toFixed(2),
        plan.complexity.mcs,
        plan.complexity.lsv,
        plan.complexity.aav,
        plan.complexity.mi,
        plan.complexity.sas2Pct,
        plan.complexity.sas5Pct,
        plan.complexity.sas10Pct,
        plan.complexity.edgeMetricMmInv,
        plan.complexity.paRatioMmInv,
        plan.complexity.meanFieldAreaCm2,
        plan.complexity.leafTravelMm,
        plan.complexity.meanLeafSpeedMmPerDeg,
        plan.complexity.gantrySpeedVarPct,
        plan.complexity.doseRateModPct,
        plan.complexity.qaRisk.compositeScore,
        plan.complexity.qaRisk.predictedGammaPct,
        plan.complexity.qaRisk.riskLevel,
      ].join(','),
    ];

    const blob = new Blob([[header, ...rows, ...complexityHeader].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Plan_Quality_Report_${plan.planLabel}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* ==================== AREA 1: PLAN DATA INPUT ==================== */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-cyan-600 dark:text-cyan-400">
              Nhập dữ liệu Kế hoạch &amp; DVH (Plan Data Input)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Hỗ trợ ca bệnh mẫu, đọc trực tiếp file nhị phân DICOM-RT trên trình duyệt (offline 100%) hoặc dán bảng DVH CSV từ Eclipse/Monaco
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 print:hidden">
            {[
              { id: 'sample' as const, label: 'Ca bệnh Mẫu', icon: <Activity className="w-3.5 h-3.5" /> },
              { id: 'dicom' as const, label: 'Đọc DICOM-RT (.dcm)', icon: <FolderUp className="w-3.5 h-3.5" /> },
              { id: 'csv' as const, label: 'Nhập nhanh DVH (CSV)', icon: <FileSpreadsheet className="w-3.5 h-3.5" /> },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setInputMode(m.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  inputMode === m.id
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                    : 'bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {m.icon}
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mode 1: Sample Plans */}
        {inputMode === 'sample' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SAMPLE_PLANS.map((s) => {
              const isSelected = plan.id === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => loadSamplePlan(s)}
                  className={`text-left p-3.5 rounded-xl border transition-all ${
                    isSelected
                      ? 'border-cyan-500 ring-2 ring-cyan-500/35 bg-cyan-500/5'
                      : 'border-slate-200 dark:border-slate-700 hover:border-cyan-400 bg-slate-50 dark:bg-obsidian-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{s.siteLabel}</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                      {s.rxDoseGy} Gy / {s.fractions} fx
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    {s.complexity.technique} • {s.structures.length} cấu trúc (PTV + OARs) • Tổng MU: {s.complexity.totalMu}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Mode 2: DICOM-RT Drag & Drop */}
        {inputMode === 'dicom' && (
          <div className="space-y-3">
            <label
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleDicomFiles(e.dataTransfer.files);
              }}
              className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed cursor-pointer transition-colors ${
                isDragging
                  ? 'border-cyan-400 bg-cyan-500/10'
                  : 'border-slate-300 dark:border-slate-700 hover:border-cyan-500 bg-slate-50 dark:bg-obsidian-800/40'
              }`}
            >
              <FolderUp className="w-7 h-7 text-cyan-500 mb-2" />
              <div className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                Kéo-thả bộ file <span className="font-mono text-cyan-500">RTPLAN.dcm, RTSTRUCT.dcm, RTDOSE.dcm</span> vào đây hoặc nhấn để chọn
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                Xử lý 100% cục bộ trên trình duyệt — Dữ liệu bệnh nhân không rời khỏi máy của bạn
              </div>
              <input
                type="file"
                multiple
                accept=".dcm,.DCM"
                onChange={(e) => handleDicomFiles(e.target.files)}
                className="hidden"
              />
            </label>

            {dicomError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-600 dark:text-rose-300">
                {dicomError}
              </div>
            )}
            {dicomLogs.length > 0 && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono space-y-0.5 text-emerald-700 dark:text-emerald-300">
                {dicomLogs.map((log, i) => (
                  <div key={i}>{log}</div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Mode 3: Manual CSV DVH Import */}
        {inputMode === 'csv' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
            <div className="lg:col-span-5 space-y-2.5">
              <div>
                <label className="block font-medium mb-1">Tên cấu trúc (ROI)</label>
                <input
                  type="text"
                  value={csvName}
                  onChange={(e) => setCsvName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-1.5 font-mono"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-medium mb-1">Loại mô</label>
                  <select
                    value={csvRole}
                    onChange={(e) => setCsvRole(e.target.value as StructureRole)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2 py-1.5"
                  >
                    <option value="PTV">PTV (Bia)</option>
                    <option value="OAR_SERIAL">OAR Nối tiếp</option>
                    <option value="OAR_PARALLEL">OAR Song song</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium mb-1">α/β (Gy)</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    value={csvAb}
                    onChange={(e) => setCsvAb(parseFloat(e.target.value) || 3)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2 py-1.5 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Thể tích (cm³)</label>
                  <input
                    type="number"
                    min="0.1"
                    value={csvVolCc}
                    onChange={(e) => setCsvVolCc(parseFloat(e.target.value) || 20)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2 py-1.5 font-mono"
                  />
                </div>
              </div>
              <button
                onClick={handleAddCsvStructure}
                className="w-full py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition-colors"
              >
                + Thêm vào Kế hoạch hiện tại &amp; Đánh giá
              </button>
            </div>
            <div className="lg:col-span-7">
              <label className="block font-medium mb-1">
                Dán bảng DVH tích lũy (`Liều_Gy, Thể_tích_%` mỗi dòng):
              </label>
              <textarea
                rows={5}
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 p-2.5 font-mono text-xs"
              />
            </div>
          </div>
        )}

        {/* Top Input Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs print:hidden">
          <div className="text-slate-500 dark:text-slate-400">
            Đang mở kế hoạch: <strong className="font-mono text-cyan-600 dark:text-cyan-400">{plan.planLabel}</strong> ({plan.structures.length} cấu trúc)
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-slate-200 dark:bg-obsidian-800 hover:bg-cyan-500/20 text-xs font-semibold border border-slate-300 dark:border-slate-700"
              title="In / Xuất PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>In / PDF</span>
            </button>
            <button
              onClick={exportCsvReport}
              className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/25 text-xs font-semibold border border-cyan-500/30"
              title="Tải bảng điểm CSV"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Xuất CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* ==================== SECTION 1: ADMINISTRATIVE & PRESCRIPTION INFO ==================== */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
          <div className="flex items-center gap-1.5 text-sm font-bold text-cyan-600 dark:text-cyan-400">
            <Activity className="w-4 h-4" />
            <span>1. Thông tin Hành chính &amp; Chỉ định Điều trị</span>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-obsidian-800 text-slate-500 dark:text-slate-300">
            Nguồn: {plan.complexity.source.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
            <div className="text-[10px] text-slate-400">Họ tên Bệnh nhân</div>
            <div className="font-semibold text-sm truncate mt-0.5">{plan.patientName}</div>
            <div className="font-mono text-[11px] text-slate-400 mt-0.5">Mã hồ sơ: {plan.patientId}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
            <div className="text-[10px] text-slate-400">Tên Kế hoạch (Plan ID)</div>
            <div className="font-mono font-bold text-sm text-cyan-600 dark:text-cyan-400 truncate mt-0.5">{plan.planLabel}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Cấu trúc bia: {primaryPtv?.structure.name ?? 'PTV'}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
            <div className="text-[10px] text-slate-400">Chẩn đoán / Vị trí Bệnh lý</div>
            <div className="font-semibold text-slate-800 dark:text-slate-100 mt-0.5 line-clamp-2">{plan.siteLabel}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
            <div className="text-[10px] text-slate-400">Liều kê toa (Rx) &amp; Phân liều</div>
            <div className="font-mono font-bold text-sm mt-0.5">{plan.rxDoseGy} Gy / {plan.fractions} fx</div>
            <div className="font-mono text-[11px] text-emerald-500 mt-0.5">{plan.dosePerFxGy} Gy / phân liều</div>
          </div>
        </div>
      </div>

      {/* ==================== SECTION 2: PLAN TECHNICAL & GEOMETRY METADATA ==================== */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
          <div className="flex items-center gap-1.5 text-sm font-bold text-cyan-600 dark:text-cyan-400">
            <Cpu className="w-4 h-4" />
            <span>2. Thông số Kỹ thuật &amp; Hình học Kế hoạch (Plan Geometry &amp; Beams)</span>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {plan.complexity.beams.length} cung/trường • Tổng {plan.complexity.totalMu} MU • {plan.complexity.controlPoints} CP
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
            <div className="text-[10px] text-slate-400">Kỹ thuật &amp; Số cung/trường</div>
            <div className="font-semibold truncate mt-0.5">{plan.complexity.technique}</div>
            <div className="font-mono text-[11px] text-cyan-500 mt-0.5">{plan.complexity.beams.length} cung/beam • {plan.complexity.controlPoints} CP</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
            <div className="text-[10px] text-slate-400">Loại hạt, Năng lượng &amp; MU</div>
            <div className="font-semibold truncate mt-0.5">{plan.complexity.particleType ?? 'Photon (X-ray)'}</div>
            <div className="font-mono text-[11px] text-amber-500 mt-0.5">{plan.complexity.energy} • Tổng {plan.complexity.totalMu} MU</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
            <div className="text-[10px] text-slate-400">Thuật toán &amp; Lưới tính liều</div>
            <div className="font-semibold truncate mt-0.5">{plan.complexity.algorithm ?? 'Photon Monte Carlo'}</div>
            <div className="font-mono text-[11px] text-slate-400 truncate mt-0.5">Grid: {plan.complexity.doseGridMm ?? '2.0 mm'}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
            <div className="text-[10px] text-slate-400">Máy điều trị &amp; Thể tích chiếu</div>
            <div className="font-semibold truncate mt-0.5">{plan.complexity.machineName ?? 'Linear Accelerator'}</div>
            <div className="font-mono text-[11px] text-slate-400 truncate mt-0.5">
              TV: {primaryPtv?.structure.volumeCc ?? '-'} • PIV: {plan.pivCc} • V50%: {plan.v50RxCc} cm³
            </div>
          </div>
        </div>

        {/* Separated Plan Geometry & Beam Table */}
        {plan.complexity.beams.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Bảng Hình học Trường chiếu / Cung chiếu Chi tiết
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 dark:bg-obsidian-800/80 text-slate-500 dark:text-slate-400">
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-left">
                    <th className="py-2 px-3">ID</th>
                    <th className="py-2 px-3">Tên Beam / Cung</th>
                    <th className="py-2 px-3">Kỹ thuật</th>
                    <th className="py-2 px-3 text-right">Gantry Bắt đầu</th>
                    <th className="py-2 px-3 text-right">Gantry Kết thúc</th>
                    <th className="py-2 px-3 text-center">Hướng quay</th>
                    <th className="py-2 px-3 text-right">Collimator</th>
                    <th className="py-2 px-3 text-right">Góc bàn (Couch)</th>
                    <th className="py-2 px-3">Năng lượng</th>
                    <th className="py-2 px-3 text-right">MU</th>
                    <th className="py-2 px-3 text-right">CP</th>
                    <th className="py-2 px-3">Thuật toán</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                  {plan.complexity.beams.map((b, idx) => {
                    const cp0 = b.cpProfile[0];
                    const cpLast = b.cpProfile[b.cpProfile.length - 1];
                    const gStart = b.gantryStartDeg ?? cp0?.gantryDeg;
                    const gEnd = b.gantryEndDeg ?? cpLast?.gantryDeg;
                    const dir = b.gantryDirection ?? (b.beamName.includes('CCW') ? 'CCW' : b.beamName.includes('CW') ? 'CW' : 'STATIC');

                    return (
                      <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-obsidian-800/40">
                        <td className="py-2 px-3 font-mono font-semibold text-cyan-600 dark:text-cyan-400">
                          {b.beamId ?? `B${idx + 1}`}
                        </td>
                        <td className="py-2 px-3 font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
                          {b.beamName}
                        </td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {b.technique ?? plan.complexity.technique}
                        </td>
                        <td className="py-2 px-3 text-right font-mono">
                          {gStart !== undefined ? `${gStart}°` : '—'}
                        </td>
                        <td className="py-2 px-3 text-right font-mono">
                          {gEnd !== undefined ? `${gEnd}°` : '—'}
                        </td>
                        <td className="py-2 px-3 text-center">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                              dir === 'CW'
                                ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400'
                                : dir === 'CCW'
                                ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400'
                                : 'bg-slate-500/15 text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {dir}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-right font-mono">
                          {b.collimatorDeg !== undefined ? `${b.collimatorDeg}°` : '0°'}
                        </td>
                        <td className="py-2 px-3 text-right font-mono">
                          {b.couchDeg !== undefined ? `${b.couchDeg}°` : '0°'}
                        </td>
                        <td className="py-2 px-3 font-mono text-amber-600 dark:text-amber-400 whitespace-nowrap">
                          {b.energy ?? plan.complexity.energy}
                        </td>
                        <td className="py-2 px-3 text-right font-mono font-semibold">
                          {b.mu.toFixed(0)}
                        </td>
                        <td className="py-2 px-3 text-right font-mono text-slate-500 dark:text-slate-400">
                          {b.controlPoints}
                        </td>
                        <td className="py-2 px-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {plan.complexity.algorithm ?? 'TPS Dose Engine'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ==================== SECTION 2: DOSIMETRIC PLAN QUALITY INDICES (PTV) ==================== */}
      {primaryPtv && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <div className="flex items-center gap-1.5 text-sm font-bold text-cyan-600 dark:text-cyan-400">
              <Target className="w-4 h-4" />
              <span>3. Chỉ số Hình học &amp; Vật lý Kế hoạch (ICRU 83 / RTOG / Paddick — {primaryPtv.structure.name})</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              TV = {primaryPtv.structure.volumeCc} cm³ • PIV = {plan.pivCc} cm³ • Rê chuột vào (?) để xem công thức
            </span>
          </div>

          {/* Row 1: Coverage & TCP */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricTooltipCard
              label="D98% / D95%"
              value={`${primaryPtv.metrics.d98.toFixed(1)} / ${primaryPtv.metrics.d95.toFixed(1)} Gy`}
              subLabel="Liều tối thiểu cận dưới"
              tooltipTitle="D98% & D95% (Near-Minimum Dose)"
              tooltipFormula="D_{98\%},\; D_{95\%} \ge 95\% \cdot D_{\text{Rx}}"
              tooltipDesc="Liều nhận được bởi 98% và 95% thể tích bia PTV. Theo ICRU 83, D98% là liều gần tối thiểu (near-minimum) đánh giá vùng thiếu liều."
            />
            <MetricTooltipCard
              label="D50% / D2%"
              value={`${primaryPtv.metrics.d50.toFixed(1)} / ${primaryPtv.metrics.d2.toFixed(1)} Gy`}
              subLabel="Liều trung vị & điểm nóng"
              tooltipTitle="D50% & D2% (Median & Near-Max)"
              tooltipFormula="D_{2\%} \le 107\% \cdot D_{\text{Rx}}"
              tooltipDesc="D50% là liều trung vị dùng để kê toa/chuẩn hóa theo ICRU 83; D2% là liều gần tối đa (near-maximum) kiểm soát điểm nóng trong PTV."
            />
            <MetricTooltipCard
              label="V95% / V100%"
              value={`${primaryPtv.metrics.v95Pct.toFixed(1)}% / ${primaryPtv.metrics.v100Pct.toFixed(1)}%`}
              subLabel="Độ phủ thể tích bia"
              valueClassName="text-emerald-600 dark:text-emerald-400"
              tooltipTitle="V95% & V100% (Target Coverage)"
              tooltipFormula="V_{95\%} \ge 95\%,\; V_{100\%} \ge 90\text{--}95\%"
              tooltipDesc="Phần trăm thể tích PTV nhận ít nhất 95% và 100% liều chỉ định. Chuẩn IMRT/VMAT thường yêu cầu V95% ≥ 95%."
            />
            <MetricTooltipCard
              label="TCP Ước tính"
              value={`${primaryPtv.metrics.tcpOrNtcpPct.toFixed(1)}%`}
              subLabel={`TCD50 = ${primaryPtv.structure.td50OrTcd50} Gy`}
              valueClassName="text-emerald-600 dark:text-emerald-400 text-base"
              cardClassName="bg-emerald-500/10 border-emerald-500/30"
              tooltipTitle="Tumor Control Probability (TCP)"
              tooltipFormula="\text{TCP} = \frac{1}{1 + \left(\frac{\text{TCD}_{50}}{\text{gEUD}_{\text{EQD2}}}\right)^{4\gamma_{50}}}"
              tooltipDesc="Xác suất kiểm soát khối u tính từ liều đồng nhất tương đương sinh học (gEUD_EQD2)."
            />
          </div>

          {/* Row 2: Homogeneity Indices (HI) */}
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Chỉ số Đồng nhất Liều — Homogeneity Index (HI)
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <MetricTooltipCard
                label="HI (ICRU 83)"
                value={primaryPtv.metrics.hi.toFixed(3)}
                subLabel="Tối ưu → 0 (≤ 0.15)"
                valueClassName="text-cyan-600 dark:text-cyan-400"
                tooltipTitle="Homogeneity Index — ICRU 83"
                tooltipFormula="HI_{\text{ICRU83}} = \frac{D_{2\%} - D_{98\%}}{D_{50\%}}"
                tooltipDesc="Công thức chuẩn của ICRU Report 83 cho IMRT/VMAT. Giá trị = 0 biểu thị phân bố liều đồng nhất tuyệt đối trong PTV."
                tooltipDiagram={<HiDiagramSvg />}
              />
              <MetricTooltipCard
                label="HI (RTOG)"
                value={primaryPtv.metrics.hiRtog.toFixed(3)}
                subLabel="Chuẩn ≤ 1.07 (SBRT ≤ 1.3–2.0)"
                valueClassName="text-cyan-600 dark:text-cyan-400"
                tooltipTitle="Homogeneity Index — RTOG"
                tooltipFormula="HI_{\text{RTOG}} = \frac{D_{\max}}{D_{\text{Rx}}}"
                tooltipDesc="Tỷ số giữa liều tối đa (Imax) và liều kê toa (RI). Theo RTOG: ≤ 2.0 chấp nhận cho SRS/SBRT; ≤ 1.07–1.10 cho IMRT chuẩn."
                tooltipDiagram={<HiDiagramSvg />}
              />
              <MetricTooltipCard
                label="HI (D5% / D95%)"
                value={primaryPtv.metrics.hiD5D95.toFixed(3)}
                subLabel="Tối ưu → 1.0 (≤ 1.10)"
                valueClassName="text-cyan-600 dark:text-cyan-400"
                tooltipTitle="Homogeneity Index (D5 / D95)"
                tooltipFormula="HI_{5/95} = \frac{D_{5\%}}{D_{95\%}}"
                tooltipDesc="Tỷ số giữa liều tại 5% thể tích (điểm nóng) và 95% thể tích (độ phủ). Giá trị càng gần 1.0 kế hoạch càng đồng nhất."
                tooltipDiagram={<HiDiagramSvg />}
              />
              <MetricTooltipCard
                label="HI (D2% / D98%)"
                value={primaryPtv.metrics.hiD2D98.toFixed(3)}
                subLabel="Tối ưu → 1.0"
                valueClassName="text-cyan-600 dark:text-cyan-400"
                tooltipTitle="Homogeneity Index (D2 / D98)"
                tooltipFormula="HI_{2/98} = \frac{D_{2\%}}{D_{98\%}}"
                tooltipDesc="Tỷ số liều gần tối đa (D2%) trên liều gần tối thiểu (D98%). Nhạy với cả vùng quá liều lẫn thiếu liều ở rìa PTV."
                tooltipDiagram={<HiDiagramSvg />}
              />
            </div>
          </div>

          {/* Row 3: Conformity Indices (CI) */}
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              Chỉ số Phù hợp — Conformity Index (CI)
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <MetricTooltipCard
                label="CI (Paddick / CN)"
                value={primaryPtv.metrics.ciPaddick.toFixed(3)}
                subLabel="Tối ưu → 1.0 (≥ 0.80)"
                valueClassName="text-purple-600 dark:text-purple-400"
                tooltipTitle="Paddick CI / van't Riet CN"
                tooltipFormula="CI_{\text{Paddick}} = \frac{(TV_{\text{PIV}})^2}{TV \times PIV}"
                tooltipDesc="Chuẩn vàng đánh giá cả độ phủ bia lẫn mức độ bảo vệ mô lành (khắc phục nhược điểm dương tính giả của RTOG CI). Tối ưu = 1.0."
                tooltipDiagram={<CiDiagramSvg />}
              />
              <MetricTooltipCard
                label="CI (RTOG PITV)"
                value={primaryPtv.metrics.ciRtog.toFixed(3)}
                subLabel="RTOG: 1.0 – 2.0 (Tối ưu ~1.0)"
                valueClassName="text-purple-600 dark:text-purple-400"
                tooltipTitle="RTOG Conformity Index (PITV)"
                tooltipFormula="CI_{\text{RTOG}} = \frac{PIV}{TV}"
                tooltipDesc="Tỷ số thể tích nhận liều kê toa (PIV) trên thể tích PTV (TV). Chuẩn RTOG: 1.0–2.0 (chấp nhận 0.9–2.5), nhưng không xét vị trí lệch tâm."
                tooltipDiagram={<CiDiagramSvg />}
              />
              <MetricTooltipCard
                label="CI (Lomax / HTCI)"
                value={primaryPtv.metrics.ciLomax.toFixed(3)}
                subLabel="Tối ưu → 1.0"
                valueClassName="text-purple-600 dark:text-purple-400"
                tooltipTitle="Lomax & Scheib Healthy Tissue CI"
                tooltipFormula="HTCI = \frac{TV_{\text{PIV}}}{PIV}"
                tooltipDesc="Tỷ lệ phần thể tích bia được phủ (TV_PIV) trên tổng thể tích nhận liều kê toa (PIV). Phản ánh mức độ tràn liều ra mô lành."
                tooltipDiagram={<CiDiagramSvg />}
              />
              <MetricTooltipCard
                label="Coverage Ratio (RCI)"
                value={primaryPtv.metrics.ciCoverage.toFixed(3)}
                subLabel="Tối ưu → 1.0 (≥ 0.95)"
                valueClassName="text-purple-600 dark:text-purple-400"
                tooltipTitle="Target Coverage Ratio (TV_PIV / TV)"
                tooltipFormula="RCI = \frac{TV_{\text{PIV}}}{TV}"
                tooltipDesc="Phần trăm thể tích PTV thực sự nằm trong vùng đồng mức liều kê toa (tương đương V100% / 100). Tối ưu = 1.0."
                tooltipDiagram={<CiDiagramSvg />}
              />
            </div>
          </div>

          {/* Row 4: Gradient Index (GI) — Always shown with clinical applicability note */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Chỉ số Dốc liều — Gradient Index (GI)
              </div>
              <span
                className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                  isSbrtPlan
                    ? 'bg-amber-500/15 border-amber-500/30 text-amber-600 dark:text-amber-400'
                    : 'bg-slate-100 dark:bg-obsidian-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                }`}
              >
                {isSbrtPlan
                  ? 'Áp dụng đánh giá chuẩn (SRS / SBRT)'
                  : 'Chỉ số tham khảo (Phác đồ thường quy)'}
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 items-stretch">
              <MetricTooltipCard
                label="Paddick Gradient Index (GI)"
                value={primaryPtv.metrics.gi.toFixed(2)}
                subLabel={
                  isSbrtPlan
                    ? 'SRS/SBRT: Tối ưu < 3.0 (Chấp nhận < 4.5)'
                    : 'Tham khảo (< 3.0 là dốc liều rất gắt)'
                }
                valueClassName="text-amber-600 dark:text-amber-400"
                cardClassName={
                  isSbrtPlan
                    ? 'bg-amber-500/5 border-amber-500/25'
                    : 'bg-slate-50 dark:bg-obsidian-800/70 border-slate-200/70 dark:border-slate-700/60'
                }
                tooltipTitle="Paddick Gradient Index (GI)"
                tooltipFormula="GI = \frac{V_{50\%\text{Rx}}}{V_{100\%\text{Rx}}}"
                tooltipDesc="Đánh giá tốc độ rơi liều từ đồng mức 100% xuống 50% ra mô lành xung quanh. GI càng nhỏ (lý tưởng < 3.0) độ dốc liều càng sắc nét."
                tooltipDiagram={<GiDiagramSvg />}
              />
              <div className="lg:col-span-3 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 flex items-center text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <div>
                  <strong className="text-amber-600 dark:text-amber-400">
                    Khi nào cần đánh giá chỉ số GI?
                  </strong>{' '}
                  Chỉ số <strong>GI</strong> được dùng để đánh giá bắt buộc trong các kế hoạch xạ trị lập thể{' '}
                  <strong>SRS / SBRT</strong> (liều cao ≥ 5 Gy/fx, bia nhỏ, cần độ rơi liều thật nhanh để bảo vệ mô lành sát bia như tụy, phổi, tủy sống theo chuẩn RTOG 0813 / 0915). Đối với xạ trị{' '}
                  <strong>thường quy ({plan.dosePerFxGy} Gy/fx)</strong> hoặc ca hạch lớn/SIB, GI chỉ mang tính <em>tham khảo</em> độ lan liều 50% Rx và không dùng để loại trừ kế hoạch.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SECTION 4: CLINICAL DOSE-VOLUME CONSTRAINTS QA ==================== */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        {(() => {
          const allCriteria = evaluatedList.flatMap(({ structure, metrics }) =>
            evaluateStructureCriteria(structure, metrics, plan)
          );
          const passCnt = allCriteria.filter((c) => c.status === 'PASS').length;
          const warnCnt = allCriteria.filter((c) => c.status === 'WARNING').length;
          const failCnt = allCriteria.filter((c) => c.status === 'FAIL').length;

          return (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-1.5 text-sm font-bold text-slate-800 dark:text-slate-100">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>4. Đánh giá Tuân thủ Ràng buộc Liều Lâm sàng (Dose-Volume Constraints &amp; QUANTEC/RTOG QA)</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300">
                  Tổng {allCriteria.length} tiêu chí
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">
                  PASS: {passCnt}
                </span>
                {warnCnt > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold">
                    WARNING: {warnCnt}
                  </span>
                )}
                {failCnt > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 font-bold">
                    FAIL: {failCnt}
                  </span>
                )}
              </div>
            </div>
          );
        })()}

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 dark:bg-obsidian-800/80 text-slate-500 dark:text-slate-400">
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="py-2.5 px-3 text-left">Cấu trúc &amp; Vai trò</th>
                <th className="py-2.5 px-2 text-right">Thể tích (cm³)</th>
                <th className="py-2.5 px-2 text-right">Dmean (Phys)</th>
                <th className="py-2.5 px-2 text-right">Dmax (Phys)</th>
                <th className="py-2.5 px-3 text-left">Tiêu chí Liều / Chỉ số Kế hoạch</th>
                <th className="py-2.5 px-2 text-right">Mục tiêu / Ngưỡng</th>
                <th className="py-2.5 px-2 text-right">Thực tế Đạt được</th>
                <th className="py-2.5 px-2 text-right">Biên độ (Δ)</th>
                <th className="py-2.5 px-2 text-center">Kết quả</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {evaluatedList.map(({ structure, metrics }) => {
                const criteria = evaluateStructureCriteria(structure, metrics, plan);
                const isSelected = structure.id === activeItem?.structure.id;
                const isPtv = structure.role === 'PTV';

                return criteria.map((item, cIdx) => (
                  <tr
                    key={`${structure.id}-${cIdx}`}
                    onClick={() => setSelectedStructId(structure.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-cyan-500/10'
                        : 'hover:bg-slate-50 dark:hover:bg-obsidian-800/40'
                    }`}
                  >
                    {cIdx === 0 && (
                      <>
                        <td
                          rowSpan={criteria.length}
                          className="py-2.5 px-3 align-top border-r border-slate-200/70 dark:border-slate-800/70"
                        >
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`inline-block w-2 h-2 rounded-full ${
                                isPtv
                                  ? 'bg-cyan-500'
                                  : structure.role === 'OAR_SERIAL'
                                  ? 'bg-rose-500'
                                  : 'bg-emerald-500'
                              }`}
                            />
                            <span className="font-bold text-slate-800 dark:text-slate-100">
                              {structure.name}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5">
                            {isPtv
                              ? 'Bia điều trị (PTV)'
                              : structure.role === 'OAR_SERIAL'
                              ? 'OAR Nối tiếp (Serial)'
                              : 'OAR Song song (Parallel)'}{' '}
                            • α/β = {structure.alphaBeta} Gy
                          </div>
                          {structure.constraintLabel && (
                            <div className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400 mt-1">
                              {structure.constraintLabel}
                            </div>
                          )}
                        </td>
                        <td
                          rowSpan={criteria.length}
                          className="py-2.5 px-2 text-right font-mono align-top text-slate-600 dark:text-slate-300 border-r border-slate-200/70 dark:border-slate-800/70"
                        >
                          {structure.volumeCc.toFixed(1)}
                        </td>
                        <td
                          rowSpan={criteria.length}
                          className="py-2.5 px-2 text-right font-mono align-top border-r border-slate-200/70 dark:border-slate-800/70"
                        >
                          {metrics.dMean.toFixed(1)} Gy
                        </td>
                        <td
                          rowSpan={criteria.length}
                          className="py-2.5 px-2 text-right font-mono align-top border-r border-slate-200/70 dark:border-slate-800/70 text-slate-600 dark:text-slate-300"
                        >
                          {metrics.dMax.toFixed(1)} Gy
                        </td>
                      </>
                    )}
                    <td className="py-2 px-3 font-medium text-slate-700 dark:text-slate-200 relative">
                      {(() => {
                        const rowKey = `${structure.id}-${cIdx}`;
                        const isOpen = openCriterionKey === rowKey;
                        return (
                          <div className="inline-flex items-center gap-1.5">
                            <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">
                              {item.symbol}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenCriterionKey(isOpen ? null : rowKey);
                              }}
                              aria-label={`Giải thích ${item.symbol}`}
                              className={`p-0.5 rounded transition-colors ${
                                isOpen
                                  ? 'text-cyan-500 bg-cyan-500/15'
                                  : 'text-slate-400 hover:text-cyan-500'
                              }`}
                            >
                              <HelpCircle className="w-4 h-4" />
                            </button>
                            {isOpen && (
                              <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute left-3 top-9 z-40 w-80 sm:w-96 max-w-[90vw] p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-obsidian-900 shadow-2xl text-left"
                              >
                                <div className="flex items-start justify-between gap-2 mb-2">
                                  <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400">
                                    {item.symbol} — {item.title}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => setOpenCriterionKey(null)}
                                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-bold px-1.5 py-0.5 rounded"
                                    aria-label="Đóng giải thích"
                                  >
                                    ✕
                                  </button>
                                </div>
                                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-obsidian-800 text-slate-800 dark:text-slate-100 mb-2.5 overflow-x-auto">
                                  <MathFormula tex={item.formula} className="text-xs sm:text-sm" />
                                </div>
                                <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                  {item.description}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-slate-500 dark:text-slate-400">
                      {item.targetLabel}
                    </td>
                    <td className="py-2 px-2 text-right font-mono font-bold text-slate-800 dark:text-slate-100">
                      {item.actualLabel}
                    </td>
                    <td
                      className={`py-2 px-2 text-right font-mono text-[11px] ${
                        item.status === 'FAIL'
                          ? 'text-rose-500 font-semibold'
                          : item.status === 'WARNING'
                          ? 'text-amber-500 font-semibold'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {item.marginLabel}
                    </td>
                    <td className="py-2 px-2 text-center">
                      {item.status === 'PASS' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">
                          <CheckCircle2 className="w-3 h-3" /> PASS
                        </span>
                      )}
                      {item.status === 'WARNING' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold text-[10px]">
                          <AlertTriangle className="w-3 h-3" /> WARNING
                        </span>
                      )}
                      {item.status === 'FAIL' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 font-bold text-[10px]">
                          <XCircle className="w-3 h-3" /> FAIL
                        </span>
                      )}
                    </td>
                  </tr>
                ));
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ==================== SECTION 4: PLAN COMPLEXITY & MODULATION METRICS ==================== */}
      <div className="rounded-2xl border border-indigo-500/35 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-indigo-600 dark:text-indigo-400">
              <Cpu className="w-4 h-4" />
              <span>5. Đánh giá Độ phức tạp Kế hoạch Chuyên sâu (Plan Complexity &amp; Modulation Metrics)</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Phân tích chuỗi ControlPointSequence (McNiven MCS/LSV/AAV, Younge Edge Metric, SAS đa ngưỡng &amp; Động học MLC) • Rê chuột vào (?) để xem công thức
            </p>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300">
            Tổng MU: <strong>{plan.complexity.totalMu}</strong> • Control Points: <strong>{plan.complexity.controlPoints}</strong>
          </span>
        </div>

        {/* Patient-Specific QA Risk Predictor Banner */}
        <div
          className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
            plan.complexity.qaRisk.riskLevel === 'CAO'
              ? 'bg-rose-500/10 border-rose-500/40 text-rose-800 dark:text-rose-200'
              : plan.complexity.qaRisk.riskLevel === 'TRUNG BÌNH'
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-800 dark:text-amber-200'
              : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
          }`}
        >
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider">
              Bộ dự báo Rủi ro QA (Patient-Specific QA Risk Predictor)
            </div>
            <div className="text-sm font-bold">
              Dự báo tỷ lệ đạt Gamma (3%/2mm): <span className="font-mono text-base">≥ {plan.complexity.qaRisk.predictedGammaPct}%</span> — Rủi ro trượt QA:{' '}
              <span className="underline">{plan.complexity.qaRisk.riskLevel}</span>
            </div>
            {plan.complexity.qaRisk.alerts.length > 0 ? (
              <ul className="text-xs space-y-0.5 list-disc list-inside opacity-90">
                {plan.complexity.qaRisk.alerts.map((al, i) => (
                  <li key={i}>{al}</li>
                ))}
              </ul>
            ) : (
              <div className="text-xs opacity-90">✓ Tất cả chỉ số điều biến và khe lá MLC đều nằm trong giới hạn an toàn lâm sàng.</div>
            )}
          </div>
          <div className="shrink-0 text-center px-4 py-2 rounded-xl bg-white/60 dark:bg-obsidian-950/60 border border-current/20">
            <div className="text-[10px] uppercase font-semibold opacity-80">Điểm Độ phức tạp</div>
            <div className="font-mono text-2xl font-bold">{plan.complexity.qaRisk.compositeScore}<span className="text-xs font-normal">/100</span></div>
          </div>
        </div>

        {/* Group A: Overall Modulation Complexity */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Nhóm A: Chỉ số Điều biến Tổng hợp (McNiven et al. &amp; Webb / Park)
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricTooltipCard
              label="MCS (McNiven)"
              value={plan.complexity.mcs.toFixed(3)}
              subLabel="VMAT chuẩn: 0.25–0.45 (Cảnh báo <0.20)"
              valueClassName={plan.complexity.mcs < 0.2 ? 'text-rose-500' : plan.complexity.mcs < 0.28 ? 'text-amber-500' : 'text-emerald-500'}
              tooltipTitle="Modulation Complexity Score (MCS)"
              tooltipFormula="MCS = \sum_{i=1}^{I-1} \left[\frac{AAV_i + AAV_{i+1}}{2} \cdot \frac{LSV_i + LSV_{i+1}}{2} \cdot \frac{MU_{i,i+1}}{MU_{\text{beam}}}\right]"
              tooltipDiagram={<McsDiagramSvg />}
              tooltipDesc="Định nghĩa: Chỉ số tổng hợp từ 0 đến 1 đánh giá mức độ điều biến của cung VMAT/IMRT bằng cách kết hợp độ mở khe lá (AAV) và độ thẳng hàng dãy lá (LSV) có trọng số MU. Giá trị càng gần 1.0 kế hoạch càng ít điều biến; VMAT thông thường nằm trong 0.25–0.45; dưới 0.20 cảnh báo điều biến quá gắt dễ rớt QA."
              tooltipRefLabel="McNiven et al., Med. Phys. 2010"
              tooltipRefUrl="https://doi.org/10.1118/1.3298014"
            />
            <MetricTooltipCard
              label="LSV (Leaf Sequence Var.)"
              value={plan.complexity.lsv.toFixed(3)}
              subLabel="Độ biến thiên vị trí lá liền kề"
              valueClassName="text-cyan-600 dark:text-cyan-400"
              tooltipTitle="Leaf Sequence Variability (LSV)"
              tooltipFormula="LSV_{cp} = \frac{\sum (pos_{\max} - |pos_j - pos_{j+1}|)}{(N-1)\cdot pos_{\max}}"
              tooltipDiagram={<LsvDiagramSvg />}
              tooltipDesc="Định nghĩa: Đo lường mức độ đồng đều (không răng cưa) giữa các lá MLC liền kề trên cùng một dãy lá (Bank A & Bank B) tại mỗi Control Point. LSV tiến tới 1.0 khi các lá xếp thẳng hàng; giảm mạnh khi xuất hiện các khe lá thụt thò phức tạp."
              tooltipRefLabel="McNiven et al., Med. Phys. 2010"
              tooltipRefUrl="https://doi.org/10.1118/1.3298014"
            />
            <MetricTooltipCard
              label="AAV (Aperture Area Var.)"
              value={plan.complexity.aav.toFixed(3)}
              subLabel="Biến thiên diện tích mở cặp lá"
              valueClassName="text-cyan-600 dark:text-cyan-400"
              tooltipTitle="Aperture Area Variability (AAV)"
              tooltipFormula="AAV_{cp} = \frac{\sum_j (pos_{B,j} - pos_{A,j})}{\sum_j (\max pos_{B,j} - \min pos_{A,j})}"
              tooltipDiagram={<AavDiagramSvg />}
              tooltipDesc="Định nghĩa: Tỷ số giữa tổng độ mở của các cặp lá MLC tại Control Point đang xét so với độ mở cực đại của từng cặp lá đó trên toàn bộ cung chiếu/trường chiếu. AAV nhỏ phản ánh trường chiếu bị bóp hẹp nhiều so với kích thước bia."
              tooltipRefLabel="McNiven et al., Med. Phys. 2010"
              tooltipRefUrl="https://doi.org/10.1118/1.3298014"
            />
            <MetricTooltipCard
              label="MI (Modulation Index)"
              value={plan.complexity.mi.toFixed(3)}
              subLabel="Biến thiên cường độ & tốc độ lá"
              valueClassName="text-purple-600 dark:text-purple-400"
              tooltipTitle="Modulation Index (Webb / Park)"
              tooltipFormula="MI = \text{Mean}\left(\Delta x_{\text{leaf}},\, \Delta MU\right)"
              tooltipDiagram={<MiDiagramSvg />}
              tooltipDesc="Định nghĩa: Chỉ số đo mức độ thay đổi đồng thời giữa bước nhảy vị trí lá MLC (Δx) và biến thiên trọng số MU giữa các Control Point liên tiếp. MI càng cao cho thấy máy gia tốc phải thay đổi tốc độ lá và suất liều liên tục, tăng sai số đồng bộ."
              tooltipRefLabel="Park et al., Med. Phys. 2014 / Webb 2003"
              tooltipRefUrl="https://doi.org/10.1118/1.4881316"
            />
          </div>
        </div>

        {/* Group B: Aperture & Edge Metrics */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Nhóm B: Hình học Khe lá &amp; Rò rỉ Bức xạ (Aperture &amp; Edge Metrics)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <MetricTooltipCard
              label="SAS (< 2 mm)"
              value={`${plan.complexity.sas2Pct}%`}
              subLabel="Ngưỡng đạt < 5%"
              valueClassName={plan.complexity.sas2Pct > 5 ? 'text-rose-500' : 'text-emerald-500'}
              tooltipTitle="Small Aperture Score (< 2 mm)"
              tooltipFormula="SAS_{2\text{mm}} = \frac{\sum MU \cdot (\%\,\text{pairs} < 2\text{ mm})}{MU_{\text{total}}}"
              tooltipDiagram={<SasDiagramSvg />}
              tooltipDesc="Định nghĩa: Tỷ lệ phần trăm các cặp lá MLC mở có khoảng hở < 2 mm (tính có trọng số MU). Khi vượt > 5%, chùm tia hẹp chịu ảnh hưởng nặng của hiệu ứng mất cân bằng điện tử thứ cấp, sai số mô hình đầu lá tròn (DLG) và hiệu ứng trung bình thể tích đầu dò."
              tooltipRefLabel="Crowe et al., JACMP 2014 / AAPM TG-218"
              tooltipRefUrl="https://doi.org/10.1120/jacmp.v15i2.4567"
            />
            <MetricTooltipCard
              label="SAS (< 5 mm)"
              value={`${plan.complexity.sas5Pct}%`}
              subLabel="Ngưỡng đạt < 15%"
              valueClassName={plan.complexity.sas5Pct > 15 ? 'text-rose-500' : plan.complexity.sas5Pct > 10 ? 'text-amber-500' : 'text-emerald-500'}
              tooltipTitle="Small Aperture Score (< 5 mm)"
              tooltipFormula="SAS_{5\text{mm}} = \frac{\sum MU \cdot (\%\,\text{pairs} < 5\text{ mm})}{MU_{\text{total}}}"
              tooltipDiagram={<SasDiagramSvg />}
              tooltipDesc="Định nghĩa: Tỷ lệ cặp lá mở hẹp < 5 mm có trọng số MU. Đây là mốc cảnh báo điều biến gắt; nên giữ < 15% để đảm bảo độ chính xác tính liều của thuật toán TPS và tỷ lệ đạt QA Gamma."
              tooltipRefLabel="Crowe et al., JACMP 2014"
              tooltipRefUrl="https://doi.org/10.1120/jacmp.v15i2.4567"
            />
            <MetricTooltipCard
              label="SAS (< 10 mm)"
              value={`${plan.complexity.sas10Pct}%`}
              subLabel="Ngưỡng đạt < 35%"
              valueClassName={plan.complexity.sas10Pct > 35 ? 'text-amber-500' : 'text-emerald-500'}
              tooltipTitle="Small Aperture Score (< 10 mm)"
              tooltipFormula="SAS_{10\text{mm}} = \frac{\sum MU \cdot (\%\,\text{pairs} < 10\text{ mm})}{MU_{\text{total}}}"
              tooltipDiagram={<SasDiagramSvg />}
              tooltipDesc="Định nghĩa: Đánh giá mức độ chia nhỏ trường chiếu tổng thể (< 10 mm). Khi vượt > 35%, kế hoạch có quá nhiều khe hẹp kéo dài, làm tăng rò rỉ bức xạ qua lá MLC và kéo dài thời gian phát tia."
              tooltipRefLabel="Crowe et al., JACMP 2014"
              tooltipRefUrl="https://doi.org/10.1120/jacmp.v15i2.4567"
            />
            <MetricTooltipCard
              label="Edge Metric (EM)"
              value={`${plan.complexity.edgeMetricMmInv.toFixed(3)} mm⁻¹`}
              subLabel="Cạnh MLC / Diện tích (< 0.22)"
              valueClassName={plan.complexity.edgeMetricMmInv > 0.22 ? 'text-rose-500' : 'text-cyan-600 dark:text-cyan-400'}
              tooltipTitle="Edge Metric (Younge et al.)"
              tooltipFormula="EM = \sum_i \frac{w_i \cdot (C_1 \cdot y_{\text{leaf}} + C_2 \cdot x_{\text{end}})}{A_i}"
              tooltipDiagram={<EdgeMetricDiagramSvg />}
              tooltipDesc="Định nghĩa: Tỷ lệ giữa tổng chiều dài cạnh bên (y_leaf) và đầu lá (x_end) của các lá MLC đang mở trên diện tích trường mở (mm⁻¹), có trọng số MU. EM cao phản ánh nhiều đường viền răng cưa, làm tăng rò rỉ khe lá và sai số hiệu ứng đầu lá tròn."
              tooltipRefLabel="Younge et al., JACMP 2012"
              tooltipRefUrl="https://doi.org/10.1120/jacmp.v13i6.3958"
            />
            <MetricTooltipCard
              label="PA Ratio & Mean Area"
              value={`${plan.complexity.paRatioMmInv.toFixed(3)} mm⁻¹`}
              subLabel={`Area TB: ${plan.complexity.meanFieldAreaCm2} cm²`}
              valueClassName="text-cyan-600 dark:text-cyan-400"
              tooltipTitle="Perimeter-to-Area Ratio & Mean Field Area"
              tooltipFormula="PA = \frac{\text{Perimeter}}{\text{Area}},\; \bar{A} = \sum w_i A_i"
              tooltipDiagram={<PaRatioDiagramSvg />}
              tooltipDesc="Định nghĩa: Tỷ số Chu vi trên Diện tích (mm⁻¹) và diện tích trường mở trung bình có trọng số MU (cm²). Nếu cùng một diện tích nhưng bị phân mảnh thành nhiều đảo nhỏ, PA Ratio sẽ tăng vọt."
              tooltipRefLabel="Younge et al., JACMP 2012"
              tooltipRefUrl="https://doi.org/10.1120/jacmp.v13i6.3958"
            />
          </div>
        </div>

        {/* Group C: Machine Delivery & Leaf Motion */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Nhóm C: Động học Máy gia tốc (Machine Delivery &amp; Leaf Motion)
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricTooltipCard
              label="Leaf Travel (LT)"
              value={`${plan.complexity.leafTravelMm} mm`}
              subLabel={`Khe MLC TB: ${plan.complexity.meanMlcGapMm} mm`}
              valueClassName="text-amber-600 dark:text-amber-400"
              tooltipTitle="Mean Leaf Travel (LT)"
              tooltipFormula="LT = \sum_{i=1}^{I-1} |\Delta x_{\text{leaf},\,i}|"
              tooltipDiagram={<LeafTravelDiagramSvg />}
              tooltipDesc="Định nghĩa: Tổng quãng đường dịch chuyển tích lũy trung bình (mm) của các lá MLC hoạt động xuyên suốt các Control Point. LT quá lớn làm tăng hao mòn cơ khí và sai số vị trí lá động (Dynamic Leaf Accuracy)."
              tooltipRefLabel="Masi et al., Med. Phys. 2013"
              tooltipRefUrl="https://doi.org/10.1118/1.4810969"
            />
            <MetricTooltipCard
              label="Tốc độ lá TB"
              value={`${plan.complexity.meanLeafSpeedMmPerDeg} mm/°`}
              subLabel="Biến thiên theo góc Gantry"
              valueClassName="text-amber-600 dark:text-amber-400"
              tooltipTitle="Mean Leaf Speed per Gantry Degree"
              tooltipFormula="v_{\text{leaf}} = \frac{LT}{\Delta \theta_{\text{gantry}}}\;(\text{mm/deg})"
              tooltipDiagram={<LeafTravelDiagramSvg />}
              tooltipDesc="Định nghĩa: Tốc độ dịch chuyển trung bình của lá MLC trên mỗi độ quay Gantry (mm/deg). Nếu tốc độ yêu cầu vượt giới hạn vật lý của đầu máy (thường 25–35 mm/s), máy phải giảm tốc Gantry đột ngột gây sai số liều."
              tooltipRefLabel="Masi et al., Med. Phys. 2013"
              tooltipRefUrl="https://doi.org/10.1118/1.4810969"
            />
            <MetricTooltipCard
              label="Gantry & Dose Rate Mod"
              value={`${plan.complexity.gantrySpeedVarPct}% / ${plan.complexity.doseRateModPct}%`}
              subLabel="CV Tốc độ Gantry / Suất liều"
              valueClassName="text-amber-600 dark:text-amber-400"
              tooltipTitle="Gantry Speed & Dose Rate Modulation"
              tooltipFormula="CV = \frac{\sigma}{\mu} \times 100\%"
              tooltipDiagram={<GantryDoseRateDiagramSvg />}
              tooltipDesc="Định nghĩa: Hệ số biến thiên (Coefficient of Variation, CV%) của tốc độ quay Gantry và suất liều (MU/min) giữa các Control Point trong cung VMAT. Biến thiên quá mạnh phản ánh cung VMAT bị giật cục để bù trừ cho điều biến MLC."
              tooltipRefLabel="Chiavassa et al., Phys. Med. 2019"
              tooltipRefUrl="https://doi.org/10.1016/j.ejmp.2019.04.017"
            />
            <MetricTooltipCard
              label="MU Factor (MU / cGy)"
              value={`${muPerCgy.toFixed(2)} MU/cGy`}
              subLabel={isSbrtPlan ? 'SBRT chuẩn: 2.5–4.5' : 'Chuẩn: 2.0–3.5 MU/cGy'}
              valueClassName={muPerCgy > (isSbrtPlan ? 4.5 : 3.5) ? 'text-rose-500' : 'text-emerald-500'}
              tooltipTitle="MU Factor (Monitor Units per cGy)"
              tooltipFormula="\text{MU Factor} = \frac{MU_{\text{total}}}{d_{\text{fx}}\;(\text{cGy})}"
              tooltipDiagram={<MuFactorDiagramSvg />}
              tooltipDesc="Định nghĩa: Tỷ số giữa tổng số Monitor Unit phát ra và liều kê toa mỗi phân liều (cGy). Phân liều chuẩn thường 2.0–3.5 MU/cGy; SBRT 2.5–4.5 MU/cGy. MU Factor quá cao làm tăng liều tán xạ rò rỉ toàn thân và nguy cơ ung thư thứ phát."
              tooltipRefLabel="AAPM TG-119 / Chiavassa et al. 2019"
              tooltipRefUrl="https://doi.org/10.1016/j.ejmp.2019.04.017"
            />
          </div>
        </div>

        {/* Per-Arc / Per-Beam Breakdown Table + Control Point Profile Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
          <div className="lg:col-span-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="bg-slate-100/80 dark:bg-obsidian-800/80 px-3 py-2 text-xs font-bold border-b border-slate-200 dark:border-slate-700">
              Phân rã theo từng Cung VMAT / Trường chiếu (Nhấn để xem biểu đồ)
            </div>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                  <th className="py-2 px-2.5 text-left">Cung / Trường</th>
                  <th className="py-2 px-1.5 text-right">CP</th>
                  <th className="py-2 px-1.5 text-right">MU</th>
                  <th className="py-2 px-1.5 text-right">MCS</th>
                  <th className="py-2 px-1.5 text-right">SAS&lt;5</th>
                  <th className="py-2 px-1.5 text-right">EM</th>
                  <th className="py-2 px-1.5 text-right">LT (mm)</th>
                  <th className="py-2 px-2 text-center">Đánh giá</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {plan.complexity.beams.map((b, idx) => (
                  <tr
                    key={b.beamName}
                    onClick={() => setSelectedBeamIdx(idx)}
                    className={`cursor-pointer transition-colors ${
                      idx === selectedBeamIdx
                        ? 'bg-indigo-500/10 font-semibold'
                        : 'hover:bg-slate-50 dark:hover:bg-obsidian-800/50'
                    }`}
                  >
                    <td className="py-2 px-2.5">{b.beamName}</td>
                    <td className="py-2 px-1.5 text-right font-mono">{b.controlPoints}</td>
                    <td className="py-2 px-1.5 text-right font-mono">{b.mu}</td>
                    <td className="py-2 px-1.5 text-right font-mono text-cyan-600 dark:text-cyan-400">{b.mcs.toFixed(3)}</td>
                    <td className="py-2 px-1.5 text-right font-mono">{b.sas5Pct}%</td>
                    <td className="py-2 px-1.5 text-right font-mono">{b.edgeMetricMmInv.toFixed(3)}</td>
                    <td className="py-2 px-1.5 text-right font-mono">{b.leafTravelMm}</td>
                    <td className="py-2 px-2 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          b.status === 'OPTIMAL'
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : b.status === 'MODERATE'
                            ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                            : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {b.status === 'OPTIMAL' ? 'Tốt' : b.status === 'MODERATE' ? 'TB' : 'Cao'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <div className="text-xs font-bold mb-1">
              Biểu đồ Biến thiên Độ phức tạp theo Control Point — {activeBeam?.beamName ?? 'Plan'}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-2">
              Nhận diện đoạn cung Gantry có diện tích mở bị bóp hẹp hoặc trọng số ΔMU tăng đột biến
            </p>
            <div className="h-64">
              <ChartCanvas config={cpChartConfig} />
            </div>
          </div>
        </div>
      </div>

      {/* ==================== SECTION 5: RADIOBIOLOGICAL DVH EVALUATION ==================== */}
      {activeItem && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Structure Selector & Bio Parameters */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-cyan-600 dark:text-cyan-400 border-b border-slate-200 dark:border-slate-800 pb-2">
                6. Đánh giá Sinh học trên DVH (EQD2-DVH)
              </h3>

              <div>
                <label className="block text-xs font-semibold mb-1.5">Chọn Cấu trúc (PTV / OAR) để khảo sát</label>
                <select
                  value={activeItem.structure.id}
                  onChange={(e) => setSelectedStructId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-2 text-xs font-semibold"
                >
                  {evaluatedList.map(({ structure }) => (
                    <option key={structure.id} value={structure.id}>
                      {structure.name} ({structure.role === 'PTV' ? 'Khối u' : 'OAR'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-medium mb-1">
                    Tỷ số <MathFormula tex="\alpha/\beta" /> (Gy)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="25"
                    value={activeItem.structure.alphaBeta}
                    onChange={(e) => {
                      const val = Math.max(0.5, parseFloat(e.target.value) || 3);
                      setBioOverrides((prev) => ({
                        ...prev,
                        [activeItem.structure.id]: {
                          alphaBeta: val,
                          eudA: activeItem.structure.eudA,
                        },
                      }));
                    }}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-1.5 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">
                    Tham số gEUD <MathFormula tex="a" />
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={activeItem.structure.eudA}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value) || 1;
                      setBioOverrides((prev) => ({
                        ...prev,
                        [activeItem.structure.id]: {
                          alphaBeta: activeItem.structure.alphaBeta,
                          eudA: val === 0 ? 1 : val,
                        },
                      }));
                    }}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-1.5 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70">
                  <div className="text-[11px] text-slate-400">gEUD Vật lý</div>
                  <div className="font-mono font-bold text-base text-cyan-600 dark:text-cyan-400">
                    {activeItem.metrics.geudPhysical.toFixed(1)} Gy
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25">
                  <div className="text-[11px] text-rose-600 dark:text-rose-300">gEUD Sinh học (EQD2)</div>
                  <div className="font-mono font-bold text-base text-rose-600 dark:text-rose-400">
                    {activeItem.metrics.geudEqd2.toFixed(1)} Gy
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold">
                    {activeItem.structure.role === 'PTV'
                      ? 'TCP (Kiểm soát Khối u)'
                      : 'NTCP (Biến chứng LKB)'}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {activeItem.structure.role === 'PTV'
                      ? `TCD50 = ${activeItem.structure.td50OrTcd50} Gy, γ50 = ${activeItem.structure.gamma50OrM}`
                      : `TD50 = ${activeItem.structure.td50OrTcd50} Gy, m = ${activeItem.structure.gamma50OrM}`}
                  </div>
                </div>
                <div
                  className={`font-mono text-xl font-bold ${
                    activeItem.structure.role === 'PTV'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : activeItem.metrics.tcpOrNtcpPct > 10
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {activeItem.metrics.tcpOrNtcpPct.toFixed(1)}%
                </div>
              </div>

              <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                <MathFormula tex="\text{EQD2}_i = n \cdot d_i \cdot \frac{d_i + \alpha/\beta}{2 + \alpha/\beta}" /> — Đường đỏ liền cho thấy liều sinh học thực tế khi chia phân liều {plan.dosePerFxGy} Gy/fx.
              </div>
            </div>
          </div>

          {/* Right Dual DVH Chart */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h4 className="text-sm font-bold">
                    Biểu đồ So sánh Physical DVH vs. Biological EQD2-DVH — {activeItem.structure.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Nét đứt xanh: Liều vật lý (Gy) • Nét liền đỏ: Liều sinh học quy đổi EQD2 (α/β = {activeItem.structure.alphaBeta} Gy)
                  </p>
                </div>
              </div>
              <div className="h-80">
                <ChartCanvas config={dvhChartConfig} />
              </div>
            </div>
          </div>

          {/* Dedicated Radiobiology Table: EQD2, gEUD, TCP & NTCP across all structures */}
          <div className="lg:col-span-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
              <div className="text-sm font-bold text-rose-600 dark:text-rose-400">
                Bảng Đánh giá Sinh học Phóng xạ — EQD2 (mean/max), gEUD, TCP (Khối u) &amp; NTCP (Cơ quan lành)
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                Nhấn vào từng dòng để xem đường cong Physical DVH vs. EQD2-DVH phía trên
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 dark:bg-obsidian-800/80 text-slate-500 dark:text-slate-400">
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="py-2 px-3 text-left">Cấu trúc</th>
                    <th className="py-2 px-2 text-left">Phân loại &amp; α/β</th>
                    <th className="py-2 px-2 text-right">Thể tích (cm³)</th>
                    <th className="py-2 px-2 text-right">EQD2 mean / max</th>
                    <th className="py-2 px-2 text-right">gEUD (Phys → EQD2)</th>
                    <th className="py-2 px-2 text-right">Tham số (TCD50/TD50)</th>
                    <th className="py-2 px-2 text-right">TCP / NTCP</th>
                    <th className="py-2 px-2 text-center">Đánh giá Sinh học</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {evaluatedList.map(({ structure, metrics }) => {
                    const isPtv = structure.role === 'PTV';
                    const eqd2Max = metrics.eqd2Dvh[metrics.eqd2Dvh.length - 1]?.doseGy ?? 0;
                    const { dMean: eqd2Mean } = calcMeanAndGEUD(metrics.eqd2Dvh, 1);

                    const eqd2MaxViolated =
                      structure.maxEqd2LimitGy !== undefined && eqd2Max > structure.maxEqd2LimitGy;
                    const eqd2MeanViolated =
                      structure.meanEqd2LimitGy !== undefined && eqd2Mean > structure.meanEqd2LimitGy;
                    const eqd2Warning =
                      (structure.maxEqd2LimitGy !== undefined && eqd2Max > structure.maxEqd2LimitGy * 0.92) ||
                      (structure.meanEqd2LimitGy !== undefined && eqd2Mean > structure.meanEqd2LimitGy * 0.92);

                    const bioStatus: 'PASS' | 'WARNING' | 'FAIL' = isPtv
                      ? metrics.tcpOrNtcpPct >= 85
                        ? 'PASS'
                        : metrics.tcpOrNtcpPct >= 70
                        ? 'WARNING'
                        : 'FAIL'
                      : metrics.tcpOrNtcpPct > 10 || eqd2MaxViolated || eqd2MeanViolated
                      ? 'FAIL'
                      : metrics.tcpOrNtcpPct > 5 || eqd2Warning
                      ? 'WARNING'
                      : 'PASS';

                    return (
                      <tr
                        key={`bio-${structure.id}`}
                        onClick={() => setSelectedStructId(structure.id)}
                        className={`cursor-pointer transition-colors ${
                          structure.id === activeItem?.structure.id
                            ? 'bg-rose-500/10'
                            : 'hover:bg-slate-50 dark:hover:bg-obsidian-800/40'
                        }`}
                      >
                        <td className="py-2 px-3 font-semibold text-slate-800 dark:text-slate-100">
                          {structure.name}
                        </td>
                        <td className="py-2 px-2 text-slate-500 dark:text-slate-400">
                          {isPtv ? 'Bia (PTV)' : structure.role === 'OAR_SERIAL' ? 'OAR Nối tiếp' : 'OAR Song song'} • α/β = {structure.alphaBeta} Gy (a = {structure.eudA})
                        </td>
                        <td className="py-2 px-2 text-right font-mono">
                          {structure.volumeCc.toFixed(1)}
                        </td>
                        <td className="py-2 px-2 text-right font-mono">
                          <div>
                            TB: <strong className={eqd2MeanViolated ? 'text-rose-500' : ''}>{eqd2Mean.toFixed(1)}</strong>
                            {structure.meanEqd2LimitGy !== undefined && (
                              <span className="text-[10px] text-slate-400"> / ≤{structure.meanEqd2LimitGy}</span>
                            )}{' '}
                            Gy
                          </div>
                          <div>
                            Max: <strong className={eqd2MaxViolated ? 'text-rose-500' : ''}>{eqd2Max.toFixed(1)}</strong>
                            {structure.maxEqd2LimitGy !== undefined && (
                              <span className="text-[10px] text-slate-400"> / ≤{structure.maxEqd2LimitGy}</span>
                            )}{' '}
                            Gy
                          </div>
                        </td>
                        <td className="py-2 px-2 text-right font-mono">
                          <span className="text-cyan-600 dark:text-cyan-400">{metrics.geudPhysical.toFixed(1)}</span> →{' '}
                          <strong className="text-rose-600 dark:text-rose-400">{metrics.geudEqd2.toFixed(1)} Gy</strong>
                        </td>
                        <td className="py-2 px-2 text-right font-mono text-slate-500 dark:text-slate-400">
                          {isPtv
                            ? `TCD50=${structure.td50OrTcd50} Gy, γ50=${structure.gamma50OrM}`
                            : `TD50=${structure.td50OrTcd50} Gy, m=${structure.gamma50OrM}`}
                        </td>
                        <td className="py-2 px-2 text-right font-mono font-bold">
                          {isPtv
                            ? `TCP ${metrics.tcpOrNtcpPct.toFixed(1)}%`
                            : `NTCP ${metrics.tcpOrNtcpPct.toFixed(1)}%`}
                        </td>
                        <td className="py-2 px-2 text-center">
                          {bioStatus === 'PASS' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">
                              <CheckCircle2 className="w-3 h-3" /> {isPtv ? 'Kiểm soát tốt' : 'An toàn'}
                            </span>
                          )}
                          {bioStatus === 'WARNING' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold text-[10px]">
                              <AlertTriangle className="w-3 h-3" /> {isPtv ? 'TCP trung bình' : 'Cận ngưỡng sinh học'}
                            </span>
                          )}
                          {bioStatus === 'FAIL' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 font-bold text-[10px]">
                              <XCircle className="w-3 h-3" /> {isPtv ? 'TCP thấp' : 'Vượt ngưỡng EQD2/NTCP'}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* PHẦN 7: QA PLAN (KIỂM TRA CHẤT LƯỢNG KẾ HOẠCH TRƯỚC ĐIỀU TRỊ)         */}
      {/* ===================================================================== */}
      {(() => {
        const serialOarFail = evaluatedList.some(
          (e) => e.structure.role === 'OAR_SERIAL' && e.metrics.qaStatus === 'FAIL'
        );
        const gridNum = parseFloat((plan.complexity.doseGridMm ?? '2.0').split(/[^0-9.]+/)[0] || '2.0');
        const gridOk = isSbrtPlan ? gridNum <= 2.0 : gridNum <= 2.5;
        const muLimit = isSbrtPlan ? 4.5 : 3.5;
        const muOk = muPerCgy <= muLimit;
        const mlcOk =
          plan.complexity.source === 'manual' ||
          (plan.complexity.mcs >= 0.2 && plan.complexity.sas2Pct <= 5);
        const gammaStatus: 'PASS' | 'WARNING' | 'FAIL' =
          qaGamma32 >= 95 && Math.abs(qaPointDoseErr) <= 2.0
            ? 'PASS'
            : qaGamma32 >= 90 && Math.abs(qaPointDoseErr) <= 3.0
            ? 'WARNING'
            : 'FAIL';

        const qaChecks: Array<{ label: string; detail: string; status: 'PASS' | 'WARNING' | 'FAIL' }> = [
          {
            label: 'Độ phân giải Lưới tính liều (Dose Grid)',
            detail: `${plan.complexity.doseGridMm ?? '2.0 mm'} (Chuẩn ${isSbrtPlan ? '≤ 2.0 mm SBRT' : '≤ 2.5 mm'})`,
            status: gridOk ? 'PASS' : 'WARNING',
          },
          {
            label: 'Hiệu suất phát tia (MU Factor)',
            detail: `${muPerCgy.toFixed(2)} MU/cGy (Ngưỡng ≤ ${muLimit} MU/cGy)`,
            status: muOk ? 'PASS' : muPerCgy <= muLimit * 1.2 ? 'WARNING' : 'FAIL',
          },
          {
            label: 'Độ phức tạp Điều biến MLC (MCS & SAS < 2mm)',
            detail:
              plan.complexity.source === 'manual'
                ? 'Chế độ CSV (Không có RTPLAN)'
                : `MCS = ${plan.complexity.mcs.toFixed(2)} (≥ 0.20) • SAS<2mm = ${plan.complexity.sas2Pct}% (≤ 5%)`,
            status: mlcOk ? 'PASS' : plan.complexity.mcs < 0.2 ? 'FAIL' : 'WARNING',
          },
          {
            label: 'An toàn Cơ quan Nối tiếp (OAR Serial)',
            detail: serialOarFail
              ? 'Phát hiện OAR nối tiếp vượt giới hạn Dmax/EQD2'
              : 'Không có OAR nối tiếp nào vượt ngưỡng nguy hiểm',
            status: serialOarFail ? 'FAIL' : 'PASS',
          },
          {
            label: 'Đo kiểm PSQA (Gamma 3%/2mm & Liều điểm)',
            detail: `Gamma = ${qaGamma32.toFixed(1)}% (TG-218 ≥ 95% / Action ≥ 90%) • |ΔD| = ${Math.abs(qaPointDoseErr).toFixed(1)}%`,
            status: gammaStatus,
          },
        ];

        const overallQaFail = qaChecks.some((c) => c.status === 'FAIL');
        const overallQaWarn = qaChecks.some((c) => c.status === 'WARNING');
        const overallQaLabel = overallQaFail
          ? 'KHÔNG ĐẠT QA — Cần tối ưu lại / Đo kiểm lại'
          : overallQaWarn
          ? 'CẦN XEM XÉT (Action/Warning) — Kiểm tra kỹ trước điều trị'
          : 'ĐẠT CHUẨN QA PLAN (AAPM TG-218) — Sẵn sàng điều trị';

        return (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span>7. QA Plan — Kiểm tra Chất lượng Kế hoạch Trước điều trị (AAPM TG-218)</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Đối chiếu tự động các chốt an toàn vật lý và kết quả đo kiểm Patient-Specific QA (Gamma Passing Rate &amp; Ion Chamber) trước khi chấm điểm tổng hợp
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  overallQaFail
                    ? 'bg-rose-500/15 border-rose-500/30 text-rose-600 dark:text-rose-400'
                    : overallQaWarn
                    ? 'bg-amber-500/15 border-amber-500/30 text-amber-600 dark:text-amber-400'
                    : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {overallQaLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left: Pre-Treatment Physics QA Checklist */}
              <div className="lg:col-span-7 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Checklist Kiểm tra Vật lý Tiền điều trị (Pre-Treatment Physics Check)
                </div>
                <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                  {qaChecks.map((chk, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-slate-50/60 dark:bg-obsidian-800/40"
                    >
                      <div>
                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {chk.label}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                          {chk.detail}
                        </div>
                      </div>
                      <div className="shrink-0">
                        {chk.status === 'PASS' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">
                            <CheckCircle2 className="w-3 h-3" /> PASS
                          </span>
                        )}
                        {chk.status === 'WARNING' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold text-[10px]">
                            <AlertTriangle className="w-3 h-3" /> WARNING
                          </span>
                        )}
                        {chk.status === 'FAIL' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 font-bold text-[10px]">
                            <XCircle className="w-3 h-3" /> FAIL
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Patient-Specific QA (PSQA) Interactive Input */}
              <div className="lg:col-span-5 space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-obsidian-800/40 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                    Kết quả Đo kiểm PSQA (AAPM TG-218)
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Global • 10% TH</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div>
                    <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                      Hệ thống Đo kiểm (Phantom / Detector)
                    </label>
                    <select
                      value={qaDevice}
                      onChange={(e) => setQaDevice(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-3 py-1.5 text-xs"
                    >
                      <option>ArcCHECK (Sun Nuclear)</option>
                      <option>Octavius 4D (PTW)</option>
                      <option>EPID Portal Dosimetry</option>
                      <option>Delta4 (ScandiDos)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] text-slate-500 dark:text-slate-400 mb-1">
                        Gamma 3%/2mm (%)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min={0}
                        max={100}
                        value={qaGamma32}
                        onChange={(e) => setQaGamma32(Number(e.target.value))}
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-2.5 py-1.5 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-500 dark:text-slate-400 mb-1">
                        Gamma 2%/2mm (%)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min={0}
                        max={100}
                        value={qaGamma22}
                        onChange={(e) => setQaGamma22(Number(e.target.value))}
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-2.5 py-1.5 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-500 dark:text-slate-400 mb-1">
                        Liều điểm ΔD (%)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min={-15}
                        max={15}
                        value={qaPointDoseErr}
                        onChange={(e) => setQaPointDoseErr(Number(e.target.value))}
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 px-2.5 py-1.5 font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                    Ngưỡng chuẩn <strong>AAPM TG-218</strong>: Tolerance Limit <strong>Gamma (3%/2mm) ≥ 95%</strong>; Action Limit <strong>≥ 90%</strong>; sai số buồng ion hóa <strong>|ΔD| ≤ 3.0%</strong>.
                  </div>

                  <label className="flex items-center gap-2 pt-1 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={qaSignoff}
                      onChange={(e) => setQaSignoff(e.target.checked)}
                      className="rounded border-slate-400 text-emerald-500 focus:ring-emerald-500"
                    />
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Kỹ sư Vật lý Xạ trị xác nhận hoàn tất QA Plan ({qaDevice})
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ===================================================================== */}
      {/* PHẦN 8: ĐÁNH GIÁ ĐIỂM KẾ HOẠCH TỔNG HỢP & BIỂU ĐỒ ĐA CHIỀU           */}
      {/* ===================================================================== */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold">
                  8. Chấm điểm Kế hoạch Tổng hợp (Comprehensive Plan Quality Score)
                </h3>
                <div className="group relative">
                  <button
                    type="button"
                    aria-label="Giải thích công thức chấm điểm kế hoạch"
                    className="text-slate-400 hover:text-cyan-500 transition-colors focus:outline-none"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                  <div className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute left-0 top-6 z-40 w-80 sm:w-96 max-w-[90vw] p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-obsidian-900 shadow-2xl text-left">
                    <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400 mb-2">
                      Mô hình Chấm điểm Đa tiêu chí (0 – 100)
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-obsidian-800 text-slate-800 dark:text-slate-100 mb-2.5 overflow-x-auto">
                      <MathFormula
                        tex="S_{\text{total}} = \sum_{k} w_k \cdot S_k"
                        className="text-xs sm:text-sm"
                      />
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Tổng hợp có trọng số từ: Độ phủ bia (20%), Đồng nhất HI (10%), Phù hợp & Dốc liều CI/GI (15%), An toàn OAR (25%), Hiệu quả Sinh học TCP/NTCP (15%) và Độ khả thi MLC/QA (15%). Tự động chuẩn hóa lại nếu nhập CSV không có RTPLAN.
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Đánh giá toàn diện dựa trên Vật lý – Hình học, Ràng buộc OAR, Sinh học Phóng xạ và Độ phức tạp Điều biến
                {!planScore.hasComplexityData && ' (Chế độ CSV: tính trên 5 trục Vật lý – Ràng buộc – Sinh học)'}
              </p>
            </div>
          </div>

          {/* Overall Score & Grade Pill */}
          <div
            className={`flex items-center gap-4 px-4 py-2.5 rounded-2xl border ${
              planScore.colorTone === 'emerald'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                : planScore.colorTone === 'cyan'
                ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-600 dark:text-cyan-400'
                : planScore.colorTone === 'amber'
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400'
            }`}
          >
            <div className="text-right">
              <div className="text-[11px] uppercase tracking-wider font-semibold opacity-80">
                Tổng điểm Kế hoạch
              </div>
              <div className="text-xs font-medium mt-0.5">{planScore.verdict}</div>
            </div>
            <div className="flex items-baseline gap-1.5 pl-3 border-l border-current/20">
              <span className="font-mono text-3xl font-extrabold">{planScore.overallScore}</span>
              <span className="text-xs font-mono opacity-75">/100</span>
              <span className="ml-1.5 px-2 py-0.5 rounded-lg text-sm font-extrabold bg-current/15">
                {planScore.grade}
              </span>
            </div>
          </div>
        </div>

        {/* Charts Row: Radar Chart + Horizontal Breakdown Bar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-obsidian-800/40 p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-cyan-500" />
                Biểu đồ Radar — Hồ sơ Đa chiều vs. Ngưỡng Chuẩn
              </h4>
              <span className="text-[11px] text-slate-400">Thang 0 – 100</span>
            </div>
            <div className="h-72">
              <ChartCanvas config={radarScoreChartConfig} />
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-obsidian-800/40 p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-emerald-500" />
                Phân rã Điểm Thành phần (Kèm Trọng số %)
              </h4>
              <span className="text-[11px] text-slate-400">Xanh ≥ 85 • Cyan ≥ 70 • Vàng ≥ 55</span>
            </div>
            <div className="h-72">
              <ChartCanvas config={barScoreChartConfig} />
            </div>
          </div>
        </div>

        {/* Detailed Sub-Score Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {planScore.axes.map((axis) => {
            const barColor =
              axis.score >= 85
                ? 'bg-emerald-500'
                : axis.score >= 70
                ? 'bg-cyan-500'
                : axis.score >= 55
                ? 'bg-amber-500'
                : 'bg-rose-500';
            const textTone =
              axis.score >= 85
                ? 'text-emerald-600 dark:text-emerald-400'
                : axis.score >= 70
                ? 'text-cyan-600 dark:text-cyan-400'
                : axis.score >= 55
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-rose-600 dark:text-rose-400';

            return (
              <div
                key={axis.key}
                className="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-obsidian-800/50"
              >
                <div className="flex items-center justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700 dark:text-slate-200">
                    {axis.label}{' '}
                    <span className="text-[10px] font-normal text-slate-400">
                      (Trọng số {axis.weightPct}%)
                    </span>
                  </span>
                  <span className={`font-mono font-bold ${textTone}`}>{axis.score}/100</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden mb-1.5">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                    style={{ width: `${axis.score}%` }}
                  />
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate" title={axis.detail}>
                  {axis.detail}
                </div>
              </div>
            );
          })}
        </div>

        {/* Strengths & Actionable Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5">
            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 mb-2">
              <CheckCircle2 className="w-4 h-4" />
              Điểm mạnh của Kế hoạch
            </div>
            {planScore.strengths.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                {planScore.strengths.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-400">Chưa có tiêu chí nổi bật đạt ngưỡng ≥ 80–85.</p>
            )}
          </div>

          <div className="p-4 rounded-xl border border-amber-500/25 bg-amber-500/5">
            <div className="text-xs font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1.5 mb-2">
              <AlertTriangle className="w-4 h-4" />
              Khuyến nghị Tối ưu hóa & Lưu ý Lâm sàng
            </div>
            {planScore.recommendations.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                {planScore.recommendations.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-emerald-600 dark:text-emerald-400">
                Kế hoạch đạt cân bằng tốt trên tất cả các trục; không có khuyến nghị chỉnh sửa khẩn cấp.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
