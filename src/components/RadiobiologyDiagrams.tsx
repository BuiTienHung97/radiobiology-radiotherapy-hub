import React from 'react';

export const DnaDamageDiagram: React.FC = () => (
  <svg viewBox="0 0 680 220" className="w-full h-auto rounded-xl bg-slate-900/95 border border-slate-700/70 p-2">
    <defs>
      <marker id="arrowCyan" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#22d3ee" />
      </marker>
      <marker id="arrowAmber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#f59e0b" />
      </marker>
      <marker id="arrowRose" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="#f43f5e" />
      </marker>
    </defs>

    {/* Title */}
    <text x="16" y="22" fill="#e2e8f0" fontSize="12" fontWeight="700">
      CƠ CHẾ TÁC DỤNG TRỰC TIẾP vs. GIÁN TIẾP &amp; TỔN THƯƠNG DNA (SSB / DSB)
    </text>

    {/* Photon beam */}
    <path d="M20,105 L45,95 L55,115 L80,105 L110,105" stroke="#22d3ee" strokeWidth="2.5" fill="none" markerEnd="url(#arrowCyan)" />
    <text x="18" y="85" fill="#22d3ee" fontSize="11" fontWeight="600">Photon / e⁻</text>

    {/* Direct Action Branch */}
    <rect x="130" y="38" width="195" height="62" rx="8" fill="#0f172a" stroke="#22d3ee" strokeOpacity="0.5" />
    <text x="142" y="57" fill="#38bdf8" fontSize="11" fontWeight="700">1. Tác dụng Trực tiếp (~30%)</text>
    <text x="142" y="74" fill="#cbd5e1" fontSize="10">Ion hóa trực tiếp phân tử DNA</text>
    <text x="142" y="89" fill="#94a3b8" fontSize="9.5">(Ưu thế với High-LET: Proton, Carbon)</text>

    {/* Indirect Action Branch */}
    <rect x="130" y="118" width="195" height="82" rx="8" fill="#0f172a" stroke="#f59e0b" strokeOpacity="0.5" />
    <text x="142" y="137" fill="#fbbf24" fontSize="11" fontWeight="700">2. Tác dụng Gián tiếp (~70%)</text>
    <text x="142" y="154" fill="#cbd5e1" fontSize="10">H₂O + tia xạ → H₂O⁺ + e⁻aq</text>
    <text x="142" y="170" fill="#fb923c" fontSize="10" fontWeight="600">→ Gốc tự do OH• (khuếch tán ~4 nm)</text>
    <text x="142" y="186" fill="#94a3b8" fontSize="9.5">Cần O₂ cố định tổn thương (Hiệu ứng OER)</text>

    {/* Arrows to DNA */}
    <line x1="325" y1="69" x2="368" y2="95" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrowCyan)" />
    <line x1="325" y1="158" x2="368" y2="128" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowAmber)" />

    {/* DNA Double Helix Representation */}
    <rect x="378" y="42" width="286" height="158" rx="10" fill="#1e293b" stroke="#334155" />
    <text x="392" y="62" fill="#e2e8f0" fontSize="11" fontWeight="700">Tổn thương DNA &amp; Con đường Sửa chữa</text>

    {/* SSB */}
    <line x1="395" y1="88" x2="505" y2="88" stroke="#34d399" strokeWidth="3" />
    <line x1="395" y1="98" x2="442" y2="98" stroke="#34d399" strokeWidth="3" />
    <line x1="458" y1="98" x2="505" y2="98" stroke="#34d399" strokeWidth="3" />
    <circle cx="450" cy="98" r="4" fill="#f59e0b" />
    <text x="518" y="91" fill="#34d399" fontSize="10.5" fontWeight="700">SSB (Đứt 1 sợi)</text>
    <text x="518" y="105" fill="#94a3b8" fontSize="9.5">Dễ sửa chữa (BER), ít gây chết</text>

    {/* DSB */}
    <line x1="395" y1="138" x2="440" y2="138" stroke="#f43f5e" strokeWidth="3" />
    <line x1="460" y1="138" x2="505" y2="138" stroke="#f43f5e" strokeWidth="3" />
    <line x1="395" y1="150" x2="440" y2="150" stroke="#f43f5e" strokeWidth="3" />
    <line x1="460" y1="150" x2="505" y2="150" stroke="#f43f5e" strokeWidth="3" />
    <path d="M446,130 L454,158 M454,130 L446,158" stroke="#f43f5e" strokeWidth="2" />
    <text x="518" y="141" fill="#fb7185" fontSize="10.5" fontWeight="700">DSB (Đứt 2 sợi)</text>
    <text x="518" y="155" fill="#cbd5e1" fontSize="9.5">Gây chết tế bào chính!</text>
    <text x="395" y="182" fill="#94a3b8" fontSize="9.5">
      • NHEJ (nhanh, mọi pha, dễ lỗi)   • HRR (chính xác, chỉ pha S/G2)
    </text>
  </svg>
);

