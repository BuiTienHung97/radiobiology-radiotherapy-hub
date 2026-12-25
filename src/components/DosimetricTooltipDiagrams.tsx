import React from 'react';

/**
 * Geometric SVG illustration for Homogeneity Index (HI):
 * Shows dose profile across PTV with D2% (near-max), D50% (median), and D98% (near-min).
 */
export const HiDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 82" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    {/* PTV shaded region */}
    <rect x="42" y="10" width="136" height="58" rx="6" fill="rgba(6, 182, 212, 0.10)" stroke="#06b6d4" strokeDasharray="3 2" strokeWidth="1" />
    <text x="110" y="64" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="monospace">
      PTV (Target Volume)
    </text>

    {/* Reference lines: D2%, D50%, D98% */}
    <line x1="20" y1="18" x2="200" y2="18" stroke="#f43f5e" strokeWidth="0.9" strokeDasharray="3 2" />
    <text x="22" y="15" fill="#fb7185" fontSize="7.5" fontFamily="monospace">D2% (Max)</text>

    <line x1="20" y1="34" x2="200" y2="34" stroke="#10b981" strokeWidth="0.9" strokeDasharray="2 2" />
    <text x="22" y="31" fill="#34d399" fontSize="7.5" fontFamily="monospace">D50%</text>

    <line x1="20" y1="48" x2="200" y2="48" stroke="#f59e0b" strokeWidth="0.9" strokeDasharray="3 2" />
    <text x="22" y="45" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">D98% (Min)</text>

    {/* Dose profile curve */}
    <path
      d="M 18 62 C 34 62, 40 28, 55 24 C 72 20, 88 35, 110 34 C 132 33, 148 18, 165 25 C 178 30, 186 62, 202 62"
      fill="none"
      stroke="#38bdf8"
      strokeWidth="2"
    />

    {/* Spread bracket between D2% and D98% */}
    <line x1="188" y1="18" x2="188" y2="48" stroke="#e2e8f0" strokeWidth="1.1" />
    <line x1="185" y1="18" x2="191" y2="18" stroke="#e2e8f0" strokeWidth="1.1" />
    <line x1="185" y1="48" x2="191" y2="48" stroke="#e2e8f0" strokeWidth="1.1" />
    <text x="193" y="36" fill="#e2e8f0" fontSize="7" fontFamily="monospace">ΔD</text>
  </svg>
);

/**
 * Geometric SVG illustration for Conformity Index (CI):
 * Shows Target Volume (TV), Prescription Isodose Volume (PIV), and their intersection (TV_PIV).
 */
export const CiDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 86" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    {/* Target Volume (TV) */}
    <circle cx="88" cy="43" r="28" fill="rgba(6, 182, 212, 0.22)" stroke="#06b6d4" strokeWidth="1.6" />
    {/* Prescription Isodose Volume (PIV) */}
    <ellipse cx="122" cy="43" rx="34" ry="26" fill="rgba(168, 85, 247, 0.22)" stroke="#a855f7" strokeWidth="1.6" strokeDasharray="4 2" />

    {/* Intersection highlight label */}
    <text x="103" y="41" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontWeight="bold" fontFamily="monospace">
      TV_PIV
    </text>
    <text x="103" y="51" textAnchor="middle" fill="#cbd5e1" fontSize="6.5" fontFamily="sans-serif">
      (Giao nhau)
    </text>

    {/* Labels for TV and PIV */}
    <text x="42" y="20" fill="#22d3ee" fontSize="8" fontWeight="bold" fontFamily="monospace">TV (PTV)</text>
    <text x="148" y="20" fill="#c084fc" fontSize="8" fontWeight="bold" fontFamily="monospace">PIV (V100%)</text>

    {/* Footer note */}
    <text x="110" y="80" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="sans-serif">
      CI → 1.0 khi TV và PIV trùng khít nhau
    </text>
  </svg>
);

/**
 * Geometric SVG illustration for Gradient Index (GI):
 * Shows concentric V100%Rx and V50%Rx isodose shells around PTV.
 */
