import React from 'react';
import type { LessonDiagramId } from '../data/chapter01Lessons';

export const Chapter03DiagramRenderer: React.FC<{ diagramId: LessonDiagramId }> = ({
  diagramId,
}) => {
  if (diagramId === 'ch03_early_late_death') {
    return (
      <div className="rounded-xl border border-cyan-500/25 bg-slate-900/95 p-3 space-y-2">
        <div className="text-xs font-bold text-cyan-400">
          Hình minh họa 3.1 &amp; 3.2 — Chết Sớm (Trước Nguyên phân: ST4) vs. Chết Muộn (Sau Nguyên phân: L5178Y-S)
        </div>
        <svg viewBox="0 0 560 165" className="w-full h-44">
          {/* Left: Schematic Fig 3.1 */}
          <rect x="12" y="14" width="260" height="138" rx="8" fill="rgba(15, 23, 42, 0.7)" stroke="#334155" strokeWidth="1" />
          <text x="142" y="30" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="bold">Sơ đồ Tổng quát (Hình 3.1)</text>

          <rect x="24" y="65" width="56" height="30" rx="5" fill="rgba(6, 182, 212, 0.2)" stroke="#06b6d4" strokeWidth="1.2" />
          <text x="52" y="83" textAnchor="middle" fill="#ecfeff" fontSize="8.5" fontWeight="bold">DDR</text>

          {/* Branch up: Early death */}
          <line x1="52" y1="65" x2="88" y2="45" stroke="#fb7185" strokeWidth="1.5" />
          <rect x="88" y="36" width="115" height="22" rx="4" fill="rgba(244, 63, 94, 0.18)" stroke="#f43f5e" strokeWidth="1" />
          <text x="145" y="50" textAnchor="middle" fill="#fda4af" fontSize="8">Chết Sớm (Hiếm, Pre-mitotic)</text>

          {/* Branch right: Mitosis -> Mitotic catastrophe / Clonogenic survival */}
          <line x1="80" y1="80" x2="108" y2="80" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="108" y="68" width="54" height="24" rx="4" fill="rgba(168, 85, 247, 0.2)" stroke="#a855f7" strokeWidth="1" />
          <text x="135" y="83" textAnchor="middle" fill="#e9d5ff" fontSize="8">Nguyên phân</text>

          <line x1="162" y1="74" x2="188" y2="66" stroke="#10b981" strokeWidth="1.4" />
          <text x="225" y="70" textAnchor="middle" fill="#6ee7b7" fontSize="7.8" fontWeight="bold">Sống sót Tạo dòng</text>

          <line x1="135" y1="92" x2="135" y2="110" stroke="#f59e0b" strokeWidth="1.5" />
          <rect x="76" y="110" width="122" height="32" rx="5" fill="rgba(245, 158, 11, 0.18)" stroke="#f59e0b" strokeWidth="1" />
          <text x="137" y="124" textAnchor="middle" fill="#fcd34d" fontSize="8" fontWeight="bold">Thảm họa Nguyên phân</text>
          <text x="137" y="135" textAnchor="middle" fill="#fde68a" fontSize="7.5">→ Chết Muộn (Đa số tế bào)</text>

          {/* Right: Fig 3.2 ST4 vs L5178Y-S curve */}
          <rect x="285" y="14" width="262" height="138" rx="8" fill="rgba(15, 23, 42, 0.7)" stroke="#334155" strokeWidth="1" />
          <text x="416" y="30" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontWeight="bold">Động học Apoptosis (Hình 3.2)</text>
          {/* Axes */}
          <line x1="315" y1="125" x2="530" y2="125" stroke="#64748b" strokeWidth="1.2" />
          <line x1="315" y1="42" x2="315" y2="125" stroke="#64748b" strokeWidth="1.2" />
          <text x="422" y="142" textAnchor="middle" fill="#94a3b8" fontSize="8">Thời gian sau chiếu xạ (0 → 60 giờ)</text>
          <text x="302" y="84" textAnchor="middle" fill="#94a3b8" fontSize="7.5" transform="rotate(-90 302 84)">% Apoptosis</text>

          {/* ST4 rapid curve (2-8h) */}
          <path d="M 315 125 Q 324 120, 330 48" fill="none" stroke="#f43f5e" strokeWidth="2.5" />
          <text x="358" y="55" fill="#fda4af" fontSize="8" fontWeight="bold">ST4 (Interphase: 2–8h)</text>

          {/* L5178Y-S delayed post-mitotic curve (15-40h) */}
          <path d="M 315 125 L 365 124 Q 405 120, 445 50 L 520 48" fill="none" stroke="#06b6d4" strokeWidth="2.5" />
          <text x="462" y="96" fill="#67e8f9" fontSize="8" fontWeight="bold">L5178Y-S</text>
          <text x="462" y="107" fill="#cbd5e1" fontSize="7.2">(Sau nguyên phân: 15–45h)</text>
        </svg>
      </div>
    );
  }

  if (diagramId === 'ch03_chrom_aberrations') {
    return (
      <div className="rounded-xl border border-rose-500/25 bg-slate-900/95 p-3 space-y-2">
        <div className="text-xs font-bold text-rose-400">
          Hình minh họa 3.3 — Bản chất Ngẫu nhiên (Stochastic): Chuyển đoạn Tương hỗ (~50% Sống) vs. Nhiễm sắc thể Hai tâm (~50% Chết)
        </div>
        <svg viewBox="0 0 560 155" className="w-full h-40">
          {/* Input */}
          <rect x="16" y="55" width="95" height="44" rx="6" fill="rgba(6, 182, 212, 0.16)" stroke="#06b6d4" strokeWidth="1.2" />
          <text x="63" y="74" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="bold">Sửa sai DSB</text>
          <text x="63" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="8">Nối ngẫu nhiên</text>

          {/* Top branch: 50% Dicentric + Acentric */}
          <line x1="111" y1="66" x2="155" y2="38" stroke="#f43f5e" strokeWidth="1.5" />
          <text x="128" y="45" fill="#fb7185" fontSize="8" fontWeight="bold">50%</text>
          <rect x="155" y="16" width="185" height="48" rx="6" fill="rgba(244, 63, 94, 0.15)" stroke="#f43f5e" strokeWidth="1.2" />
          <text x="247" y="34" textAnchor="middle" fill="#fda4af" fontSize="9" fontWeight="bold">Hai tâm (Dicentric) + Mảnh không tâm</text>
          <text x="247" y="50" textAnchor="middle" fill="#fecdd3" fontSize="8">Không tách ở kỳ giữa / Tạo vi nhân → CHẾT</text>

          {/* Bottom branch: 50% Reciprocal translocation */}
          <line x1="111" y1="88" x2="155" y2="116" stroke="#10b981" strokeWidth="1.5" />
          <text x="128" y="114" fill="#34d399" fontSize="8" fontWeight="bold">50%</text>
          <rect x="155" y="94" width="185" height="48" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.2" />
          <text x="247" y="112" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="bold">Chuyển đoạn Tương hỗ (Reciprocal)</text>
          <text x="247" y="128" textAnchor="middle" fill="#a7f3d0" fontSize="8">1 tâm động mỗi NST → Bền vững → SỐNG SÓT</text>

          {/* Right chart: Aberrations per cell over time */}
          <rect x="358" y="16" width="188" height="126" rx="8" fill="rgba(15, 23, 42, 0.7)" stroke="#334155" strokeWidth="1" />
          <text x="452" y="32" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontWeight="bold">Sai lệch / tế bào theo Thời gian</text>
          <line x1="380" y1="120" x2="530" y2="120" stroke="#64748b" strokeWidth="1" />
          <line x1="380" y1="45" x2="380" y2="120" stroke="#64748b" strokeWidth="1" />
          {/* Reciprocal flat */}
          <line x1="380" y1="62" x2="525" y2="62" stroke="#10b981" strokeWidth="2" />
          <text x="455" y="56" textAnchor="middle" fill="#6ee7b7" fontSize="7.5">Chuyển đoạn tương hỗ (Ổn định)</text>
          {/* Dicentric drops */}
          <path d="M 380 65 Q 420 112, 525 116" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 2" />
          <text x="470" y="106" textAnchor="middle" fill="#fda4af" fontSize="7.5">Dicentrics (Bị đào thải)</text>
        </svg>
      </div>
    );
  }

  // ch03_discordance_p53
  return (
    <div className="rounded-xl border border-amber-500/25 bg-slate-900/95 p-3 space-y-2">
      <div className="text-xs font-bold text-amber-400">
        Hình minh họa 3.4 &amp; 3.5 — Bất đồng giữa Tốc độ Apoptosis &amp; Khả năng Sống sót Tạo dòng (p21 / p53)
      </div>
      <svg viewBox="0 0 560 155" className="w-full h-40">
        {/* Left: Fig 3.4 p21-/- vs p21+/+ */}
        <rect x="14" y="14" width="256" height="128" rx="8" fill="rgba(15, 23, 42, 0.7)" stroke="#334155" strokeWidth="1" />
        <text x="142" y="30" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="bold">Thí nghiệm p21 (Hình 3.4)</text>
        <text x="142" y="50" textAnchor="middle" fill="#fda4af" fontSize="8.5">p21⁻/⁻: Apoptosis tăng vọt (~80% vs ~40%)</text>
        <text x="142" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="8.5">NHƯNG Clonogenic Survival: Không nhạy hơn!</text>
        <text x="142" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="8">(Thậm chí hơi kháng xạ hơn nhẹ so với p21+/+)</text>
        <text x="142" y="114" textAnchor="middle" fill="#94a3b8" fontSize="7.8" fontStyle="italic">
          → Apoptosis chỉ là hình thức chết sau thảm họa nguyên phân
        </text>

        {/* Right: Fig 3.5 Tumor regrowth p53+/+ vs p53-/- */}
        <rect x="286" y="14" width="260" height="128" rx="8" fill="rgba(15, 23, 42, 0.7)" stroke="#334155" strokeWidth="1" />
        <text x="416" y="30" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="bold">Tái tăng trưởng Khối u 15 Gy (Hình 3.5)</text>
        <line x1="312" y1="120" x2="528" y2="120" stroke="#64748b" strokeWidth="1" />
        <line x1="312" y1="42" x2="312" y2="120" stroke="#64748b" strokeWidth="1" />
        {/* p53+/+ shrinks fast then regrows to same delay */}
        <path d="M 312 78 L 348 112 L 420 78 L 490 48" fill="none" stroke="#06b6d4" strokeWidth="2.2" />
        {/* p53-/- stays larger first week then regrows identically */}
        <path d="M 312 78 L 352 72 L 420 78 L 490 48" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="4 2" />
        <text x="365" y="106" fill="#67e8f9" fontSize="7.5">p53+/+ (Teo nhanh)</text>
        <text x="368" y="64" fill="#fcd34d" fontSize="7.5">p53⁻/⁻ (Teo chậm)</text>
        <text x="470" y="96" textAnchor="middle" fill="#6ee7b7" fontSize="7.8" fontWeight="bold">Growth Delay BẰNG NHAU!</text>
      </svg>
    </div>
  );
};