export const CellCycleDiagram: React.FC = () => (
  <svg viewBox="0 0 680 210" className="w-full h-auto rounded-xl bg-slate-900/95 border border-slate-700/70 p-2">
    <text x="16" y="22" fill="#e2e8f0" fontSize="12" fontWeight="700">
      ĐỘ NHẠY CẢM PHÓNG XẠ THEO CHU KỲ TẾ BÀO (CELL CYCLE RADIOSENSITIVITY)
    </text>

    {/* Cycle Ring */}
    <circle cx="155" cy="118" r="68" fill="none" stroke="#334155" strokeWidth="18" />
    {/* G1 */}
    <path d="M155,50 A68,68 0 0,1 223,118" fill="none" stroke="#38bdf8" strokeWidth="18" />
    {/* S */}
    <path d="M223,118 A68,68 0 0,1 110,169" fill="none" stroke="#f59e0b" strokeWidth="18" />
    {/* G2 */}
    <path d="M110,169 A68,68 0 0,1 92,90" fill="none" stroke="#fb7185" strokeWidth="18" />
    {/* M */}
    <path d="M92,90 A68,68 0 0,1 155,50" fill="none" stroke="#f43f5e" strokeWidth="18" />

    <text x="155" y="115" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Chu kỳ</text>
    <text x="155" y="130" textAnchor="middle" fill="#94a3b8" fontSize="10">Tế bào</text>

    <text x="208" y="72" fill="#38bdf8" fontSize="11" fontWeight="700">G1</text>
    <text x="195" y="182" fill="#f59e0b" fontSize="11" fontWeight="700">S (Kháng nhất)</text>
    <text x="58" y="142" fill="#fb7185" fontSize="11" fontWeight="700">G2</text>
    <text x="88" y="64" fill="#f43f5e" fontSize="11" fontWeight="700">M (Nhạy nhất)</text>

    {/* Sensitivity Scale Bars */}
    <rect x="290" y="44" width="370" height="148" rx="10" fill="#1e293b" stroke="#334155" />
    <text x="306" y="65" fill="#e2e8f0" fontSize="11" fontWeight="700">Thứ tự độ nhạy phóng xạ &amp; Điểm kiểm soát (Checkpoints)</text>

    <text x="306" y="90" fill="#f43f5e" fontSize="10.5" fontWeight="700">M &amp; G2 muộn (Nhạy nhất)</text>
    <rect x="470" y="80" width="170" height="10" rx="5" fill="#f43f5e" />

    <text x="306" y="116" fill="#38bdf8" fontSize="10.5" fontWeight="700">G1 sớm / G0 (Trung bình)</text>
    <rect x="470" y="106" width="110" height="10" rx="5" fill="#38bdf8" />

    <text x="306" y="142" fill="#f59e0b" fontSize="10.5" fontWeight="700">S muộn (Kháng xạ nhất)</text>
    <rect x="470" y="132" width="52" height="10" rx="5" fill="#f59e0b" />

    <text x="306" y="172" fill="#94a3b8" fontSize="9.5">
      • G2/M block (ATM/ATR → Chk1/Chk2): Tế bào tạm dừng ở G2 để sửa DNA trước khi phân chia.
    </text>
  </svg>
);