export const GiDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 86" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    {/* V50%Rx outer shell */}
    <ellipse cx="110" cy="41" rx="68" ry="32" fill="rgba(245, 158, 11, 0.14)" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 2" />
    {/* V100%Rx inner shell */}
    <ellipse cx="110" cy="41" rx="34" ry="18" fill="rgba(6, 182, 212, 0.25)" stroke="#06b6d4" strokeWidth="1.6" />

    {/* Inner label */}
    <text x="110" y="44" textAnchor="middle" fill="#ecfeff" fontSize="8" fontWeight="bold" fontFamily="monospace">
      V100%Rx
    </text>

    {/* Outer label */}
    <text x="163" y="22" fill="#fbbf24" fontSize="8" fontWeight="bold" fontFamily="monospace">
      V50%Rx
    </text>

    {/* Gradient fall-off arrows */}
    <line x1="145" y1="41" x2="175" y2="41" stroke="#fbbf24" strokeWidth="1.2" />
    <polygon points="175,41 170,38.5 170,43.5" fill="#fbbf24" />
    <line x1="75" y1="41" x2="45" y2="41" stroke="#fbbf24" strokeWidth="1.2" />
    <polygon points="45,41 50,38.5 50,43.5" fill="#fbbf24" />

    {/* Footer note */}
    <text x="110" y="81" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="sans-serif">
      Vành 50% càng hẹp → GI càng nhỏ → Rơi liều càng nhanh
    </text>
  </svg>
);

/**
 * MCS: Modulation Complexity Score (0 -> 1 scale & AAV x LSV x dMU)
 */
export const McsDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 82" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    {/* Scale bar 0 to 1 */}
    <rect x="20" y="22" width="45" height="12" rx="2" fill="rgba(244, 63, 94, 0.55)" />
    <rect x="65" y="22" width="55" height="12" rx="2" fill="rgba(245, 158, 11, 0.55)" />
    <rect x="120" y="22" width="80" height="12" rx="2" fill="rgba(16, 185, 129, 0.55)" />
    <text x="20" y="16" fill="#fb7185" fontSize="7.5" fontFamily="monospace">0.0 (Điều biến gắt)</text>
    <text x="110" y="16" textAnchor="middle" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">0.20–0.45</text>
    <text x="200" y="16" textAnchor="end" fill="#34d399" fontSize="7.5" fontFamily="monospace">1.0 (Mở)</text>
    <line x1="65" y1="19" x2="65" y2="38" stroke="#f43f5e" strokeWidth="1.2" />
    <text x="65" y="47" textAnchor="middle" fill="#fb7185" fontSize="7" fontFamily="monospace">Ngưỡng 0.20</text>
    <text x="110" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontFamily="sans-serif">
      MCS = Σ [AAV × LSV × (ΔMU / MU_beam)]
    </text>
    <text x="110" y="75" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="sans-serif">
      MCS &lt; 0.20 → Nguy cơ rớt QA Gamma tăng cao
    </text>
  </svg>
);

/**
 * LSV: Leaf Sequence Variability (smooth vs jagged MLC leaf bank)
 */
export const LsvDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 82" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    {/* Left: Smooth Bank (LSV ~ 1) */}
    <text x="55" y="14" textAnchor="middle" fill="#34d399" fontSize="7.5" fontWeight="bold" fontFamily="monospace">LSV → 1 (Thẳng)</text>
    <rect x="20" y="20" width="30" height="9" fill="#06b6d4" opacity="0.7" />
    <rect x="20" y="31" width="32" height="9" fill="#06b6d4" opacity="0.7" />
    <rect x="20" y="42" width="31" height="9" fill="#06b6d4" opacity="0.7" />
    <rect x="20" y="53" width="30" height="9" fill="#06b6d4" opacity="0.7" />

    {/* Divider */}
    <line x1="110" y1="10" x2="110" y2="72" stroke="#475569" strokeDasharray="3 2" strokeWidth="1" />

    {/* Right: Jagged Bank (LSV low) */}
    <text x="165" y="14" textAnchor="middle" fill="#fb7185" fontSize="7.5" fontWeight="bold" fontFamily="monospace">LSV thấp (Răng cưa)</text>
    <rect x="122" y="20" width="22" height="9" fill="#f43f5e" opacity="0.75" />
    <rect x="122" y="31" width="58" height="9" fill="#f43f5e" opacity="0.75" />
    <rect x="122" y="42" width="18" height="9" fill="#f43f5e" opacity="0.75" />
    <rect x="122" y="53" width="52" height="9" fill="#f43f5e" opacity="0.75" />
    <text x="110" y="75" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="sans-serif">
      Đánh giá độ chênh lệch vị trí giữa các lá liền kề
    </text>
  </svg>
);

