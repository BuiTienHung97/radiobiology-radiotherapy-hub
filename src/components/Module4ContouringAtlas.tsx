import React, { useMemo, useState } from 'react';
import { Compass, Search, Tag, Target } from 'lucide-react';
import {
  OAR_ATLAS_ITEMS,
  TARGET_CONTOURING_RULES,
  TG263_NAMING_LIST,
  type OarAtlasItem,
} from '../data/knowledgeAtlasData';

interface Module4Props {
  mode: 'm4_targets' | 'm4_oars' | 'm4_tg263';
}

const OarAxialSchematicSvg: React.FC<{ oar: OarAtlasItem }> = ({ oar }) => {
  // Clean axial CT/MRI schematic highlighting the selected OAR and surrounding landmarks
  return (
    <div className="rounded-xl border border-slate-700/70 bg-slate-950 p-3 space-y-2">
      <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400">
        <span>Sơ đồ Mặt cắt Ngang (Axial CT/MRI Schematic)</span>
        <span>{oar.tg263Code}</span>
      </div>
      <svg viewBox="0 0 320 200" className="w-full h-48">
        {/* Outer body/head/pelvis contour */}
        <ellipse cx="160" cy="100" rx="120" ry="82" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        {/* Orientation markers */}
        <text x="160" y="14" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">A (Trước)</text>
        <text x="160" y="194" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">P (Sau)</text>
        <text x="20" y="103" fill="#64748b" fontSize="9" fontFamily="monospace">R</text>
        <text x="292" y="103" fill="#64748b" fontSize="9" fontFamily="monospace">L</text>

        {oar.diagramType === 'cord' && (
          <>
            {/* Vertebral body */}
            <rect x="132" y="92" width="56" height="40" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            {/* Spinal canal + Cord */}
            <circle cx="160" cy="145" r="14" fill="rgba(244, 63, 94, 0.28)" stroke="#f43f5e" strokeWidth="2" />
            <circle cx="160" cy="145" r="19" fill="none" stroke="#f59e0b" strokeDasharray="3 2" strokeWidth="1.2" />
            <text x="160" y="116" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Thân đốt sống</text>
            <text x="160" y="176" textAnchor="middle" fill="#fda4af" fontSize="8.5" fontWeight="bold">SpinalCord + PRV</text>
          </>
        )}

        {oar.diagramType === 'brainstem' && (
          <>
            {/* Clivus anterior */}
            <path d="M 135 55 Q 160 65, 185 55" fill="none" stroke="#94a3b8" strokeWidth="3" />
            <text x="160" y="48" textAnchor="middle" fill="#94a3b8" fontSize="8">Clivus (Trước)</text>
            {/* Brainstem */}
            <ellipse cx="160" cy="88" rx="22" ry="18" fill="rgba(244, 63, 94, 0.28)" stroke="#f43f5e" strokeWidth="2" />
            <text x="160" y="91" textAnchor="middle" fill="#fecdd3" fontSize="8.5" fontWeight="bold">Brainstem</text>
            {/* Cerebellum posterior */}
            <ellipse cx="160" cy="136" rx="48" ry="22" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
            <text x="160" y="140" textAnchor="middle" fill="#94a3b8" fontSize="8">Tiểu não / Não thất IV</text>
          </>
        )}

        {oar.diagramType === 'parotid' && (
          <>
            {/* Mandible rami */}
            <rect x="82" y="84" width="14" height="24" rx="3" fill="#475569" />
            <rect x="224" y="84" width="14" height="24" rx="3" fill="#475569" />
            {/* Parotid_R and Parotid_L */}
            <ellipse cx="64" cy="108" rx="18" ry="28" fill="rgba(16, 185, 129, 0.28)" stroke="#10b981" strokeWidth="2" />
            <ellipse cx="256" cy="108" rx="18" ry="28" fill="rgba(16, 185, 129, 0.28)" stroke="#10b981" strokeWidth="2" />
            <text x="64" y="150" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="bold">Parotid_R</text>
            <text x="256" y="150" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="bold">Parotid_L</text>
            <text x="160" y="102" textAnchor="middle" fill="#94a3b8" fontSize="8">Hầu họng / Xương hàm</text>
          </>
        )}

        {oar.diagramType === 'chiasm' && (
          <>
            {/* Optic nerves & Chiasm X-shape */}
            <line x1="125" y1="55" x2="160" y2="92" stroke="#f43f5e" strokeWidth="4" />
            <line x1="195" y1="55" x2="160" y2="92" stroke="#f43f5e" strokeWidth="4" />
            <line x1="160" y1="92" x2="128" y2="128" stroke="#fb7185" strokeWidth="3" strokeDasharray="3 2" />
            <line x1="160" y1="92" x2="192" y2="128" stroke="#fb7185" strokeWidth="3" strokeDasharray="3 2" />
            <circle cx="160" cy="92" r="12" fill="rgba(244, 63, 94, 0.35)" stroke="#fda4af" strokeWidth="1.5" />
            {/* Internal Carotids */}
            <circle cx="136" cy="94" r="6" fill="#06b6d4" opacity="0.7" />
            <circle cx="184" cy="94" r="6" fill="#06b6d4" opacity="0.7" />
            <text x="160" y="152" textAnchor="middle" fill="#fda4af" fontSize="8.5" fontWeight="bold">OpticChiasm (giữa 2 ĐM cảnh trong)</text>
          </>
        )}

        {oar.diagramType === 'heart' && (
          <>
            {/* Lungs */}
            <ellipse cx="95" cy="100" rx="45" ry="52" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
            <ellipse cx="225" cy="100" rx="45" ry="52" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
            {/* Heart shifted left */}
            <ellipse cx="172" cy="88" rx="42" ry="36" fill="rgba(244, 63, 94, 0.25)" stroke="#f43f5e" strokeWidth="2" />
            {/* A_LAD */}
            <circle cx="192" cy="60" r="5" fill="#fbbf24" />
            <text x="172" y="92" textAnchor="middle" fill="#fecdd3" fontSize="9" fontWeight="bold">Heart</text>
            <text x="225" y="54" fill="#fcd34d" fontSize="8" fontWeight="bold">A_LAD</text>
          </>
        )}

        {oar.diagramType === 'rectum' && (
          <>
            {/* Bladder anterior */}
            <ellipse cx="160" cy="64" rx="42" ry="22" fill="rgba(6, 182, 212, 0.22)" stroke="#06b6d4" strokeWidth="1.5" />
            <text x="160" y="67" textAnchor="middle" fill="#67e8f9" fontSize="8.5">Bladder (Trước)</text>
            {/* Rectum posterior */}
            <circle cx="160" cy="118" r="22" fill="rgba(245, 158, 11, 0.28)" stroke="#f59e0b" strokeWidth="2" />
            <text x="160" y="121" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontWeight="bold">Rectum</text>
            {/* Sacrum posterior */}
            <path d="M 122 154 Q 160 166, 198 154" fill="none" stroke="#94a3b8" strokeWidth="3.5" />
            <text x="160" y="170" textAnchor="middle" fill="#94a3b8" fontSize="8">Xương cùng cụt (Sau)</text>
          </>
        )}
      </svg>
    </div>
  );
};

