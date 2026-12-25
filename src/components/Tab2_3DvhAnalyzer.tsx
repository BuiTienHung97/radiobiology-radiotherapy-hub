import React, { useMemo, useState } from 'react';
import type { ChartConfiguration } from 'chart.js';
import { CheckCircle2, FileSpreadsheet, FolderUp, XCircle } from 'lucide-react';
import { getDoseAtVolume, getVolumeAtDose, parseManualCsvDvh } from '../math/planEvaluation';
import { calcEQD2 } from '../math/radiobiology';
import { ChartCanvas } from './ChartCanvas';

interface Tab2_3Props {
  isDark: boolean;
}

interface OarConstraintRule {
  organ: string;
  alphaBeta: number;
  source: string;
  dMaxLimitByFx: Record<string, number>;
  dMeanLimitByFx?: Record<string, number>;
}

const OAR_CONSTRAINT_DB: OarConstraintRule[] = [
  {
    organ: 'Tủy sống (Spinal Cord)',
    alphaBeta: 2.0,
    source: 'QUANTEC / AAPM TG-101 / Timmerman',
    dMaxLimitByFx: { '1': 14.0, '3': 21.9, '5': 30.0, '15': 40.0, '30': 50.0 },
  },
  {
    organ: 'Thân não (Brainstem)',
    alphaBeta: 2.0,
    source: 'QUANTEC / AAPM TG-101',
    dMaxLimitByFx: { '1': 15.0, '3': 23.1, '5': 31.0, '15': 45.0, '30': 54.0 },
  },
  {
    organ: 'Giao thoa Thị giác (Optic Chiasm)',
    alphaBeta: 2.0,
    source: 'QUANTEC / HyTEC',
    dMaxLimitByFx: { '1': 10.0, '3': 17.4, '5': 25.0, '15': 42.0, '30': 54.0 },
  },
  {
    organ: 'Tuyến mang tai (Parotid)',
    alphaBeta: 3.0,
    source: 'QUANTEC',
    dMaxLimitByFx: { '1': 20.0, '3': 28.0, '5': 35.0, '15': 45.0, '30': 60.0 },
    dMeanLimitByFx: { '1': 8.0, '3': 12.0, '5': 16.0, '15': 22.0, '30': 26.0 },
  },
  {
    organ: 'Phổi (Lung — Mean / V20)',
    alphaBeta: 3.0,
    source: 'QUANTEC / RTOG 0813',
    dMaxLimitByFx: { '1': 30.0, '3': 45.0, '5': 50.0, '15': 55.0, '30': 65.0 },
    dMeanLimitByFx: { '1': 6.0, '3': 9.0, '5': 11.0, '15': 16.0, '30': 20.0 },
  },
  {
    organ: 'Trực tràng (Rectum)',
    alphaBeta: 3.0,
    source: 'QUANTEC / HyTEC',
    dMaxLimitByFx: { '1': 20.0, '3': 32.0, '5': 38.0, '15': 55.0, '30': 75.0 },
    dMeanLimitByFx: { '1': 10.0, '3': 16.0, '5': 20.0, '15': 35.0, '30': 45.0 },
  },
];

const SAMPLE_DVH_TEXT = `0, 100
10, 92.5
20, 68.0
30, 38.5
40, 15.2
48, 2.1
52.4, 0`;