/**
 * AAV: Aperture Area Variability (CP aperture inside max union envelope)
 */
export const AavDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 82" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    {/* Max aperture envelope */}
    <rect x="40" y="14" width="140" height="48" rx="6" fill="rgba(168, 85, 247, 0.14)" stroke="#a855f7" strokeDasharray="4 2" strokeWidth="1.3" />
    <text x="110" y="24" textAnchor="middle" fill="#c084fc" fontSize="7" fontFamily="monospace">Độ mở cực đại toàn cung (Max Envelope)</text>
    {/* Current CP aperture */}
    <rect x="76" y="29" width="68" height="26" rx="4" fill="rgba(6, 182, 212, 0.35)" stroke="#22d3ee" strokeWidth="1.5" />
    <text x="110" y="45" textAnchor="middle" fill="#ecfeff" fontSize="8" fontWeight="bold" fontFamily="monospace">Diện tích CP_i</text>
    <text x="110" y="75" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="sans-serif">
      AAV = Tỷ lệ độ mở hiện tại so với độ mở cực đại
    </text>
  </svg>
);

/**
 * MI: Modulation Index (concurrent leaf position + MU step variations)
 */
export const MiDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 82" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    <polyline points="20,56 45,30 70,50 95,20 120,48 145,25 170,52 200,32" fill="none" stroke="#c084fc" strokeWidth="2" />
    <polyline points="20,60 45,45 70,58 95,38 120,56 145,40 170,59 200,44" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 2" />
    <text x="24" y="15" fill="#c084fc" fontSize="7.5" fontFamily="monospace">Δx_leaf (Vị trí lá)</text>
    <text x="130" y="15" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">ΔMU / CP</text>
    <text x="110" y="75" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="sans-serif">
      Dao động càng mạnh → MI càng cao → Độ phức tạp càng lớn
    </text>
  </svg>
);

/**
 * SAS: Small Aperture Score (narrow MLC gaps < 2mm, < 5mm, < 10mm)
 */
export const SasDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 82" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    {/* Pair 1: < 2mm */}
    <rect x="20" y="16" width="82" height="11" fill="#475569" rx="2" />
    <rect x="106" y="16" width="94" height="11" fill="#475569" rx="2" />
    <line x1="102" y1="14" x2="106" y2="14" stroke="#f43f5e" strokeWidth="1.5" />
    <text x="104" y="11" textAnchor="middle" fill="#fb7185" fontSize="7" fontWeight="bold" fontFamily="monospace">&lt; 2 mm (DLG!)</text>

    {/* Pair 2: < 5mm */}
    <rect x="20" y="33" width="76" height="11" fill="#475569" rx="2" />
    <rect x="110" y="33" width="90" height="11" fill="#475569" rx="2" />
    <text x="103" y="41" textAnchor="middle" fill="#fbbf24" fontSize="7" fontWeight="bold" fontFamily="monospace">&lt;5</text>

    {/* Pair 3: >= 10mm */}
    <rect x="20" y="50" width="60" height="11" fill="#475569" rx="2" />
    <rect x="128" y="50" width="72" height="11" fill="#475569" rx="2" />
    <text x="104" y="58" textAnchor="middle" fill="#34d399" fontSize="7" fontFamily="monospace">≥ 10 mm</text>

    <text x="110" y="75" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="sans-serif">
      Khe siêu hẹp (&lt;2mm) nhạy với hiệu ứng đầu lá tròn (DLG)
    </text>
  </svg>
);

/**
 * Edge Metric: Interleaf side + rounded leaf tip perimeter over open area
 */