export const ImmuneAbscopalDiagram: React.FC = () => (
  <svg viewBox="0 0 680 190" className="w-full h-auto rounded-xl bg-slate-900/95 border border-slate-700/70 p-2">
    <text x="16" y="22" fill="#e2e8f0" fontSize="12" fontWeight="700">
      6TH R: TÁI KÍCH HOẠT MIỄN DỊCH CHỐNG U (cGAS-STING &amp; HIỆU ỨNG ABSCOPAL)
    </text>

    {/* Step 1 */}
    <rect x="16" y="44" width="145" height="122" rx="8" fill="#0f172a" stroke="#22d3ee" strokeOpacity="0.6" />
    <text x="26" y="64" fill="#22d3ee" fontSize="11" fontWeight="700">1. Xạ trị tại u đích</text>
    <text x="26" y="82" fill="#cbd5e1" fontSize="9.5">Liều tối ưu ~8 Gy × 3 fx</text>
    <text x="26" y="98" fill="#cbd5e1" fontSize="9.5">→ Chết sinh miễn dịch</text>
    <text x="26" y="114" fill="#fbbf24" fontSize="9.5">• Lộ Calreticulin</text>
    <text x="26" y="129" fill="#fbbf24" fontSize="9.5">• Tiết HMGB1, ATP</text>
    <text x="26" y="144" fill="#34d399" fontSize="9.5">• dsDNA vào bào tương</text>

    {/* Step 2 */}
    <rect x="184" y="44" width="150" height="122" rx="8" fill="#0f172a" stroke="#34d399" strokeOpacity="0.6" />
    <text x="194" y="64" fill="#34d399" fontSize="11" fontWeight="700">2. Trục cGAS-STING</text>
    <text x="194" y="82" fill="#cbd5e1" fontSize="9.5">dsDNA kích hoạt cGAS</text>
    <text x="194" y="98" fill="#cbd5e1" fontSize="9.5">→ STING → Tiết IFN-I</text>
    <text x="194" y="118" fill="#f43f5e" fontSize="9.5">⚠ Liều &gt;12–18 Gy/fx:</text>
    <text x="194" y="133" fill="#fda4af" fontSize="9.5">Cảm ứng TREX1 phân hủy</text>
    <text x="194" y="148" fill="#fda4af" fontSize="9.5">dsDNA → giảm IFN-I</text>

    {/* Step 3 */}
    <rect x="357" y="44" width="145" height="122" rx="8" fill="#0f172a" stroke="#a78bfa" strokeOpacity="0.6" />
    <text x="367" y="64" fill="#a78bfa" fontSize="11" fontWeight="700">3. Trình diện KN</text>
    <text x="367" y="82" fill="#cbd5e1" fontSize="9.5">Tế bào Tua (DC) bắt</text>
    <text x="367" y="98" fill="#cbd5e1" fontSize="9.5">kháng nguyên khối u</text>
    <text x="367" y="114" fill="#cbd5e1" fontSize="9.5">→ Hoạt hóa tế bào T</text>
    <text x="367" y="130" fill="#38bdf8" fontSize="9.5" fontWeight="600">CD8+ Cytotoxic</text>
    <text x="367" y="148" fill="#94a3b8" fontSize="9.5">+ Anti-PD-1 / CTLA-4</text>

    {/* Step 4 */}
    <rect x="524" y="44" width="140" height="122" rx="8" fill="#0f172a" stroke="#f43f5e" strokeOpacity="0.6" />
    <text x="534" y="64" fill="#fb7185" fontSize="11" fontWeight="700">4. Hiệu ứng Abscopal</text>
    <text x="534" y="84" fill="#cbd5e1" fontSize="9.5">CD8+ T-cell tuần hoàn</text>
    <text x="534" y="100" fill="#cbd5e1" fontSize="9.5">trong máu tới tiêu diệt</text>
    <text x="534" y="116" fill="#34d399" fontSize="9.5" fontWeight="700">cả ổ di căn xa ngoài</text>
    <text x="534" y="132" fill="#34d399" fontSize="9.5" fontWeight="700">trường chiếu xạ!</text>

    <line x1="161" y1="105" x2="180" y2="105" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrowCyan)" />
    <line x1="334" y1="105" x2="353" y2="105" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrowCyan)" />
    <line x1="502" y1="105" x2="520" y2="105" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrowCyan)" />
  </svg>
);
