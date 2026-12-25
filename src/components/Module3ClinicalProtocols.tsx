import React, { useMemo, useState } from 'react';
import { BookMarked, FileText, HelpCircle, Search, ShieldCheck, Syringe, UserCheck } from 'lucide-react';
import {
  CLINICAL_PROTOCOL_LIBRARY,
  type AnatomicalSiteCategory,
  type GuidelineOrgCategory,
  type TechniqueCategory,
} from '../data/knowledgeAtlasData';

const SITE_CATEGORIES: Array<'Tất cả' | AnatomicalSiteCategory> = [
  'Tất cả',
  'Thần kinh TW (Não)',
  'Tiết niệu — Tiền liệt tuyến',
];

const TECHNIQUE_FILTERS: Array<'Tất cả' | TechniqueCategory> = [
  'Tất cả',
  'WBRT 3D-CRT (Thường)',
  'HA-WBRT / HA-PCI (Bảo vệ Hồi hải mã)',
  'IMRT / VMAT (Phân liều Chuẩn & Giảm vừa)',
  'SBRT (Siêu giảm phân liều)',
  'Brachytherapy (Xạ trị Áp sát LDR / HDR)',
  'Xạ trị Hậu phẫu / Cứu vãn (Post-op / Salvage)',
];

const ORG_FILTERS: Array<'Tất cả' | GuidelineOrgCategory> = [
  'Tất cả',
  'NCCN',
  'RTOG',
  'ASTRO',
  'ESTRO / EORTC',
  'ASCO–SNO–ASTRO',
  'RCR (UK)',
];