export const Module4ContouringAtlas: React.FC<Module4Props> = ({ mode }) => {
  const [selectedOarId, setSelectedOarId] = useState(OAR_ATLAS_ITEMS[0].id);
  const [tgQuery, setTgQuery] = useState('');
  const [tgCat, setTgCat] = useState<string>('Tất cả');

  const activeOar = useMemo(
    () => OAR_ATLAS_ITEMS.find((o) => o.id === selectedOarId) ?? OAR_ATLAS_ITEMS[0],
    [selectedOarId]
  );

  const filteredTg263 = useMemo(() => {
    const q = tgQuery.trim().toLowerCase();
    return TG263_NAMING_LIST.filter((item) => {
      const catOk = tgCat === 'Tất cả' || item.category === tgCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
      );
    });
  }, [tgQuery, tgCat]);

  if (mode === 'm4_targets') {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h2 className="text-base font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
                <Target className="w-5 h-5" />
                <span>4.1. Quy tắc Vẽ Thể tích Bia (ICRU 50 / 62 / 83 — GTV, CTV, ITV, PTV)</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Hướng dẫn xác định GTV, CTV (High/Intermediate/Low risk), ITV (4D-CT) và biên độ mở PTV theo từng vị trí giải phẫu
              </p>
            </div>
          </div>

          {/* Concentric Target Volumes SVG Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 rounded-xl border border-slate-700/60 bg-slate-950 p-4">
              <svg viewBox="0 0 320 190" className="w-full h-44">
                {/* PTV */}
                <ellipse cx="160" cy="95" rx="135" ry="78" fill="rgba(168, 85, 247, 0.12)" stroke="#a855f7" strokeDasharray="5 3" strokeWidth="1.8" />
                {/* ITV */}
                <ellipse cx="160" cy="95" rx="108" ry="60" fill="rgba(245, 158, 11, 0.14)" stroke="#f59e0b" strokeDasharray="3 2" strokeWidth="1.5" />
                {/* CTV */}
                <ellipse cx="160" cy="95" rx="80" ry="44" fill="rgba(6, 182, 212, 0.18)" stroke="#06b6d4" strokeWidth="1.8" />
                {/* GTV */}
                <ellipse cx="160" cy="95" rx="46" ry="26" fill="rgba(244, 63, 94, 0.35)" stroke="#f43f5e" strokeWidth="2" />

                <text x="160" y="99" textAnchor="middle" fill="#fecdd3" fontSize="11" fontWeight="bold" fontFamily="monospace">GTV</text>
                <text x="218" y="98" fill="#67e8f9" fontSize="10" fontWeight="bold" fontFamily="monospace">CTV</text>
                <text x="245" y="75" fill="#fcd34d" fontSize="9.5" fontWeight="bold" fontFamily="monospace">ITV (4D)</text>
                <text x="262" y="42" fill="#d8b4fe" fontSize="10" fontWeight="bold" fontFamily="monospace">PTV</text>

                <text x="160" y="184" textAnchor="middle" fill="#94a3b8" fontSize="8.5">
                  GTV (Đại thể) → CTV (Vi thể) → ITV (Di động nội tại) → PTV (Sai số đặt máy)
                </text>
              </svg>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25">
                <div className="font-bold text-rose-600 dark:text-rose-400">GTV (Gross Tumor Volume)</div>
                <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  Khối u đại thể nhìn/sờ thấy được trên lâm sàng, CT, MRI hoặc PET/CT.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/25">
                <div className="font-bold text-cyan-600 dark:text-cyan-400">CTV (High / Int / Low Risk)</div>
                <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  GTV + vùng xâm lấn vi thể dưới lâm sàng và các nhóm hạch nguy cơ cao/trung bình/thấp.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
                <div className="font-bold text-amber-600 dark:text-amber-400">ITV (Internal Target Volume)</div>
                <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  CTV + biên độ di động sinh lý bên trong cơ thể (hô hấp 4D-CT, nuốt, đầy bàng quang).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/25">
                <div className="font-bold text-purple-600 dark:text-purple-400">PTV (Planning Target Volume)</div>
                <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  ITV/CTV + biên độ sai số đặt bệnh nhân (Setup Margin) &amp; cơ khí máy, tùy theo tần suất IGRT/CBCT.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Site-specific table */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm overflow-x-auto">
          <h3 className="text-sm font-bold mb-3">Bảng Quy chuẩn Thể tích Bia &amp; Biên độ PTV theo Vị trí Giải phẫu</h3>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-left">
                <th className="py-2 px-3">Vị trí Giải phẫu</th>
                <th className="py-2 px-3">GTV</th>
                <th className="py-2 px-3">CTV</th>
                <th className="py-2 px-3">ITV (4D-CT / Sinh lý)</th>
                <th className="py-2 px-3">Biên độ PTV</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {TARGET_CONTOURING_RULES.map((r, i) => (
                <tr key={i} className="hover:bg-slate-50/70 dark:hover:bg-obsidian-800/40 align-top">
                  <td className="py-2.5 px-3 font-bold text-cyan-600 dark:text-cyan-400 whitespace-nowrap">{r.site}</td>
                  <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{r.gtvDef}</td>
                  <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{r.ctvDef}</td>
                  <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{r.itvRule}</td>
                  <td className="py-2.5 px-3 font-mono font-semibold text-emerald-600 dark:text-emerald-400">{r.ptvMargin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (mode === 'm4_oars') {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h2 className="text-base font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                <Compass className="w-5 h-5" />
                <span>4.2. Atlas Ranh giới Cơ quan Nguy cấp (OARs — RTOG / ESTRO Consensus)</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Chọn cơ quan để xem ranh giới giải phẫu 6 hướng (Trên, Dưới, Trước, Sau, Trong/Ngoài) và sơ đồ mặt cắt ngang CT/MRI
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {OAR_ATLAS_ITEMS.map((oar) => {
              const active = oar.id === activeOar.id;
              return (
                <button
                  key={oar.id}
                  onClick={() => setSelectedOarId(oar.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-slate-50 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                  }`}
                >
                  {oar.name}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 space-y-3">
              <OarAxialSchematicSvg oar={activeOar} />
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-slate-700 dark:text-slate-200">
                <strong className="text-amber-600 dark:text-amber-400">Mẹo thực hành (Contouring Tip): </strong>
                {activeOar.clinicalTip}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold">{activeOar.name}</h3>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                  TG-263: {activeOar.tg263Code} • {activeOar.source}
                </span>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
                {[
                  { dir: 'Trên (Superior)', val: activeOar.boundaries.superior },
                  { dir: 'Dưới (Inferior)', val: activeOar.boundaries.inferior },
                  { dir: 'Trước (Anterior)', val: activeOar.boundaries.anterior },
                  { dir: 'Sau (Posterior)', val: activeOar.boundaries.posterior },
                  { dir: 'Trong / Ngoài (Medial–Lateral)', val: activeOar.boundaries.medialLateral },
                ].map((b, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-3 bg-slate-50/60 dark:bg-obsidian-800/40">
                    <div className="sm:col-span-4 font-bold text-slate-700 dark:text-slate-200">{b.dir}</div>
                    <div className="sm:col-span-8 text-slate-600 dark:text-slate-300 leading-relaxed">{b.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // mode === 'm4_tg263'
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
              <Tag className="w-5 h-5" />
              <span>4.3. Chuẩn Đặt tên Cấu trúc Quốc tế (AAPM TG-263)</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tra cứu nhanh quy ước đặt tên chuẩn (PascalCase, ≤ 16 ký tự, hậu tố _L/_R) giúp đồng bộ dữ liệu DICOM-RT và QA tự động
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={tgQuery}
              onChange={(e) => setTgQuery(e.target.value)}
              placeholder="Tìm mã TG-263 (vd: Parotid)..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800 pl-9 pr-3 py-2 text-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['Tất cả', 'Target', 'Head & Neck', 'Thorax', 'Pelvis & Abdomen', 'Auxiliary / PRV'].map((c) => (
            <button
              key={c}
              onClick={() => setTgCat(c)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                tgCat === c
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                  : 'bg-slate-50 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 dark:bg-obsidian-800/80 text-slate-500 dark:text-slate-400 text-left">
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="py-2.5 px-3">Nhóm</th>
                <th className="py-2.5 px-3">Mã Chuẩn TG-263</th>
                <th className="py-2.5 px-3">Ý nghĩa Giải phẫu / Quy ước</th>
                <th className="py-2.5 px-3">Ví dụ Thực tế trong TPS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredTg263.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-obsidian-800/40">
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-obsidian-800 text-[10px] font-semibold">
                      {row.category}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-cyan-600 dark:text-cyan-400">
                    {row.code}
                  </td>
                  <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{row.meaning}</td>
                  <td className="py-2.5 px-3 font-mono text-emerald-600 dark:text-emerald-400">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
