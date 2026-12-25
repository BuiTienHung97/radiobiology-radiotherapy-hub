export type QuantecRegion =
  | 'Thần kinh TW & Đầu - Cổ'
  | 'Lồng ngực'
  | 'Ổ bụng'
  | 'Tiểu khung';

export interface QuantecConstraintRow {
  volumeOrFractionation: string;
  doseVolumeLimit: string;
  endpoint: string;
  estimatedRisk: string;
}

export interface QuantecOrganEntry {
  id: string;
  organVi: string;
  organEn: string;
  region: QuantecRegion;
  architecture: 'Serial (Chuỗi)' | 'Parallel (Song song)' | 'Mixed (Hỗn hợp)';
  alphaBeta: string;
  rows: QuantecConstraintRow[];
  clinicalNotes: string;
  reference: {
    authors: string;
    title: string;
    journal: string;
    ntcpParams?: string;
  };
}

export const QUANTEC_FULL_DATA: QuantecOrganEntry[] = [
  // ==================== 1. THẦN KINH TW & ĐẦU - CỔ ====================
  {
    id: 'quantec_brain',
    organVi: 'Não (Nhu mô não)',
    organEn: 'Brain',
    region: 'Thần kinh TW & Đầu - Cổ',
    architecture: 'Mixed (Hỗn hợp)',
    alphaBeta: 'α/β ≈ 2–3 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx) — Toàn bộ/Một phần não',
        doseVolumeLimit: 'Dmax ≤ 60 Gy',
        endpoint: 'Hoại tử não có triệu chứng (Symptomatic radiation necrosis)',
        estimatedRisk: '< 3%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx)',
        doseVolumeLimit: 'Dmax = 72 Gy | Dmax = 90 Gy',
        endpoint: 'Hoại tử não có triệu chứng',
        estimatedRisk: '5% (tại 72 Gy) | 10% (tại 90 Gy)',
      },
      {
        volumeOrFractionation: 'SRS 1 phân liều (Single-fraction SRS)',
        doseVolumeLimit: 'V12Gy < 5–10 cc',
        endpoint: 'Hoại tử não có triệu chứng (Radionecrosis)',
        estimatedRisk: '< 20% (tùy vị trí & thể tích)',
      },
    ],
    clinicalNotes:
      'Nguy cơ hoại tử não tăng mạnh khi liều/phân liều > 2.5 Gy hoặc chiếu đồng thời hóa chất/nhắm trúng đích. Trong xạ trị nhiều ổ hoặc chiếu lại, sử dụng EQD2 (α/β = 2–3 Gy).',
    reference: {
      authors: 'Lawrence YR, Li XA, el Naqa I, et al.',
      title: 'Radiation Dose–Volume Effects in the Brain',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S20–S27',
      ntcpParams: 'TD50 ≈ 60–72 Gy (một phần não phụ thuộc thể tích)',
    },
  },
  {
    id: 'quantec_brainstem',
    organVi: 'Thân não',
    organEn: 'Brainstem',
    region: 'Thần kinh TW & Đầu - Cổ',
    architecture: 'Serial (Chuỗi)',
    alphaBeta: 'α/β ≈ 2–2.5 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn — Toàn bộ thân não',
        doseVolumeLimit: 'Dmax ≤ 54 Gy',
        endpoint: 'Tổn thương thần kinh vĩnh viễn / Hoại tử thân não',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn — Thể tích nhỏ (1–10 cc)',
        doseVolumeLimit: 'V59Gy ≤ 1–10 cc (Dmax < 59 Gy)',
        endpoint: 'Tổn thương thần kinh vĩnh viễn / Hoại tử',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn — Điểm nóng cực nhỏ (< 1 cc)',
        doseVolumeLimit: 'Dmax < 64 Gy',
        endpoint: 'Tổn thương thần kinh vĩnh viễn / Hoại tử',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SRS 1 phân liều',
        doseVolumeLimit: 'Dmax ≤ 12.5 Gy',
        endpoint: 'Biến chứng thần kinh sọ / Hoại tử thân não',
        estimatedRisk: '< 5%',
      },
    ],
    clinicalNotes:
      'Thân não là cơ quan cấu trúc chuỗi điển hình; ưu tiên giữ Dmax bề mặt ≤ 54 Gy và chỉ chấp nhận 59–64 Gy ở vùng thể tích rất nhỏ giáp PTV khi thật sự cần thiết.',
    reference: {
      authors: 'Mayo C, Yorke E, Merchant TE',
      title: 'Radiation Associated Brainstem Injury',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S28–S35',
      ntcpParams: 'TD50 ≈ 65 Gy (Lyman-Kutcher-Burman)',
    },
  },
  {
    id: 'quantec_optic',
    organVi: 'Dây thần kinh thị giác & Giao thoa thị giác',
    organEn: 'Optic Nerve & Chiasm',
    region: 'Thần kinh TW & Đầu - Cổ',
    architecture: 'Serial (Chuỗi)',
    alphaBeta: 'α/β ≈ 1.6–2 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx)',
        doseVolumeLimit: 'Dmax < 55 Gy',
        endpoint: 'Bệnh lý thần kinh thị giác do xạ (RION)',
        estimatedRisk: '< 3%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx)',
        doseVolumeLimit: 'Dmax 55–60 Gy',
        endpoint: 'Bệnh lý thần kinh thị giác do xạ (RION)',
        estimatedRisk: '3–7%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx)',
        doseVolumeLimit: 'Dmax > 60 Gy',
        endpoint: 'Bệnh lý thần kinh thị giác do xạ (RION)',
        estimatedRisk: '7–20%',
      },
      {
        volumeOrFractionation: 'SRS 1 phân liều',
        doseVolumeLimit: 'Dmax < 10–12 Gy (ưu tiên < 10 Gy)',
        endpoint: 'Bệnh lý thần kinh thị giác do xạ (RION)',
        estimatedRisk: '< 10%',
      },
    ],
    clinicalNotes:
      'Nguy cơ RION tăng ở bệnh nhân đái tháo đường, tăng huyết áp, tuổi cao hoặc hóa trị đồng thời. Nên tạo PRV +3 mm quanh dây thị giác & giao thoa thị giác khi tối ưu IMRT/VMAT.',
    reference: {
      authors: 'Mayo C, Martel MK, Marks LB, et al.',
      title: 'Radiation Dose–Volume Effects of Optic Nerves and Chiasm',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S28–S35',
      ntcpParams: 'TD50 ≈ 65 Gy, m ≈ 0.14',
    },
  },
  {
    id: 'quantec_spinal_cord',
    organVi: 'Tủy sống',
    organEn: 'Spinal Cord',
    region: 'Thần kinh TW & Đầu - Cổ',
    architecture: 'Serial (Chuỗi)',
    alphaBeta: 'α/β ≈ 2.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx, cắt ngang toàn tủy)',
        doseVolumeLimit: 'Dmax ≤ 50 Gy',
        endpoint: 'Bệnh lý tủy sống do xạ (Myelopathy)',
        estimatedRisk: '0.2%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx)',
        doseVolumeLimit: 'Dmax ≤ 54 Gy | Dmax ≤ 60 Gy | Dmax ≤ 69 Gy',
        endpoint: 'Bệnh lý tủy sống do xạ (Myelopathy)',
        estimatedRisk: '1% (54 Gy) | 6% (60 Gy) | 50% (69 Gy)',
      },
      {
        volumeOrFractionation: 'SRS / SBRT 1 phân liều',
        doseVolumeLimit: 'Dmax ≤ 13 Gy',
        endpoint: 'Bệnh lý tủy sống do xạ (Myelopathy)',
        estimatedRisk: '< 1%',
      },
      {
        volumeOrFractionation: 'SBRT 3 phân liều',
        doseVolumeLimit: 'Dmax ≤ 20 Gy',
        endpoint: 'Bệnh lý tủy sống do xạ (Myelopathy)',
        estimatedRisk: '< 1%',
      },
    ],
    clinicalNotes:
      'Thực hành lâm sàng thường khống chế SpinalCord Dmax ≤ 45 Gy và SpinalCord_PRV (+5 mm) Dmax ≤ 50 Gy. Khi tái xạ trị tủy sống (cách ≥ 6 tháng), mô tủy có khả năng hồi phục một phần (~25–50%).',
    reference: {
      authors: 'Kirkpatrick JP, van der Kogel AJ, Schultheiss TE',
      title: 'Radiation Dose–Volume Effects in the Spinal Cord',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S42–S49',
      ntcpParams: 'TD50 ≈ 68.5–69 Gy (2 Gy/fx)',
    },
  },
  {
    id: 'quantec_cochlea',
    organVi: 'Ốc tai (Tai trong)',
    organEn: 'Cochlea',
    region: 'Thần kinh TW & Đầu - Cổ',
    architecture: 'Serial (Chuỗi)',
    alphaBeta: 'α/β ≈ 3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx)',
        doseVolumeLimit: 'Dmean ≤ 45 Gy (lý tưởng ≤ 35 Gy nếu kèm Cisplatin)',
        endpoint: 'Giảm thính lực tiếp nhận (SNHL)',
        estimatedRisk: '< 30%',
      },
      {
        volumeOrFractionation: 'SRS 1 phân liều',
        doseVolumeLimit: 'Dmax / Liều kê toa ≤ 12–14 Gy',
        endpoint: 'Giảm thính lực tiếp nhận (SNHL)',
        estimatedRisk: '< 25%',
      },
    ],
    clinicalNotes:
      'Hóa trị Cisplatin đồng thời làm tăng mạnh độc tính tai (Ototoxicity), do đó trong ung thư Đầu–Cổ cần ưu tiên giữ Cochlea Dmean ≤ 35–40 Gy nếu không ảnh hưởng độ phủ PTV.',
    reference: {
      authors: 'Bhandare N, Jackson A, Eisbruch A, et al.',
      title: 'Radiation Therapy and Hearing Loss',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S50–S57',
      ntcpParams: 'Ngưỡng rõ rệt tăng SNHL khi Dmean > 45 Gy',
    },
  },
  {
    id: 'quantec_parotid',
    organVi: 'Tuyến mang tai',
    organEn: 'Parotid Gland',
    region: 'Thần kinh TW & Đầu - Cổ',
    architecture: 'Parallel (Song song)',
    alphaBeta: 'α/β ≈ 3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn — Bảo tồn 1 bên tuyến mang tai',
        doseVolumeLimit: 'Dmean < 20 Gy (ít nhất 1 bên)',
        endpoint: 'Khô miệng nặng (Lưu lượng nước bọt < 25% nền sau 1 năm)',
        estimatedRisk: '< 20%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn — Trung bình cả 2 bên',
        doseVolumeLimit: 'Dmean < 25 Gy (cả 2 tuyến mang tai)',
        endpoint: 'Khô miệng nặng (Severe Xerostomia)',
        estimatedRisk: '< 20%',
      },
      {
        volumeOrFractionation: 'Tuyến dưới hàm (Submandibular Gland — tham khảo)',
        doseVolumeLimit: 'Dmean < 39 Gy (nếu bảo tồn được bên đối diện)',
        endpoint: 'Cải thiện khô miệng khi nghỉ',
        estimatedRisk: 'Giảm đáng kể khô miệng mạn',
      },
    ],
    clinicalNotes:
      'Tuyến mang tai là cơ quan song song. Chỉ cần bảo tồn được 1 bên với Dmean < 20 Gy đã giúp duy trì chức năng tiết nước bọt kích thích rõ rệt sau xạ trị Đầu–Cổ.',
    reference: {
      authors: 'Deasy JO, Moiseenko V, Marks L, et al.',
      title: 'Radiotherapy Dose–Volume Effects on Salivary Gland Function',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S58–S63',
      ntcpParams: 'TD50 ≈ 28.4–39.9 Gy (n = 1, m = 0.40)',
    },
  },
  {
    id: 'quantec_larynx',
    organVi: 'Thanh quản & Cơ khít hầu',
    organEn: 'Larynx & Pharyngeal Constrictors',
    region: 'Thần kinh TW & Đầu - Cổ',
    architecture: 'Mixed (Hỗn hợp)',
    alphaBeta: 'α/β ≈ 3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Thanh quản (không bị u xâm lấn) — Phân liều chuẩn',
        doseVolumeLimit: 'Dmax < 66 Gy',
        endpoint: 'Rối loạn giọng nói (Vocal dysfunction)',
        estimatedRisk: '< 20%',
      },
      {
        volumeOrFractionation: 'Thanh quản (không bị u xâm lấn) — Phân liều chuẩn',
        doseVolumeLimit: 'Dmean < 44 Gy | V50Gy < 27%',
        endpoint: 'Phù nề thanh quản Độ ≥ 2 (Laryngeal edema)',
        estimatedRisk: '< 20%',
      },
      {
        volumeOrFractionation: 'Cơ khít hầu (Pharyngeal Constrictors)',
        doseVolumeLimit: 'Dmean < 50 Gy',
        endpoint: 'Khó nuốt có triệu chứng / Hít sặc (Dysphagia/Aspiration)',
        estimatedRisk: '< 20%',
      },
    ],
    clinicalNotes:
      'Trong xạ trị vùng cổ (không tổn thương thanh quản), sử dụng kỹ thuật che đường giữa hoặc tối ưu IMRT/VMAT giữ Dmean thanh quản < 40–44 Gy giúp giảm phù nề và bảo tồn giọng nói.',
    reference: {
      authors: 'Rancati T, Schwarz M, Allen AM, et al.',
      title: 'Radiation Dose–Volume Effects in the Larynx and Pharynx',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S64–S69',
      ntcpParams: 'TD50 ≈ 43–46 Gy (phù nề thanh quản)',
    },
  },

  // ==================== 2. LỒNG NGỰC ====================
  {
    id: 'quantec_lung',
    organVi: 'Phổi (Hai phổi trừ GTV)',
    organEn: 'Lung (Both Lungs - GTV)',
    region: 'Lồng ngực',
    architecture: 'Parallel (Song song)',
    alphaBeta: 'α/β ≈ 3.0–4.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx) — Lung minus GTV',
        doseVolumeLimit: 'V20Gy ≤ 30–35% VÀ MLD ≤ 20–23 Gy',
        endpoint: 'Viêm phổi do xạ có triệu chứng (Radiation Pneumonitis)',
        estimatedRisk: '< 20%',
      },
      {
        volumeOrFractionation: 'Tương quan liều trung bình phổi (MLD)',
        doseVolumeLimit: 'MLD = 7 Gy | 13 Gy | 20 Gy | 24 Gy | 27 Gy',
        endpoint: 'Viêm phổi do xạ có triệu chứng (RP)',
        estimatedRisk: '5% | 10% | 20% | 30% | 40%',
      },
    ],
    clinicalNotes:
      'Cần trừ thể tích GTV khỏi hai phổi (Lungs-GTV) khi tính V20Gy và MLD. Với bệnh nhân ung thư phổi kèm bệnh phổi kẽ (ILD) hoặc nhận hóa trị/miễn dịch (Durvalumab), nên giữ V20Gy ≤ 25–30% và MLD ≤ 16–18 Gy.',
    reference: {
      authors: 'Marks LB, Bentzen SM, Deasy JO, et al.',
      title: 'Radiation Dose–Volume Effects in the Lung',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S70–S76',
      ntcpParams: 'Logistic MLD model: TD50 ≈ 30.8 Gy, γ50 ≈ 0.97',
    },
  },
  {
    id: 'quantec_heart',
    organVi: 'Tim (Cơ tim & Màng ngoài tim)',
    organEn: 'Heart',
    region: 'Lồng ngực',
    architecture: 'Mixed (Hỗn hợp)',
    alphaBeta: 'α/β ≈ 2.5–3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn — Viêm màng ngoài tim (Pericarditis)',
        doseVolumeLimit: 'Dmean < 26 Gy | V30Gy < 46%',
        endpoint: 'Viêm màng ngoài tim (Pericarditis)',
        estimatedRisk: '< 15%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn — Tử vong tim mạch dài hạn (Vú / Lymphoma)',
        doseVolumeLimit: 'V25Gy < 10%',
        endpoint: 'Tử vong do biến cố tim mạch sau 15 năm',
        estimatedRisk: '< 1%',
      },
    ],
    clinicalNotes:
      'Dữ liệu hậu QUANTEC (Darby et al., NEJM 2013) chỉ ra mỗi 1 Gy tăng thêm của liều tim trung bình (MHD) làm tăng 7.4% nguy cơ biến cố mạch vành lớn. Với ung thư vú trái, ưu tiên kỹ thuật nín thở hít sâu (DIBH) giữ MHD < 3–4 Gy.',
    reference: {
      authors: 'Gagliardi G, Constine LS, Moiseenko V, et al.',
      title: 'Radiation Dose–Volume Effects in the Heart',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S77–S85',
      ntcpParams: 'TD50 ≈ 48–50 Gy (Pericarditis / Cardiac mortality)',
    },
  },
  {
    id: 'quantec_esophagus',
    organVi: 'Thực quản',
    organEn: 'Esophagus',
    region: 'Lồng ngực',
    architecture: 'Mixed (Hỗn hợp)',
    alphaBeta: 'α/β ≈ 3.0–10.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx)',
        doseVolumeLimit: 'Dmean < 34 Gy',
        endpoint: 'Viêm thực quản cấp Độ ≥ 3',
        estimatedRisk: '5–20%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn — Ngưỡng thể tích tích lũy',
        doseVolumeLimit: 'V35Gy < 50% | V50Gy < 40% | V70Gy < 20%',
        endpoint: 'Viêm thực quản cấp Độ ≥ 2',
        estimatedRisk: '< 30%',
      },
    ],
    clinicalNotes:
      'Hóa xạ trị đồng thời (ví dụ ung thư phổi hoặc thực quản) làm tăng rõ rệt tỷ lệ viêm thực quản cấp. Tránh điểm nóng > 105% liều kê toa rơi vào thành thực quản.',
    reference: {
      authors: 'Werner-Wasik M, Yorke E, Deasy J, et al.',
      title: 'Radiation Dose–Volume Effects in the Esophagus',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S86–S93',
      ntcpParams: 'TD50 ≈ 47 Gy (n = 0.69, m = 0.36)',
    },
  },

  // ==================== 3. Ổ BỤNG ====================
  {
    id: 'quantec_liver',
    organVi: 'Gan (Gan lành trừ GTV)',
    organEn: 'Liver (Normal Liver - GTV)',
    region: 'Ổ bụng',
    architecture: 'Parallel (Song song)',
    alphaBeta: 'α/β ≈ 2.0–3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn — Di căn gan / Không xơ gan',
        doseVolumeLimit: 'Dmean < 30–32 Gy',
        endpoint: 'Bệnh gan do xạ cổ điển (Classic RILD)',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn — Ung thư biểu mô tế bào gan (HCC, Child-Pugh A)',
        doseVolumeLimit: 'Dmean < 28 Gy',
        endpoint: 'Bệnh gan do xạ (RILD)',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 3–5 phân liều',
        doseVolumeLimit: 'Dmean < 13–18 Gy (HCC) hoặc < 15–20 Gy (Di căn); ≥ 700 cc gan lành < 15 Gy (3 fx) / < 21 Gy (5 fx)',
        endpoint: 'Bệnh gan do xạ (RILD)',
        estimatedRisk: '< 5%',
      },
    ],
    clinicalNotes:
      'Gan là cơ quan cấu trúc song song điển hình; bảo tồn ít nhất 700 cc thể tích gan lành dưới ngưỡng liều tới hạn là tiêu chí cốt lõi trong SBRT gan. Bệnh nhân xơ gan Child-Pugh B có dung nạp liều thấp hơn nhiều.',
    reference: {
      authors: 'Pan CC, Kavanagh BD, Dawson LA, et al.',
      title: 'Radiation-Associated Liver Injury',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S94–S100',
      ntcpParams: 'LKB: TD50 ≈ 39.8 Gy (non-HCC), n = 0.97, m = 0.12',
    },
  },
  {
    id: 'quantec_stomach_bowel',
    organVi: 'Dạ dày & Ruột non',
    organEn: 'Stomach & Small Bowel',
    region: 'Ổ bụng',
    architecture: 'Mixed (Hỗn hợp)',
    alphaBeta: 'α/β ≈ 3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Dạ dày — Toàn bộ dạ dày (Phân liều chuẩn)',
        doseVolumeLimit: 'D100% / Dmax < 45 Gy (Một phần thể tích < 50 Gy)',
        endpoint: 'Loét / Thủng dạ dày muộn',
        estimatedRisk: '< 7%',
      },
      {
        volumeOrFractionation: 'Ruột non — Khoang phúc mạc (Bowel Bag)',
        doseVolumeLimit: 'V45Gy < 195 cc',
        endpoint: 'Độc tính ruột cấp/muộn Độ ≥ 3',
        estimatedRisk: '< 10%',
      },
      {
        volumeOrFractionation: 'Ruột non — Từng quai ruột riêng lẻ (Bowel Loops)',
        doseVolumeLimit: 'V15Gy < 120 cc',
        endpoint: 'Độc tính ruột cấp/muộn Độ ≥ 3',
        estimatedRisk: '< 10%',
      },
    ],
    clinicalNotes:
      'Cần phân biệt rõ cách vẽ "Bowel Bag" (khoang phúc mạc chứa ruột, dùng V45Gy < 195 cc) với "Individual Bowel Loops" (vẽ từng quai ruột, dùng V15Gy < 120 cc). Trong SBRT bụng, Dmax dạ dày/tá tràng/ruột non phải khống chế nghiêm ngặt theo TG-101.',
    reference: {
      authors: 'Kavanagh BD, Pan CC, Dawson LA, et al.',
      title: 'Radiation Dose–Volume Effects in the Stomach and Small Bowel',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S101–S107',
      ntcpParams: 'TD50 ruột non ≈ 55 Gy (toàn phần), 65 Gy (một phần)',
    },
  },
  {
    id: 'quantec_kidney',
    organVi: 'Thận (Hai thận)',
    organEn: 'Kidney (Bilateral)',
    region: 'Ổ bụng',
    architecture: 'Parallel (Song song)',
    alphaBeta: 'α/β ≈ 2.0–3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn — Liều trung bình hai thận',
        doseVolumeLimit: 'Dmean < 15–18 Gy (cả hai thận)',
        endpoint: 'Suy giảm chức năng thận lâm sàng (Nephropathy)',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn — Ràng buộc thể tích-liều',
        doseVolumeLimit: 'V12Gy < 55% | V20Gy < 32% | V28Gy < 20%',
        endpoint: 'Suy giảm chức năng thận lâm sàng',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'Chiếu một bên (Unilateral sparing)',
        doseVolumeLimit: 'Nếu 1 thận nhận < 6 Gy, thận còn lại có thể nhận liều cao hơn (giữ > 50% tổng thể tích 2 thận < 12–15 Gy)',
        endpoint: 'Bảo tồn tổng độ lọc cầu thận (GFR)',
        estimatedRisk: '< 5%',
      },
    ],
    clinicalNotes:
      'Tổn thương thận do xạ thường xuất hiện muộn sau 6–18 tháng. Cần đánh giá chức năng thận từng bên (xạ hình thận nếu nghi ngờ tắc nghẽn một bên) trước khi quyết định hy sinh một bên thận.',
    reference: {
      authors: 'Dawson LA, Kavanagh BD, Paulino AC, et al.',
      title: 'Radiation-Associated Kidney Injury',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S108–S115',
      ntcpParams: 'TD50 ≈ 28 Gy (toàn bộ 2 thận, 2 Gy/fx)',
    },
  },

  // ==================== 4. TIỂU KHUNG ====================
  {
    id: 'quantec_bladder',
    organVi: 'Bàng quang',
    organEn: 'Bladder',
    region: 'Tiểu khung',
    architecture: 'Mixed (Hỗn hợp)',
    alphaBeta: 'α/β ≈ 3.0–6.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Xạ trị vùng chậu / Ung thư bàng quang — Toàn bộ bàng quang',
        doseVolumeLimit: 'Dmax < 65 Gy',
        endpoint: 'Độc tính tiết niệu muộn Độ ≥ 3 (Co thắt/Tiểu máu)',
        estimatedRisk: '< 6%',
      },
      {
        volumeOrFractionation: 'Xạ trị Tiền liệt tuyến (1.8–2.0 Gy/fx) — Một phần thể tích',
        doseVolumeLimit: 'V65Gy ≤ 50% | V70Gy ≤ 35% | V75Gy ≤ 25% | V80Gy ≤ 15%',
        endpoint: 'Độc tính tiết niệu muộn Độ ≥ 3',
        estimatedRisk: '< 10%',
      },
    ],
    clinicalNotes:
      'Bàng quang là tạng rỗng có thể tích thay đổi theo lượng nước tiểu; cần duy trì quy trình uống nước đồng nhất để phần bàng quang lành nằm ngoài vùng liều cao ổn định giữa các buổi xạ.',
    reference: {
      authors: 'Viswanathan AN, Yorke ED, Marks LB, et al.',
      title: 'Radiation Dose–Volume Effects of the Urinary Bladder',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S116–S122',
      ntcpParams: 'Dữ liệu chủ yếu dựa trên thành bàng quang / toàn bàng quang trong tiền liệt tuyến',
    },
  },
  {
    id: 'quantec_rectum',
    organVi: 'Trực tràng',
    organEn: 'Rectum',
    region: 'Tiểu khung',
    architecture: 'Mixed (Hỗn hợp)',
    alphaBeta: 'α/β ≈ 3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx) — 3D-CRT / IMRT Tiền liệt tuyến',
        doseVolumeLimit: 'V50Gy < 50% | V60Gy < 35% | V65Gy < 25%',
        endpoint: 'Xuất huyết trực tràng muộn Độ ≥ 2 (< 15%) / Độ ≥ 3 (< 10%)',
        estimatedRisk: '< 10–15%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx) — Vùng liều cao',
        doseVolumeLimit: 'V70Gy < 20% | V75Gy < 15%',
        endpoint: 'Xuất huyết trực tràng muộn Độ ≥ 2 / Độ ≥ 3',
        estimatedRisk: '< 10–15%',
      },
    ],
    clinicalNotes:
      'Thể tích vùng liều cao (V70Gy, V75Gy) quyết định mạnh nhất nguy cơ chảy máu trực tràng muộn. Trong phác đồ giảm phân liều vừa (60 Gy/20 fx), cần quy đổi sang ngưỡng CHHiP/PROFIT tương ứng (ví dụ V60Gy < 0.01–3%, V48.6Gy < 38%).',
    reference: {
      authors: 'Michalski JM, Gay H, Jackson A, et al.',
      title: 'Radiation Dose–Volume Effects in Radiation-Induced Rectal Injury',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S123–S129',
      ntcpParams: 'LKB: TD50 ≈ 76.9 Gy, n = 0.09, m = 0.13',
    },
  },
  {
    id: 'quantec_penile_bulb',
    organVi: 'Hành dương vật (Penile Bulb)',
    organEn: 'Penile Bulb',
    region: 'Tiểu khung',
    architecture: 'Mixed (Hỗn hợp)',
    alphaBeta: 'α/β ≈ 3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx)',
        doseVolumeLimit: 'Dmean đến 95% thể tích (D95) < 50 Gy (lý tưởng Dmean < 50 Gy)',
        endpoint: 'Rối loạn cương dương nặng (Severe ED) tại 2 năm',
        estimatedRisk: '< 35%',
      },
      {
        volumeOrFractionation: 'Phân liều chuẩn (1.8–2.0 Gy/fx)',
        doseVolumeLimit: 'D60–D70 < 70 Gy',
        endpoint: 'Rối loạn cương dương (Erectile Dysfunction)',
        estimatedRisk: 'Giảm nguy cơ suy giảm chức năng cương',
      },
    ],
    clinicalNotes:
      'Hành dương vật nằm ngay dưới đỉnh tiền liệt tuyến (Apex); hợp nhất MRI T2W giúp xác định chính xác ranh giới đỉnh tiền liệt tuyến và hành dương vật, tránh mở rộng biên PTV xuống dưới quá mức.',
    reference: {
      authors: 'Roach M 3rd, Nam J, Gagliardi G, et al.',
      title: 'Radiation Dose–Volume Effects and the Penile Bulb',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2010; 76(3 Suppl):S130–S134',
      ntcpParams: 'Ngưỡng bảo tồn: Dmean < 50–52.5 Gy',
    },
  },
];