export const Module3ClinicalProtocols: React.FC = () => {
  const [selectedSite, setSelectedSite] = useState<'Tất cả' | AnatomicalSiteCategory>('Tất cả');
  const [selectedTechnique, setSelectedTechnique] = useState<'Tất cả' | TechniqueCategory>('Tất cả');
  const [selectedOrg, setSelectedOrg] = useState<'Tất cả' | GuidelineOrgCategory>('Tất cả');
  const [query, setQuery] = useState('');

  const visibleTechniques = useMemo(() => {
    if (selectedSite === 'Tất cả') return TECHNIQUE_FILTERS;
    const siteItems = CLINICAL_PROTOCOL_LIBRARY.filter((i) => i.site === selectedSite);
    return TECHNIQUE_FILTERS.filter(
      (t) => t === 'Tất cả' || siteItems.some((i) => i.technique === t)
    );
  }, [selectedSite]);

  const visibleOrgs = useMemo(() => {
    const baseItems = CLINICAL_PROTOCOL_LIBRARY.filter(
      (i) =>
        (selectedSite === 'Tất cả' || i.site === selectedSite) &&
        (selectedTechnique === 'Tất cả' || i.technique === selectedTechnique)
    );
    return ORG_FILTERS.filter(
      (o) => o === 'Tất cả' || baseItems.some((i) => i.organization === o)
    );
  }, [selectedSite, selectedTechnique]);

  const handleSelectSite = (cat: 'Tất cả' | AnatomicalSiteCategory) => {
    setSelectedSite(cat);
    setSelectedTechnique('Tất cả');
    setSelectedOrg('Tất cả');
  };

  const handleSelectTechnique = (tech: 'Tất cả' | TechniqueCategory) => {
    setSelectedTechnique(tech);
    setSelectedOrg('Tất cả');
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLINICAL_PROTOCOL_LIBRARY.filter((item) => {
      const siteOk = selectedSite === 'Tất cả' || item.site === selectedSite;
      if (!siteOk) return false;

      if (selectedTechnique !== 'Tất cả' && item.technique !== selectedTechnique) {
        return false;
      }

      if (selectedOrg !== 'Tất cả' && item.organization !== selectedOrg) {
        return false;
      }

      if (!q) return true;
      return (
        item.diseaseName.toLowerCase().includes(q) ||
        item.site.toLowerCase().includes(q) ||
        item.technique.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.guidelineSource.toLowerCase().includes(q) ||
        item.doses.conventional3dImrt.toLowerCase().includes(q) ||
        (item.doses.sbrtOrSrs && item.doses.sbrtOrSrs.toLowerCase().includes(q)) ||
        (item.doses.simultaneousBoost && item.doses.simultaneousBoost.toLowerCase().includes(q)) ||
        item.concurrentChemo.toLowerCase().includes(q)
      );
    });
  }, [selectedSite, selectedTechnique, selectedOrg, query]);

  return (
    <div className="space-y-5">
      {/* Search & Site Filter Header */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
              <BookMarked className="w-5 h-5" />
              <span>Module 3: Thư viện Phác đồ Lâm sàng Chuẩn (NCCN / ESTRO / RTOG)</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Tra cứu nhanh liều kê toa (3D-CRT, IMRT/VMAT, SBRT/SRS), tư thế cố định, chuẩn bị bệnh nhân và hóa trị đồng thời theo 8 nhóm vị trí giải phẫu
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm bệnh lý, thuốc, liều..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Anatomical Site, Technique & Organization Pills */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">Vị trí giải phẫu / Bệnh:</span>
            {SITE_CATEGORIES.map((cat) => {
              const active = selectedSite === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleSelectSite(cat)}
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

          {/* Technique Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">Phân loại kỹ thuật:</span>
            {visibleTechniques.map((tech) => {
              const active = selectedTechnique === tech;
              return (
                <button
                  key={tech}
                  onClick={() => handleSelectTechnique(tech)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                    active
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-slate-50 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                  }`}
                >
                  {tech === 'Tất cả' ? 'Tất cả Kỹ thuật' : tech}
                </button>
              );
            })}
          </div>

          {/* Organization / Guideline Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">Tổ chức khuyến cáo:</span>
            {visibleOrgs.map((org) => {
              const active = selectedOrg === org;
              return (
                <button
                  key={org}
                  onClick={() => setSelectedOrg(org)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                    active
                      ? 'bg-indigo-500 text-white border-indigo-400'
                      : 'bg-slate-50 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                  }`}
                >
                  {org === 'Tất cả' ? 'Tất cả Tổ chức' : org}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Protocol Cards */}
      <div className="grid grid-cols-1 gap-4">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                    {p.site}
                  </span>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                    {p.technique}
                  </span>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
                    {p.organization}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                  {p.diseaseName}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {p.guidelineSource}
                </span>
                <div className="relative group">
                  <button
                    type="button"
                    aria-label={`Xem tài liệu tham khảo cho ${p.diseaseName}`}
                    className="w-7 h-7 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-obsidian-800 text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition-colors cursor-help"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                  <div
                    role="tooltip"
                    className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute right-0 top-full mt-2 w-80 sm:w-96 z-30 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-obsidian-950 p-3.5 shadow-xl text-xs space-y-2 pointer-events-none"
                  >
                    <div className="font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-1.5">
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                      <span>Tài liệu &amp; Nguồn gốc Phác đồ</span>
                    </div>
                    <div className="space-y-1.5 leading-relaxed">
                      <div>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">Tài liệu: </span>
                        <span className="text-slate-600 dark:text-slate-300">{p.referenceInfo.document}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">Mục / Thử nghiệm: </span>
                        <span className="text-slate-600 dark:text-slate-300">{p.referenceInfo.sectionOrTrial}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 italic pt-1 border-t border-slate-100 dark:border-slate-800">
                        {p.referenceInfo.citationNote}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dose Prescriptions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/25 space-y-1">
                <div className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Liều Kê toa (3D-CRT / IMRT / VMAT)
                </div>
                <div className="font-mono text-slate-800 dark:text-slate-100 font-semibold">
                  {p.doses.conventional3dImrt}
                </div>
                {p.doses.simultaneousBoost && (
                  <div className="text-[11px] text-slate-600 dark:text-slate-300">
                    <strong>SIB / Boost:</strong> {p.doses.simultaneousBoost}
                  </div>
                )}
              </div>

              {p.doses.sbrtOrSrs && (
                <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/25 space-y-1">
                  <div className="font-bold text-amber-700 dark:text-amber-400">
                    Liều Xạ trị Lập thể (SBRT / SRS)
                  </div>
                  <div className="font-mono text-slate-800 dark:text-slate-100 font-semibold">
                    {p.doses.sbrtOrSrs}
                  </div>
                </div>
              )}
            </div>

            {/* Setup, Prep, Chemo */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/50 border border-slate-200/70 dark:border-slate-800 space-y-1">
                <div className="font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5" />
                  Tư thế &amp; Dụng cụ Cố định
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{p.setupImmobilization}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/50 border border-slate-200/70 dark:border-slate-800 space-y-1">
                <div className="font-bold text-indigo-600 dark:text-indigo-400">
                  Chuẩn bị Bệnh nhân
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{p.patientPrep}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/50 border border-slate-200/70 dark:border-slate-800 space-y-1">
                <div className="font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <Syringe className="w-3.5 h-3.5" />
                  Hóa trị / Toàn thân Đồng thời
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{p.concurrentChemo}</p>
              </div>
            </div>

            <div className="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-100/70 dark:bg-obsidian-800/40 rounded-lg px-3 py-2">
              <strong className="text-slate-700 dark:text-slate-200">Lưu ý lâm sàng:</strong> {p.clinicalNotes}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
