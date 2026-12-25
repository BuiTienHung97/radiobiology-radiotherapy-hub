import React, { useMemo, useState } from 'react';
import { FileText, HelpCircle, Search, ShieldAlert, ShieldCheck, Zap } from 'lucide-react';
import {
  HYTEC_FULL_DATA,
  QUANTEC_FULL_DATA,
  type QuantecOrganEntry,
  type QuantecRegion,
} from '../data/quantecFullData';

type StandardVersion = 'quantec' | 'hytec';

const REGION_FILTERS: Array<'Tất cả' | QuantecRegion> = [
  'Tất cả',
  'Thần kinh TW & Đầu - Cổ',
  'Lồng ngực',
  'Ổ bụng',
  'Tiểu khung',
];

const ARCH_FILTERS: Array<'Tất cả' | QuantecOrganEntry['architecture']> = [
  'Tất cả',
  'Serial (Chuỗi)',
  'Parallel (Song song)',
  'Mixed (Hỗn hợp)',
];

const ARCH_BADGE_MAP: Record<QuantecOrganEntry['architecture'], string> = {
  'Serial (Chuỗi)': 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
  'Parallel (Song song)': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
  'Mixed (Hỗn hợp)': 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
  'Serial / Mixed': 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
} as Record<string, string>;

export const Module3OarQuantec: React.FC = () => {
  const [standard, setStandard] = useState<StandardVersion>('quantec');
  const [selectedRegion, setSelectedRegion] = useState<'Tất cả' | QuantecRegion>('Tất cả');
  const [selectedArch, setSelectedArch] = useState<'Tất cả' | QuantecOrganEntry['architecture']>('Tất cả');
  const [query, setQuery] = useState('');

  const dataset = standard === 'quantec' ? QUANTEC_FULL_DATA : HYTEC_FULL_DATA;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dataset.filter((item) => {
      if (selectedRegion !== 'Tất cả' && item.region !== selectedRegion) return false;
      if (selectedArch !== 'Tất cả') {
        if (selectedArch === 'Mixed (Hỗn hợp)') {
          if (!item.architecture.includes('Mixed')) return false;
        } else if (item.architecture !== selectedArch) {
          return false;
        }
      }

      if (!q) return true;
      return (
        item.organVi.toLowerCase().includes(q) ||
        item.organEn.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.clinicalNotes.toLowerCase().includes(q) ||
        item.rows.some(
          (r) =>
            r.doseVolumeLimit.toLowerCase().includes(q) ||
            r.endpoint.toLowerCase().includes(q) ||
            r.volumeOrFractionation.toLowerCase().includes(q)
        )
      );
    });
  }, [dataset, selectedRegion, selectedArch, query]);

  return (
    <div className="space-y-5">
      {/* Header & Filters */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              <span>
                {standard === 'quantec'
                  ? '3.2: Tiêu chí Cơ quan Lành (OARs) — Chuẩn QUANTEC 2010'
                  : '3.2: Tiêu chí Cơ quan Lành (OARs) — QUANTEC 2.0 / HyTEC (SBRT & SRS)'}
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {standard === 'quantec'
                ? 'Quantitative Analyses of Normal Tissue Effects in the Clinic (IJROBP Vol. 76, Suppl. 2010) — Đầy đủ 16 nhóm cơ quan lành phân liều chuẩn'
                : 'High Dose per Fraction, Hypofractionated Treatment Effects in the Clinic (IJROBP Vol. 110, No. 1, 2021) — Bộ tiêu chí QUANTEC 2.0 chuyên biệt cho SBRT & SRS (1, 3, 5 phân liều)'}
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm cơ quan, V20, Dmax, biến chứng..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Standard Selector: QUANTEC 2010 vs HyTEC / QUANTEC 2.0 */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setStandard('quantec')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-2 transition-all ${
              standard === 'quantec'
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-sm'
                : 'bg-slate-50 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>QUANTEC 2010 (Phân liều chuẩn • 16 cơ quan)</span>
          </button>
          <button
            type="button"
            onClick={() => setStandard('hytec')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-2 transition-all ${
              standard === 'hytec'
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                : 'bg-slate-50 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>QUANTEC 2.0 / HyTEC 2021 (SBRT / SRS • 12 nhóm)</span>
          </button>
        </div>

        <div className="space-y-2">
          {/* Region Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">Vùng giải phẫu:</span>
            {REGION_FILTERS.map((reg) => {
              const active = selectedRegion === reg;
              return (
                <button
                  key={reg}
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-slate-50 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                  }`}
                >
                  {reg}
                </button>
              );
            })}
          </div>

          {/* Architecture Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">Kiến trúc mô (FSU):</span>
            {ARCH_FILTERS.map((arch) => {
              const active = selectedArch === arch;
              return (
                <button
                  key={arch}
                  onClick={() => setSelectedArch(arch)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                    active
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                      : 'bg-slate-50 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400'
                  }`}
                >
                  {arch === 'Tất cả' ? 'Tất cả Kiến trúc' : arch}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Organ Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-8 text-center text-xs text-slate-500 dark:text-slate-400">
          Không tìm thấy cơ quan nào phù hợp với bộ lọc hiện tại.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3.5"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                      {item.region}
                    </span>
                    <span
                      className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        ARCH_BADGE_MAP[item.architecture] || 'bg-slate-500/15 text-slate-500'
                      }`}
                    >
                      {item.architecture}
                    </span>
                    <span className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
                      {item.alphaBeta}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                    {item.organVi}{' '}
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      ({item.organEn})
                    </span>
                  </h3>
                </div>

                {/* Source + (?) Hover Popover */}
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border ${
                      standard === 'quantec'
                        ? 'bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30'
                    }`}
                  >
                    {standard === 'quantec' ? 'QUANTEC 2010' : 'HyTEC / QUANTEC 2.0'}
                  </span>
                  <div className="relative group">
                    <button
                      type="button"
                      aria-label={`Xem tài liệu tham khảo cho ${item.organVi}`}
                      className="w-7 h-7 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-obsidian-800 text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-colors cursor-help"
                    >
                      <HelpCircle className="w-4 h-4" />
                    </button>
                    <div
                      role="tooltip"
                      className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute right-0 top-full mt-2 w-80 sm:w-96 z-30 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-obsidian-950 p-3.5 shadow-xl text-xs space-y-2 pointer-events-none"
                    >
                      <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-1.5">
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {standard === 'quantec'
                            ? 'Tài liệu Gốc QUANTEC 2010'
                            : 'Tài liệu Gốc HyTEC 2021 (QUANTEC 2.0)'}
                        </span>
                      </div>
                      <div className="space-y-1.5 leading-relaxed">
                        <div>
                          <span className="font-semibold text-slate-700 dark:text-slate-200">Bài báo: </span>
                          <span className="text-slate-600 dark:text-slate-300">{item.reference.title}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-700 dark:text-slate-200">Tác giả: </span>
                          <span className="text-slate-600 dark:text-slate-300">{item.reference.authors}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-700 dark:text-slate-200">Tạp chí: </span>
                          <span className="text-slate-600 dark:text-slate-300">{item.reference.journal}</span>
                        </div>
                        {item.reference.ntcpParams && (
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 italic pt-1 border-t border-slate-100 dark:border-slate-800">
                            <strong>Tham số NTCP:</strong> {item.reference.ntcpParams}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Constraints Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-obsidian-800/70 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                      <th className="py-2 px-3 font-semibold">Thể tích / Phân liều</th>
                      <th className="py-2 px-3 font-semibold">Giới hạn Liều – Thể tích</th>
                      <th className="py-2 px-3 font-semibold">Biến chứng (Endpoint)</th>
                      <th className="py-2 px-3 font-semibold text-right">Nguy cơ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {item.rows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/60 dark:hover:bg-obsidian-800/30">
                        <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">
                          {row.volumeOrFractionation}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                          {row.doseVolumeLimit}
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{row.endpoint}</td>
                        <td className="py-2.5 px-3 text-right font-mono font-semibold text-amber-600 dark:text-amber-400 whitespace-nowrap">
                          {row.estimatedRisk}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Clinical Notes */}
              <div className="rounded-xl bg-amber-500/5 border border-amber-500/20 px-3.5 py-2.5 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-600 dark:text-amber-400">Lưu ý lâm sàng: </strong>
                  {item.clinicalNotes}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