export const EdgeMetricDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 82" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    {/* Open irregular aperture */}
    <polygon
      points="65,16 140,16 140,30 160,30 160,46 130,46 130,60 75,60 75,42 65,42"
      fill="rgba(6, 182, 212, 0.22)"
      stroke="#f43f5e"
      strokeWidth="2"
    />
    <text x="112" y="42" textAnchor="middle" fill="#ecfeff" fontSize="8" fontWeight="bold" fontFamily="monospace">Area (A_i)</text>
    <text x="35" y="28" fill="#fb7185" fontSize="7" fontFamily="monospace">y_leaf</text>
    <text x="165" y="38" fill="#fbbf24" fontSize="7" fontFamily="monospace">x_end</text>
    <text x="110" y="75" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="sans-serif">
      EM = Chu vi rò rỉ khe lá &amp; đầu lá / Diện tích mở (mm⁻¹)
    </text>
  </svg>
);

/**
 * PA Ratio: Smooth wide field vs fragmented narrow segments
 */
export const PaRatioDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 82" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    <rect x="26" y="18" width="54" height="40" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" strokeWidth="1.6" />
    <text x="53" y="41" textAnchor="middle" fill="#34d399" fontSize="7.5" fontFamily="monospace">P/A thấp</text>

    <rect x="122" y="18" width="14" height="40" rx="2" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" strokeWidth="1.4" />
    <rect x="146" y="18" width="12" height="40" rx="2" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" strokeWidth="1.4" />
    <rect x="168" y="18" width="16" height="40" rx="2" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" strokeWidth="1.4" />
    <text x="153" y="13" textAnchor="middle" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">P/A cao (Chia nhỏ)</text>
    <text x="110" y="75" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="sans-serif">
      Cùng diện tích nhưng chia nhỏ nhiều đảo → P/A tăng mạnh
    </text>
  </svg>
);

/**
 * Leaf Travel & Leaf Speed
 */
export const LeafTravelDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 82" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    <rect x="22" y="20" width="42" height="14" rx="2" fill="#06b6d4" opacity="0.7" />
    <rect x="142" y="20" width="42" height="14" rx="2" fill="#f59e0b" opacity="0.7" />
    <line x1="68" y1="27" x2="138" y2="27" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="3 2" />
    <polygon points="138,27 132,24 132,30" fill="#fbbf24" />
    <text x="103" y="18" textAnchor="middle" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">Δx₁ + Δx₂ + ... = LT (mm)</text>
    <text x="110" y="54" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">v_leaf = LT / Δθ (mm/deg)</text>
    <text x="110" y="74" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="sans-serif">
      Quãng đường &amp; tốc độ lá quá lớn → tăng sai số động học MLC
    </text>
  </svg>
);

/**
 * Gantry Speed & Dose Rate Modulation
 */
export const GantryDoseRateDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 82" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    <path d="M 20 30 Q 65 18, 110 38 T 200 28" fill="none" stroke="#38bdf8" strokeWidth="2" />
    <path d="M 20 52 Q 65 60, 110 42 T 200 54" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 2" />
    <text x="24" y="15" fill="#38bdf8" fontSize="7.5" fontFamily="monospace">Gantry Speed (°/s)</text>
    <text x="128" y="15" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">Dose Rate (MU/min)</text>
    <text x="110" y="75" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="sans-serif">
      CV% = (σ / μ) × 100% đo mức biến thiên đồng bộ VMAT
    </text>
  </svg>
);

/**
 * MU Factor (MU / cGy)
 */
export const MuFactorDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 220 82" className="w-full h-28 rounded-lg bg-slate-900/90 border border-slate-700/60">
    <rect x="20" y="24" width="105" height="13" rx="2" fill="rgba(16, 185, 129, 0.5)" />
    <rect x="125" y="24" width="75" height="13" rx="2" fill="rgba(244, 63, 94, 0.5)" />
    <text x="72" y="18" textAnchor="middle" fill="#34d399" fontSize="7.5" fontFamily="monospace">2.0–3.5 (Chuẩn) | 2.5–4.5 (SBRT)</text>
    <text x="162" y="18" textAnchor="middle" fill="#fb7185" fontSize="7.5" fontFamily="monospace">&gt; 4.5 (Tăng rò rỉ)</text>
    <text x="110" y="56" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">MU Factor = Total MU / Dose_fx (cGy)</text>
    <text x="110" y="74" textAnchor="middle" fill="#94a3b8" fontSize="6.8" fontFamily="sans-serif">
      MU/cGy quá cao làm tăng thời gian chiếu &amp; liều tán xạ ngoài bia
    </text>
  </svg>
);
