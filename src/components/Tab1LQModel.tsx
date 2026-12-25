import React, { useMemo, useState } from 'react';
import type { ChartConfiguration } from 'chart.js';
import { AlertTriangle, ArrowUpRight, BookOpen, Search } from 'lucide-react';
import { ChartCanvas } from './ChartCanvas';
import { MathFormula, InlineRichText } from './MathFormula';
import { calcBED, calcEQD2, sfFractionated, sfSingle } from '../math/radiobiology';
import { ALPHA_BETA_REFERENCE_TABLE, type AlphaBetaCategory } from '../data/alphaBetaTableData';
import type { SixRType } from '../types/radiobiology';

interface Tab1Props {
  isDark: boolean;
}

export const Tab1LQModel: React.FC<Tab1Props> = ({ isDark }) => {
  const [abCustom, setAbCustom] = useState(10.0);
  const [alpha, setAlpha] = useState(0.3);
  const [D, setD] = useState(60);
  const [d, setd] = useState(2.0);

  const [showSingle, setShowSingle] = useState(true);
  const [showConv, setShowConv] = useState(true);
  const [showHypo, setShowHypo] = useState(true);
  const [showLateRef, setShowLateRef] = useState(true);

  // 6R states
  const [activeR, setActiveR] = useState<SixRType>('repair');
  const [repairHours, setRepairHours] = useState(6.0);
  const [cellCycleStep, setCellCycleStep] = useState<0 | 1 | 2>(0);
  const [reoxFraction, setReoxFraction] = useState(10);
  const [immuneDoseFx, setImmuneDoseFx] = useState(8);

  // Alpha/Beta reference table states
  const [abCategory, setAbCategory] = useState<'Tất cả' | AlphaBetaCategory>('Tất cả');
  const [abQuery, setAbQuery] = useState('');

  const filteredAlphaBeta = useMemo(() => {
    const q = abQuery.trim().toLowerCase();
    return ALPHA_BETA_REFERENCE_TABLE.filter((row) => {
      if (abCategory !== 'Tất cả' && row.category !== abCategory) return false;
      if (!q) return true;
      return (
        row.tissueVi.toLowerCase().includes(q) ||
        row.tissueEn.toLowerCase().includes(q) ||
        row.rangeText.toLowerCase().includes(q) ||
        row.endpointOrContext.toLowerCase().includes(q) ||
        row.sourceCitation.toLowerCase().includes(q)
      );
    });
  }, [abCategory, abQuery]);

  const beta = alpha / abCustom;
  const nFx = D / d;
  const sfFrac = sfFractionated(D, d, alpha, abCustom);
  const sfSingleVal = sfSingle(D, alpha, abCustom);
  const bedCustom = calcBED(D, d, abCustom);
  const eqd2Custom = calcEQD2(D, d, abCustom);
  const eqd2Late = calcEQD2(D, d, 3.0);

  const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';
  const textColor = isDark ? '#cbd5e1' : '#334155';

  const lqChartConfig = useMemo<ChartConfiguration<'line'>>(() => {
    const steps = 40;
    const doses = Array.from({ length: steps + 1 }, (_, i) => Number(((D / steps) * i).toFixed(1)));
    const alphaLate = 0.2;
    const abLate = 3.0;

    const datasets: ChartConfiguration<'line'>['data']['datasets'] = [];
    if (showSingle) {
      datasets.push({
        label: `1 liều duy nhất - Mô khảo sát (α/β=${abCustom.toFixed(1)} Gy)`,
        data: doses.map((x) => Math.max(1e-12, sfSingle(x, alpha, abCustom))),
        borderColor: '#22d3ee',
        borderWidth: 2.5,
        pointRadius: 0,
        tension: 0.25,
      });
    }
    if (showConv) {
      datasets.push({
        label: `Phân liều chuẩn 2 Gy/fx (α/β=${abCustom.toFixed(1)} Gy)`,
        data: doses.map((x) => Math.max(1e-12, sfFractionated(x, 2.0, alpha, abCustom))),
        borderColor: '#34d399',
        borderWidth: 2.5,
        borderDash: [6, 3],
        pointRadius: 0,
        tension: 0,
      });
    }
    if (showHypo) {
      datasets.push({
        label: `Phác đồ tùy chỉnh ${d.toFixed(2)} Gy/fx (α/β=${abCustom.toFixed(1)} Gy)`,
        data: doses.map((x) => Math.max(1e-12, sfFractionated(x, d, alpha, abCustom))),
        borderColor: '#a78bfa',
        borderWidth: 2.5,
        pointRadius: 0,
        tension: 0,
      });
    }
    if (showLateRef) {
      datasets.push({
        label: 'Mô lành đáp ứng muộn - 1 liều (α/β=3 Gy, α=0.20)',
        data: doses.map((x) => Math.max(1e-12, sfSingle(x, alphaLate, abLate))),
        borderColor: '#f43f5e',
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.25,
      });
      datasets.push({
        label: `Mô lành đáp ứng muộn - ${d.toFixed(2)} Gy/fx (α/β=3 Gy)`,
        data: doses.map((x) => Math.max(1e-12, sfFractionated(x, d, alphaLate, abLate))),
        borderColor: '#fb923c',
        borderWidth: 2,
        borderDash: [4, 4],
        pointRadius: 0,
        tension: 0,
      });
    }

    return {
      type: 'line',
      data: { labels: doses, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, boxWidth: 16, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              title: (items) => `Tổng liều D = ${items[0].label} Gy`,
              label: (ctx) => {
                const v = ctx.parsed.y ?? 1;
                return `${ctx.dataset.label}: SF = ${v < 1e-3 ? v.toExponential(2) : v.toFixed(4)}`;
              },
            },
          },
        },
        scales: {
          x: {
            title: { display: true, text: 'Tổng liều vật lý D (Gy)', color: textColor },
            ticks: { color: textColor, maxTicksLimit: 10 },
            grid: { color: gridColor },
          },
          y: {
            type: 'logarithmic',
            min: 1e-10,
            max: 1,
            title: { display: true, text: 'Tỷ lệ sống sót SF (Log Scale)', color: textColor },
            ticks: {
              color: textColor,
              callback: (val) => {
                const num = Number(val);
                const exp = Math.log10(num);
                if (num === 1) return '1';
                if (Number.isInteger(exp) && exp % 2 === 0) return `1e${exp}`;
                return null;
              },
            },
            grid: { color: gridColor },
          },
        },
      },
    };
  }, [D, d, alpha, abCustom, showSingle, showConv, showHypo, showLateRef, textColor, gridColor]);

  const fourRConfig = useMemo<ChartConfiguration>(() => {
    if (activeR === 'repair') {
      const hours = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];
      const tHalf = 1.5;
      const calcRecovery = (t: number) => {
        const repairFraction = 1 - Math.exp((-Math.LN2 * t) / tHalf);
        const sfNoRepair = sfSingle(8, 0.25, 3.0);
        const sfFullRepair = Math.pow(sfSingle(4, 0.25, 3.0), 2);
        return sfNoRepair + (sfFullRepair - sfNoRepair) * repairFraction;
      };
      return {
        type: 'line',
        data: {
          labels: hours.map((h) => `${h}h`),
          datasets: [
            {
              label: 'Tỷ lệ sống sót sau liều tách đôi (4 Gy + 4 Gy)',
              data: hours.map(calcRecovery),
              borderColor: '#06b6d4',
              backgroundColor: 'rgba(6, 182, 212, 0.15)',
              fill: true,
              tension: 0.35,
              pointRadius: hours.map((h) => (Math.abs(h - repairHours) < 0.3 ? 6 : 2)),
              pointBackgroundColor: '#f59e0b',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: textColor, font: { size: 11 } } } },
          scales: {
            x: { ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Thời gian nghỉ giữa 2 phân liều (giờ)', color: textColor } },
            y: { ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Surviving Fraction (SF)', color: textColor } },
          },
        },
      };
    }

    if (activeR === 'redistribution') {
      const phaseData = [
        [45, 35, 20],
        [38, 56, 6],
        [25, 30, 45],
      ];
      return {
        type: 'bar',
        data: {
          labels: ['Pha G1 (Trung bình)', 'Pha S (Kháng xạ nhất)', 'Pha G2/M (Nhạy xạ nhất)'],
          datasets: [
            {
              label: 'Tỷ lệ % tế bào khối u sống sót',
              data: phaseData[cellCycleStep],
              backgroundColor: ['#38bdf8', '#f59e0b', '#f43f5e'],
              borderRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: textColor }, grid: { display: false } },
            y: { min: 0, max: 70, ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Tỷ lệ (%)', color: textColor } },
          },
        },
      };
    }

    if (activeR === 'reoxygenation') {
      const reoxRate = Math.max(5, Math.round(35 * Math.exp(-reoxFraction / 12)));
      return {
        type: 'doughnut',
        data: {
          labels: ['Tế bào giàu Oxy (Nhạy xạ)', 'Tế bào thiếu Oxy (Kháng xạ)'],
          datasets: [{ data: [100 - reoxRate, reoxRate], backgroundColor: ['#10b981', '#ef4444'], borderWidth: 0 }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } } },
        },
      };
    }

    if (activeR === 'radiosensitivity') {
      const doses = [0, 2, 4, 6, 8, 10];
      return {
        type: 'line',
        data: {
          labels: doses.map((x) => `${x} Gy`),
          datasets: [
            {
              label: 'Rất nhạy (Lymphoma / Seminoma: SF2 ≈ 0.30)',
              data: doses.map((x) => sfSingle(x, 0.55, 10)),
              borderColor: '#10b981',
              borderWidth: 2.5,
              tension: 0.2,
            },
            {
              label: 'Trung bình (Carcinoma biểu mô: SF2 ≈ 0.50)',
              data: doses.map((x) => sfSingle(x, 0.3, 10)),
              borderColor: '#06b6d4',
              borderWidth: 2.5,
              tension: 0.2,
            },
            {
              label: 'Kháng xạ nội tại (Melanoma / GBM: SF2 ≈ 0.72)',
              data: doses.map((x) => sfSingle(x, 0.12, 4)),
              borderColor: '#f43f5e',
              borderWidth: 2.5,
              tension: 0.2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { color: textColor, font: { size: 10 } } } },
          scales: {
            x: { ticks: { color: textColor }, grid: { color: gridColor } },
            y: {
              type: 'logarithmic',
              min: 1e-4,
              max: 1,
              ticks: { color: textColor },
              grid: { color: gridColor },
              title: { display: true, text: 'Surviving Fraction (Log)', color: textColor },
            },
          },
        },
      };
    }

    if (activeR === 'reactivation') {
      const fxDoses = [2, 5, 8, 10, 12, 15, 20];
      const cgasStingCurve = fxDoses.map((dVal) => {
        if (dVal <= 8) return Math.round(20 + (dVal / 8) * 75);
        return Math.max(15, Math.round(95 - (dVal - 8) * 6.5));
      });
      const trex1Curve = fxDoses.map((dVal) => (dVal < 10 ? 10 : Math.min(95, Math.round(10 + (dVal - 10) * 8.5))));
      return {
        type: 'line',
        data: {
          labels: fxDoses.map((dVal) => `${dVal} Gy/fx`),
          datasets: [
            {
              label: 'Kích hoạt miễn dịch cGAS-STING / IFN-I (%)',
              data: cgasStingCurve,
              borderColor: '#06b6d4',
              backgroundColor: 'rgba(6, 182, 212, 0.15)',
              fill: true,
              tension: 0.3,
              pointRadius: fxDoses.map((v) => (Math.abs(v - immuneDoseFx) <= 1 ? 6 : 3)),
              pointBackgroundColor: '#f59e0b',
            },
            {
              label: 'Hoạt hóa Exonuclease TREX1 (Ức chế STING) (%)',
              data: trex1Curve,
              borderColor: '#f43f5e',
              borderDash: [5, 4],
              tension: 0.3,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { color: textColor, font: { size: 10 } } } },
          scales: {
            x: { ticks: { color: textColor }, grid: { color: gridColor } },
            y: { min: 0, max: 105, ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Mức độ đáp ứng tương đối (%)', color: textColor } },
          },
        },
      };
    }

    const days = [0, 7, 14, 21, 28, 35, 42, 49];
    return {
      type: 'line',
      data: {
        labels: days.map((day) => `Ngày ${day}`),
        datasets: [
          {
            label: 'Tái tăng sinh nền (Trước Tk)',
            data: days.map((t) => 1 + t * 0.02),
            borderColor: '#94a3b8',
            borderDash: [5, 5],
            tension: 0.2,
          },
          {
            label: 'Tái tăng sinh nhanh sau Tk = 21 ngày',
            data: days.map((t) => (t <= 21 ? 1 + t * 0.02 : 1.42 + Math.pow((t - 21) / 7, 1.55) * 0.65)),
            borderColor: '#a855f7',
            backgroundColor: 'rgba(168, 85, 247, 0.15)',
            fill: true,
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: textColor, font: { size: 11 } } } },
        scales: {
          x: { ticks: { color: textColor }, grid: { color: gridColor } },
          y: { ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Hệ số tăng sinh tương đối', color: textColor } },
        },
      },
    };
  }, [activeR, repairHours, cellCycleStep, reoxFraction, immuneDoseFx, textColor, gridColor]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Controls */}
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                Tham số Mô hình LQ
              </h2>
              <MathFormula tex="SF = e^{-(\alpha D + \beta d D)}" className="text-xs text-slate-400" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label className="font-medium text-slate-700 dark:text-slate-300">
                  Tỷ số <MathFormula tex="\alpha/\beta" /> (Mô khảo sát)
                </label>
                <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">{abCustom.toFixed(1)} Gy</span>
              </div>
              <input type="range" min="1" max="20" step="0.5" value={abCustom} onChange={(e) => setAbCustom(parseFloat(e.target.value))} className="clinical-slider w-full" />
              <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                <span>1 Gy (Muộn/Tiền liệt)</span>
                <span>10 Gy (U biểu mô)</span>
                <span>20 Gy</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label className="font-medium text-slate-700 dark:text-slate-300">
                  Hệ số tuyến tính <MathFormula tex="\alpha" />
                </label>
                <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">{alpha.toFixed(2)} Gy⁻¹</span>
              </div>
              <input type="range" min="0.05" max="0.60" step="0.01" value={alpha} onChange={(e) => setAlpha(parseFloat(e.target.value))} className="clinical-slider w-full" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label className="font-medium text-slate-700 dark:text-slate-300">Tổng liều vật lý <MathFormula tex="D" /></label>
                <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">{D} Gy</span>
              </div>
              <input type="range" min="2" max="100" step="1" value={D} onChange={(e) => setD(parseInt(e.target.value, 10))} className="clinical-slider w-full" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label className="font-medium text-slate-700 dark:text-slate-300">Liều mỗi phân liều <MathFormula tex="d" /></label>
                <span className="font-mono font-bold text-purple-600 dark:text-purple-400">{d.toFixed(2)} Gy/fx</span>
              </div>
              <input type="range" min="0.5" max="25" step="0.25" value={d} onChange={(e) => setd(parseFloat(e.target.value))} className="clinical-slider w-full" />
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase">Chế độ so sánh đường cong</div>
              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input type="checkbox" checked={showSingle} onChange={(e) => setShowSingle(e.target.checked)} className="rounded text-cyan-500" />
                <span>Xạ trị 1 liều duy nhất (Single Dose)</span>
              </label>
              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input type="checkbox" checked={showConv} onChange={(e) => setShowConv(e.target.checked)} className="rounded text-emerald-500" />
                <span>Phân liều chuẩn (<MathFormula tex="2\text{ Gy/fx}" />)</span>
              </label>
              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input type="checkbox" checked={showHypo} onChange={(e) => setShowHypo(e.target.checked)} className="rounded text-purple-500" />
                <span>Phác đồ tùy chỉnh (<MathFormula tex="d\text{ Gy/fx}" /> / Hypofractionation)</span>
              </label>
              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input type="checkbox" checked={showLateRef} onChange={(e) => setShowLateRef(e.target.checked)} className="rounded text-rose-500" />
                <span>Đối chiếu Mô lành đáp ứng muộn (<MathFormula tex="\alpha/\beta = 3\text{ Gy}" />)</span>
              </label>
            </div>

            {d > 10 && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-700 dark:text-amber-300 flex gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <strong>Lưu ý liều cao (<MathFormula tex="d > 10\text{ Gy/fx}" />):</strong> Ở dải liều SRS/SBRT, mô hình LQ có xu hướng phóng đại mức độ tiêu diệt tế bào; thực tế đường cong trở nên thẳng hơn.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right KPIs & Chart */}
        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-3.5">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Hệ số <MathFormula tex="\beta" /> &amp; Số fx</div>
              <div className="text-sm font-bold font-mono text-slate-900 dark:text-slate-100 mt-0.5">{beta.toFixed(4)} Gy⁻²</div>
              <div className="text-xs font-mono text-cyan-600 dark:text-cyan-400">{nFx.toFixed(1)} fx</div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-3.5">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">SF (Phân liều <MathFormula tex="d" />)</div>
              <div className="text-sm font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-0.5">
                {sfFrac < 1e-4 ? sfFrac.toExponential(2) : sfFrac.toFixed(4)}
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                1 liều: {sfSingleVal < 1e-4 ? sfSingleVal.toExponential(2) : sfSingleVal.toFixed(4)}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-3.5">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">BED / EQD2 (Khảo sát)</div>
              <div className="text-sm font-bold font-mono text-cyan-600 dark:text-cyan-400 mt-0.5">{bedCustom.toFixed(1)} Gy</div>
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400">EQD2: {eqd2Custom.toFixed(1)} Gy</div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-3.5">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">EQD2 Mô lành (<MathFormula tex="\alpha/\beta=3" />)</div>
              <div className="text-sm font-bold font-mono text-rose-600 dark:text-rose-400 mt-0.5">{eqd2Late.toFixed(1)} Gy</div>
              <div className="text-[11px] text-slate-400">Độc tính muộn tương đối</div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Đường cong Sống sót Tế bào (Cell Survival Curve - Log Scale)</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Quan sát sự giao cắt và hiệu ứng bảo vệ mô lành (Fractionation Sparing Effect) khi chia nhỏ liều
            </p>
            <div className="h-80 sm:h-96">
              <ChartCanvas config={lqChartConfig} />
            </div>
          </div>
        </div>
      </div>

      {/* 6R's Interactive Section */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Hiệu ứng 6R trong Sinh học Bức xạ Hiện đại (The 6 R&apos;s of Radiobiology)</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Chọn từng cơ chế (từ 4R kinh điển đến 6R hiện đại gồm Độ nhạy nội tại &amp; Tái kích hoạt Miễn dịch)</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'repair', label: '1. Repair (Sửa chữa)' },
                { id: 'redistribution', label: '2. Redistribution (Chu kỳ)' },
                { id: 'reoxygenation', label: '3. Reoxygenation (Oxy)' },
                { id: 'repopulation', label: '4. Repopulation (Tăng sinh)' },
                { id: 'radiosensitivity', label: '5. Radiosensitivity (Nhạy nội tại)' },
                { id: 'reactivation', label: '6. Reactivation (Miễn dịch)' },
              ] as { id: SixRType; label: string }[]
            ).map((btn) => (
              <button
                key={btn.id}
                onClick={() => setActiveR(btn.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  activeR === btn.id
                    ? 'ring-2 ring-cyan-500 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border-cyan-500/40'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-obsidian-800'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
              {activeR === 'repair' && (
                <>
                  <h4 className="font-semibold text-cyan-600 dark:text-cyan-400 mb-1">1. Repair — Sửa chữa tổn thương dưới liều (Sublethal Damage Repair)</h4>
                  <InlineRichText
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed block"
                    text="Mô lành (đặc biệt đáp ứng muộn với $\alpha/\beta$ nhỏ) sửa chữa tổn thương dưới liều hiệu quả giữa các phân liều ($T_{1/2} \approx 1.5\text{ giờ}$). Khi $\Delta t \ge 6\text{ giờ}$, tỷ lệ sửa chữa đạt $>90\%$ (Elkind recovery)."
                  />
                </>
              )}
              {activeR === 'redistribution' && (
                <>
                  <h4 className="font-semibold text-emerald-600 dark:text-emerald-400 mb-1">2. Redistribution — Tái phân bố chu kỳ tế bào</h4>
                  <InlineRichText
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed block"
                    text="Tế bào ở pha $G_2/M$ nhạy cảm nhất, pha $S$ muộn kháng nhất. Ngay sau 1 phân liều, tế bào $G_2/M$ bị tiêu diệt, để lại quần thể giàu pha $S$. Sau 12–24h, tế bào tiến vào $G_2/M$ giúp phân liều sau hiệu quả hơn."
                  />
                </>
              )}
              {activeR === 'reoxygenation' && (
                <>
                  <h4 className="font-semibold text-amber-600 dark:text-amber-400 mb-1">3. Reoxygenation — Tái oxy hóa khối u (OER)</h4>
                  <InlineRichText
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed block"
                    text="Tế bào thiếu oxy kháng phóng xạ gấp $2.5 - 3.0$ lần ($\text{OER} \approx 3$). Khi tế bào giàu oxy chết đi, khối u co lại và oxy khuếch tán vào vùng lõi thiếu oxy để các phân liều sau tiêu diệt tiếp."
                  />
                </>
              )}
              {activeR === 'repopulation' && (
                <>
                  <h4 className="font-semibold text-purple-600 dark:text-purple-400 mb-1">4. Repopulation — Tái tăng sinh (Accelerated Repopulation)</h4>
                  <InlineRichText
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed block"
                    text="Mô lành đáp ứng sớm tái tăng sinh giúp hồi phục. Tuy nhiên, khối u cũng kích hoạt Tái tăng sinh nhanh sau thời gian trễ $T_k \approx 21 - 28\text{ ngày}$, gây mất $\approx 0.6 - 0.9\text{ Gy/ngày}$ nếu kéo dài liệu trình."
                  />
                </>
              )}
              {activeR === 'radiosensitivity' && (
                <>
                  <h4 className="font-semibold text-indigo-600 dark:text-indigo-400 mb-1">5. Radiosensitivity — Độ nhạy cảm phóng xạ nội tại (Steel&apos;s 5th R)</h4>
                  <InlineRichText
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed block"
                    text="Độ nhạy nội tại (đặc trưng bởi $SF_2$ — tỷ lệ sống sót tại $2\text{ Gy}$) khác nhau rất lớn giữa các loại u do khác biệt gen sửa chữa DNA ($ATM, BRCA1/2, TP53$). U tinh/Lymphoma cực nhạy ($SF_2 \approx 0.30$), còn Melanoma/GBM rất kháng ($SF_2 > 0.70$)."
                  />
                </>
              )}
              {activeR === 'reactivation' && (
                <>
                  <h4 className="font-semibold text-rose-600 dark:text-rose-400 mb-1">6. Reactivation — Tái kích hoạt Miễn dịch chống U (6th R)</h4>
                  <InlineRichText
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed block"
                    text="Xạ trị gây chết tế bào sinh miễn dịch (ICD), giải phóng kháng nguyên u, HMGB1, ATP và DNA bào tương kích hoạt trục $\text{cGAS-STING} \rightarrow \text{IFN-I}$, tạo hiệu ứng Abscopal khi phối hợp Anti-PD-1/CTLA-4. Cửa sổ tối ưu thường ở mức $8\text{ Gy} \times 3\text{ fx}$; liều $>12-18\text{ Gy/fx}$ cảm ứng TREX1 phân hủy DNA."
                  />
                </>
              )}
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
              {activeR === 'repair' && (
                <div className="flex items-center justify-between gap-4">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Khoảng cách <MathFormula tex="\Delta t" />: <span className="text-cyan-500 font-bold">{repairHours.toFixed(1)} giờ</span>
                  </label>
                  <input type="range" min="0" max="12" step="0.5" value={repairHours} onChange={(e) => setRepairHours(parseFloat(e.target.value))} className="clinical-slider w-44" />
                </div>
              )}
              {activeR === 'redistribution' && (
                <div className="flex flex-wrap gap-2">
                  {[
                    { idx: 0 as const, label: '1. Trước chiếu xạ' },
                    { idx: 1 as const, label: '2. Ngay sau 1 phân liều' },
                    { idx: 2 as const, label: '3. Sau 18h tái phân bố' },
                  ].map((b) => (
                    <button
                      key={b.idx}
                      onClick={() => setCellCycleStep(b.idx)}
                      className={`px-2.5 py-1 text-xs rounded border ${
                        cellCycleStep === b.idx
                          ? 'bg-cyan-500/15 border-cyan-500 text-cyan-600 dark:text-cyan-300 font-semibold'
                          : 'border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              )}
              {activeR === 'reoxygenation' && (
                <div className="flex items-center justify-between gap-4">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Tiến trình: <span className="text-amber-500 font-bold">Phân liều thứ {reoxFraction}</span>
                  </label>
                  <input type="range" min="1" max="30" step="1" value={reoxFraction} onChange={(e) => setReoxFraction(parseInt(e.target.value, 10))} className="clinical-slider w-44" />
                </div>
              )}
              {activeR === 'repopulation' && (
                <span className="text-xs text-slate-500 dark:text-slate-400 italic">
                  Đồ thị minh họa tốc độ tái tăng sinh tương đối theo thời gian điều trị T (ngày)
                </span>
              )}
              {activeR === 'radiosensitivity' && (
                <span className="text-xs text-slate-500 dark:text-slate-400 italic">
                  So sánh đường cong sống sót theo $SF_2$ nội tại của 3 nhóm mô học khối u
                </span>
              )}
              {activeR === 'reactivation' && (
                <div className="flex items-center justify-between gap-4">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Liều/fx khảo sát: <span className="text-cyan-500 font-bold">{immuneDoseFx} Gy/fx</span>
                  </label>
                  <input type="range" min="2" max="20" step="1" value={immuneDoseFx} onChange={(e) => setImmuneDoseFx(parseInt(e.target.value, 10))} className="clinical-slider w-44" />
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 h-64">
            <ChartCanvas config={fourRConfig} />
          </div>
        </div>
      </div>

      {/* Alpha/Beta Reference Lookup Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>
                Bảng tra Tỷ số <MathFormula tex="\alpha/\beta" /> (Trích dẫn Giáo trình &amp; Nghiên cứu Quốc tế)
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Tổng hợp từ Basic Clinical Radiobiology (6th ed.), Hall &amp; Giaccia (8th ed.), QUANTEC (2010), HyTEC (2021), START-A/B, CHHiP &amp; GEC-ESTRO. Nhấn <strong>Áp dụng</strong> để đưa vào mô phỏng LQ phía trên.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={abQuery}
              onChange={(e) => setAbQuery(e.target.value)}
              placeholder="Tìm loại u, cơ quan, tác giả..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['Tất cả', 'Khối u (Tumors)', 'Mô lành Đáp ứng Sớm', 'Mô lành Đáp ứng Muộn'] as const).map((cat) => {
            const active = abCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setAbCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                    : 'bg-slate-50 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-obsidian-800/70 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <th className="py-2.5 px-3 font-semibold">Khối u / Cơ quan</th>
                <th className="py-2.5 px-3 font-semibold">Phân nhóm</th>
                <th className="py-2.5 px-3 font-semibold">Tỷ số <MathFormula tex="\alpha/\beta" /></th>
                <th className="py-2.5 px-3 font-semibold">Ý nghĩa lâm sàng / Endpoint</th>
                <th className="py-2.5 px-3 font-semibold">Nguồn trích dẫn (Giáo trình / Nghiên cứu)</th>
                <th className="py-2.5 px-3 font-semibold text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredAlphaBeta.map((row) => {
                const isSelected = Math.abs(abCustom - row.recommendedValue) < 0.01;
                return (
                  <tr
                    key={row.id}
                    className={`hover:bg-slate-50/70 dark:hover:bg-obsidian-800/30 ${
                      isSelected ? 'bg-cyan-500/5' : ''
                    }`}
                  >
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-slate-800 dark:text-slate-100">{row.tissueVi}</div>
                      <div className="text-[11px] text-slate-400">{row.tissueEn}</div>
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span
                        className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                          row.category === 'Khối u (Tumors)'
                            ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300'
                            : row.category === 'Mô lành Đáp ứng Sớm'
                              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                              : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        }`}
                      >
                        {row.category}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold text-cyan-700 dark:text-cyan-400 whitespace-nowrap">
                      <div>{row.recommendedValue.toFixed(1)} Gy</div>
                      <div className="text-[10px] font-normal text-slate-500 dark:text-slate-400">
                        {row.rangeText}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 max-w-xs">
                      {row.endpointOrContext}
                    </td>
                    <td className="py-2.5 px-3 text-[11px] text-slate-500 dark:text-slate-400 max-w-xs">
                      {row.sourceCitation}
                    </td>
                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => {
                          setAbCustom(row.recommendedValue);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                          isSelected
                            ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                            : 'bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400'
                        }`}
                      >
                        <span>{isSelected ? 'Đang dùng' : 'Áp dụng'}</span>
                        {!isSelected && <ArrowUpRight className="w-3 h-3" />}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
