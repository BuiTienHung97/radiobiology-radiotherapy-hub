import React, { useMemo, useState } from 'react';
import type { ChartConfiguration } from 'chart.js';
import { BarChart3, BookMarked, Cpu, ShieldAlert, Target } from 'lucide-react';
import { getMonacoPlanningGuide } from '../data/monacoGuide';
import { CLINICAL_SITES, GUIDELINE_REFERENCES } from '../data/protocols';
import { calcBED, calcEQD2 } from '../math/radiobiology';
import { ChartCanvas } from './ChartCanvas';
import { MathFormula } from './MathFormula';

interface Tab2Props {
  isDark: boolean;
}

export const Tab2Protocols: React.FC<Tab2Props> = ({ isDark }) => {
  const [siteId, setSiteId] = useState('breast');
  const site = useMemo(() => CLINICAL_SITES.find((s) => s.id === siteId) ?? CLINICAL_SITES[0], [siteId]);

  const [protocolId, setProtocolId] = useState('breast_startb');
  const [abTumor, setAbTumor] = useState(site.defaultAbTumor);
  const [abOar, setAbOar] = useState(site.defaultAbOar);
  const [activeGuidelineTab, setActiveGuidelineTab] = useState<string>('all');
  const [subTab, setSubTab] = useState<'criteria' | 'charts' | 'monaco' | 'refs'>('criteria');

  const handleSiteChange = (newSiteId: string) => {
    const nextSite = CLINICAL_SITES.find((s) => s.id === newSiteId) ?? CLINICAL_SITES[0];
    setSiteId(newSiteId);
    setProtocolId(nextSite.protocols[0].id);
    setAbTumor(nextSite.defaultAbTumor);
    setAbOar(nextSite.defaultAbOar);
    setActiveGuidelineTab('all');
  };

  const allMetrics = useMemo(() => {
    return site.protocols.map((p) => {
      const bedTumor = calcBED(p.D, p.d, abTumor);
      const eqd2Tumor = calcEQD2(p.D, p.d, abTumor);
      const bedOar = calcBED(p.D, p.d, abOar);
      const eqd2Oar = calcEQD2(p.D, p.d, abOar);
      const therapeuticRatio = eqd2Oar > 0 ? eqd2Tumor / eqd2Oar : 0;
      return { ...p, bedTumor, eqd2Tumor, bedOar, eqd2Oar, therapeuticRatio };
    });
  }, [site, abTumor, abOar]);

  const selected = useMemo(
    () => allMetrics.find((m) => m.id === protocolId) ?? allMetrics[0],
    [allMetrics, protocolId]
  );

  const monacoGuide = useMemo(() => getMonacoPlanningGuide(siteId, selected), [siteId, selected]);

  // Guideline Tabs for the Left Panel (combining Protocol Target/OAR criteria + Site QUANTEC/HyTEC)
  const { guidelineTabs, activeGuidelineTargets, activeGuidelineOars, activeQuantecOars } = useMemo(() => {
    const critExpanded = selected.planCriteria.flatMap((c) =>
      c.source
        .split('/')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((src) => ({ ...c, singleSource: src }))
    );

    const quantecExpanded = site.quantec.flatMap((q) =>
      (q.source ?? 'QUANTEC')
        .split('/')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((src) => ({ ...q, singleSource: src }))
    );

    const tabs = Array.from(
      new Set([
        ...critExpanded.map((c) => c.singleSource),
        ...quantecExpanded.map((q) => q.singleSource),
      ])
    );

    const effectiveTab =
      activeGuidelineTab === 'all' || tabs.includes(activeGuidelineTab)
        ? activeGuidelineTab
        : 'all';

    const targets = critExpanded.filter(
      (c) => c.category.includes('Target') && (effectiveTab === 'all' || c.singleSource === effectiveTab)
    );
    const oars = critExpanded.filter(
      (c) => !c.category.includes('Target') && (effectiveTab === 'all' || c.singleSource === effectiveTab)
    );
    const qOars = quantecExpanded.filter(
      (q) => effectiveTab === 'all' || q.singleSource === effectiveTab
    );

    return {
      guidelineTabs: tabs,
      activeGuidelineTargets: targets,
      activeGuidelineOars: oars,
      activeQuantecOars: qOars,
    };
  }, [selected, site, activeGuidelineTab]);

  const textColor = isDark ? '#cbd5e1' : '#334155';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';

  const barConfig = useMemo<ChartConfiguration<'bar'>>(() => {
    return {
      type: 'bar',
      data: {
        labels: allMetrics.map((m) => m.name.split('(')[0].trim()),
        datasets: [
          { label: 'Liều vật lý (Gy)', data: allMetrics.map((m) => m.D), backgroundColor: '#64748b', borderRadius: 4 },
          { label: `BED Khối u (α/β=${abTumor})`, data: allMetrics.map((m) => Number(m.bedTumor.toFixed(1))), backgroundColor: '#06b6d4', borderRadius: 4 },
          { label: `EQD2 Khối u (α/β=${abTumor})`, data: allMetrics.map((m) => Number(m.eqd2Tumor.toFixed(1))), backgroundColor: '#10b981', borderRadius: 4 },
          { label: `EQD2 Mô lành (α/β=${abOar})`, data: allMetrics.map((m) => Number(m.eqd2Oar.toFixed(1))), backgroundColor: '#f43f5e', borderRadius: 4 },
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
  }, [allMetrics, abTumor, abOar, textColor, gridColor]);

  const radarConfig = useMemo<ChartConfiguration<'radar'>>(() => {
    const palette = ['#06b6d4', '#10b981', '#f59e0b', '#a855f7'];
    return {
      type: 'radar',
      data: {
        labels: ['Liều vật lý (Gy)', 'BED Khối u', 'EQD2 Khối u', 'EQD2 Mô lành', 'Tỷ số điều trị (×40)'],
        datasets: allMetrics.map((m, i) => ({
          label: m.name.split('(')[0].trim(),
          data: [m.D, m.bedTumor, m.eqd2Tumor, m.eqd2Oar, m.therapeuticRatio * 40],
          borderColor: palette[i % palette.length],
          backgroundColor: `${palette[i % palette.length]}22`,
          borderWidth: m.id === selected.id ? 3 : 1.5,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } } },
        scales: {
          r: {
            angleLines: { color: gridColor },
            grid: { color: gridColor },
            pointLabels: { color: textColor, font: { size: 11 } },
            ticks: { display: false },
          },
        },
      },
    };
  }, [allMetrics, selected.id, textColor, gridColor]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Vị trí giải phẫu / Bệnh lý</label>
            <select
              value={siteId}
              onChange={(e) => handleSiteChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-2 text-sm"
            >
              {CLINICAL_SITES.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">Phác đồ theo Giai đoạn (NCCN / ESTRO / ASTRO)</label>
            <select
              value={selected.id}
              onChange={(e) => {
                setProtocolId(e.target.value);
                setActiveGuidelineTab('all');
              }}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-2 text-sm"
            >
              {site.protocols.map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.stage.split('(')[0].trim()}] {p.name} — {p.D} Gy / {p.n} fx
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
              <MathFormula tex="\alpha/\beta" /> Khối u (Gy)
            </label>
            <input
              type="number"
              step="0.1"
              min="0.5"
              max="25"
              value={abTumor}
              onChange={(e) => setAbTumor(Math.max(0.5, parseFloat(e.target.value) || 1))}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-2 text-sm font-mono"
            />
            <div className="text-[11px] text-slate-400 mt-1">Tham khảo: {site.abTumorRange}</div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
              <MathFormula tex="\alpha/\beta" /> Mô lành (OARs)
            </label>
            <select
              value={abOar}
              onChange={(e) => setAbOar(parseFloat(e.target.value))}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 px-3 py-2 text-sm font-mono"
            >
              <option value={2}>2.0 Gy (Tủy sống / Thần kinh / Não)</option>
              <option value={3}>3.0 Gy (Mô lành đáp ứng muộn chung)</option>
            </select>
            <div className="text-[11px] text-slate-400 mt-1 truncate">{site.oarName}</div>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Liều vật lý (Physical Dose)</div>
          <div className="text-xl font-bold font-mono mt-1">{selected.D} Gy</div>
          <div className="text-[11px] text-slate-400 mt-0.5">{selected.n} fx × {selected.d} Gy/fx ({selected.schedule})</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">BED Khối u</div>
          <div className="text-xl font-bold font-mono text-cyan-600 dark:text-cyan-400 mt-1">{selected.bedTumor.toFixed(1)} Gy</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Biologically Effective Dose</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">EQD2 Khối u</div>
          <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">{selected.eqd2Tumor.toFixed(1)} Gy</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Quy đổi phân liều 2 Gy</div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">EQD2 Mô lành (OAR)</div>
          <div className="text-xl font-bold font-mono text-rose-600 dark:text-rose-400 mt-1">{selected.eqd2Oar.toFixed(1)} Gy</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Liều sinh học vùng 100%</div>
        </div>
        <div className="col-span-2 lg:col-span-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Therapeutic Ratio</div>
          <div className="text-xl font-bold font-mono text-purple-600 dark:text-purple-400 mt-1">{selected.therapeuticRatio.toFixed(2)}</div>
          <span className={`inline-block mt-1 px-2 py-0.5 text-[10px] rounded-full font-medium ${
            selected.therapeuticRatio > 1.05
              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
              : selected.therapeuticRatio >= 0.95
              ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400'
              : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
          }`}>
            {selected.therapeuticRatio > 1.05
              ? 'Cửa sổ điều trị thuận lợi'
              : selected.therapeuticRatio >= 0.95
              ? 'Cân bằng U / OAR'
              : 'Chú ý bảo vệ OAR'}
          </span>
        </div>
      </div>

      {/* Sub-Tabs Navigation for Protocol Details */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-2.5 shadow-sm">
        {[
          { id: 'criteria' as const, label: '1. Chỉ định & Tiêu chí Guideline', icon: <Target className="w-3.5 h-3.5" /> },
          { id: 'charts' as const, label: '2. Biểu đồ & Bảng So sánh Phác đồ', icon: <BarChart3 className="w-3.5 h-3.5" /> },
          { id: 'monaco' as const, label: '3. Lập kế hoạch Elekta Monaco TPS', icon: <Cpu className="w-3.5 h-3.5" /> },
          { id: 'refs' as const, label: `4. Chú thích Tài liệu Chuẩn (${GUIDELINE_REFERENCES.length})`, icon: <BookMarked className="w-3.5 h-3.5" /> },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setSubTab(t.id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              subTab === t.id
                ? 'bg-cyan-500 text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-obsidian-800'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* ==================== SUBTAB 1: TARGET & GUIDELINE CRITERIA ==================== */}
      {subTab === 'criteria' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            {/* Stage & Target Prescription Card */}
            <div className="rounded-2xl border border-cyan-500/30 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-sm font-bold text-cyan-600 dark:text-cyan-400">
                  <Target className="w-4 h-4" />
                  <span>Chỉ định Liều Khối u &amp; Giai đoạn</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                  {selected.ref}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-700 dark:text-purple-300 font-medium">
                  Giai đoạn: {selected.stage}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-medium">
                  Mục đích: {selected.intent}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 font-semibold font-mono">
                  Kỹ thuật: {selected.technique}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60 text-xs leading-relaxed">
                <div className="font-semibold text-slate-800 dark:text-slate-100 mb-1">Thể tích đích &amp; Liều kê toa (Target Volumes):</div>
                <div className="text-slate-600 dark:text-slate-300">{selected.targetVolumes}</div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{selected.note}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* Guideline Tabs: Tumor & OAR Criteria per Guideline */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
                <div className="flex items-center gap-1.5 text-sm font-bold">
                  <ShieldAlert className="w-4 h-4 text-rose-500" />
                  <span>Tiêu chí Khối u &amp; Cơ quan lành theo từng Guideline</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">{guidelineTabs.length} tài liệu</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setActiveGuidelineTab('all')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                    activeGuidelineTab === 'all'
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                      : 'bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400'
                  }`}
                >
                  Tất cả ({guidelineTabs.length})
                </button>
                {guidelineTabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveGuidelineTab(tab)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-colors ${
                      activeGuidelineTab === tab
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-cyan-400'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                    1. Tiêu chí Khối u / Thể tích đích ({activeGuidelineTargets.length})
                  </div>
                  {activeGuidelineTargets.length > 0 ? (
                    <div className="space-y-2">
                      {activeGuidelineTargets.map((t, idx) => (
                        <div key={`${t.structure}-${idx}`} className="p-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/5 text-xs">
                          <div className="flex items-center justify-between gap-2 font-semibold text-slate-800 dark:text-slate-100">
                            <span>{t.structure}</span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                              {t.singleSource}
                            </span>
                          </div>
                          <div className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                            {t.metric}: {t.goal}
                          </div>
                          {t.acceptable && (
                            <div className="text-[11px] text-amber-600 dark:text-amber-400 font-mono">
                              Ngưỡng chấp nhận: {t.acceptable}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-obsidian-800/50 text-[11px] text-slate-500 dark:text-slate-400 italic">
                      Guideline này chủ yếu quy định giới hạn Cơ quan lành (OAR); xem mục tiêu Khối u ở tab ICRU / NCCN / RTOG.
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    2. Tiêu chí Cơ quan lành — OARs ({activeGuidelineOars.length + activeQuantecOars.length})
                  </div>
                  <div className="space-y-2">
                    {activeGuidelineOars.map((o, idx) => (
                      <div key={`oar-${o.structure}-${idx}`} className="p-2.5 rounded-xl border border-rose-500/30 bg-rose-500/5 text-xs">
                        <div className="flex items-center justify-between gap-2 font-semibold text-slate-800 dark:text-slate-100">
                          <span>{o.structure}</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-700 dark:text-rose-300">
                            {o.singleSource}
                          </span>
                        </div>
                        <div className="font-mono text-[11px] font-semibold text-rose-700 dark:text-rose-300 mt-0.5">
                          {o.metric}: {o.goal}
                        </div>
                        {o.acceptable && (
                          <div className="text-[11px] text-amber-600 dark:text-amber-400 font-mono">
                            Ngưỡng chấp nhận: {o.acceptable}
                          </div>
                        )}
                      </div>
                    ))}

                    {activeQuantecOars.map((q, idx) => {
                      const highRisk = selected.eqd2Oar > q.maxEqd2;
                      return (
                        <div
                          key={`q-${q.organ}-${idx}`}
                          className={`p-3 rounded-xl border text-xs ${
                            highRisk
                              ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                              : 'border-emerald-500/30 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1 font-semibold mb-1">
                            <span>{q.organ}</span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10">
                              {q.singleSource}
                            </span>
                          </div>
                          <div className="font-mono text-[11px] font-semibold mb-1">{q.limit}</div>
                          {q.endpoint && <div className="text-[11px] opacity-85 mb-1">Biến chứng đích: {q.endpoint}</div>}
                          <div className="text-[11px] opacity-90">
                            {highRisk
                              ? `⚠️ EQD2 kê toa (${selected.eqd2Oar.toFixed(1)} Gy) > ngưỡng OAR — Bắt buộc tối ưu IMRT/VMAT/IGRT`
                              : '✓ Trong ngưỡng an toàn tương đối nếu kiểm soát tốt điểm nóng'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SUBTAB 2: CHARTS & COMPARISON TABLE ==================== */}
      {subTab === 'charts' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm">
              <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-3">So sánh Liều Vật lý &amp; Sinh học</h4>
              <div className="h-72"><ChartCanvas config={barConfig} /></div>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm">
              <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-3">Biểu đồ Radar Đa chiều</h4>
              <div className="h-72"><ChartCanvas config={radarConfig} /></div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm overflow-x-auto">
            <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-3">
              Bảng Tổng hợp Phác đồ theo Giai đoạn (Nhấn vào dòng để chọn)
            </h4>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                  <th className="py-2 px-3 text-left">Giai đoạn &amp; Phác đồ</th>
                  <th className="py-2 px-2 text-right">Liều / Số fx</th>
                  <th className="py-2 px-2 text-right">BED U</th>
                  <th className="py-2 px-2 text-right">EQD2 U</th>
                  <th className="py-2 px-2 text-right">EQD2 OAR</th>
                  <th className="py-2 px-2 text-right">TR</th>
                </tr>
              </thead>
              <tbody>
                {allMetrics.map((m) => (
                  <tr
                    key={m.id}
                    onClick={() => {
                      setProtocolId(m.id);
                      setActiveGuidelineTab('all');
                    }}
                    className={`cursor-pointer border-b border-slate-200 dark:border-slate-800 transition-colors ${
                      m.id === selected.id
                        ? 'bg-cyan-500/10 font-semibold'
                        : 'hover:bg-slate-100/70 dark:hover:bg-obsidian-800/60'
                    }`}
                  >
                    <td className="py-2.5 px-3">
                      <div className="text-[11px] text-purple-600 dark:text-purple-400 font-medium">{m.stage}</div>
                      <div>{m.name} <span className="text-[11px] text-slate-400">({m.ref})</span></div>
                      <div className="text-[10px] font-mono text-amber-600 dark:text-amber-400 mt-0.5">Kỹ thuật: {m.technique}</div>
                    </td>
                    <td className="py-2 px-2 text-right font-mono">{m.D} Gy / {m.n} fx</td>
                    <td className="py-2 px-2 text-right font-mono text-cyan-600 dark:text-cyan-400">{m.bedTumor.toFixed(1)}</td>
                    <td className="py-2 px-2 text-right font-mono text-emerald-600 dark:text-emerald-400">{m.eqd2Tumor.toFixed(1)}</td>
                    <td className="py-2 px-2 text-right font-mono text-rose-600 dark:text-rose-400">{m.eqd2Oar.toFixed(1)}</td>
                    <td className="py-2 px-2 text-right font-mono">{m.therapeuticRatio.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== SUBTAB 3: ELEKTA MONACO TPS PLANNING ==================== */}
      {subTab === 'monaco' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className={`${selected.planningGuide ? 'lg:col-span-7' : 'lg:col-span-12'} rounded-2xl border border-indigo-500/35 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3 text-xs`}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
              <div className="flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                <Cpu className="w-4 h-4" />
                <span>Gợi ý Lập kế hoạch trên Elekta Monaco TPS — {selected.name}</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                {monacoGuide.modalityTag}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
                <div className="font-semibold text-slate-800 dark:text-slate-100">1. Thuật toán &amp; Lưới liều (Algorithm &amp; Grid)</div>
                <div className="text-slate-600 dark:text-slate-300 mt-1">{monacoGuide.algorithm}</div>
                <div className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400 mt-1">{monacoGuide.gridAndUncertainty}</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
                <div className="font-semibold text-slate-800 dark:text-slate-100">2. Thiết lập Chùm tia / Cung VMAT (Beam Geometry)</div>
                <div className="text-slate-600 dark:text-slate-300 mt-1">{monacoGuide.beamGeometry}</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60 space-y-1">
                <div className="font-semibold text-slate-800 dark:text-slate-100">3. Hàm mục tiêu Monaco (Cost Functions)</div>
                <div><span className="font-semibold text-cyan-600 dark:text-cyan-400">• Khối u:</span> <span className="text-slate-600 dark:text-slate-300">{monacoGuide.costFunctions.target}</span></div>
                <div><span className="font-semibold text-rose-600 dark:text-rose-400">• OAR &amp; Ring:</span> <span className="text-slate-600 dark:text-slate-300">{monacoGuide.costFunctions.oarAndRing}</span></div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
                <div className="font-semibold text-slate-800 dark:text-slate-100">4. Tham số Sequencing &amp; MLC</div>
                <div className="font-mono text-[11px] text-slate-600 dark:text-slate-300 mt-1">{monacoGuide.sequencingParams}</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-200">
              <strong>Mẹo thực hành trên Monaco:</strong> {monacoGuide.monacoTips}
            </div>
          </div>

          {selected.planningGuide && (
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3 text-xs">
              <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400 border-b border-slate-200 dark:border-slate-800 pb-2">
                Quy trình Lâm sàng Thực hành ({selected.technique})
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-obsidian-800/60"><strong className="text-slate-700 dark:text-slate-200">1. Mô phỏng:</strong> <span className="text-slate-600 dark:text-slate-300">{selected.planningGuide.simulation}</span></div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-obsidian-800/60"><strong className="text-slate-700 dark:text-slate-200">2. Chùm tia:</strong> <span className="text-slate-600 dark:text-slate-300">{selected.planningGuide.beamSetup}</span></div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-obsidian-800/60"><strong className="text-slate-700 dark:text-slate-200">3. Tối ưu hóa:</strong> <span className="text-slate-600 dark:text-slate-300">{selected.planningGuide.optimization}</span></div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-obsidian-800/60"><strong className="text-slate-700 dark:text-slate-200">4. IGRT &amp; QA:</strong> <span className="text-slate-600 dark:text-slate-300">{selected.planningGuide.igrtQa}</span></div>
            </div>
          )}
        </div>
      )}

      {/* ==================== SUBTAB 4: GUIDELINE REFERENCE LEGEND ==================== */}
      {subTab === 'refs' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-1.5 text-sm font-bold text-slate-800 dark:text-slate-100">
            <BookMarked className="w-4 h-4 text-cyan-500" />
            <span>Chú thích Toàn bộ Các Tài liệu Chuẩn Quốc tế được Tổng hợp</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {GUIDELINE_REFERENCES.map((g) => (
              <div key={g.code} className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/60 border border-slate-200/80 dark:border-slate-700/60">
                <div className="font-mono font-bold text-cyan-600 dark:text-cyan-400">{g.code}</div>
                <div className="font-semibold text-slate-700 dark:text-slate-200 mt-0.5">{g.fullName}</div>
                <div className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{g.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