export const Tab2_3DvhAnalyzer: React.FC<Tab2_3Props> = ({ isDark }) => {
  const [organIdx, setOrganIdx] = useState(0);
  const [fxGroup, setFxGroup] = useState<'1' | '3' | '5' | '15' | '30'>('30');
  const [rawDvh, setRawDvh] = useState(SAMPLE_DVH_TEXT);
  const [fileName, setFileName] = useState('Sample_TPS_DVH.csv');

  const rule = OAR_CONSTRAINT_DB[organIdx] ?? OAR_CONSTRAINT_DB[0];
  const parsedStruct = useMemo(
    () => parseManualCsvDvh(rawDvh, rule.organ, 'OAR_SERIAL', rule.alphaBeta, 30),
    [rawDvh, rule]
  );

  const nFx = Number(fxGroup);
  const dvh = parsedStruct.dvh;
  const dMax = dvh[dvh.length - 1]?.doseGy ?? 0;
  const d05 = getDoseAtVolume(dvh, 5);
  const d50 = getDoseAtVolume(dvh, 50);
  const v20 = getVolumeAtDose(dvh, 20);
  const v30 = getVolumeAtDose(dvh, 30);

  // Compute physical Dmean from cumulative DVH
  const dMean = useMemo(() => {
    let sum = 0;
    let wSum = 0;
    for (let i = 0; i < dvh.length - 1; i++) {
      const dv = Math.max(0, dvh[i].volumePct - dvh[i + 1].volumePct);
      const dMid = 0.5 * (dvh[i].doseGy + dvh[i + 1].doseGy);
      sum += dv * dMid;
      wSum += dv;
    }
    return wSum > 0 ? sum / wSum : 0;
  }, [dvh]);

  const dMaxLimit = rule.dMaxLimitByFx[fxGroup];
  const dMeanLimit = rule.dMeanLimitByFx?.[fxGroup];
  const dMaxPass = dMax <= dMaxLimit;
  const dMeanPass = dMeanLimit === undefined ? true : dMean <= dMeanLimit;
  const eqd2Max = calcEQD2(dMax, dMax / Math.max(1, nFx), rule.alphaBeta);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const txt = await file.text();
    setRawDvh(txt);
  };

  const textColor = isDark ? '#cbd5e1' : '#334155';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';

  const chartConfig = useMemo<ChartConfiguration<'line'>>(() => {
    return {
      type: 'line',
      data: {
        datasets: [
          {
            label: `DVH Tích lũy — ${rule.organ} (${fileName})`,
            data: dvh.map((p) => ({ x: p.doseGy, y: p.volumePct })),
            borderColor: dMaxPass && dMeanPass ? '#10b981' : '#f43f5e',
            backgroundColor:
              dMaxPass && dMeanPass ? 'rgba(16, 185, 129, 0.14)' : 'rgba(244, 63, 94, 0.14)',
            fill: true,
            borderWidth: 2.5,
            tension: 0.2,
            pointRadius: 2.5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } },
        },
        scales: {
          x: {
            type: 'linear',
            min: 0,
            ticks: { color: textColor },
            grid: { color: gridColor },
            title: { display: true, text: 'Liều vật lý (Gy)', color: textColor },
          },
          y: {
            min: 0,
            max: 102,
            ticks: { color: textColor },
            grid: { color: gridColor },
            title: { display: true, text: 'Thể tích (%)', color: textColor },
          },
        },
      },
    };
  }, [dvh, rule.organ, fileName, dMaxPass, dMeanPass, textColor, gridColor]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4" />
              <span>Phân tích DVH từ TPS (Eclipse / Monaco) &amp; Đối chiếu Ngưỡng OAR</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tải lên file DVH (.txt / .csv) hoặc dán bảng 2 cột (Dose Gy, Volume %) để kiểm tra nhanh theo QUANTEC / HyTEC / AAPM TG-101
            </p>
          </div>
          <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400">
            <FolderUp className="w-3.5 h-3.5" />
            <span>Tải file DVH (.txt/.csv)</span>
            <input type="file" accept=".txt,.csv" className="hidden" onChange={handleFileUpload} />
          </label>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Input */}
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Cơ quan Đối chiếu (OAR)</label>
                <select
                  value={organIdx}
                  onChange={(e) => setOrganIdx(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5"
                >
                  {OAR_CONSTRAINT_DB.map((r, i) => (
                    <option key={i} value={i}>
                      {r.organ}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Số phân liều (Fractions)</label>
                <select
                  value={fxGroup}
                  onChange={(e) => setFxGroup(e.target.value as '1' | '3' | '5' | '15' | '30')}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5"
                >
                  <option value="1">1 fx (SRS)</option>
                  <option value="3">3 fx (SBRT)</option>
                  <option value="5">5 fx (SBRT)</option>
                  <option value="15">15 fx (Hypo)</option>
                  <option value="30">28–35 fx (Chuẩn)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-slate-500 mb-1">
                Dữ liệu DVH ({fileName}) — Định dạng: Dose(Gy), Volume(%)
              </label>
              <textarea
                rows={7}
                value={rawDvh}
                onChange={(e) => setRawDvh(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 p-3 font-mono text-xs"
              />
            </div>

            {/* Constraint Check Cards */}
            <div className="space-y-2">
              <div
                className={`p-3 rounded-xl border flex items-center justify-between ${
                  dMaxPass
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
                }`}
              >
                <div>
                  <div className="font-bold">Dmax (Liều tối đa): {dMax.toFixed(1)} Gy</div>
                  <div className="text-[11px] opacity-80">
                    Ngưỡng {rule.source} ({fxGroup} fx): ≤ {dMaxLimit} Gy • EQD2 = {eqd2Max.toFixed(1)} Gy
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 font-bold text-xs">
                  {dMaxPass ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {dMaxPass ? 'ĐẠT' : 'VƯỢT NGƯỠNG'}
                </span>
              </div>

              {dMeanLimit !== undefined && (
                <div
                  className={`p-3 rounded-xl border flex items-center justify-between ${
                    dMeanPass
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  <div>
                    <div className="font-bold">Dmean (Liều trung bình): {dMean.toFixed(1)} Gy</div>
                    <div className="text-[11px] opacity-80">Ngưỡng ({fxGroup} fx): ≤ {dMeanLimit} Gy</div>
                  </div>
                  <span className="inline-flex items-center gap-1 font-bold text-xs">
                    {dMeanPass ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    {dMeanPass ? 'ĐẠT' : 'VƯỢT NGƯỠNG'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Metrics + Chart */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
                <div className="text-[10px] text-slate-400">D5% / D50%</div>
                <div className="font-mono font-bold text-sm mt-0.5">{d05.toFixed(1)} / {d50.toFixed(1)} Gy</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
                <div className="text-[10px] text-slate-400">V20Gy</div>
                <div className="font-mono font-bold text-sm mt-0.5 text-cyan-600 dark:text-cyan-400">{v20.toFixed(1)}%</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
                <div className="text-[10px] text-slate-400">V30Gy</div>
                <div className="font-mono font-bold text-sm mt-0.5 text-amber-600 dark:text-amber-400">{v30.toFixed(1)}%</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200/70 dark:border-slate-700/60">
                <div className="text-[10px] text-slate-400">Số điểm DVH</div>
                <div className="font-mono font-bold text-sm mt-0.5">{dvh.length} điểm</div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 h-72">
              <ChartCanvas config={chartConfig} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
