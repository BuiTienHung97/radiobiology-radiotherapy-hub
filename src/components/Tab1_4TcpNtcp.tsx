import React, { useMemo, useState } from 'react';
import type { ChartConfiguration } from 'chart.js';
import { Activity, ShieldAlert, Target } from 'lucide-react';
import { calcNTCP, calcTCP } from '../math/planEvaluation';
import { ChartCanvas } from './ChartCanvas';
import { MathFormula } from './MathFormula';

interface Tab1_4Props {
  isDark: boolean;
}

const OAR_PRESETS = [
  { label: 'Tủy sống (Spinal Cord — Myelopathy)', td50: 66.5, m: 0.175 },
  { label: 'Thân não (Brainstem — Necrosis)', td50: 65.0, m: 0.14 },
  { label: 'Tuyến mang tai (Parotid — Xerostomia)', td50: 39.9, m: 0.40 },
  { label: 'Phổi (Lung — Pneumonitis)', td50: 30.8, m: 0.37 },
  { label: 'Trực tràng (Rectum — Late Bleeding)', td50: 76.9, m: 0.13 },
];

export const Tab1_4TcpNtcp: React.FC<Tab1_4Props> = ({ isDark }) => {
  const [tcd50, setTcd50] = useState(64.0);
  const [gamma50, setGamma50] = useState(2.5);
  const [tumorDoseEqd2, setTumorDoseEqd2] = useState(70.0);

  const [oarIdx, setOarIdx] = useState(0);
  const [td50, setTd50] = useState(OAR_PRESETS[0].td50);
  const [lkbM, setLkbM] = useState(OAR_PRESETS[0].m);
  const [oarDoseEqd2, setOarDoseEqd2] = useState(46.0);

  const handleSelectOar = (idx: number) => {
    setOarIdx(idx);
    setTd50(OAR_PRESETS[idx].td50);
    setLkbM(OAR_PRESETS[idx].m);
  };

  const tcpVal = calcTCP(tumorDoseEqd2, tcd50, gamma50);
  const ntcpVal = calcNTCP(oarDoseEqd2, td50, lkbM);
  const utcpVal = (tcpVal / 100) * (1 - ntcpVal / 100) * 100;

  const textColor = isDark ? '#cbd5e1' : '#334155';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';

  const chartConfig = useMemo<ChartConfiguration<'line'>>(() => {
    const doses = Array.from({ length: 23 }, (_, i) => i * 5); // 0..110 Gy
    const tcpCurve = doses.map((d) => Number(calcTCP(d, tcd50, gamma50).toFixed(2)));
    const ntcpCurve = doses.map((d) => Number(calcNTCP(d, td50, lkbM).toFixed(2)));
    const utcpCurve = doses.map((_, i) =>
      Number(((tcpCurve[i] / 100) * (1 - ntcpCurve[i] / 100) * 100).toFixed(2))
    );

    return {
      type: 'line',
      data: {
        labels: doses.map((d) => `${d}`),
        datasets: [
          {
            label: `TCP — Kiểm soát Khối u (TCD50=${tcd50} Gy, γ50=${gamma50})`,
            data: tcpCurve,
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.12)',
            borderWidth: 2.5,
            tension: 0.3,
            pointRadius: 1.5,
          },
          {
            label: `NTCP — Biến chứng LKB (${OAR_PRESETS[oarIdx]?.label.split('(')[0].trim()}, TD50=${td50} Gy)`,
            data: ntcpCurve,
            borderColor: '#f43f5e',
            backgroundColor: 'rgba(244, 63, 94, 0.12)',
            borderWidth: 2.5,
            tension: 0.3,
            pointRadius: 1.5,
          },
          {
            label: 'UTCP — Kiểm soát Không Biến chứng [TCP × (1 − NTCP)]',
            data: utcpCurve,
            borderColor: '#06b6d4',
            borderDash: [5, 4],
            borderWidth: 2,
            tension: 0.3,
            pointRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } },
        },
        scales: {
          x: {
            ticks: { color: textColor },
            grid: { color: gridColor },
            title: { display: true, text: 'Liều tương đương sinh học EQD2 / gEUD (Gy)', color: textColor },
          },
          y: {
            min: 0,
            max: 102,
            ticks: { color: textColor },
            grid: { color: gridColor },
            title: { display: true, text: 'Xác suất (%)', color: textColor },
          },
        },
      },
    };
  }, [tcd50, gamma50, td50, lkbM, oarIdx, textColor, gridColor]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-emerald-500/30 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
              <Target className="w-4 h-4" />
              <span>Thông số Khối u — Mô hình Logistic TCP</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-100 dark:bg-obsidian-800 text-xs">
              <MathFormula tex="\text{TCP} = \frac{1}{1 + \left(\frac{\text{TCD}_{50}}{\text{gEUD}_{\text{EQD2}}}\right)^{4\gamma_{50}}}" />
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">TCD50 (Gy)</label>
                <input
                  type="number"
                  step="0.5"
                  value={tcd50}
                  onChange={(e) => setTcd50(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Độ dốc γ50</label>
                <input
                  type="number"
                  step="0.1"
                  value={gamma50}
                  onChange={(e) => setGamma50(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Liều U EQD2 (Gy)</label>
                <input
                  type="number"
                  step="0.5"
                  value={tumorDoseEqd2}
                  onChange={(e) => setTumorDoseEqd2(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-rose-500/30 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-rose-600 dark:text-rose-400">
              <ShieldAlert className="w-4 h-4" />
              <span>Thông số Cơ quan Lành — Mô hình LKB NTCP</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-100 dark:bg-obsidian-800 text-xs">
              <MathFormula tex="\text{NTCP} = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{t} e^{-u^2/2}\,du,\quad t = \frac{\text{gEUD}_{\text{EQD2}} - \text{TD}_{50}}{m \cdot \text{TD}_{50}}" />
            </div>
            <div className="text-xs">
              <label className="block text-[11px] text-slate-500 mb-1">Chọn mẫu Cơ quan Lành (QUANTEC / Burman)</label>
              <select
                value={oarIdx}
                onChange={(e) => handleSelectOar(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5"
              >
                {OAR_PRESETS.map((p, idx) => (
                  <option key={idx} value={idx}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">TD50 (Gy)</label>
                <input
                  type="number"
                  step="0.5"
                  value={td50}
                  onChange={(e) => setTd50(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Hệ số m</label>
                <input
                  type="number"
                  step="0.01"
                  value={lkbM}
                  onChange={(e) => setLkbM(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">Liều OAR EQD2</label>
                <input
                  type="number"
                  step="0.5"
                  value={oarDoseEqd2}
                  onChange={(e) => setOarDoseEqd2(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right KPIs + Chart */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10">
              <div className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">TCP (Kiểm soát U)</div>
              <div className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                {tcpVal.toFixed(1)}%
              </div>
            </div>
            <div className="p-4 rounded-2xl border border-rose-500/30 bg-rose-500/10">
              <div className="text-[11px] text-rose-700 dark:text-rose-300 font-semibold">NTCP (Biến chứng OAR)</div>
              <div className="font-mono text-2xl font-bold text-rose-600 dark:text-rose-400 mt-1">
                {ntcpVal.toFixed(1)}%
              </div>
            </div>
            <div className="p-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10">
              <div className="text-[11px] text-cyan-700 dark:text-cyan-300 font-semibold">UTCP (Cửa sổ Điều trị)</div>
              <div className="font-mono text-2xl font-bold text-cyan-600 dark:text-cyan-400 mt-1">
                {utcpVal.toFixed(1)}%
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold mb-3">
              <Activity className="w-4 h-4 text-cyan-500" />
              <span>Đồ thị Đường cong TCP, NTCP &amp; Cửa sổ Điều trị (UTCP)</span>
            </div>
            <div className="h-80">
              <ChartCanvas config={chartConfig} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