// ==================== QUANTEC 2.0 / HyTEC (SBRT / SRS) ====================
export const HYTEC_FULL_DATA: QuantecOrganEntry[] = [
  {
    id: 'hytec_brain',
    organVi: 'Não — Hoại tử não sau SRS / SRT',
    organEn: 'Brain (SRS / SRT Radionecrosis)',
    region: 'Thần kinh TW & Đầu - Cổ',
    architecture: 'Mixed (Hỗn hợp)',
    alphaBeta: 'α/β ≈ 2–3 Gy (LQ-L)',
    rows: [
      {
        volumeOrFractionation: 'SRS 1 phân liều (Single-fraction)',
        doseVolumeLimit: 'V12Gy ≤ 5 cc (tốt) | V12Gy ≤ 10 cc (chấp nhận)',
        endpoint: 'Hoại tử não có triệu chứng (Symptomatic Radionecrosis)',
        estimatedRisk: '~10% (5 cc) | ~15% (10 cc)',
      },
      {
        volumeOrFractionation: 'SRT 3 phân liều (3 fx)',
        doseVolumeLimit: 'V18Gy < 30.2 cc | V20Gy < 20 cc',
        endpoint: 'Hoại tử não có triệu chứng',
        estimatedRisk: '< 10%',
      },
      {
        volumeOrFractionation: 'SRT 5 phân liều (5 fx)',
        doseVolumeLimit: 'V24Gy < 20 cc | V28.8Gy < 7 cc',
        endpoint: 'Hoại tử não có triệu chứng',
        estimatedRisk: '< 10%',
      },
    ],
    clinicalNotes:
      'HyTEC khuyến cáo sử dụng SRT đa phân liều (3–5 fx) cho tổn thương lớn (> 2–3 cm) hoặc nằm ở vùng chức năng/sâu (thân não, hạch nền) để giữ V12Gy/V18Gy/V24Gy trong ngưỡng an toàn.',
    reference: {
      authors: 'Milano MT, Grimm J, Niemierko A, et al.',
      title: 'Single- and Multifractional Stereotactic Radiosurgery Dose/Volume Tolerances of the Brain',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):68–86 (HyTEC)',
      ntcpParams: 'V12Gy là chỉ số dự báo mạnh nhất cho SRS 1 phân liều',
    },
  },
  {
    id: 'hytec_optic',
    organVi: 'Dây & Giao thoa thị giác (SRS / SRT)',
    organEn: 'Optic Pathway (SRS / SRT)',
    region: 'Thần kinh TW & Đầu - Cổ',
    architecture: 'Serial (Chuỗi)',
    alphaBeta: 'α/β ≈ 1.6–2 Gy',
    rows: [
      {
        volumeOrFractionation: 'SRS 1 phân liều (De novo — chưa xạ trước)',
        doseVolumeLimit: 'Dmax (0.03–0.2 cc) ≤ 10 Gy | ≤ 12 Gy',
        endpoint: 'Bệnh lý thần kinh thị giác do xạ (RION)',
        estimatedRisk: '< 1% (≤ 10 Gy) | < 10% (≤ 12 Gy)',
      },
      {
        volumeOrFractionation: 'SRT 3 phân liều (3 fx)',
        doseVolumeLimit: 'Dmax ≤ 20 Gy',
        endpoint: 'Bệnh lý thần kinh thị giác do xạ (RION)',
        estimatedRisk: '< 1–5%',
      },
      {
        volumeOrFractionation: 'SRT 5 phân liều (5 fx)',
        doseVolumeLimit: 'Dmax ≤ 25 Gy',
        endpoint: 'Bệnh lý thần kinh thị giác do xạ (RION)',
        estimatedRisk: '< 1–5%',
      },
    ],
    clinicalNotes:
      'HyTEC khẳng định khi Dmax 1 phân liều ≤ 10 Gy (hoặc ≤ 20 Gy / 3 fx, ≤ 25 Gy / 5 fx), tỷ lệ RION ở bệnh nhân chưa từng xạ trị trước đó là cực thấp (< 1%).',
    reference: {
      authors: 'Milano MT, Grimm J, Soltys SG, et al.',
      title: 'Single- and Multi-Fraction Stereotactic Radiosurgery Dose Tolerances of the Optic Pathways',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):87–99 (HyTEC)',
      ntcpParams: 'Lyman-Kutcher-Burman & Probit dose-response modeling',
    },
  },
  {
    id: 'hytec_spinal_cord',
    organVi: 'Tủy sống — SBRT Cột sống (De novo & Tái xạ trị)',
    organEn: 'Spinal Cord (Spine SBRT)',
    region: 'Thần kinh TW & Đầu - Cổ',
    architecture: 'Serial (Chuỗi)',
    alphaBeta: 'α/β ≈ 2.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'De novo (Chưa xạ trước) — 1 phân liều',
        doseVolumeLimit: 'Cord / Thecal Sac Dmax (0.035 cc) ≤ 12.4–14.0 Gy',
        endpoint: 'Bệnh lý tủy sống do xạ (Radiation Myelopathy)',
        estimatedRisk: '1–5%',
      },
      {
        volumeOrFractionation: 'De novo — 2 fx | 3 fx | 5 fx',
        doseVolumeLimit: '2 fx: ≤ 17.0 Gy | 3 fx: ≤ 20.3 Gy | 5 fx: ≤ 25.3 Gy',
        endpoint: 'Bệnh lý tủy sống do xạ (Radiation Myelopathy)',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'Re-irradiation (Tái xạ trị ≥ 5–6 tháng)',
        doseVolumeLimit: '1 fx: ≤ 9–10 Gy | 3 fx: ≤ 15.7 Gy | 5 fx: ≤ 20–21 Gy (Tổng EQD2 ≤ 70–75 Gy)',
        endpoint: 'Bệnh lý tủy sống tái xạ trị',
        estimatedRisk: '< 5%',
      },
    ],
    clinicalNotes:
      'HyTEC (Sahgal et al.) chuẩn hóa ranh giới vẽ tủy sống thực tế hoặc bao màng cứng (Thecal Sac) trên MRI T2W hợp nhất với CT mô phỏng (lát ≤ 1–1.5 mm) kèm IGRT 6 bậc tự do.',
    reference: {
      authors: 'Sahgal A, Chang JH, Ma L, et al.',
      title: 'Spinal Cord Dose Tolerance to Stereotactic Body Radiation Therapy',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):100–111 (HyTEC)',
      ntcpParams: 'Logistic regression: 1–5% myelopathy probability thresholds',
    },
  },
  {
    id: 'hytec_brachial_plexus',
    organVi: 'Đám rối thần kinh cánh tay (SBRT)',
    organEn: 'Brachial Plexus (SBRT)',
    region: 'Thần kinh TW & Đầu - Cổ',
    architecture: 'Serial (Chuỗi)',
    alphaBeta: 'α/β ≈ 2.0–3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'SBRT 1 phân liều',
        doseVolumeLimit: 'Dmax (0.035 cc) ≤ 16–17.5 Gy',
        endpoint: 'Bệnh lý đám rối cánh tay (Brachial Plexopathy)',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 3 phân liều',
        doseVolumeLimit: 'Dmax ≤ 24–26 Gy | V22Gy < 3 cc',
        endpoint: 'Bệnh lý đám rối cánh tay',
        estimatedRisk: '< 5–10%',
      },
      {
        volumeOrFractionation: 'SBRT 5 phân liều',
        doseVolumeLimit: 'Dmax ≤ 30.5–32 Gy | V27Gy < 3 cc',
        endpoint: 'Bệnh lý đám rối cánh tay',
        estimatedRisk: '< 5–10%',
      },
    ],
    clinicalNotes:
      'Đặc biệt quan trọng với SBRT đỉnh phổi (u Pancoast) hoặc hạch thượng đòn/nách. Nên giảm liều hoặc tăng số phân liều (5–8 fx) nếu PTV tiếp xúc trực tiếp đám rối cánh tay.',
    reference: {
      authors: 'Grimm J, Marks LB, Jackson A, et al.',
      title: 'High Dose per Fraction, Hypofractionated Treatment Effects in the Clinic (HyTEC): Overview & Summary',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):1–11 (HyTEC)',
      ntcpParams: 'Pooled HyTEC / Timmerman SBRT Nerve Constraints',
    },
  },
  {
    id: 'hytec_central_airways',
    organVi: 'Cây Khí – Phế quản Trung tâm (SBRT Phổi trung tâm)',
    organEn: 'Central Airways / Proximal Bronchial Tree',
    region: 'Lồng ngực',
    architecture: 'Serial (Chuỗi)',
    alphaBeta: 'α/β ≈ 3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'SBRT 3 phân liều (Không dùng cho u siêu trung tâm)',
        doseVolumeLimit: 'Dmax ≤ 30 Gy',
        endpoint: 'Chít hẹp phế quản / Ho ra máu nặng / Rò khí–thực quản',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 4 phân liều',
        doseVolumeLimit: 'Dmax ≤ 34.8 Gy | V15.6Gy < 4 cc',
        endpoint: 'Độc tính đường thở trung tâm Độ ≥ 3',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 5 phân liều (RTOG 0813)',
        doseVolumeLimit: 'Dmax ≤ 35–40 Gy (U siêu trung tâm nên chuyển 8–10 fx: 50–60 Gy)',
        endpoint: 'Độc tính đường thở trung tâm Độ ≥ 3–5',
        estimatedRisk: '< 5–7%',
      },
    ],
    clinicalNotes:
      'HyTEC nhấn mạnh vùng "No-Fly Zone" (2 cm quanh cây khí-phế quản trung tâm): tuyệt đối tránh 54–60 Gy / 3 fx cho u trung tâm. Với u siêu trung tâm (tiếp xúc phế quản gốc/khí quản), ưu tiên 8–10 phân liều.',
    reference: {
      authors: 'Kong FM, Moiseenko V, Zhao J, et al.',
      title: 'Organs at Risk Considerations for Thoracic Stereotactic Body Radiation Therapy: Central Airways',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):112–125 (HyTEC)',
      ntcpParams: 'RTOG 0813 & European Ultra-Central SBRT Pooled Analysis',
    },
  },
  {
    id: 'hytec_lung',
    organVi: 'Phổi — Viêm phổi do xạ trong SBRT (Lung SBRT)',
    organEn: 'Lung (SBRT Radiation Pneumonitis)',
    region: 'Lồng ngực',
    architecture: 'Parallel (Song song)',
    alphaBeta: 'α/β ≈ 3.0–4.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'SBRT 3–5 phân liều (Hai phổi trừ GTV/ITV)',
        doseVolumeLimit: 'MLD ≤ 8–9 Gy | V20Gy < 10–15%',
        endpoint: 'Viêm phổi do xạ có triệu chứng (Grade ≥ 2 RP)',
        estimatedRisk: '< 10–15%',
      },
      {
        volumeOrFractionation: 'Bảo tồn thể tích tối thiểu (Critical Volume)',
        doseVolumeLimit: '≥ 1500 cc phổi lành nhận < 12.4 Gy (3–5 fx) hoặc < 7 Gy (1 fx)',
        endpoint: 'Suy giảm chức năng hô hấp / Viêm phổi nặng',
        estimatedRisk: '< 5%',
      },
    ],
    clinicalNotes:
      'Dù SBRT dùng liều rất cao/phân liều, tỷ lệ viêm phổi có triệu chứng thường thấp (< 10%) nếu u nhỏ và giữ V20Gy < 10%. Cần kiểm soát R50% và D2cm chặt chẽ để tránh vùng liều trung bình lan rộng.',
    reference: {
      authors: 'Kong FM, Moiseenko V, Zhao J, et al.',
      title: 'Organs at Risk Considerations for Thoracic Stereotactic Body Radiation Therapy',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):112–137 (HyTEC)',
      ntcpParams: 'MLD & V20Gy logistic regression for Grade ≥ 2 RP',
    },
  },
  {
    id: 'hytec_heart_vessels',
    organVi: 'Tim & Mạch máu lớn (SBRT)',
    organEn: 'Heart / Pericardium & Great Vessels (SBRT)',
    region: 'Lồng ngực',
    architecture: 'Mixed (Hỗn hợp)',
    alphaBeta: 'α/β ≈ 2.5–3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'SBRT 1 phân liều',
        doseVolumeLimit: 'Tim Dmax ≤ 22 Gy (V16Gy < 15 cc) | Mạch máu lớn Dmax ≤ 37 Gy',
        endpoint: 'Viêm màng ngoài tim / Rối loạn nhịp / Thủng mạch máu lớn',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 3 phân liều',
        doseVolumeLimit: 'Tim Dmax ≤ 30 Gy (V24Gy < 15 cc) | Mạch máu lớn Dmax ≤ 45 Gy',
        endpoint: 'Độc tính tim / mạch máu lớn Độ ≥ 3',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 5 phân liều',
        doseVolumeLimit: 'Tim Dmax ≤ 38 Gy (V32Gy < 15 cc) | Mạch máu lớn Dmax ≤ 53 Gy',
        endpoint: 'Độc tính tim / mạch máu lớn Độ ≥ 3',
        estimatedRisk: '< 5%',
      },
    ],
    clinicalNotes:
      'Với u phổi sát động mạch chủ hoặc tâm nhĩ/tâm thất, đặc biệt lưu ý liều tại động mạch vành (LAD) và vùng đáy tim để giảm nguy cơ biến cố tim mạch muộn.',
    reference: {
      authors: 'Grimm J, Marks LB, Jackson A, et al.',
      title: 'High Dose per Fraction, Hypofractionated Treatment Effects in the Clinic (HyTEC)',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):1–11 (HyTEC)',
      ntcpParams: 'Pooled Thoracic SBRT Cardiac & Great Vessel Constraints',
    },
  },
  {
    id: 'hytec_esophagus',
    organVi: 'Thực quản (SBRT)',
    organEn: 'Esophagus (SBRT)',
    region: 'Lồng ngực',
    architecture: 'Serial (Chuỗi)',
    alphaBeta: 'α/β ≈ 3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'SBRT 1 phân liều',
        doseVolumeLimit: 'Dmax (0.035 cc) ≤ 15.4–19 Gy | D5cc ≤ 11.9–14.5 Gy',
        endpoint: 'Viêm/Loét/Chít hẹp hoặc Rò thực quản Độ ≥ 3',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 3 phân liều',
        doseVolumeLimit: 'Dmax ≤ 25.2–27 Gy | D5cc ≤ 17.7–21 Gy',
        endpoint: 'Độc tính thực quản nặng Độ ≥ 3',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 5 phân liều',
        doseVolumeLimit: 'Dmax ≤ 32–35 Gy | D5cc ≤ 19.5–27.5 Gy',
        endpoint: 'Độc tính thực quản nặng Độ ≥ 3',
        estimatedRisk: '< 5%',
      },
    ],
    clinicalNotes:
      'Thực quản rất nhạy cảm với liều cao khu trú trong SBRT cột sống và u phổi trung tâm. Tránh chiếu liều cao toàn bộ chu vi thành thực quản; nếu u áp sát thực quản, cân nhắc tăng lên 8–10 phân liều.',
    reference: {
      authors: 'Grimm J, Marks LB, Jackson A, et al.',
      title: 'High Dose per Fraction, Hypofractionated Treatment Effects in the Clinic (HyTEC)',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):1–11 (HyTEC)',
      ntcpParams: 'Esophagus Dmax & D5cc dose-volume tolerance curves',
    },
  },
  {
    id: 'hytec_liver',
    organVi: 'Gan — Bệnh gan do xạ trong SBRT (Liver SBRT)',
    organEn: 'Liver (SBRT RILD)',
    region: 'Ổ bụng',
    architecture: 'Parallel (Song song)',
    alphaBeta: 'α/β ≈ 2.0–3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'SBRT 3 phân liều (Child-Pugh A / Không xơ gan)',
        doseVolumeLimit: '≥ 700 cc gan lành < 15–17 Gy | Mean Liver < 13–15 Gy (HCC) / < 15–18 Gy (Di căn)',
        endpoint: 'Bệnh gan do xạ (RILD) / Tăng điểm Child-Pugh ≥ 2',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 5 phân liều (Child-Pugh A / Không xơ gan)',
        doseVolumeLimit: '≥ 700 cc gan lành < 21 Gy | Mean Liver < 15–18 Gy (HCC) / < 20 Gy (Di căn)',
        endpoint: 'Bệnh gan do xạ (RILD) / Mất bù gan',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'Bệnh nhân Xơ gan Child-Pugh B (5 fx)',
        doseVolumeLimit: 'Mean Liver < 6–8 Gy | Giữ ≥ 500–700 cc gan lành < 10–12 Gy',
        endpoint: 'Mất bù chức năng gan nặng',
        estimatedRisk: 'Cần theo dõi chặt chẽ',
      },
    ],
    clinicalNotes:
      'HyTEC (Miften et al.) nhấn mạnh tiêu chí bảo tồn thể tích gan lành tối thiểu (≥ 700 cc dưới ngưỡng liều) kết hợp giới hạn Mean Liver Dose tùy thuộc nền gan (Di căn gan vs. HCC Child-Pugh A/B).',
    reference: {
      authors: 'Miften M, Vinogradskiy Y, Moiseenko V, et al.',
      title: 'Radiation Dose–Volume Effects for Liver SBRT',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):160–172 (HyTEC)',
      ntcpParams: 'Critical volume sparing (≥ 700 cc) & Mean Liver Dose NTCP',
    },
  },
  {
    id: 'hytec_gi_tract',
    organVi: 'Dạ dày, Tá tràng & Ruột non (SBRT)',
    organEn: 'Stomach, Duodenum & Small Bowel (SBRT)',
    region: 'Ổ bụng',
    architecture: 'Serial (Chuỗi)',
    alphaBeta: 'α/β ≈ 3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'SBRT 1 phân liều',
        doseVolumeLimit: 'Dmax (0.035 cc) ≤ 12.4–16 Gy | V11.2Gy < 5–10 cc',
        endpoint: 'Loét / Xuất huyết / Thủng đường tiêu hóa Độ ≥ 3',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 3 phân liều',
        doseVolumeLimit: 'Dmax ≤ 22.2–24 Gy | V16.5Gy < 5–10 cc',
        endpoint: 'Loét / Xuất huyết / Thủng đường tiêu hóa Độ ≥ 3',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 5 phân liều (Tá tràng / Dạ dày / Ruột non)',
        doseVolumeLimit: 'Dmax ≤ 32–35 Gy | V25Gy < 5 cc (Tá tràng giữ V33Gy < 1 cc)',
        endpoint: 'Loét / Thủng đường tiêu hóa Độ ≥ 3',
        estimatedRisk: '< 5%',
      },
    ],
    clinicalNotes:
      'Tá tràng cố định sau phúc mạc nên dễ nhận liều cao lặp lại trong SBRT tụy/gan/hạch sau phúc mạc. Bắt buộc nhịn ăn 3–4 giờ trước mô phỏng/xạ và dùng IGRT CBCT hàng ngày (hoặc MRI-Linac thích ứng).',
    reference: {
      authors: 'Grimm J, Marks LB, Jackson A, et al.',
      title: 'High Dose per Fraction, Hypofractionated Treatment Effects in the Clinic (HyTEC)',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):1–11 (HyTEC)',
      ntcpParams: 'Pooled GI SBRT Dmax & V5cc/V10cc tolerance limits',
    },
  },
  {
    id: 'hytec_kidney',
    organVi: 'Thận (SBRT Thận & Ổ bụng)',
    organEn: 'Kidney (SBRT)',
    region: 'Ổ bụng',
    architecture: 'Parallel (Song song)',
    alphaBeta: 'α/β ≈ 2.0–3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'SBRT 1 phân liều (Cả 2 thận / Thận lành)',
        doseVolumeLimit: '≥ 200 cc vỏ thận lành nhận < 8.4 Gy',
        endpoint: 'Suy giảm chức năng thận muộn (Grade ≥ 3)',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 3 phân liều',
        doseVolumeLimit: '≥ 200 cc vỏ thận lành < 16 Gy | V14.4Gy < 33%',
        endpoint: 'Suy giảm chức năng thận muộn',
        estimatedRisk: '< 5%',
      },
      {
        volumeOrFractionation: 'SBRT 5 phân liều',
        doseVolumeLimit: '≥ 200 cc vỏ thận lành < 17.5 Gy | Dmean < 10–12 Gy',
        endpoint: 'Suy giảm chức năng thận muộn',
        estimatedRisk: '< 5%',
      },
    ],
    clinicalNotes:
      'Trong SBRT ung thư biểu mô tế bào thận (RCC) nguyên phát tại 1 bên thận, cần đảm bảo thận đối diện nhận liều tối thiểu (Dmean < 4–5 Gy) và bảo tồn tối đa phần nhu mô thận lành cùng bên.',
    reference: {
      authors: 'Grimm J, Marks LB, Jackson A, et al.',
      title: 'High Dose per Fraction, Hypofractionated Treatment Effects in the Clinic (HyTEC)',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):1–11 (HyTEC)',
      ntcpParams: 'Critical volume sparing ≥ 200 cc renal cortex',
    },
  },
  {
    id: 'hytec_pelvis_prostate',
    organVi: 'Trực tràng, Bàng quang & Niệu đạo (SBRT Tiền liệt tuyến 5 fx)',
    organEn: 'Rectum, Bladder & Urethra (Prostate SBRT)',
    region: 'Tiểu khung',
    architecture: 'Mixed (Hỗn hợp)',
    alphaBeta: 'α/β ≈ 3.0 Gy',
    rows: [
      {
        volumeOrFractionation: 'Trực tràng — SBRT 5 phân liều (36.25–40 Gy / 5 fx)',
        doseVolumeLimit: 'Dmax (0.035–1 cc) ≤ 36–38 Gy | V36Gy ≤ 1–2 cc | V29Gy < 20% | V18.1Gy < 50%',
        endpoint: 'Độc tính trực tràng muộn Độ ≥ 2 (Chảy máu/Viêm trực tràng)',
        estimatedRisk: '< 5–10%',
      },
      {
        volumeOrFractionation: 'Bàng quang — SBRT 5 phân liều',
        doseVolumeLimit: 'Dmax ≤ 38–40 Gy | V37Gy ≤ 5–10 cc | V18.1Gy < 40%',
        endpoint: 'Độc tính tiết niệu muộn Độ ≥ 2–3',
        estimatedRisk: '< 10%',
      },
      {
        volumeOrFractionation: 'Niệu đạo tiền liệt tuyến — SBRT 5 phân liều',
        doseVolumeLimit: 'Dmax ≤ 42 Gy (≤ 105–107% liều kê toa)',
        endpoint: 'Hẹp niệu đạo / Tiểu khó nặng',
        estimatedRisk: '< 5%',
      },
    ],
    clinicalNotes:
      'Trong SBRT tiền liệt tuyến (PACE-B / RTOG 0938), sử dụng Gel ngăn cách trực tràng (SpaceOAR) giúp giảm đáng kể V36Gy trực tràng xuống gần 0 cc. Không chiếu 5 buổi liên tiếp hàng ngày; cần chiếu cách ngày (QOD).',
    reference: {
      authors: 'Grimm J, Marks LB, Jackson A, et al.',
      title: 'High Dose per Fraction, Hypofractionated Treatment Effects in the Clinic (HyTEC) & PACE-B SBRT Constraints',
      journal: 'Int J Radiat Oncol Biol Phys (IJROBP) 2021; 110(1):1–11 (HyTEC)',
      ntcpParams: 'Prostate 5-fx SBRT OAR Tolerance Constraints',
    },
  },
];

