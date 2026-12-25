import React from 'react';
import type { LessonDiagramId } from '../data/chapter01Lessons';

export const Chapter02DiagramRenderer: React.FC<{ diagramId: LessonDiagramId }> = ({
  diagramId,
}) => {
  if (diagramId === 'ch02_dna_cluster') {
    return (
      <div className="rounded-xl border border-cyan-500/25 bg-slate-900/95 p-3 space-y-2">
        <div className="text-xs font-bold text-cyan-400">
          Hình minh họa 2.1 — Chùm Ion hóa (Clustered Damage) trên Chuỗi Xoắn Kép DNA (2.3 nm)
        </div>
        <svg viewBox="0 0 560 150" className="w-full h-40">
          {/* DNA double helix strands */}
          <path
            d="M 40 50 Q 90 15, 140 50 T 240 50 T 340 50 T 440 50 T 520 50"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="3"
          />
          <path
            d="M 40 95 Q 90 130, 140 95 T 240 95 T 340 95 T 440 95 T 520 95"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
          />
          {/* Base pairs */}
          {[75, 105, 175, 205, 275, 305, 375, 405, 475].map((x, i) => (
            <line
              key={i}
              x1={x}
              y1={56}
              x2={x}
              y2={89}
              stroke="#475569"
              strokeWidth="2"
            />
          ))}
          {/* 2.3 nm scale */}
          <line x1="60" y1="35" x2="60" y2="110" stroke="#94a3b8" strokeDasharray="3 2" strokeWidth="1" />
          <text x="48" y="27" fill="#94a3b8" fontSize="10" fontFamily="monospace">2.3 nm</text>

          {/* Ionization Cluster (LMDS) */}
          <circle cx="290" cy="72" r="38" fill="rgba(244, 63, 94, 0.16)" stroke="#f43f5e" strokeDasharray="4 3" strokeWidth="1.5" />
          <circle cx="275" cy="60" r="3.5" fill="#fb7185" />
          <circle cx="288" cy="52" r="4" fill="#fb7185" />
          <circle cx="304" cy="64" r="3.5" fill="#fb7185" />
          <circle cx="296" cy="84" r="4" fill="#fb7185" />
          <circle cx="280" cy="88" r="3" fill="#fb7185" />
          <circle cx="310" cy="78" r="3" fill="#fbbf24" />
          {/* DSB break markers */}
          <line x1="283" y1="44" x2="293" y2="56" stroke="#f43f5e" strokeWidth="2.5" />
          <line x1="286" y1="88" x2="296" y2="100" stroke="#f43f5e" strokeWidth="2.5" />

          <text x="290" y="130" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="bold" fontFamily="sans-serif">
            Local Multiply Damaged Site (LMDS) → DSB Phức hợp
          </text>
          <text x="450" y="130" textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">
            1 Gy: ~1000 SSB | 20–40 DSB
          </text>
        </svg>
      </div>
    );
  }

  if (diagramId === 'ch02_ddr_irif') {
    return (
      <div className="rounded-xl border border-indigo-500/25 bg-slate-900/95 p-3 space-y-2">
        <div className="text-xs font-bold text-indigo-400">
          Hình minh họa 2.2 — Hệ thống Cảm biến (Sensors) → Truyền tín hiệu (Transducers) &amp; Động học IRIF (γH2AX / 53BP1)
        </div>
        <svg viewBox="0 0 560 165" className="w-full h-44">
          {/* Left: Sensors -> Transducers -> Effectors */}
          <rect x="14" y="12" width="290" height="36" rx="8" fill="rgba(6, 182, 212, 0.15)" stroke="#06b6d4" strokeWidth="1.2" />
          <text x="159" y="27" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="bold">CẢM BIẾN (Sensors)</text>
          <text x="159" y="40" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">MRN (MRE11-RAD50-NBS1) | Ku70/80 | RPA | PARP1/2</text>

          <line x1="159" y1="48" x2="159" y2="62" stroke="#94a3b8" strokeWidth="1.5" />
          <polygon points="159,64 155,58 163,58" fill="#94a3b8" />

          <rect x="14" y="64" width="290" height="38" rx="8" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1.2" />
          <text x="159" y="79" textAnchor="middle" fill="#d8b4fe" fontSize="9.5" fontWeight="bold">TRUYỀN TÍN HIỆU (Transducers / PTMs)</text>
          <text x="159" y="93" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">ATM • DNA-PKcs • ATR-ATRIP • γH2AX / MDC1</text>

          <line x1="159" y1="102" x2="159" y2="116" stroke="#94a3b8" strokeWidth="1.5" />
          <polygon points="159,118 155,112 163,112" fill="#94a3b8" />

          <rect x="14" y="118" width="90" height="34" rx="6" fill="rgba(244, 63, 94, 0.15)" stroke="#f43f5e" strokeWidth="1.2" />
          <text x="59" y="138" textAnchor="middle" fill="#fda4af" fontSize="9" fontWeight="bold">Apoptosis (p53)</text>

          <rect x="114" y="118" width="90" height="34" rx="6" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="159" y="138" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="bold">Checkpoints</text>

          <rect x="214" y="118" width="90" height="34" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.2" />
          <text x="259" y="138" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="bold">DNA Repair</text>

          {/* Right: IRIF kinetics mini bar chart (2 Gy) */}
          <rect x="325" y="12" width="220" height="140" rx="8" fill="rgba(15, 23, 42, 0.7)" stroke="#334155" strokeWidth="1" />
          <text x="435" y="28" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontWeight="bold">Động học Foci γH2AX / 53BP1 (2 Gy)</text>
          {/* Bars: NIR (~2), 0.5h (~38), 4h (~15), 24h (~3) */}
          <rect x="355" y="120" width="26" height="6" fill="#64748b" rx="2" />
          <text x="368" y="140" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">NIR</text>

          <rect x="400" y="45" width="26" height="81" fill="#06b6d4" rx="2" />
          <text x="413" y="41" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="monospace">~38</text>
          <text x="413" y="140" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">0.5h</text>

          <rect x="445" y="92" width="26" height="34" fill="#38bdf8" rx="2" />
          <text x="458" y="88" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace">~14</text>
          <text x="458" y="140" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">4h</text>

          <rect x="490" y="116" width="26" height="10" fill="#10b981" rx="2" />
          <text x="503" y="112" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="monospace">~3</text>
          <text x="503" y="140" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">24h</text>
        </svg>
      </div>
    );
  }

  if (diagramId === 'ch02_checkpoints') {
    return (
      <div className="rounded-xl border border-amber-500/25 bg-slate-900/95 p-3 space-y-2">
        <div className="text-xs font-bold text-amber-400">
          Hình minh họa 2.3 — 4 Điểm Kiểm soát Chu kỳ Tế bào (G1/S, S, Early G2, Late G2) &amp; Apoptosis
        </div>
        <svg viewBox="0 0 560 155" className="w-full h-40">
          {/* Cell cycle phases boxes */}
          <rect x="25" y="55" width="95" height="44" rx="8" fill="rgba(6, 182, 212, 0.16)" stroke="#06b6d4" strokeWidth="1.5" />
          <text x="72" y="74" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="bold">G1</text>
          <text x="72" y="89" textAnchor="middle" fill="#cbd5e1" fontSize="8">p53 → p21 ⊣ CDK</text>

          <line x1="120" y1="77" x2="155" y2="77" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="132" y="65" width="12" height="24" rx="2" fill="#f43f5e" />
          <text x="138" y="57" textAnchor="middle" fill="#fda4af" fontSize="8" fontWeight="bold">G1/S</text>

          <rect x="155" y="55" width="105" height="44" rx="8" fill="rgba(16, 185, 129, 0.16)" stroke="#10b981" strokeWidth="1.5" />
          <text x="207" y="74" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="bold">S (Tổng hợp)</text>
          <text x="207" y="89" textAnchor="middle" fill="#cbd5e1" fontSize="8">CHK1/2 ⊣ CDC25</text>

          <line x1="260" y1="77" x2="295" y2="77" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="271" y="65" width="12" height="24" rx="2" fill="#f59e0b" />
          <text x="277" y="57" textAnchor="middle" fill="#fcd34d" fontSize="8" fontWeight="bold">S-CP</text>

          <rect x="295" y="55" width="130" height="44" rx="8" fill="rgba(168, 85, 247, 0.16)" stroke="#a855f7" strokeWidth="1.5" />
          <text x="360" y="74" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="bold">G2</text>
          <text x="360" y="89" textAnchor="middle" fill="#cbd5e1" fontSize="8">Early (ATM) | Late (ATR)</text>

          <line x1="425" y1="77" x2="462" y2="77" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="437" y="65" width="12" height="24" rx="2" fill="#f43f5e" />
          <text x="443" y="57" textAnchor="middle" fill="#fda4af" fontSize="8" fontWeight="bold">G2/M</text>

          <rect x="462" y="55" width="75" height="44" rx="8" fill="rgba(56, 189, 248, 0.16)" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="499" y="74" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="bold">M</text>
          <text x="499" y="89" textAnchor="middle" fill="#cbd5e1" fontSize="8">Nguyên phân</text>

          {/* Top ATM/p53 apoptosis note */}
          <text x="280" y="24" textAnchor="middle" fill="#fb7185" fontSize="9.5" fontWeight="bold">
            DSB → ATM phosphoryl hóa MDM2 &amp; p53 → BAX / PUMA (Apoptosis) hoặc p21 (Ngừng G1/S)
          </text>
          <text x="280" y="132" textAnchor="middle" fill="#94a3b8" fontSize="8.5">
            * Tế bào u thường mất G1/S (đột biến p53/Rb) → phụ thuộc mạnh vào G2/M (ATM &amp; ATR-CHK1) để sống sót
          </text>
        </svg>
      </div>
    );
  }

  if (diagramId === 'ch02_dsbr_nhej_hr') {
    return (
      <div className="rounded-xl border border-emerald-500/25 bg-slate-900/95 p-3 space-y-2">
        <div className="text-xs font-bold text-emerald-400">
          Hình minh họa 2.4 — Hai Con đường Sửa chữa DSB: NHEJ (Mọi pha, dễ sai) vs. HR (Pha S/G2, chính xác cao)
        </div>
        <svg viewBox="0 0 560 165" className="w-full h-44">
          {/* Left: NHEJ */}
          <rect x="15" y="14" width="255" height="138" rx="10" fill="rgba(244, 63, 94, 0.08)" stroke="#f43f5e" strokeWidth="1.3" />
          <text x="142" y="32" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="bold">
            NHEJ (G1, S, G2 — ~90% DSB ở G2)
          </text>
          <text x="142" y="52" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
            1. Ku70/Ku80 gắn đầu DSB + 53BP1/Shieldin
          </text>
          <text x="142" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
            2. Tuyển DNA-PKcs (cầu nối) + ARTEMIS/PNK
          </text>
          <text x="142" y="92" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
            3. Nối đầu: LIG4 / XRCC4 / NHEJ1
          </text>
          <rect x="35" y="108" width="215" height="32" rx="6" fill="rgba(244, 63, 94, 0.18)" />
          <text x="142" y="128" textAnchor="middle" fill="#fecdd3" fontSize="8.5" fontWeight="bold">
            Nhanh (Euchromatin) • Dễ mất/thêm đoạn nhỏ (Error-prone)
          </text>

          {/* Right: HR */}
          <rect x="290" y="14" width="255" height="138" rx="10" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="1.3" />
          <text x="417" y="32" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="bold">
            HR (Chỉ pha S muộn &amp; G2 — Có nhiễm sắc tử chị em)
          </text>
          <text x="417" y="52" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
            1. MRN + CtIP + EXO1/DNA2 cắt gọt → ssDNA
          </text>
          <text x="417" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
            2. Phủ RPA → đổi sang RAD51 (nhờ BRCA2)
          </text>
          <text x="417" y="92" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
            3. Xâm lấn mạch khuôn + BLM/TOP3α/GEN1
          </text>
          <rect x="310" y="108" width="215" height="32" rx="6" fill="rgba(16, 185, 129, 0.18)" />
          <text x="417" y="128" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontWeight="bold">
            Chính xác tuyệt đối (Error-free) • Tế bào kháng xạ hơn ở S/G2
          </text>
        </svg>
      </div>
    );
  }

  // ch02_cgas_sting
  return (
    <div className="rounded-xl border border-purple-500/25 bg-slate-900/95 p-3 space-y-2">
      <div className="text-xs font-bold text-purple-400">
        Hình minh họa 2.5 — DNA Tế bào chất (Micronuclei) → Trục cGAS/STING &amp; SASP Miễn dịch
      </div>
      <svg viewBox="0 0 560 140" className="w-full h-36">
        <rect x="20" y="42" width="125" height="52" rx="8" fill="rgba(244, 63, 94, 0.16)" stroke="#f43f5e" strokeWidth="1.3" />
        <text x="82" y="64" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="bold">Sửa sai / Không sửa DSB</text>
        <text x="82" y="80" textAnchor="middle" fill="#e2e8f0" fontSize="8.5">Vi nhân (Micronuclei)</text>

        <line x1="145" y1="68" x2="178" y2="68" stroke="#94a3b8" strokeWidth="1.5" />
        <polygon points="180,68 174,64 174,72" fill="#94a3b8" />

        <rect x="180" y="42" width="145" height="52" rx="8" fill="rgba(168, 85, 247, 0.16)" stroke="#a855f7" strokeWidth="1.3" />
        <text x="252" y="64" textAnchor="middle" fill="#d8b4fe" fontSize="9.5" fontWeight="bold">Cảm biến Bào tương</text>
        <text x="252" y="80" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">cGAS → STING | RIG-I, AIM2</text>

        <line x1="325" y1="68" x2="358" y2="68" stroke="#94a3b8" strokeWidth="1.5" />
        <polygon points="360,68 354,64 354,72" fill="#94a3b8" />

        <rect x="360" y="22" width="180" height="42" rx="8" fill="rgba(16, 185, 129, 0.16)" stroke="#10b981" strokeWidth="1.3" />
        <text x="450" y="40" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="bold">Type I Interferon &amp; Miễn dịch</text>
        <text x="450" y="54" textAnchor="middle" fill="#cbd5e1" fontSize="8">Hiệp đồng ức chế điểm kiểm miễn dịch</text>

        <rect x="360" y="74" width="180" height="42" rx="8" fill="rgba(245, 158, 11, 0.16)" stroke="#f59e0b" strokeWidth="1.3" />
        <text x="450" y="92" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="bold">SASP (Tiết Cytokine muộn)</text>
        <text x="450" y="106" textAnchor="middle" fill="#cbd5e1" fontSize="8">Gây viêm mô lành &amp; độc tính muộn</text>
      </svg>
    </div>
  );
};
