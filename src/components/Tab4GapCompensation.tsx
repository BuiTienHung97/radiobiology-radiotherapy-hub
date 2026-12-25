import React, { useMemo, useState } from 'react';
import type { ChartConfiguration } from 'chart.js';
import { CalendarDays, Table as TableIcon } from 'lucide-react';
import { addDaysUTC, calcGapCompensation } from '../math/radiobiology';
import type { CalendarDayEntry, GapParams, StrategyId } from '../types/radiobiology';
import { ChartCanvas } from './ChartCanvas';
import { MathFormula } from './MathFormula';

interface Tab4Props {
  isDark: boolean;
}

const WEEKDAY_HEADERS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

function fmtShortDate(iso: string): string {
  const [, m, d] = iso.split('-');
  return `${d}/${m}`;
}

function fmtFullDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function getDayName(dow: number): string {
  const names = ['CN', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
  return names[dow] ?? '';
}

export const Tab4GapCompensation: React.FC<Tab4Props> = ({ isDark }) => {
  const [startDate, setStartDate] = useState('2026-11-02');
  const [nPlanned, setNPlanned] = useState(35);
  const [dPlanned, setDPlanned] = useState(2.0);
  const [Tk, setTk] = useState(21);
  const [K, setK] = useState(0.6);
  const [gapStartDate, setGapStartDate] = useState('2026-11-23');
  const [gapDays, setGapDays] = useState(7);
  const [abTumor, setAbTumor] = useState(10.0);
  const [abOar, setAbOar] = useState(3.0);
  const [activeStrategy, setActiveStrategy] = useState<StrategyId>('bid');
  const [calendarView, setCalendarView] = useState<'grid' | 'table'>('grid');

  const safeGapStart = gapStartDate <= startDate ? addDaysUTC(startDate, 7) : gapStartDate;
  const gapEndDate = addDaysUTC(safeGapStart, Math.max(1, gapDays) - 1);

  const params: GapParams = useMemo(
    () => ({
      startDate,
      nPlanned: Math.max(2, nPlanned),
      dPlanned: Math.max(0.5, dPlanned),
      Tk: Math.max(0, Tk),
      K: Math.max(0, K),
      gapStartDate: safeGapStart,
      gapDays: Math.max(1, gapDays),
      abTumor: Math.max(0.5, abTumor),
      abOar: Math.max(0.5, abOar),
    }),
    [startDate, nPlanned, dPlanned, Tk, K, safeGapStart, gapDays, abTumor, abOar]
  );

  const res = useMemo(() => calcGapCompensation(params), [params]);
  const selectedStrat = res.strategies[activeStrategy];

  const textColor = isDark ? '#cbd5e1' : '#334155';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';

  const timelineConfig = useMemo<ChartConfiguration<'line'>>(() => {
    const maxLen = Math.max(
      res.plannedSchedule.length,
      res.uncompSchedule.length,
      selectedStrat.schedule.length
    );
    const labels = Array.from({ length: maxLen }, (_, i) => fmtShortDate(addDaysUTC(startDate, i)));

    const padCurve = (sched: CalendarDayEntry[]) => {
      const lastVal = sched[sched.length - 1]?.cumBedTumor ?? 0;
      return Array.from({ length: maxLen }, (_, i) => (i < sched.length ? sched[i].cumBedTumor : lastVal));
    };

    return {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: `Lý tưởng (Kết thúc ${fmtShortDate(res.plannedEndDate)})`,
            data: padCurve(res.plannedSchedule),
            borderColor: '#10b981',
            borderDash: [5, 4],
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.1,
          },
          {
            label: `Thực tế không bù (Kết thúc ${fmtShortDate(res.uncompEndDate)})`,
            data: padCurve(res.uncompSchedule),
            borderColor: '#f43f5e',
            borderWidth: 2.5,
            pointRadius: 0,
            tension: 0.1,
          },
          {
            label: `${selectedStrat.name.split(':')[0]} (Kết thúc ${fmtShortDate(selectedStrat.endDate)})`,
            data: padCurve(selectedStrat.schedule),
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.12)',
            fill: true,
            borderWidth: 2.5,
            pointRadius: 0,
            tension: 0.1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              title: (items) => `Ngày ${items[0].label} (Ngày thứ ${items[0].dataIndex})`,
              label: (item) => `${item.dataset.label}: BED = ${(item.parsed.y ?? 0).toFixed(1)} Gy`,
            },
          },
        },
        scales: {
          x: {
            ticks: { color: textColor, maxTicksLimit: 12 },
            grid: { color: gridColor },
            title: { display: true, text: 'Ngày thực tế trên lịch', color: textColor },
          },
          y: {
            ticks: { color: textColor },
            grid: { color: gridColor },
            title: { display: true, text: 'BED tích lũy hiệu chỉnh thời gian (Gy)', color: textColor },
          },
        },
      },
    };
  }, [res, selectedStrat, startDate, textColor, gridColor]);

  // Build weekly grid rows (Mon=0 .. Sun=6) for selectedStrat.schedule
  const weeklyRows = useMemo(() => {
    const sched = selectedStrat.schedule;
    if (sched.length === 0) return [];
    const firstDowMon0 = (sched[0].dayOfWeek + 6) % 7; // Mon=0 .. Sun=6
    const cells: (CalendarDayEntry | null)[] = Array(firstDowMon0).fill(null);
    sched.forEach((entry) => cells.push(entry));
    while (cells.length % 7 !== 0) cells.push(null);

    const weeks: (CalendarDayEntry | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push(cells.slice(i, i + 7));
    }
    return weeks;
  }, [selectedStrat]);

  const { bid, weekend, hypo, extra_fx } = res.strategies;
  const strategyCards = [
    {
      s: bid,
      badge: 'Ưu tiên cao (Giữ nguyên T)',
      badgeColor: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
      summary: `Chiếu 2 lần/ngày (cách nhau ≥ 6 giờ) trong ${bid.bidDays} ngày để hoàn thành đúng ${fmtFullDate(bid.endDate)} (T = ${bid.tFinal} ngày).`,
      pros: 'Giữ nguyên tổng thời gian T, không mất hiệu quả do tái tăng sinh, không tăng liều/fx lên mô lành.',
      cons: 'Đòi hỏi lịch máy, bắt buộc giãn cách ≥ 6 giờ giữa 2 lần chiếu để tránh Incomplete Repair.',
    },
    {
      s: weekend,
      badge: 'Ít độc tính mô lành',
      badgeColor: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
      summary: `Chiếu bù ${weekend.weekendDaysUsed} ngày Thứ 7 / Chủ nhật. Kết thúc ${fmtFullDate(weekend.endDate)} (T = ${weekend.tFinal} ngày).`,
      pros: 'Giữ nguyên 1 lần/ngày và liều chuẩn, an toàn tuyệt đối về sửa chữa tổn thương dưới liều.',
      cons: (weekend.bedShortfall ?? 0) > 0.2 ? `Còn thiếu ${(weekend.bedShortfall ?? 0).toFixed(1)} Gy BED nếu kỳ nghỉ quá dài.` : 'Phụ thuộc nhân lực vận hành cuối tuần.',
    },
    {
      s: hypo,
      badge: hypo.oarDeltaPct > 5 ? 'Cảnh báo độc tính muộn' : 'Khả thi nếu kiểm soát OAR',
      badgeColor: hypo.oarDeltaPct > 5 ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400' : 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
      summary: `Tăng liều ${hypo.nRemaining} buổi còn lại lên ${hypo.dNew.toFixed(2)} Gy/fx (kết thúc ${fmtFullDate(hypo.endDate)}).`,
      pros: 'Không cần chiếu 2 lần/ngày hay cuối tuần, bù đủ 100% BED khối u.',
      cons: `EQD2 mô lành tăng +${hypo.oarDeltaPct.toFixed(1)}% (lên ${hypo.oarEqd2.toFixed(1)} Gy). Tránh nếu OAR sát ngưỡng QUANTEC.`,
    },
    {
      s: extra_fx,
      badge: 'Kéo dài liệu trình',
      badgeColor: 'bg-purple-500/15 text-purple-600 dark:text-purple-400',
      summary: `Thêm +${extra_fx.extraFx} buổi (${params.dPlanned} Gy/fx) cuối liệu trình. Tổng ${extra_fx.nTotal} fx, kết thúc ${fmtFullDate(extra_fx.endDate)}.`,
      pros: 'Giữ nguyên liều mỗi phân liều thấp, dễ triển khai hành chính.',
      cons: `Kéo dài tới T = ${extra_fx.tFinal} ngày; EQD2 OAR tăng +${extra_fx.oarDeltaPct.toFixed(1)}%.`,
    },
  ];

  const getCellStyle = (entry: CalendarDayEntry) => {
    switch (entry.status) {
      case 'delivered':
        return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300';
      case 'gap':
        return 'bg-rose-500/15 border-rose-500/50 text-rose-700 dark:text-rose-300';
      case 'bid':
        return 'bg-cyan-500/20 border-cyan-500/60 text-cyan-800 dark:text-cyan-200 ring-1 ring-cyan-500/40';
      case 'weekend_comp':
        return 'bg-teal-500/20 border-teal-500/60 text-teal-800 dark:text-teal-200 ring-1 ring-teal-500/40';
      case 'hypo':
        return 'bg-amber-500/15 border-amber-500/50 text-amber-800 dark:text-amber-200';
      case 'extra_fx':
        return 'bg-purple-500/20 border-purple-500/60 text-purple-800 dark:text-purple-200 ring-1 ring-purple-500/40';
      case 'planned_remaining':
        return 'bg-slate-100 dark:bg-obsidian-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200';
      default:
        return 'bg-slate-50/50 dark:bg-obsidian-950/50 border-slate-200/60 dark:border-slate-800/50 text-slate-400 opacity-60';
    }
  };

  const getStatusLabel = (entry: CalendarDayEntry) => {
    switch (entry.status) {
      case 'delivered':
        return 'Đã chiếu';
      case 'gap':
        return 'Nghỉ gián đoạn';
      case 'bid':
        return 'Bù BID (≥6h)';
      case 'weekend_comp':
        return 'Bù cuối tuần';
      case 'hypo':
        return `Tăng liều (${entry.doseToday.toFixed(2)} Gy)`;
      case 'extra_fx':
        return 'Buổi bù thêm';
      case 'planned_remaining':
        return 'Chiếu chuẩn';
      default:
        return 'Nghỉ T7/CN';
    }
  };

  return (
    <div className="space-y-6">
      {/* Inputs */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Thông số Lịch Xạ trị Thực tế &amp; Gián đoạn (RCR Guidelines)
            </h2>
            <MathFormula tex="\text{BED} = n \cdot d\left(1 + \frac{d}{\alpha/\beta}\right) - K \cdot \max(0, T - T_k)" className="text-xs text-slate-500 dark:text-slate-400" />
          </div>
          <select
            onChange={(e) => e.target.value && setK(parseFloat(e.target.value))}
            defaultValue=""
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-1.5 text-xs"
          >
            <option value="">-- Chọn hệ số mất liều K theo loại u --</option>
            <option value="0.6">U tăng sinh nhanh (Đầu cổ / Phổi / CTC): K = 0.6 Gy/ngày</option>
            <option value="0.9">U tăng sinh rất nhanh (H&amp;N tiến triển): K = 0.9 Gy/ngày</option>
            <option value="0.2">U tăng sinh chậm (Tuyến tiền liệt / Vú): K = 0.2 Gy/ngày</option>
          </select>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
          <div>
            <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Ngày bắt đầu xạ trị</label>
            <input type="date" value={startDate} onChange={(e) => e.target.value && setStartDate(e.target.value)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono" />
          </div>
          <div>
            <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Số fx dự kiến (<MathFormula tex="n" />)</label>
            <input type="number" min="2" max="50" value={nPlanned} onChange={(e) => setNPlanned(parseInt(e.target.value, 10) || 2)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-1.5 font-mono" />
          </div>
          <div>
            <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Liều/fx (<MathFormula tex="d" />, Gy)</label>
            <input type="number" step="0.1" min="0.5" value={dPlanned} onChange={(e) => setDPlanned(parseFloat(e.target.value) || 0.5)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-1.5 font-mono" />
          </div>
          <div>
            <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Ngày bắt đầu nghỉ</label>
            <input type="date" value={safeGapStart} onChange={(e) => e.target.value && setGapStartDate(e.target.value)} className="w-full rounded-lg border border-rose-400/60 dark:border-rose-500/40 bg-slate-50 dark:bg-obsidian-800 px-2.5 py-1.5 font-mono" />
          </div>
          <div>
            <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Số ngày nghỉ (<MathFormula tex="\Delta T" />)</label>
            <input type="number" min="1" max="30" value={gapDays} onChange={(e) => setGapDays(parseInt(e.target.value, 10) || 1)} className="w-full rounded-lg border border-rose-400/60 dark:border-rose-500/40 bg-slate-50 dark:bg-obsidian-800 px-3 py-1.5 font-mono" />
            <div className="text-[10px] text-rose-500 mt-0.5 font-mono">Hết ngày {fmtFullDate(gapEndDate)}</div>
          </div>

          <div>
            <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Khởi phát tái tăng sinh (<MathFormula tex="T_k" />)</label>
            <input type="number" min="0" value={Tk} onChange={(e) => setTk(parseInt(e.target.value, 10) || 0)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-1.5 font-mono" />
          </div>
          <div>
            <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Hệ số mất liều <MathFormula tex="K" /> (Gy/ngày)</label>
            <input type="number" step="0.05" min="0" value={K} onChange={(e) => setK(parseFloat(e.target.value) || 0)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-1.5 font-mono" />
          </div>
          <div>
            <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1"><MathFormula tex="\alpha/\beta" /> Khối u (Gy)</label>
            <input type="number" step="0.5" min="0.5" value={abTumor} onChange={(e) => setAbTumor(parseFloat(e.target.value) || 0.5)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-1.5 font-mono" />
          </div>
          <div>
            <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1"><MathFormula tex="\alpha/\beta" /> Mô lành (Gy)</label>
            <input type="number" step="0.5" min="0.5" value={abOar} onChange={(e) => setAbOar(parseFloat(e.target.value) || 0.5)} className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-1.5 font-mono" />
          </div>
          <div className="flex flex-col justify-end">
            <div className="p-2 rounded-lg bg-slate-100 dark:bg-obsidian-800 text-[11px] font-mono text-slate-600 dark:text-slate-300 text-center">
              Dự kiến xong: <strong>{fmtFullDate(res.plannedEndDate)}</strong> ({res.TPlanned} ngày)
            </div>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Tiến độ trước nghỉ</div>
          <div className="text-lg font-bold font-mono mt-1">{res.nDelivered} / {params.nPlanned} fx</div>
          <div className="text-[11px] text-slate-400">Tổng liều: {res.DPlanned.toFixed(1)} Gy • Còn {res.nRemaining} fx</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">BED Mục tiêu (T = {res.TPlanned} ngày)</div>
          <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">{res.bedTarget.toFixed(1)} Gy</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">BED Không bù (T = {res.TDelayed} ngày)</div>
          <div className="text-xl font-bold font-mono text-amber-600 dark:text-amber-400 mt-1">{res.bedUncompensated.toFixed(1)} Gy</div>
          <div className="text-[11px] text-slate-400">Xong ngày {fmtFullDate(res.uncompEndDate)}</div>
        </div>
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 dark:bg-rose-950/20 p-4">
          <div className="text-xs text-rose-600 dark:text-rose-400 font-medium">Lượng BED bị mất do gián đoạn</div>
          <div className="text-lg font-bold font-mono text-rose-600 dark:text-rose-400 mt-1">
            -{res.bedLoss.toFixed(1)} Gy <span className="text-xs">(≈ {res.eqd2Loss.toFixed(1)} Gy EQD2)</span>
          </div>
        </div>
      </div>

      {/* Strategies + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-3">
          <h3 className="text-sm font-bold">Đề xuất 4 Phương án Bù liều (Chọn để xem trên Lịch &amp; Đồ thị)</h3>
          {strategyCards.map(({ s, badge, badgeColor, summary, pros, cons }) => {
            const isSel = s.id === activeStrategy;
            return (
              <div
                key={s.id}
                onClick={() => setActiveStrategy(s.id)}
                className={`cursor-pointer rounded-xl border p-4 transition-all ${
                  isSel
                    ? 'border-cyan-500 ring-2 ring-cyan-500/40 bg-cyan-500/5 dark:bg-cyan-950/25'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 hover:border-cyan-400'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h4 className="font-semibold text-sm">{s.name}</h4>
                  <span className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-medium ${badgeColor}`}>{badge}</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200 mb-2">{summary}</p>
                <div className="space-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <div><span className="text-emerald-600 dark:text-emerald-400 font-semibold">Ưu điểm:</span> {pros}</div>
                  <div><span className="text-amber-600 dark:text-amber-400 font-semibold">Lưu ý:</span> {cons}</div>
                </div>
                <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-mono">
                  <span>BED đạt: <strong className="text-cyan-600 dark:text-cyan-400">{s.bedTumor.toFixed(1)} Gy</strong></span>
                  <span>OAR EQD2: <strong>{s.oarEqd2.toFixed(1)} Gy</strong></span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm sticky top-28">
            <h3 className="text-sm font-bold mb-1">Biểu đồ Tiến trình Tích lũy BED theo Ngày Thực tế</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Đường lý tưởng vs. sụt giảm do nghỉ xạ trị vs. phục hồi theo {selectedStrat.name.split(':')[0]}
            </p>
            <div className="h-80 sm:h-96">
              <ChartCanvas config={timelineConfig} />
            </div>
          </div>
        </div>
      </div>

      {/* Real-Calendar Schedule Section */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              Bảng Lịch Xạ trị Thực tế — {selectedStrat.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Từ {fmtFullDate(startDate)} đến {fmtFullDate(selectedStrat.endDate)} ({selectedStrat.nTotal} phân liều • Tổng thời gian T = {selectedStrat.tFinal} ngày)
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-obsidian-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setCalendarView('grid')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                calendarView === 'grid'
                  ? 'bg-white dark:bg-obsidian-900 text-cyan-600 dark:text-cyan-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Lịch Tuần</span>
            </button>
            <button
              onClick={() => setCalendarView('table')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                calendarView === 'table'
                  ? 'bg-white dark:bg-obsidian-900 text-cyan-600 dark:text-cyan-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>Bảng Chi tiết</span>
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-2 text-[11px]">
          <span className="px-2 py-0.5 rounded border bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300">Đã chiếu trước nghỉ</span>
          <span className="px-2 py-0.5 rounded border bg-rose-500/15 border-rose-500/50 text-rose-700 dark:text-rose-300">Nghỉ gián đoạn</span>
          <span className="px-2 py-0.5 rounded border bg-slate-100 dark:bg-obsidian-800 border-slate-300 dark:border-slate-700">Chiếu chuẩn</span>
          <span className="px-2 py-0.5 rounded border bg-cyan-500/20 border-cyan-500/60 text-cyan-700 dark:text-cyan-300">Bù BID (2 lần/ngày)</span>
          <span className="px-2 py-0.5 rounded border bg-teal-500/20 border-teal-500/60 text-teal-700 dark:text-teal-300">Bù Thứ 7 / CN</span>
          <span className="px-2 py-0.5 rounded border bg-amber-500/15 border-amber-500/50 text-amber-700 dark:text-amber-300">Tăng liều d_new</span>
          <span className="px-2 py-0.5 rounded border bg-purple-500/20 border-purple-500/60 text-purple-700 dark:text-purple-300">Buổi bù cuối liệu trình</span>
        </div>

        {calendarView === 'grid' ? (
          <div className="overflow-x-auto">
            <div className="min-w-[680px] space-y-2">
              <div className="grid grid-cols-8 gap-2 text-center text-xs font-bold text-slate-500 dark:text-slate-400 pb-1">
                <div>Tuần</div>
                {WEEKDAY_HEADERS.map((h) => (
                  <div key={h}>{h}</div>
                ))}
              </div>
              {weeklyRows.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-cols-8 gap-2 items-stretch">
                  <div className="flex items-center justify-center text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-obsidian-800/50 rounded-lg border border-slate-200/70 dark:border-slate-800">
                    Tuần {wIdx + 1}
                  </div>
                  {week.map((entry, cIdx) =>
                    entry ? (
                      <div key={entry.date} className={`rounded-lg border p-2 text-[11px] flex flex-col justify-between min-h-[70px] ${getCellStyle(entry)}`}>
                        <div className="flex items-center justify-between font-mono font-bold">
                          <span>{fmtShortDate(entry.date)}</span>
                          <span className="text-[10px] opacity-75">N{entry.dayIndex}</span>
                        </div>
                        {entry.fxNumbers.length > 0 ? (
                          <div className="mt-1">
                            <div className="font-semibold">
                              {entry.fxNumbers.length === 2
                                ? `Fx ${entry.fxNumbers[0]} & ${entry.fxNumbers[1]}`
                                : `Fx #${entry.fxNumbers[0]}`}
                            </div>
                            <div className="text-[10px] font-mono opacity-90">
                              {entry.doseToday.toFixed(2)} Gy {entry.status === 'bid' ? '(BID)' : ''}
                            </div>
                          </div>
                        ) : (
                          <div className="mt-1 text-[10px] font-medium">
                            {entry.status === 'gap' ? 'NGHỈ SỰ CỐ' : 'Nghỉ T7/CN'}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div key={`empty-${wIdx}-${cIdx}`} className="rounded-lg border border-dashed border-slate-200/50 dark:border-slate-800/40 min-h-[70px]" />
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-h-96 overflow-y-auto overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 z-10">
                <tr>
                  <th className="py-2 px-3 text-left">Ngày thực tế</th>
                  <th className="py-2 px-2 text-left">Thứ</th>
                  <th className="py-2 px-2 text-center">Ngày thứ (T)</th>
                  <th className="py-2 px-2 text-left">Trạng thái</th>
                  <th className="py-2 px-2 text-center">Phân liều (Fx)</th>
                  <th className="py-2 px-2 text-right">Liều trong ngày</th>
                  <th className="py-2 px-3 text-right">BED tích lũy</th>
                </tr>
              </thead>
              <tbody>
                {selectedStrat.schedule.map((entry) => (
                  <tr
                    key={entry.date}
                    className={`border-b border-slate-200 dark:border-slate-800/70 ${
                      entry.status === 'gap'
                        ? 'bg-rose-500/10'
                        : entry.status === 'bid'
                        ? 'bg-cyan-500/10'
                        : entry.status === 'weekend_comp'
                        ? 'bg-teal-500/10'
                        : entry.status === 'extra_fx'
                        ? 'bg-purple-500/10'
                        : ''
                    }`}
                  >
                    <td className="py-1.5 px-3 font-mono font-medium">{fmtFullDate(entry.date)}</td>
                    <td className="py-1.5 px-2">{getDayName(entry.dayOfWeek)}</td>
                    <td className="py-1.5 px-2 text-center font-mono">N{entry.dayIndex}</td>
                    <td className="py-1.5 px-2 font-medium">{getStatusLabel(entry)}</td>
                    <td className="py-1.5 px-2 text-center font-mono">
                      {entry.fxNumbers.length > 0 ? entry.fxNumbers.map((n) => `#${n}`).join(', ') : '—'}
                    </td>
                    <td className="py-1.5 px-2 text-right font-mono">
                      {entry.doseToday > 0 ? `${entry.doseToday.toFixed(2)} Gy` : '0.00 Gy'}
                    </td>
                    <td className="py-1.5 px-3 text-right font-mono text-cyan-600 dark:text-cyan-400">
                      {entry.cumBedTumor.toFixed(1)} Gy
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
