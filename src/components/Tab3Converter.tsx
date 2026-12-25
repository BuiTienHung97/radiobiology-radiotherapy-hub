import React, { useMemo, useState } from 'react';
import type { ChartConfiguration } from 'chart.js';
import { AlertTriangle } from 'lucide-react';
import { calcBED, calcEQD2, solveDosePerFraction, solveNumFractions } from '../math/radiobiology';
import { ChartCanvas } from './ChartCanvas';
import { MathFormula } from './MathFormula';

interface Tab3Props {
  isDark: boolean;
}

export const Tab3Converter: React.FC<Tab3Props> = ({ isDark }) => {
  const [D1, setD1] = useState(70);
  const [n1, setN1] = useState(35);
  const [abTumor, setAbTumor] = useState(10);
  const [mode, setMode] = useState<'A' | 'B'>('A');
  const [n2Input, setN2Input] = useState(20);
  const [d2Input, setD2Input] = useState(3.0);

  // Re-irradiation (Tái xạ trị) Cumulative EQD2 with Tissue Recovery Factor
  const [reRtD1, setReRtD1] = useState(45.0);
  const [reRtN1, setReRtN1] = useState(25);
  const [reRtD2, setReRtD2] = useState(30.0);
  const [reRtN2, setReRtN2] = useState(10);
  const [reRtAb, setReRtAb] = useState(2.0);
  const [reRtIntervalMonths, setReRtIntervalMonths] = useState(18);
  const [reRtCustomRecoveryPct, setReRtCustomRecoveryPct] = useState(50);

  const reRtEqd2Course1 = calcEQD2(reRtD1, reRtD1 / Math.max(1, reRtN1), reRtAb);
  const reRtEqd2Course2 = calcEQD2(reRtD2, reRtD2 / Math.max(1, reRtN2), reRtAb);
  const suggestedRecoveryPct =
    reRtIntervalMonths < 6 ? 0 : reRtIntervalMonths < 12 ? 25 : reRtIntervalMonths < 24 ? 50 : 60;
  const effectiveEqd2Course1 = reRtEqd2Course1 * (1 - reRtCustomRecoveryPct / 100);
  const cumulativeEqd2 = effectiveEqd2Course1 + reRtEqd2Course2;

  const d1 = D1 / Math.max(1, n1);
  const bedTarget = calcBED(D1, d1, abTumor);
  const eqd2Target = calcEQD2(D1, d1, abTumor);

  const { n2Exact, n2Rounded, d2, D2Rounded } = useMemo(() => {
    if (mode === 'A') {
      const n2R = Math.max(1, n2Input);
      const solvedD2 = solveDosePerFraction(bedTarget, n2R, abTumor);
      return { n2Exact: n2R, n2Rounded: n2R, d2: solvedD2, D2Rounded: n2R * solvedD2 };
    }
    const solvedN2 = solveNumFractions(bedTarget, d2Input, abTumor);
    const n2R = Math.max(1, Math.round(solvedN2));
    return { n2Exact: solvedN2, n2Rounded: n2R, d2: d2Input, D2Rounded: n2R * d2Input };
  }, [mode, n2Input, d2Input, bedTarget, abTumor]);

  const actualBed2 = calcBED(D2Rounded, d2, abTumor);
  const diffPct = bedTarget > 0 ? ((actualBed2 - bedTarget) / bedTarget) * 100 : 0;

  const oar2OrigEqd2 = calcEQD2(D1, d1, 2.0);
  const oar2OrigBed = calcBED(D1, d1, 2.0);
  const oar2NewEqd2 = calcEQD2(D2Rounded, d2, 2.0);
  const oar2NewBed = calcBED(D2Rounded, d2, 2.0);
  const oar2Pct = oar2OrigEqd2 > 0 ? ((oar2NewEqd2 - oar2OrigEqd2) / oar2OrigEqd2) * 100 : 0;

  const oar3OrigEqd2 = calcEQD2(D1, d1, 3.0);
  const oar3OrigBed = calcBED(D1, d1, 3.0);
  const oar3NewEqd2 = calcEQD2(D2Rounded, d2, 3.0);
  const oar3NewBed = calcBED(D2Rounded, d2, 3.0);
  const oar3Pct = oar3OrigEqd2 > 0 ? ((oar3NewEqd2 - oar3OrigEqd2) / oar3OrigEqd2) * 100 : 0;

  const textColor = isDark ? '#cbd5e1' : '#334155';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';

  const chartConfig = useMemo<ChartConfiguration<'bar'>>(() => {
    return {
      type: 'bar',
      data: {
        labels: ['Liều vật lý (Gy)', `EQD2 Khối u (α/β=${abTumor})`, 'EQD2 OAR (α/β=2)', 'EQD2 OAR (α/β=3)'],
        datasets: [
          {
            label: `Phác đồ gốc (${D1} Gy / ${n1} fx)`,
            data: [D1, eqd2Target, oar2OrigEqd2, oar3OrigEqd2].map((v) => Number(v.toFixed(1))),
            backgroundColor: '#64748b',
            borderRadius: 5,
          },
          {
            label: `Phác đồ mới (${D2Rounded.toFixed(1)} Gy / ${n2Rounded} fx)`,
            data: [D2Rounded, calcEQD2(D2Rounded, d2, abTumor), oar2NewEqd2, oar3NewEqd2].map((v) => Number(v.toFixed(1))),
            backgroundColor: '#06b6d4',
            borderRadius: 5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } } },
        scales: {
          x: { ticks: { color: textColor }, grid: { display: false } },
          y: { ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Liều (Gy)', color: textColor } },
        },
      },
    };
  }, [D1, n1, abTumor, eqd2Target, oar2OrigEqd2, oar3OrigEqd2, D2Rounded, n2Rounded, d2, oar2NewEqd2, oar3NewEqd2, textColor, gridColor]);

  const renderBadge = (pct: number) => {
    if (pct > 1.5) {
      return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-600 dark:text-rose-400">▲ +{pct.toFixed(1)}% (Tăng độc tính)</span>;
    }
    if (pct < -1.5) {
      return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">▼ {pct.toFixed(1)}% (Bảo vệ tốt hơn)</span>;
    }
    return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-500/15 text-slate-600 dark:text-slate-300">≈ {pct.toFixed(1)}% (Tương đương)</span>;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 border-b border-slate-200 dark:border-slate-800 pb-2">
            1. Phác đồ gốc (Reference Regimen)
          </h2>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Tổng liều <MathFormula tex="D_1" /> (Gy)</label>
              <input type="number" step="0.5" min="1" value={D1} onChange={(e) => setD1(Math.max(1, parseFloat(e.target.value) || 1))} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-2 text-sm font-mono" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Số fx <MathFormula tex="n_1" /></label>
              <input type="number" step="1" min="1" value={n1} onChange={(e) => setN1(Math.max(1, parseInt(e.target.value, 10) || 1))} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-2 text-sm font-mono" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1"><MathFormula tex="\alpha/\beta" /> Khối u</label>
              <input type="number" step="0.5" min="0.5" value={abTumor} onChange={(e) => setAbTumor(Math.max(0.5, parseFloat(e.target.value) || 0.5))} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-2 text-sm font-mono" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-100 dark:bg-obsidian-800/80 text-xs">
            <div>Liều/fx: <strong className="font-mono text-cyan-600 dark:text-cyan-400">{d1.toFixed(2)} Gy</strong></div>
            <div>BED: <strong className="font-mono">{bedTarget.toFixed(2)} Gy</strong></div>
            <div>EQD2: <strong className="font-mono">{eqd2Target.toFixed(2)} Gy</strong></div>
          </div>

          <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 border-b border-slate-200 dark:border-slate-800 pb-2 pt-2">
            2. Chế độ Quy đổi (Target Regimen)
          </h2>

          <div className="space-y-3">
            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input type="radio" checked={mode === 'A'} onChange={() => setMode('A')} className="text-cyan-500" />
              <span>Chế độ A: Nhập số phân liều mới (<MathFormula tex="n_2" />) → Tính <MathFormula tex="d_2, D_2" /></span>
            </label>
            <div className={`pl-6 ${mode === 'A' ? '' : 'opacity-45 pointer-events-none'}`}>
              <input type="number" min="1" step="1" value={n2Input} onChange={(e) => setN2Input(Math.max(1, parseInt(e.target.value, 10) || 1))} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-2 text-sm font-mono" />
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input type="radio" checked={mode === 'B'} onChange={() => setMode('B')} className="text-cyan-500" />
              <span>Chế độ B: Nhập liều/phân liều mới (<MathFormula tex="d_2" />) → Tính <MathFormula tex="n_2, D_2" /></span>
            </label>
            <div className={`pl-6 ${mode === 'B' ? '' : 'opacity-45 pointer-events-none'}`}>
              <input type="number" min="0.5" step="0.1" value={d2Input} onChange={(e) => setD2Input(Math.max(0.5, parseFloat(e.target.value) || 0.5))} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-2 text-sm font-mono" />
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl border border-cyan-500/40 bg-cyan-500/5 dark:bg-cyan-950/20 p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
            Phác đồ quy đổi đẳng hiệu quả (Chế độ {mode})
          </div>
          <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mt-1 font-mono">
            {D2Rounded.toFixed(2)} Gy / {n2Rounded} fx{' '}
            {mode === 'B' && <span className="text-sm font-normal text-slate-400">(lý thuyết: {n2Exact.toFixed(2)} fx)</span>}
          </div>
          <div className="text-sm text-slate-700 dark:text-slate-200 mt-1">
            Liều mỗi phân liều mới: <span className="font-bold font-mono text-emerald-600 dark:text-emerald-400">{d2.toFixed(2)} Gy/fx</span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {mode === 'A'
              ? `Giữ nguyên BED khối u = ${bedTarget.toFixed(2)} Gy (EQD2 = ${eqd2Target.toFixed(2)} Gy)`
              : `BED thực tế sau làm tròn số buổi: ${actualBed2.toFixed(2)} Gy (sai lệch ${diffPct >= 0 ? '+' : ''}${diffPct.toFixed(1)}%)`}
          </div>
        </div>

        {(oar2Pct > 5 || oar3Pct > 5) && (
          <div className="p-3.5 rounded-xl border border-rose-500/40 bg-rose-500/10 text-xs text-rose-700 dark:text-rose-300 flex gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <strong>Cảnh báo lâm sàng:</strong> Chuyển sang liều phân liều cao hơn ({d2.toFixed(2)} Gy/fx so với {d1.toFixed(2)} Gy/fx) làm{' '}
              <strong>tăng EQD2 trên mô lành (+{Math.max(oar2Pct, oar3Pct).toFixed(1)}%)</strong> dù giữ nguyên hiệu quả trên khối u.
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm overflow-x-auto">
          <h3 className="text-sm font-bold mb-3">Bảng Phân tích Tác động kép lên Khối u &amp; Mô lành (Dual-Impact Analysis)</h3>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                <th className="py-2 px-3 text-left">Cấu trúc mô</th>
                <th className="py-2 px-2 text-right">EQD2 Gốc</th>
                <th className="py-2 px-2 text-right">EQD2 Mới</th>
                <th className="py-2 px-2 text-right">Đánh giá độc tính</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <td className="py-2.5 px-3 font-medium text-cyan-600 dark:text-cyan-400">Khối u (α/β = {abTumor.toFixed(1)} Gy)</td>
                <td className="py-2.5 px-2 text-right font-mono">{eqd2Target.toFixed(1)} Gy</td>
                <td className="py-2.5 px-2 text-right font-mono">{calcEQD2(D2Rounded, d2, abTumor).toFixed(1)} Gy</td>
                <td className="py-2.5 px-2 text-right"><span className="px-2 py-0.5 rounded-full text-xs bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">Đẳng hiệu quả</span></td>
              </tr>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <td className="py-2.5 px-3 font-medium">Mô lành thần kinh / Tủy sống (α/β = 2.0 Gy)</td>
                <td className="py-2.5 px-2 text-right font-mono">{oar2OrigEqd2.toFixed(1)} Gy <span className="text-[11px] text-slate-400">(BED {oar2OrigBed.toFixed(1)})</span></td>
                <td className="py-2.5 px-2 text-right font-mono">{oar2NewEqd2.toFixed(1)} Gy <span className="text-[11px] text-slate-400">(BED {oar2NewBed.toFixed(1)})</span></td>
                <td className="py-2.5 px-2 text-right">{renderBadge(oar2Pct)}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-medium">Mô lành đáp ứng muộn chung (α/β = 3.0 Gy)</td>
                <td className="py-2.5 px-2 text-right font-mono">{oar3OrigEqd2.toFixed(1)} Gy <span className="text-[11px] text-slate-400">(BED {oar3OrigBed.toFixed(1)})</span></td>
                <td className="py-2.5 px-2 text-right font-mono">{oar3NewEqd2.toFixed(1)} Gy <span className="text-[11px] text-slate-400">(BED {oar3NewBed.toFixed(1)})</span></td>
                <td className="py-2.5 px-2 text-right">{renderBadge(oar3Pct)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm">
          <h3 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">Biểu đồ So sánh Phác đồ Gốc vs. Phác đồ Mới</h3>
          <div className="h-60"><ChartCanvas config={chartConfig} /></div>
        </div>
      </div>

      {/* Re-irradiation Cumulative EQD2 with Tissue Recovery Factor */}
      <div className="lg:col-span-12 rounded-2xl border border-amber-500/30 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-amber-600 dark:text-amber-400">
              Cộng dồn Liều Tái xạ trị (Re-irradiation Cumulative EQD2 &amp; Hệ số Phục hồi Mô theo Thời gian)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tính tổng EQD2 tích lũy cho cơ quan lành (ví dụ Tủy sống α/β = 2 Gy) có xét mức độ phục hồi mô lành theo khoảng thời gian giữa 2 đợt chiếu
            </p>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25">
            Gợi ý phục hồi ({reRtIntervalMonths} tháng): {suggestedRecoveryPct}%
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start text-xs">
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] text-slate-500 mb-1">Đợt 1: Tổng liều (Gy)</label>
              <input
                type="number"
                step="0.5"
                value={reRtD1}
                onChange={(e) => setReRtD1(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-500 mb-1">Đợt 1: Số fx</label>
              <input
                type="number"
                min={1}
                value={reRtN1}
                onChange={(e) => setReRtN1(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-500 mb-1">Đợt 2: Tổng liều (Gy)</label>
              <input
                type="number"
                step="0.5"
                value={reRtD2}
                onChange={(e) => setReRtD2(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-500 mb-1">Đợt 2: Số fx</label>
              <input
                type="number"
                min={1}
                value={reRtN2}
                onChange={(e) => setReRtN2(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-500 mb-1">α/β Mô lành (Gy)</label>
              <input
                type="number"
                step="0.5"
                value={reRtAb}
                onChange={(e) => setReRtAb(Math.max(0.5, Number(e.target.value)))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] text-slate-500 mb-1">Thời gian nghỉ (tháng)</label>
              <input
                type="number"
                min={0}
                value={reRtIntervalMonths}
                onChange={(e) => {
                  const m = Math.max(0, Number(e.target.value));
                  setReRtIntervalMonths(m);
                  setReRtCustomRecoveryPct(m < 6 ? 0 : m < 12 ? 25 : m < 24 ? 50 : 60);
                }}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-[11px] text-slate-500 mb-1">
                Hệ số Phục hồi áp dụng ({reRtCustomRecoveryPct}%)
              </label>
              <input
                type="range"
                min={0}
                max={75}
                step={5}
                value={reRtCustomRecoveryPct}
                onChange={(e) => setReRtCustomRecoveryPct(Number(e.target.value))}
                className="w-full accent-amber-500 mt-1"
              />
            </div>
          </div>

          <div className="md:col-span-4 p-4 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">EQD2 Đợt 1 (Gốc → Sau phục hồi):</span>
              <span className="font-mono font-semibold">
                {reRtEqd2Course1.toFixed(1)} → {effectiveEqd2Course1.toFixed(1)} Gy
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">EQD2 Đợt 2:</span>
              <span className="font-mono font-semibold">{reRtEqd2Course2.toFixed(1)} Gy</span>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-baseline justify-between">
              <span className="font-bold text-slate-700 dark:text-slate-200">Tổng EQD2 Cộng dồn:</span>
              <span
                className={`font-mono text-xl font-extrabold ${
                  cumulativeEqd2 > 65
                    ? 'text-rose-500'
                    : cumulativeEqd2 > 54
                    ? 'text-amber-500'
                    : 'text-emerald-500'
                }`}
              >
                {cumulativeEqd2.toFixed(1)} Gy
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
