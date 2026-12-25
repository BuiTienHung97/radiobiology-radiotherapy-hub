export type AnatomicalSiteCategory =
  | 'Thần kinh TW (Não)'
  | 'Tiết niệu — Tiền liệt tuyến';

export type TechniqueCategory =
  | 'WBRT 3D-CRT (Thường)'
  | 'HA-WBRT / HA-PCI (Bảo vệ Hồi hải mã)'
  | 'IMRT / VMAT (Phân liều Chuẩn & Giảm vừa)'
  | 'SBRT (Siêu giảm phân liều)'
  | 'Brachytherapy (Xạ trị Áp sát LDR / HDR)'
  | 'Xạ trị Hậu phẫu / Cứu vãn (Post-op / Salvage)';

export type GuidelineOrgCategory =
  | 'NCCN'
  | 'RTOG'
  | 'ASTRO'
  | 'ESTRO / EORTC'
  | 'ASCO–SNO–ASTRO'
  | 'RCR (UK)';

export interface ProtocolReferenceInfo {
  document: string;
  sectionOrTrial: string;
  citationNote: string;
}

export interface ClinicalProtocolCard {
  id: string;
  site: AnatomicalSiteCategory;
  technique: TechniqueCategory;
  organization: GuidelineOrgCategory;
  diseaseName: string;
  guidelineSource: string;
  referenceInfo: ProtocolReferenceInfo;
  doses: {
    conventional3dImrt: string;
    sbrtOrSrs?: string;
    simultaneousBoost?: string;
  };
  setupImmobilization: string;
  patientPrep: string;
  concurrentChemo: string;
  clinicalNotes: string;
}

export const CLINICAL_PROTOCOL_LIBRARY: ClinicalProtocolCard[] = [
  {
    id: 'wbart_nccn',
    site: 'Thần kinh TW (Não)',
    technique: 'WBRT 3D-CRT (Thường)',
    organization: 'NCCN',
    diseaseName: 'Xạ trị Toàn não 3D (WBRT — Whole Brain Radiotherapy)',
    guidelineSource: 'NCCN Central Nervous System Cancers Guidelines',
    referenceInfo: {
      document: 'NCCN Clinical Practice Guidelines in Oncology: Central Nervous System Cancers',
      sectionOrTrial: 'Principles of Radiation Therapy (BRAIN-A / BRAIN-B — Brain Metastases) & Small Cell Lung Cancer (SCL-F — PCI)',
      citationNote: 'National Comprehensive Cancer Network (NCCN). Phiên bản cập nhật thường niên.',
    },
    doses: {
      conventional3dImrt: 'WBRT Chuẩn (3D-CRT): 30 Gy / 10 fx (3.0 Gy/fx) hoặc 37.5 Gy / 15 fx (2.5 Gy/fx); Tiên lượng dè dặt: 20 Gy / 5 fx (4.0 Gy/fx)',
      simultaneousBoost: 'PCI (Phòng ngừa di căn não trong SCLC): 25 Gy / 10 fx (2.5 Gy/fx)',
    },
    setupImmobilization: 'Nằm ngửa, gối đầu chuẩn + Mặt nạ nhiệt dẻo đầu 3 điểm. Chiếu 2 trường đối xứng bên (Opposed Lateral Beams: Gantry 90° & 270°, 6 MV).',
    patientPrep: 'Xoay Collimator (~5–15°) trùng đường nền sọ (Reid’s baseline / đường khóe mắt ngoài – ống tai ngoài) và dùng MLC che thủy tinh thể (Lens), bảo đảm bao phủ mảnh sàng (cribriform plate) và hố sọ giữa.',
    concurrentChemo: 'Không dùng hóa trị độc tế bào đồng thời trong WBRT thường quy; phối hợp Dexamethasone giảm phù não và Memantine nếu tiên lượng > 4 tháng.',
    clinicalNotes: 'NCCN khuyến cáo dùng 2 trường bên đối xứng 3D-CRT (kỹ thuật "German Helmet") cho WBRT khẩn hoặc khi không có chỉ định HA-WBRT.',
  },
  {
    id: 'wbart_rtog',
    site: 'Thần kinh TW (Não)',
    technique: 'WBRT 3D-CRT (Thường)',
    organization: 'RTOG',
    diseaseName: 'Xạ trị Toàn não 3D (WBRT — RTOG 69-01 / 9508 / 0212)',
    guidelineSource: 'RTOG 69-01 / RTOG 9508 / RTOG 0212 (PCI)',
    referenceInfo: {
      document: 'RTOG / NRG Oncology Clinical Trial Protocols (RTOG 69-01, 73-61, 9508, 0212)',
      sectionOrTrial: 'RTOG 9508 (Andrews et al., Lancet 2004); RTOG 0212 (Le Péchoux et al., Lancet Oncol 2009)',
      citationNote: 'Radiation Therapy Oncology Group (RTOG) — Cơ sở chuẩn hóa phân liều 30 Gy/10 fx, 37.5 Gy/15 fx và PCI 25 Gy/10 fx.',
    },
    doses: {
      conventional3dImrt: 'RTOG Chuẩn: 30 Gy / 10 fx (3.0 Gy/fx) hoặc 37.5 Gy / 15 fx (2.5 Gy/fx, nhánh chuẩn RTOG 9508); Ngắn ngày: 20 Gy / 5 fx (4.0 Gy/fx)',
      simultaneousBoost: 'RTOG 0212 (PCI trong SCLC): 25 Gy / 10 fx (khuyến cáo chuẩn — tránh 36 Gy vì tăng độc tính thần kinh)',
    },
    setupImmobilization: 'Nằm ngửa, mặt nạ đầu 3 điểm; trường chiếu 3D-CRT 2 bên đối xứng (Parallel-opposed laterals), Flash 1.5–2 cm phía trên vòm sọ.',
    patientPrep: 'Đặt bờ dưới trường chiếu dưới nền sọ (C1–C2), che chì/MLC thủy tinh thể (giữ Dmax thủy tinh thể < 7–10 Gy) và cấu trúc mặt/hầu họng.',
    concurrentChemo: 'Không phối hợp hóa trị đồng thời với WBRT 3D-CRT; trong RTOG 9508 có thể phối hợp SRS boost sau WBRT 37.5 Gy/15 fx cho 1–3 ổ di căn.',
    clinicalNotes: 'Các thử nghiệm kinh điển RTOG 69-01 và 73-61 chứng minh 30 Gy/10 fx và 20 Gy/5 fx cho hiệu quả giảm nhẹ tương đương với tỷ lệ biến chứng chấp nhận được.',
  },
  {
    id: 'wbart_astro',
    site: 'Thần kinh TW (Não)',
    technique: 'WBRT 3D-CRT (Thường)',
    organization: 'ASTRO',
    diseaseName: 'Xạ trị Toàn não 3D (WBRT — ASTRO Clinical Practice Guideline)',
    guidelineSource: 'ASTRO Guideline on Radiation Therapy for Brain Metastases',
    referenceInfo: {
      document: 'ASTRO Clinical Practice Guideline: Radiation Therapy for Brain Metastases',
      sectionOrTrial: 'Key Question 3 & 4 — Whole Brain Radiation Therapy Dose-Fractionation & Radiosensitizers',
      citationNote: 'Gondi V et al., Practical Radiation Oncology (PRO) / ASTRO Guideline (2022).',
    },
    doses: {
      conventional3dImrt: 'Chuẩn: 30 Gy / 10 fx (3.0 Gy/fx); Bệnh nhân tiên lượng ngắn / KPS thấp: 20 Gy / 5 fx (4.0 Gy/fx)',
    },
    setupImmobilization: '2 trường chiếu bên đối xứng 3D-CRT (6 MV, trường chiếu đồng tâm tại đường giữa não); mặt nạ đầu 3 điểm cố định.',
    patientPrep: 'Kiểm tra CT mô phỏng lát 2.5–3.0 mm; đặt khối che MLC bảo vệ nhãn cầu/thủy tinh thể và niêm mạc mũi-họng.',
    concurrentChemo: 'Không khuyến cáo dùng hóa chất nhạy xạ đồng thời (như Temozolomide/Efaproxiral) cùng WBRT thường quy vì không tăng OS và tăng độc tính.',
    clinicalNotes: 'ASTRO khẳng định các phác đồ nâng liều (> 30 Gy / 10 fx, ví dụ 40–50 Gy) KHÔNG cải thiện sống thêm hay kiểm soát triệu chứng so với 30 Gy / 10 fx.',
  },
  {
    id: 'wbart_estro_eortc',
    site: 'Thần kinh TW (Não)',
    technique: 'WBRT 3D-CRT (Thường)',
    organization: 'ESTRO / EORTC',
    diseaseName: 'Xạ trị Toàn não 3D (WBRT — EORTC 22952 / 08993 & QUARTZ)',
    guidelineSource: 'ESTRO / EANO–ESMO / EORTC 22952 & 08993 / QUARTZ',
    referenceInfo: {
      document: 'EANO–ESMO Clinical Practice Guidelines & EORTC 22952 / 08993 / QUARTZ Trials',
      sectionOrTrial: 'EORTC 22952-26001 (Kocher et al., JCO 2011); QUARTZ (Mulvenna et al., Lancet 2016); EORTC 08993 (Slotman et al., NEJM 2007)',
      citationNote: 'European Society for Radiotherapy and Oncology (ESTRO) & EORTC Brain Metastases / SCLC PCI Consensus.',
    },
    doses: {
      conventional3dImrt: 'EORTC 22952: 30 Gy / 10 fx (3.0 Gy/fx); QUARTZ & EORTC 08993: 20 Gy / 5 fx (4.0 Gy/fx)',
      simultaneousBoost: 'PCI trong SCLC (EORTC 08993): 20 Gy / 5 fx hoặc 25 Gy / 10 fx hoặc 30 Gy / 10–12 fx',
    },
    setupImmobilization: 'Nằm ngửa, mặt nạ nhiệt dẻo đầu 3 điểm; 2 trường bên đối xứng 3D-CRT (6 MV), bờ dưới tại lỗ chẩm / C1–C2.',
    patientPrep: 'Đánh giá chỉ số RPA / GPA trước chỉ định; dùng Corticosteroid (Dexamethasone 4–16 mg/ngày) giảm phù não trước và trong tuần đầu.',
    concurrentChemo: 'Không hóa trị đồng thời; ở NSCLC tiên lượng rất xấu (KPS < 70), thử nghiệm QUARTZ cho thấy WBRT 20 Gy/5 fx không vượt trội rõ rệt so với Dexamethasone đơn thuần.',
    clinicalNotes: 'EORTC nhấn mạnh chỉ định WBRT 3D-CRT cho di căn đa ổ lan tỏa không phù hợp SRS hoặc khi cần giảm triệu chứng chèn ép nội sọ nhanh.',
  },
  {
    id: 'wbart_asco',
    site: 'Thần kinh TW (Não)',
    technique: 'WBRT 3D-CRT (Thường)',
    organization: 'ASCO–SNO–ASTRO',
    diseaseName: 'Xạ trị Toàn não 3D (WBRT — Đồng thuận ASCO–SNO–ASTRO 2022)',
    guidelineSource: 'ASCO–SNO–ASTRO Brain Metastases Guideline (JCO 2022)',
    referenceInfo: {
      document: 'ASCO–SNO–ASTRO Joint Clinical Practice Guideline: Treatment for Brain Metastases',
      sectionOrTrial: 'Recommendation 3.1 – 3.4 (Role of WBRT, Memantine, and Systemic Targeted Therapy)',
      citationNote: 'Vogelbaum MA et al., Journal of Clinical Oncology (JCO) 2022; 40(5):492-516.',
    },
    doses: {
      conventional3dImrt: 'Phác đồ chuẩn: 30 Gy / 10 fx (3.0 Gy/fx); Ngắn ngày: 20 Gy / 5 fx (4.0 Gy/fx) cho tiên lượng hạn chế',
    },
    setupImmobilization: '3D-CRT 2 trường bên đối xứng (German Helmet) với mặt nạ cố định đầu chuẩn.',
    patientPrep: 'Nếu bệnh nhân không triệu chứng có đột biến đích (EGFR, ALK, BRAF, HER2+), đánh giá dùng thuốc đích thấm não trước khi quyết định WBRT.',
    concurrentChemo: 'Không khuyến cáo hóa trị đồng thời; phối hợp Memantine (24 tuần) nếu bệnh nhân có kỳ vọng sống ≥ 4 tháng.',
    clinicalNotes: 'Khuyến cáo WBRT chỉ áp dụng khi không đủ điều kiện SRS hoặc di căn lan tỏa nhiều ổ/màng não.',
  },
  {
    id: 'wbart_rcr',
    site: 'Thần kinh TW (Não)',
    technique: 'WBRT 3D-CRT (Thường)',
    organization: 'RCR (UK)',
    diseaseName: 'Xạ trị Toàn não 3D (WBRT — Royal College of Radiologists UK)',
    guidelineSource: 'RCR Radiotherapy Dose Fractionation (4th Edition)',
    referenceInfo: {
      document: 'The Royal College of Radiologists (RCR UK): Radiotherapy Dose Fractionation',
      sectionOrTrial: 'Chapter 14: Central Nervous System (Brain Metastases Palliative WBRT) & Chapter 6: Lung (SCLC PCI)',
      citationNote: 'RCR Radiotherapy Dose Fractionation, 4th Edition (2024), London, UK.',
    },
    doses: {
      conventional3dImrt: 'Giảm nhẹ di căn não (3D-CRT): 20 Gy / 5 fx (4.0 Gy/fx) trong 1 tuần hoặc 30 Gy / 10 fx (3.0 Gy/fx) trong 2 tuần',
      simultaneousBoost: 'PCI trong SCLC: 25 Gy / 10 fx (Grade A)',
    },
    setupImmobilization: 'Nằm ngửa, mặt nạ đầu 3 điểm; 2 trường bên đối xứng 6 MV (góc Gantry 90°/270°), tối ưu MLC che nhãn cầu và vùng mặt.',
    patientPrep: 'Kiểm tra phân bố liều đồng nhất trên toàn nhu mô não (95–107% Rx) bằng kế hoạch 3D-CRT (Field-in-Field nếu điểm nóng vùng trán/chẩm > 107%).',
    concurrentChemo: 'Không dùng hóa trị đồng thời; phối hợp Dexamethasone đường uống.',
    clinicalNotes: 'RCR ưu tiên 20 Gy / 5 fx cho phần lớn chỉ định giảm nhẹ nhằm giảm thời gian nằm viện và đi lại cho bệnh nhân.',
  },

  // ==================== HA-WBRT / HA-PCI (BẢO VỆ HỒI HẢI MÃ) ====================
  {
    id: 'hawbrt_rtog',
    site: 'Thần kinh TW (Não)',
    technique: 'HA-WBRT / HA-PCI (Bảo vệ Hồi hải mã)',
    organization: 'RTOG',
    diseaseName: 'Xạ trị Toàn não Bảo vệ Hồi hải mã (HA-WBRT & HA-PCI — RTOG 0933 / NRG-CC001 / NRG-CC003)',
    guidelineSource: 'RTOG 0933 / NRG-CC001 (JCO 2020) / NRG-CC003',
    referenceInfo: {
      document: 'RTOG 0933, NRG Oncology CC001 & NRG Oncology CC003 Protocols',
      sectionOrTrial: 'RTOG 0933 (Gondi et al., JCO 2014); NRG-CC001 (Brown et al., JCO 2020); NRG-CC003 (HA-PCI in SCLC)',
      citationNote: 'RTOG Hippocampal Contouring Atlas & Planning Constraints (D100% ≤ 9 Gy, Dmax ≤ 16 Gy).',
    },
    doses: {
      conventional3dImrt: 'NRG-CC001 (HA-WBRT): 30 Gy / 10 fx (3.0 Gy/fx) IMRT/VMAT',
      simultaneousBoost: 'NRG-CC003 (HA-PCI trong SCLC): 25 Gy / 10 fx (2.5 Gy/fx)',
    },
    setupImmobilization: 'Nằm ngửa, mặt nạ đầu 3 điểm; VMAT 2–3 cung (có thể kết hợp 1 cung không đồng phẳng Couch 90° hoặc nghiêng đầu) để tạo hố trũng liều sâu tại Hippocampus.',
    patientPrep: 'Bắt buộc hợp nhất MRI T1-weighted 3D (SPGR/MPRAGE) lát mỏng ≤ 1.25 mm với CT mô phỏng; vẽ Hippocampus theo atlas RTOG 0933 và mở rộng Hippocampus_PRV (+5 mm). PTV = WholeBrain − Hippocampus_PRV.',
    concurrentChemo: 'NRG-CC001: Memantine đường uống 24 tuần (khởi đầu 5 mg/ngày tăng dần lên 20 mg/ngày chia 2 lần trong 4 tuần đầu).',
    clinicalNotes: 'Ràng buộc liều chuẩn RTOG 0933 / NRG-CC001: Hippocampus D100% ≤ 9.0 Gy, Dmax ≤ 16.0 Gy; PTV V30Gy ≥ 90–95%, D2% ≤ 37.5 Gy; Giao thoa thị giác/Dây thị giác Dmax ≤ 37.5 Gy.',
  },
  {
    id: 'hawbrt_nccn',
    site: 'Thần kinh TW (Não)',
    technique: 'HA-WBRT / HA-PCI (Bảo vệ Hồi hải mã)',
    organization: 'NCCN',
    diseaseName: 'Xạ trị Toàn não Bảo vệ Hồi hải mã (HA-WBRT — Khuyến cáo NCCN)',
    guidelineSource: 'NCCN Central Nervous System Cancers Guidelines',
    referenceInfo: {
      document: 'NCCN Clinical Practice Guidelines in Oncology: Central Nervous System Cancers',
      sectionOrTrial: 'Mục Principles of Radiation Therapy — Hippocampal-Avoidance WBRT (HA-WBRT) & Memantine',
      citationNote: 'National Comprehensive Cancer Network (NCCN) — Khuyến cáo ưu tiên HA-WBRT cho bệnh nhân đủ tiêu chuẩn bảo tồn nhận thức.',
    },
    doses: {
      conventional3dImrt: 'HA-WBRT: 30 Gy / 10 fx (3.0 Gy/fx) IMRT/VMAT',
      simultaneousBoost: 'HA-PCI (SCLC): 25 Gy / 10 fx (tùy chọn bảo vệ nhận thức)',
    },
    setupImmobilization: 'Nằm ngửa, mặt nạ cố định đầu chuẩn; kiểm tra CBCT hàng ngày (sai số < 2 mm) vì vùng tránh Hippocampus_PRV chỉ cách 5 mm.',
    patientPrep: 'Tiêu chuẩn chọn bệnh nhân: KPS ≥ 70 (ECOG 0–2), kỳ vọng sống ≥ 4 tháng và KHÔNG có ổ di căn nằm trong vòng 5 mm quanh hồi hải mã trên MRI mới nhất.',
    concurrentChemo: 'Phối hợp Memantine 20 mg/ngày liên tục 6 tháng để bảo tồn tối đa chức năng ghi nhớ và nhận thức.',
    clinicalNotes: 'NCCN khuyến cáo ưu tiên HA-WBRT + Memantine thay cho WBRT 3D thường khi bệnh nhân cần xạ toàn não và đủ tiêu chuẩn bảo tồn hồi hải mã.',
  },
  {
    id: 'hawbrt_astro',
    site: 'Thần kinh TW (Não)',
    technique: 'HA-WBRT / HA-PCI (Bảo vệ Hồi hải mã)',
    organization: 'ASTRO',
    diseaseName: 'Xạ trị Toàn não Bảo vệ Hồi hải mã (HA-WBRT — ASTRO Guideline)',
    guidelineSource: 'ASTRO Clinical Practice Guideline on Brain Metastases',
    referenceInfo: {
      document: 'ASTRO Clinical Practice Guideline: Radiation Therapy for Brain Metastases',
      sectionOrTrial: 'Recommendation on Hippocampal Avoidance Whole-Brain Radiotherapy (Strong Recommendation)',
      citationNote: 'Gondi V et al., Practical Radiation Oncology (PRO) 2022; 12(4):265-282.',
    },
    doses: {
      conventional3dImrt: '30 Gy / 10 fx (3.0 Gy/fx) kỹ thuật IMRT/VMAT hoặc TomoTherapy',
    },
    setupImmobilization: 'VMAT 2–3 cung tối ưu độ dốc liều quanh Hippocampus_PRV (+5 mm) và đảm bảo độ phủ toàn bộ nhu mô não (≥ 95% thể tích PTV nhận ≥ 30 Gy).',
    patientPrep: 'Chống chỉ định HA-WBRT nếu có tổn thương di căn trong vùng hồi hải mã hoặc cách hồi hải mã < 5 mm, hoặc bệnh nhân có di căn màng não lan tỏa.',
    concurrentChemo: 'Bắt buộc kết hợp Memantine (liều đích 20 mg/ngày) cùng HA-WBRT.',
    clinicalNotes: 'ASTRO khuyến cáo mức độ mạnh (Strong Recommendation) sử dụng HA-WBRT + Memantine cho bệnh nhân tiên lượng tốt (≥ 4 tháng) cần WBRT.',
  },
  {
    id: 'hawbrt_asco',
    site: 'Thần kinh TW (Não)',
    technique: 'HA-WBRT / HA-PCI (Bảo vệ Hồi hải mã)',
    organization: 'ASCO–SNO–ASTRO',
    diseaseName: 'Xạ trị Toàn não Bảo vệ Hồi hải mã (HA-WBRT — ASCO–SNO–ASTRO 2022)',
    guidelineSource: 'ASCO–SNO–ASTRO Joint Brain Metastases Guideline (JCO 2022)',
    referenceInfo: {
      document: 'ASCO–SNO–ASTRO Joint Clinical Practice Guideline: Treatment for Brain Metastases',
      sectionOrTrial: 'Section: Hippocampal Avoidance & Neurocognitive Preservation (dựa trên NRG-CC001)',
      citationNote: 'Vogelbaum MA et al., Journal of Clinical Oncology (JCO) 2022; 40(5):492-516.',
    },
    doses: {
      conventional3dImrt: '30 Gy / 10 fx (3.0 Gy/fx) IMRT/VMAT bảo tồn hồi hải mã',
    },
    setupImmobilization: 'Kỹ thuật IMRT/VMAT với IGRT hàng ngày; đảm bảo liều tại Hippocampus D100% ≤ 9 Gy và Dmax ≤ 16 Gy.',
    patientPrep: 'Loại trừ tổn thương vùng hồi hải mã bằng MRI T1+C lát mỏng trước lập kế hoạch; đánh giá chức năng nhận thức nền.',
    concurrentChemo: 'Kèm Memantine 24 tuần; không dùng hóa chất độc tế bào đồng thời.',
    clinicalNotes: 'Đồng thuận 2022 khẳng định HA-WBRT + Memantine làm giảm 26% nguy cơ suy giảm nhận thức so với WBRT + Memantine đơn thuần (NRG-CC001).',
  },
  {
    id: 'hawbrt_estro_eortc',
    site: 'Thần kinh TW (Não)',
    technique: 'HA-WBRT / HA-PCI (Bảo vệ Hồi hải mã)',
    organization: 'ESTRO / EORTC',
    diseaseName: 'HA-PCI & HA-WBRT Châu Âu (Thử nghiệm PREMER & NKI-AVL Dutch Phase III)',
    guidelineSource: 'PREMER (Rodríguez de Dios et al., JCO 2021) / NKI-AVL (Belderbos et al., JCO 2021)',
    referenceInfo: {
      document: 'European Phase III Trials on HA-PCI: PREMER (GOECP-SEOR) & NKI-AVL Dutch Study',
      sectionOrTrial: 'PREMER Trial (Rodríguez de Dios et al., JCO 2021); NKI-AVL Trial (Belderbos et al., JCO 2021)',
      citationNote: 'Journal of Clinical Oncology (JCO) 2021 — Chuẩn thực hành bảo vệ hồi hải mã trong PCI tại châu Âu.',
    },
    doses: {
      conventional3dImrt: 'HA-WBRT: 30 Gy / 10 fx; HA-PCI (PREMER / NKI-AVL trong SCLC): 25 Gy / 10 fx (2.5 Gy/fx)',
      simultaneousBoost: 'Giới hạn Hippocampus NKI-AVL: Dmean ≤ 8.5 Gy, D1% ≤ 10 Gy (EQD2) | PREMER: D100% ≤ 9 Gy, Dmax ≤ 16 Gy',
    },
    setupImmobilization: 'VMAT 2 cung đồng phẳng hoặc không đồng phẳng; IGRT/CBCT hàng ngày kiểm soát vùng tránh 5 mm.',
    patientPrep: 'Hợp nhất MRI T1 3D để vẽ Hippocampus trái & phải riêng biệt; đánh giá trí nhớ trắc nghiệm (FCSRT / HVLT-R) trước và sau xạ.',
    concurrentChemo: 'Thực hiện sau khi hoàn tất hóa trị ban đầu ở SCLC (HA-PCI).',
    clinicalNotes: 'Thử nghiệm đa trung tâm PREMER chứng minh HA-PCI 25 Gy / 10 fx bảo tồn rõ rệt trí nhớ trì hoãn tại mốc 3, 6, 12 và 24 tháng mà không làm tăng tái phát di căn não.',
  },

  // ==================== UNG THƯ TIỀN LIỆT TUYẾN (PROSTATE CANCER) ====================
  {
    id: 'prostate_imrt_nccn',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'IMRT / VMAT (Phân liều Chuẩn & Giảm vừa)',
    organization: 'NCCN',
    diseaseName: 'Ung thư Tiền liệt tuyến — Xạ trị Ngoài IMRT/VMAT (NCCN Prostate Cancer)',
    guidelineSource: 'NCCN Prostate Cancer Guidelines (PROS-F)',
    referenceInfo: {
      document: 'NCCN Clinical Practice Guidelines in Oncology: Prostate Cancer',
      sectionOrTrial: 'Principles of Radiation Therapy (PROS-F — EBRT Dosing for Localized / Locally Advanced Disease)',
      citationNote: 'National Comprehensive Cancer Network (NCCN) — Chuẩn hóa giảm phân liều vừa (Moderate Hypofractionation) cho mọi nhóm nguy cơ.',
    },
    doses: {
      conventional3dImrt: 'Giảm phân liều vừa (ưu tiên): 60 Gy / 20 fx (3.0 Gy/fx) hoặc 70 Gy / 28 fx (2.5 Gy/fx); Chuẩn quy ước: 75.6–79.2 Gy / 42–44 fx (1.8 Gy/fx) hoặc 78 Gy / 39 fx (2.0 Gy/fx)',
      simultaneousBoost: 'Hạch chậu dự phòng (nguy cơ cao/rất cao): 45–50.4 Gy / 25–28 fx (1.8 Gy/fx); Boost tổn thương nội tuyến (FLAME): 95 Gy / 35 fx (2.7 Gy/fx)',
    },
    setupImmobilization: 'Nằm ngửa, gối kê khoeo chân (Knee-fix) & cố định bàn chân (Feet-fix); hai tay đặt trên ngực; IGRT hàng ngày (CBCT / Gold Fiducial Markers ± Calypso).',
    patientPrep: 'Bàng quang đầy vừa phải và ổn định (uống 350–500 ml nước trước xạ 30–45 phút) + Trực tràng rỗng (thụt tháo/chế độ ăn ít sinh hơi; cân nhắc đặt gel ngăn cách trực tràng SpaceOAR).',
    concurrentChemo: 'ADT (LHRH agonist/antagonist): Nguy cơ trung bình bất lợi (4–6 tháng); Nguy cơ cao/rất cao (18–36 tháng) ± Abiraterone (nguy cơ rất cao / N1 theo STAMPEDE).',
    clinicalNotes: 'NCCN khuyến cáo mức ưu tiên (Category 1) cho phác đồ giảm phân liều vừa 60 Gy/20 fx hoặc 70 Gy/28 fx ở bệnh nhân chưa di căn không cần xạ hạch chậu, hoặc đồng thời SIB.',
  },
  {
    id: 'prostate_imrt_astro',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'IMRT / VMAT (Phân liều Chuẩn & Giảm vừa)',
    organization: 'ASTRO',
    diseaseName: 'Ung thư Tiền liệt tuyến — Giảm phân liều vừa IMRT/VMAT (ASTRO / ASCO / AUA)',
    guidelineSource: 'ASTRO / ASCO / AUA Hypofractionated RT Guideline',
    referenceInfo: {
      document: 'ASTRO / ASCO / AUA Evidence-Based Guideline: Hypofractionated Radiation Therapy for Localized Prostate Cancer',
      sectionOrTrial: 'Key Question 1 & 2 — Moderate Hypofractionation (CHHiP, PROFIT, RTOG 0415, HYPRO)',
      citationNote: 'Morgan SC et al., Practical Radiation Oncology (PRO) / JCO 2018; 36(34):3411-3430.',
    },
    doses: {
      conventional3dImrt: 'Khuyến cáo chuẩn: 60 Gy / 20 fx (3.0 Gy/fx trong 4 tuần — CHHiP/PROFIT) hoặc 70 Gy / 28 fx (2.5 Gy/fx trong 5.5 tuần — RTOG 0415)',
    },
    setupImmobilization: 'IMRT/VMAT kết hợp IGRT hàng ngày (bắt buộc khi giảm phân liều); biên độ PTV 5–7 mm (4–5 mm phía sau giáp trực tràng).',
    patientPrep: 'Chuẩn bị bàng quang đầy và trực tràng rỗng đồng nhất giữa CT mô phỏng và các buổi điều trị; hạn chế khí trực tràng (đường kính trực tràng < 4 cm).',
    concurrentChemo: 'Phối hợp liệu pháp nội tiết (ADT) tương tự phác đồ phân liều chuẩn theo nhóm nguy cơ (4–6 tháng cho nguy cơ trung bình bất lợi; 18–36 tháng cho nguy cơ cao).',
    clinicalNotes: 'ASTRO khẳng định giảm phân liều vừa (2.4–3.4 Gy/fx) đạt hiệu quả kiểm soát sinh hóa tương đương phân liều chuẩn 1.8–2.0 Gy/fx trên mọi nhóm nguy cơ.',
  },
  {
    id: 'prostate_imrt_rtog',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'IMRT / VMAT (Phân liều Chuẩn & Giảm vừa)',
    organization: 'RTOG',
    diseaseName: 'Ung thư Tiền liệt tuyến — Phác đồ RTOG 0415 / 0126 / POP-RT (IMRT/VMAT)',
    guidelineSource: 'RTOG 0415 / RTOG 0126 / NRG-GU009 / POP-RT',
    referenceInfo: {
      document: 'RTOG / NRG Oncology Clinical Trial Protocols for Localized & High-Risk Prostate Cancer',
      sectionOrTrial: 'RTOG 0415 (Lee et al., JCO 2016); RTOG 0126 (Michalski et al., JAMA Oncol 2018); POP-RT (Murthy et al., JCO 2021)',
      citationNote: 'RTOG/NRG Oncology — Chuẩn hóa thể tích xạ trị toàn khung chậu (WPRT) và nâng liều tiền liệt tuyến.',
    },
    doses: {
      conventional3dImrt: 'RTOG 0415: 70 Gy / 28 fx (2.5 Gy/fx); RTOG 0126: 79.2 Gy / 44 fx (1.8 Gy/fx)',
      simultaneousBoost: 'POP-RT (Nguy cơ cao): Toàn hạch chậu 50 Gy / 25 fx + SIB Tiền liệt tuyến 68 Gy / 25 fx (2.72 Gy/fx)',
    },
    setupImmobilization: 'Nằm ngửa, cố định khung chậu/chân; hợp nhất MRI T2-weighted với CT mô phỏng để xác định đỉnh tiền liệt tuyến (Apex) chính xác.',
    patientPrep: 'Kiểm tra trực tràng rỗng trên CBCT trước mỗi buổi; đặt hạt vàng đánh dấu (Fiducial markers) nếu không có CBCT mô mềm rõ.',
    concurrentChemo: 'RTOG 0521 (nguy cơ rất cao): Xạ trị + ADT 24 tháng ± Docetaxel bổ trợ 6 chu kỳ sau xạ trị.',
    clinicalNotes: 'Thử nghiệm POP-RT chứng minh xạ trị toàn khung chậu dự phòng (50 Gy/25 fx) kết hợp SIB tiền liệt tuyến (68 Gy/25 fx) cải thiện rõ rệt DFS ở nhóm nguy cơ rất cao.',
  },
  {
    id: 'prostate_imrt_estro_eortc',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'IMRT / VMAT (Phân liều Chuẩn & Giảm vừa)',
    organization: 'ESTRO / EORTC',
    diseaseName: 'Ung thư Tiền liệt tuyến — Phác đồ Châu Âu ESTRO / EAU / FLAME (IMRT/VMAT)',
    guidelineSource: 'EAU–ESTRO–ESUR–SIOG Guidelines & FLAME Trial',
    referenceInfo: {
      document: 'EAU–EANM–ESTRO–ESUR–ISUP–SIOG Guidelines on Prostate Cancer & FLAME Phase III Trial',
      sectionOrTrial: 'Section 6.2 (Definitive Radiotherapy) & FLAME Trial (Kerkmeijer et al., JCO 2021)',
      citationNote: 'European Association of Urology (EAU) & ESTRO Guidelines (2024); FLAME Focal Boost 95 Gy / 35 fx.',
    },
    doses: {
      conventional3dImrt: 'Chuẩn: 74–78 Gy / 37–39 fx (2.0 Gy/fx) hoặc Giảm phân liều vừa: 60 Gy / 20 fx (3.0 Gy/fx)',
      simultaneousBoost: 'FLAME Microboost (DIL trên mpMRI): Toàn tuyến 77 Gy / 35 fx (2.2 Gy/fx) + SIB ổ u trong tuyến (GTV_mpMRI) lên 95 Gy / 35 fx',
    },
    setupImmobilization: 'VMAT 2 cung với IGRT hàng ngày; hợp nhất mpMRI (T2W + DWI/ADC) để vẽ tổn thương đích trong tiền liệt tuyến (DIL).',
    patientPrep: 'Bàng quang đầy ổn định, trực tràng rỗng; giữ liều trực tràng & niệu đạo trong giới hạn an toàn khi thực hiện FLAME boost (Dmax trực tràng ≤ 77–80 Gy).',
    concurrentChemo: 'ADT 4–6 tháng (nguy cơ trung bình bất lợi) hoặc 24–36 tháng (nguy cơ cao); cân nhắc phối hợp Abiraterone/Prednisolone 2 năm nếu T3/T4 hoặc N1 (STAMPEDE).',
    clinicalNotes: 'FLAME chứng minh tăng liều khu trú (Focal Boost) lên 95 Gy vào ổ tổn thương thấy trên MRI giúp tăng kiểm soát sinh hóa 7% tại 5 năm mà không tăng độc tính.',
  },
  {
    id: 'prostate_imrt_rcr',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'IMRT / VMAT (Phân liều Chuẩn & Giảm vừa)',
    organization: 'RCR (UK)',
    diseaseName: 'Ung thư Tiền liệt tuyến — Phác đồ CHHiP & STAMPEDE (RCR UK)',
    guidelineSource: 'RCR Radiotherapy Dose Fractionation (4th Edition) / CHHiP',
    referenceInfo: {
      document: 'The Royal College of Radiologists (RCR UK): Radiotherapy Dose Fractionation',
      sectionOrTrial: 'Chapter 11: Urological — Prostate Cancer (CHHiP Trial: Dearnaley et al., Lancet Oncol 2016; STAMPEDE)',
      citationNote: 'RCR Radiotherapy Dose Fractionation, 4th Edition (2024), London, UK.',
    },
    doses: {
      conventional3dImrt: 'Chuẩn UK (Grade A — CHHiP): 60 Gy / 20 fx (3.0 Gy/fx trong 4 tuần); Chống chỉ định giảm phân liều: 74 Gy / 37 fx (2.0 Gy/fx)',
      simultaneousBoost: 'SIB 3 mức liều CHHiP: PTV_60 = 60 Gy, PTV_57.6 (túi tinh gần) = 57.6 Gy, PTV_48 (túi tinh xa) = 48 Gy / 20 fx; M1 ít ổ (STAMPEDE): 55 Gy / 20 fx hoặc 36 Gy / 6 fx (1 lần/tuần)',
    },
    setupImmobilization: 'Nằm ngửa, gối khoeo & cố định chân; VMAT kết hợp CBCT hàng ngày (hoặc ngày 1–3 rồi hàng tuần tùy giao thức).',
    patientPrep: 'Quy trình uống nước 300–400 ml trước xạ 30 phút; thụt vi lượng (Micro-enema) nếu trực tràng giãn > 4 cm.',
    concurrentChemo: 'ADT tân bổ trợ 3–6 tháng trước và trong xạ trị; kéo dài 2–3 năm ở nhóm nguy cơ cao.',
    clinicalNotes: 'RCR cũng khuyến cáo xạ trị tuyến tiền liệt 55 Gy/20 fx hoặc 36 Gy/6 fx (mỗi tuần 1 lần) cho bệnh nhân M1 gánh nặng thấp (Low-volume M1 theo STAMPEDE Arm H).',
  },
  {
    id: 'prostate_sbrt_nccn',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'SBRT (Siêu giảm phân liều)',
    organization: 'NCCN',
    diseaseName: 'Ung thư Tiền liệt tuyến — Xạ trị Lập thể Thân SBRT (NCCN)',
    guidelineSource: 'NCCN Prostate Cancer Guidelines (PROS-F — SBRT)',
    referenceInfo: {
      document: 'NCCN Clinical Practice Guidelines in Oncology: Prostate Cancer',
      sectionOrTrial: 'Principles of Radiation Therapy (PROS-F — Ultra-Hypofractionated EBRT / SBRT)',
      citationNote: 'National Comprehensive Cancer Network (NCCN) — Áp dụng cho nguy cơ thấp, trung bình và chọn lọc nguy cơ cao.',
    },
    doses: {
      conventional3dImrt: 'Xem khung SBRT bên cạnh (SBRT 5 phân liều cách ngày)',
      sbrtOrSrs: '36.25 Gy / 5 fx (7.25 Gy/fx) hoặc 40 Gy / 5 fx (8.0 Gy/fx) — chiếu cách ngày (QOD, 2–3 buổi/tuần, hoàn tất trong ~1.5–2 tuần)',
    },
    setupImmobilization: 'Nằm ngửa cố định chắc (Vac-Lok/Knee-fix); bắt buộc IGRT theo dõi chuyển động trong buổi (Fiducial markers, CBCT giữa các cung, hoặc MRI-Linac).',
    patientPrep: 'Thụt tháo sạch trực tràng trước mô phỏng và mỗi buổi SBRT; bàng quang đầy vừa phải; khuyến cáo đặt Hydrogel Spacer (SpaceOAR) giảm liều trực tràng; hợp nhất MRI bắt buộc.',
    concurrentChemo: 'Không ADT ở nguy cơ thấp/trung bình thuận lợi; phối hợp ADT 4–6 tháng ở nguy cơ trung bình bất lợi.',
    clinicalNotes: 'Không chỉ định SBRT nếu thể tích tiền liệt tuyến quá lớn (> 80–100 cc), triệu chứng tắc nghẽn đường tiểu nặng (IPSS ≥ 18–20) hoặc đã cắt đốt nội soi TURP gần đây.',
  },
  {
    id: 'prostate_sbrt_astro',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'SBRT (Siêu giảm phân liều)',
    organization: 'ASTRO',
    diseaseName: 'Ung thư Tiền liệt tuyến — Siêu giảm phân liều SBRT (ASTRO / PACE-B)',
    guidelineSource: 'ASTRO / ASCO / AUA Guideline & PACE-B Trial (NEJM 2024)',
    referenceInfo: {
      document: 'ASTRO / ASCO / AUA Hypofractionated RT Guideline & PACE-B Phase III Trial',
      sectionOrTrial: 'Key Question 3 (Ultra-hypofractionation) & PACE-B (van As et al., NEJM 2024)',
      citationNote: 'PACE-B chứng minh SBRT 36.25 Gy/5 fx không thua kém (non-inferior) so với phân liều chuẩn/giảm vừa về kiểm soát bệnh 5 năm.',
    },
    doses: {
      conventional3dImrt: 'Phác đồ SBRT 5 phân liều (không vượt quá 40 Gy/5 fx nếu không thuộc thử nghiệm)',
      sbrtOrSrs: '36.25 Gy / 5 fx (PTV: 7.25 Gy/fx) với Boost đồng thời CTV (tiền liệt tuyến) lên 40 Gy / 5 fx (8.0 Gy/fx)',
    },
    setupImmobilization: 'VMAT 2 cung FFF (6FFF/10FFF) hoặc CyberKnife; biên độ PTV chuẩn 4–5 mm (3 mm phía sau giáp trực tràng).',
    patientPrep: 'Đặt 3 hạt vàng đánh dấu (Gold Fiducials) + hợp nhất MRI T2W; bảo vệ niệu đạo (Urethra Dmax ≤ 42 Gy hoặc ≤ 105–107% liều kê toa).',
    concurrentChemo: 'Đơn trị không cần ADT cho nguy cơ thấp và nguy cơ trung bình thuận lợi (như trong PACE-B).',
    clinicalNotes: 'Lưu ý không chiếu 5 buổi liên tiếp hàng ngày vì tăng độc tính muộn tiết niệu/trực tràng; cần giãn cách tối thiểu cách ngày (QOD).',
  },
  {
    id: 'prostate_sbrt_estro_eortc',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'SBRT (Siêu giảm phân liều)',
    organization: 'ESTRO / EORTC',
    diseaseName: 'Ung thư Tiền liệt tuyến — Siêu giảm phân liều HYPO-RT-PC & PACE-B (ESTRO / Châu Âu)',
    guidelineSource: 'HYPO-RT-PC (Lancet 2019) & ESTRO ACROP SBRT Consensus',
    referenceInfo: {
      document: 'ESTRO ACROP Consensus on Prostate SBRT & HYPO-RT-PC Scandinavian Phase III Trial',
      sectionOrTrial: 'HYPO-RT-PC (Widmark et al., Lancet 2019); ESTRO ACROP Guideline (Ghadjar et al., Radiother Oncol 2022)',
      citationNote: 'ESTRO Advisory Committee for Radiation Oncology Practice (ACROP) — Chuẩn hóa 7 fx (HYPO-RT-PC) và 5 fx (PACE-B).',
    },
    doses: {
      conventional3dImrt: 'HYPO-RT-PC (7 phân liều): 42.7 Gy / 7 fx (6.1 Gy/fx, 3 buổi/tuần trong 2.5 tuần)',
      sbrtOrSrs: 'SBRT 5 phân liều (PACE-B / ESTRO): 36.25–40 Gy / 5 fx (36.25 Gy cho PTV, 40 Gy cho CTV)',
    },
    setupImmobilization: 'IGRT bằng hạt vàng (Fiducial) hoặc MRI-guided RT (MR-Linac); kiểm soát dịch chuyển trong khi chiếu < 2 mm.',
    patientPrep: 'Hợp nhất MRI bắt buộc để vẽ vỏ tiền liệt tuyến và niệu đạo tiền liệt tuyến; thụt sạch trực tràng và giữ bàng quang đầy ổn định.',
    concurrentChemo: 'HYPO-RT-PC thực hiện không ADT ở nhóm nguy cơ trung bình và cao chọn lọc, cho thấy tỷ lệ sống không tái phát sinh hóa 5 năm tương đương 78 Gy/39 fx (84%).',
    clinicalNotes: 'ESTRO nhấn mạnh giới hạn chặt chẽ cho trực tràng (V36Gy ≤ 1–2 cc) và bàng quang (V37Gy ≤ 5–10 cc) trong SBRT 5 phân liều.',
  },
  {
    id: 'prostate_brachy_nccn',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'Brachytherapy (Xạ trị Áp sát LDR / HDR)',
    organization: 'NCCN',
    diseaseName: 'Ung thư Tiền liệt tuyến — Xạ trị Áp sát LDR / HDR (NCCN & ABS)',
    guidelineSource: 'NCCN Prostate Cancer Guidelines / ABS Brachytherapy',
    referenceInfo: {
      document: 'NCCN Prostate Cancer Guidelines & American Brachytherapy Society (ABS) Consensus',
      sectionOrTrial: 'Principles of Radiation Therapy (PROS-F — Brachytherapy Monotherapy & EBRT + Brachy Boost)',
      citationNote: 'NCCN & ABS Consensus Guidelines (2022–2024) — Chuẩn liều cấy hạt phóng xạ vĩnh viễn (LDR) và nạp nguồn sau suất liều cao (HDR).',
    },
    doses: {
      conventional3dImrt: 'LDR Đơn trị (Cấy hạt vĩnh viễn): I-125 = 145 Gy hoặc Pd-103 = 125 Gy hoặc Cs-131 = 115 Gy | HDR Đơn trị: 13.5 Gy × 2 fx hoặc 9.5 Gy × 4 fx',
      simultaneousBoost: 'EBRT + Brachytherapy Boost (ASCENDE-RT): EBRT 45–50.4 Gy/25–28 fx + LDR Boost (I-125 110–115 Gy / Pd-103 90–100 Gy) HOẶC HDR Boost (15 Gy × 1 fx hoặc 10.75 Gy × 2 fx)',
    },
    setupImmobilization: 'Tư thế sản khoa (Dorsal Lithotomy) dưới gây tê tủy sống/gây mê; cấy kim qua tầng sinh môn (Transperineal) dưới hướng dẫn siêu âm qua trực tràng (TRUS) thời gian thực.',
    patientPrep: 'Thụt tháo sạch trực tràng, đặt thông tiểu Foley (xác định niệu đạo bằng bọt khí/chất cản quang); đánh giá thể tích tuyến (< 50–60 cc, không vướng cung xương mu) và IPSS < 15.',
    concurrentChemo: 'Phối hợp ADT 4–6 tháng (nguy cơ trung bình bất lợi) hoặc 12–36 tháng (nguy cơ cao) khi kết hợp EBRT + Brachy Boost.',
    clinicalNotes: 'Thử nghiệm ASCENDE-RT chứng minh EBRT + LDR Boost tăng gấp đôi tỷ lệ kiểm soát sinh hóa dài hạn so với EBRT đơn thuần 78 Gy, nhưng cần lưu ý quản lý độc tính tiết niệu muộn.',
  },
  {
    id: 'prostate_brachy_estro_eortc',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'Brachytherapy (Xạ trị Áp sát LDR / HDR)',
    organization: 'ESTRO / EORTC',
    diseaseName: 'Ung thư Tiền liệt tuyến — Xạ trị Áp sát HDR & LDR (GEC-ESTRO)',
    guidelineSource: 'GEC-ESTRO / EAU–ESTRO Prostate Brachytherapy Guideline',
    referenceInfo: {
      document: 'GEC-ESTRO Recommendations on Prostate Brachytherapy (LDR & HDR)',
      sectionOrTrial: 'GEC-ESTRO ACROP Prostate HDR & LDR Guidelines (Hoskin et al., Radiother Oncol 2013 & Henry et al., 2022)',
      citationNote: 'Groupe Européen de Curiethérapie – ESTRO (GEC-ESTRO) — Chuẩn giới hạn liều niệu đạo và trực tràng trong áp sát tiền liệt tuyến.',
    },
    doses: {
      conventional3dImrt: 'LDR Monotherapy: I-125 = 145 Gy (V100 ≥ 95%, D90 > 140–160 Gy) | HDR Monotherapy: 13.5 Gy × 2 fx (27 Gy, cách nhau 1–2 tuần) — tránh 19 Gy × 1 fx đơn thuần',
      simultaneousBoost: 'EBRT + HDR Boost: EBRT 45–46 Gy / 23–25 fx (hoặc 37.5 Gy / 15 fx) + HDR Boost 15 Gy × 1 fx',
    },
    setupImmobilization: 'Tư thế Lithotomy; lập kế hoạch 3D dựa trên TRUS thời gian thực (Real-time TRUS planning) với nguồn Ir-192 (HDR) hoặc hạt I-125 (LDR).',
    patientPrep: 'Giới hạn cơ quan nguy cấp GEC-ESTRO (HDR Boost 15 Gy): Niệu đạo D10% < 115–120% (Dmax < 125%), Trực tràng D2cc < 75% liều kê toa.',
    concurrentChemo: 'Không hóa trị; dùng thuốc chẹn alpha (Tamsulosin) dự phòng bí tiểu sau thủ thuật; ADT theo phân tầng nguy cơ.',
    clinicalNotes: 'GEC-ESTRO khuyến cáo tránh dùng phác đồ HDR đơn trị 19 Gy × 1 phân liều duy nhất vì tỷ lệ tái phát tại chỗ cao hơn so với phác đồ 2 phân liều (13.5 Gy × 2).',
  },
  {
    id: 'prostate_postop_rtog',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'Xạ trị Hậu phẫu / Cứu vãn (Post-op / Salvage)',
    organization: 'RTOG',
    diseaseName: 'Ung thư Tiền liệt tuyến — Xạ trị Bổ trợ / Cứu vãn Hậu phẫu (RTOG 0534 SPPORT / NRG-GU003)',
    guidelineSource: 'RTOG 0534 (SPPORT) / NRG-GU003 / RTOG 9601',
    referenceInfo: {
      document: 'RTOG / NRG Oncology Post-Prostatectomy Radiotherapy Protocols',
      sectionOrTrial: 'RTOG 0534 SPPORT (Pollack et al., Lancet 2022); NRG-GU003 (Buyyounouski et al., JCO 2024); RTOG 9601 (Shipley et al., NEJM 2017)',
      citationNote: 'RTOG / NRG Oncology — Chuẩn hóa xạ trị giường tiền liệt tuyến (Prostate Bed) và hạch chậu cứu vãn.',
    },
    doses: {
      conventional3dImrt: 'Chuẩn (RTOG 0534): Giường tiền liệt tuyến (Prostate Bed) 64.8–70.2 Gy / 36–39 fx (1.8 Gy/fx) hoặc 66–70 Gy / 33–35 fx (2.0 Gy/fx) | Giảm phân liều vừa (NRG-GU003): 62.5 Gy / 25 fx (2.5 Gy/fx)',
      simultaneousBoost: 'SPPORT (khi PSA tăng sau mổ): Xạ hạch chậu 45 Gy / 25 fx + Giường tiền liệt tuyến 64.8–68.4 Gy',
    },
    setupImmobilization: 'Nằm ngửa, cố định gối khoeo & chân; VMAT kết hợp CBCT hàng ngày (theo dõi di động bàng quang/trực tràng vùng nối bàng quang-niệu đạo).',
    patientPrep: 'Vẽ CTV giường tiền liệt tuyến theo đồng thuận RTOG (từ miệng nối bàng quang-niệu đạo đến mỏm túi tinh); bàng quang đầy ổn định, trực tràng rỗng.',
    concurrentChemo: 'ADT ngắn hạn 4–6 tháng (SPPORT) hoặc Bicalutamide/ADT 24 tháng nếu PSA trước xạ > 0.7 ng/ml (RTOG 9601).',
    clinicalNotes: 'Thử nghiệm SPPORT chứng minh thêm xạ hạch chậu (45 Gy) + ADT 4–6 tháng vào xạ giường tiền liệt tuyến cải thiện rõ rệt tỷ lệ không tiến triển bệnh ở bệnh nhân PSA tái phát sau phẫu thuật.',
  },
  {
    id: 'prostate_postop_astro',
    site: 'Tiết niệu — Tiền liệt tuyến',
    technique: 'Xạ trị Hậu phẫu / Cứu vãn (Post-op / Salvage)',
    organization: 'ASTRO',
    diseaseName: 'Ung thư Tiền liệt tuyến — Xạ trị Bổ trợ & Cứu vãn Sớm (ASTRO / AUA Salvage RT)',
    guidelineSource: 'ASTRO / AUA / SUO Salvage Therapy Guideline (2024)',
    referenceInfo: {
      document: 'AUA / ASTRO / SUO Guideline: Salvage Therapy for Prostate Cancer (2024)',
      sectionOrTrial: 'Guideline Statements 11–18 (Salvage Radiotherapy Timing, Dose, Pelvic Nodes & ADT)',
      citationNote: 'Morgan TM et al., Journal of Urology / Practical Radiation Oncology (2024).',
    },
    doses: {
      conventional3dImrt: 'Giường tiền liệt tuyến: 64–70 Gy / 32–35 fx (2.0 Gy/fx) hoặc 64.8–70.2 Gy / 36–39 fx (1.8 Gy/fx); Boost vùng nghi ngờ tái phát tại chỗ trên MRI/PSMA-PET: 70–74 Gy',
    },
    setupImmobilization: 'IMRT/VMAT với IGRT hàng ngày; khuyến cáo chụp PSMA-PET/CT và MRI tiểu khung trước xạ cứu vãn nếu PSA ≥ 0.2 ng/ml.',
    patientPrep: 'Khởi trị xạ cứu vãn sớm (Early Salvage RT) ngay khi PSA ≥ 0.2 ng/ml (hoặc ≥ 0.1 ng/ml nếu yếu tố nguy cơ cao) giúp tối ưu hiệu quả trước khi PSA vượt 0.5 ng/ml.',
    concurrentChemo: 'Phối hợp ADT (6–24 tháng tùy PSA nền, Gleason, PSMA-PET) khi PSA > 0.5–0.7 ng/ml hoặc có yếu tố nguy cơ cao.',
    clinicalNotes: 'Dựa trên các thử nghiệm RADICALS-RT, RAVES, GETUG-AFU 17 (ARTISTIC), xạ trị cứu vãn sớm có hiệu quả tương đương xạ bổ trợ tức thì nhưng giảm đáng kể tỷ lệ tiểu không tự chủ và hẹp niệu đạo.',
  },
];

export interface TargetRuleItem {
  site: string;
  gtvDef: string;
  ctvDef: string;
  itvRule: string;
  ptvMargin: string;
}

export const TARGET_CONTOURING_RULES: TargetRuleItem[] = [
  {
    site: 'Đầu - Cổ (IMRT/VMAT SIB)',
    gtvDef: 'Khối u nguyên phát (GTV_p) và hạch di căn rõ trên lâm sàng/CT/MRI/PET (GTV_n).',
    ctvDef: 'CTV_70 = GTV + 5 mm; CTV_60 (Nguy cơ cao) = CTV_70 + 5–10 mm & hạch kế cận; CTV_54 = nhóm hạch dự phòng (Level II–IV, V, VII).',
    itvRule: 'Thường không cần 4D-CT (trừ thanh quản khi nuốt/thở).',
    ptvMargin: '3–5 mm (3 mm khi có CBCT hàng ngày và mặt nạ 5 điểm chuẩn).',
  },
  {
    site: 'Phổi SBRT (4D-CT)',
    gtvDef: 'U phổi trên cửa sổ nhu mô phổi (W: 1500–1600, L: -600 HU) qua các pha thở.',
    ctvDef: 'Thường CTV = GTV (0 mm mở rộng vi thể trong SBRT phổi giai đoạn sớm).',
    itvRule: 'ITV = Hợp (Union) của GTV trên tất cả 10 pha của chuỗi 4D-CT (hoặc trên ảnh MIP).',
    ptvMargin: '5 mm đồng hướng từ ITV (3–5 mm nếu có gating/tracking & CBCT 4D).',
  },
  {
    site: 'Tiền liệt tuyến (Prostate)',
    gtvDef: 'Thể tích tuyến tiền liệt (hoặc nhân tổn thương PIRADS 4–5 trên MRI nếu Boost).',
    ctvDef: 'Nguy cơ thấp: Toàn bộ tuyến tiền liệt; Trung bình/Cao: Tuyến tiền liệt + 1–2 cm gốc túi tinh (hoặc toàn bộ túi tinh nếu xâm lấn).',
    itvRule: 'Không dùng 4D-CT; kiểm soát di động bằng giao thức bàng quang đầy & trực tràng rỗng.',
    ptvMargin: '5–8 mm (thường 5 mm phía sau sát trực tràng, 6–8 mm các hướng còn lại; SBRT 3–5 mm).',
  },
  {
    site: 'Vú (Toàn bộ vú / Thành ngực)',
    gtvDef: 'Nền u (Tumor bed) xác định theo clip phẫu thuật, tụ dịch (seroma) và sẹo mổ.',
    ctvDef: 'Toàn bộ nhu mô tuyến vú (hoặc thành ngực + vạt da) giới hạn cách bề mặt da 3–5 mm (trừ khi xâm lấn da).',
    itvRule: 'DIBH giảm tối đa di động hô hấp; dùng Flash margin 1.5–2 cm ra không khí khi lập kế hoạch.',
    ptvMargin: '5 mm (cắt cách da 3–5 mm để đánh giá DVH chính xác, gọi là PTV_Eval).',
  },
  {
    site: 'Thần kinh TW (GBM / Di căn não)',
    gtvDef: 'GBM: Ổ ngấm thuốc T1+C + hốc mổ; Di căn não: Tổn thương ngấm thuốc trên T1+C lát mỏng.',
    ctvDef: 'GBM (EORTC): GTV + 15–20 mm tôn trọng ranh giới giải phẫu (liềm não, lều tiểu não, xương sọ); SRS di căn: CTV = GTV.',
    itvRule: 'Không di động theo hô hấp.',
    ptvMargin: 'GBM: 3–5 mm; SRS 1 fx: 0–1 mm (1–2 mm với khung mặt nạ không xâm lấn).',
  },
];

export interface OarAtlasItem {
  id: string;
  name: string;
  tg263Code: string;
  source: string;
  diagramType: 'cord' | 'brainstem' | 'parotid' | 'chiasm' | 'heart' | 'rectum';
  boundaries: {
    superior: string;
    inferior: string;
    anterior: string;
    posterior: string;
    medialLateral: string;
  };
  clinicalTip: string;
}

export const OAR_ATLAS_ITEMS: OarAtlasItem[] = [
  {
    id: 'oar_cord',
    name: 'Tủy sống (Spinal Cord)',
    tg263Code: 'SpinalCord',
    source: 'RTOG / ESTRO Head & Neck / Thorax',
    diagramType: 'cord',
    boundaries: {
      superior: 'Nối tiếp ngay dưới ranh giới Thân não (lỗ chẩm / bờ dưới C1).',
      inferior: 'Tới bờ dưới thân đốt sống L1–L2 (nón tủy — Conus medullaris).',
      anterior: 'Mặt sau thân đốt sống và dây chằng dọc sau.',
      posterior: 'Mặt trước cung sau đốt sống và dây chằng vàng.',
      medialLateral: 'Giới hạn theo ống sống (vẽ sát mô tủy trên MRI T2 hoặc vẽ ống tủy nếu chỉ có CT).',
    },
    clinicalTip: 'Luôn tạo cấu trúc bảo vệ PRV: SpinalCord_PRV03 hoặc SpinalCord_PRV05 (+3 đến +5 mm) khi tối ưu hóa IMRT/VMAT.',
  },
  {
    id: 'oar_brainstem',
    name: 'Thân não (Brainstem)',
    tg263Code: 'Brainstem',
    source: 'RTOG / EORTC Brain Consensus',
    diagramType: 'brainstem',
    boundaries: {
      superior: 'Nền cuống não (nơi tiếp giáp đồi thị / dải thị giác).',
      inferior: 'Mặt phẳng ngang qua bờ trên lỗ chẩm (nối tiếp tủy cổ C1).',
      anterior: 'Bể liên cuống, dốc nền xương chẩm (clivus) và động mạch thân nền.',
      posterior: 'Não thất IV và tiểu não (chừa cuống tiểu não trừ phần dính sát).',
      medialLateral: 'Hai bên bể góc cầu tiểu não.',
    },
    clinicalTip: 'Bắt buộc hợp nhất MRI T1/T2 với CT mô phỏng để phân biệt ranh giới mặt trước sát dốc nền xương chẩm.',
  },
  {
    id: 'oar_parotid',
    name: 'Tuyến mang tai (Parotid_L / Parotid_R)',
    tg263Code: 'Parotid_L / Parotid_R',
    source: 'Brouwer et al. — DAHANCA / EORTC / RTOG',
    diagramType: 'parotid',
    boundaries: {
      superior: 'Ống tai ngoài và khớp thái dương hàm (cung gò má).',
      inferior: 'Đuôi tuyến ngang mức góc hàm / bụng sau cơ nhị thân.',
      anterior: 'Cơ cắn (Masseter), bờ sau ngành lên xương hàm dưới và cơ chân bướm trong.',
      posterior: 'Cơ ức đòn chũm (SCM) và mỏm chũm.',
      medialLateral: 'Trong: Khoang cạnh hầu / mỏm trâm; Ngoài: Mô dưới da vùng má.',
    },
    clinicalTip: 'Không cắt xén phần tuyến mang tai chồng lấn vào PTV khi báo cáo liều gốc; dùng cấu trúc phụ Parotid_Opt = Parotid - PTV để tối ưu hóa.',
  },
  {
    id: 'oar_chiasm',
    name: 'Giao thoa Thị giác (Optic Chiasm)',
    tg263Code: 'OpticChiasm',
    source: 'RTOG / ESTRO Neuro',
    diagramType: 'chiasm',
    boundaries: {
      superior: 'Sàn não thất III và vùng hạ đồi.',
      inferior: 'Cuống tuyến yên và hố yên (trên hoành yên ~5–10 mm).',
      anterior: 'Nơi hội tụ hai dây thần kinh thị giác (OpticNrv_L/R) từ ống thị giác.',
      posterior: 'Nơi tách ra hai dải thị giác (OpticTract) ôm quanh cuống não.',
      medialLateral: 'Nằm trong bể trên yên, giữa hai động mạch cảnh trong.',
    },
    clinicalTip: 'Rất khó thấy rõ trên CT thường; cần MRI T1/T2 lát mỏng ≤ 1.5 mm và tạo PRV +2–3 mm.',
  },
  {
    id: 'oar_heart',
    name: 'Tim & Động mạch Liên thất trước (Heart / A_LAD)',
    tg263Code: 'Heart / A_LAD',
    source: 'Feng et al. (Michigan) / RTOG 1106',
    diagramType: 'heart',
    boundaries: {
      superior: 'Ngay dưới chỗ chia đôi thân động mạch phổi (dưới cung động mạch chủ).',
      inferior: 'Mỏm tim tiếp xúc cơ hoành trái.',
      anterior: 'Xương ức và sụn sườn trước.',
      posterior: 'Thực quản và động mạch chủ ngực xuống.',
      medialLateral: 'Bao gồm toàn bộ màng ngoài tim (pericardial sac) từ nhĩ phải sang mỏm thất trái.',
    },
    clinicalTip: 'Trong xạ trị vú trái, cần vẽ thêm A_LAD (động mạch liên thất trước) chạy dọc rãnh liên thất trước để giữ liều cực thấp.',
  },
  {
    id: 'oar_rectum',
    name: 'Trực tràng (Rectum)',
    tg263Code: 'Rectum',
    source: 'RTOG Pelvic Normal Tissue Atlas',
    diagramType: 'rectum',
    boundaries: {
      superior: 'Nơi trực tràng gập góc chuyển sang đại tràng sigma (ngang mức khớp cùng chậu / S2–S3).',
      inferior: 'Bờ dưới ụ ngồi (nơi chuyển tiếp ống hậu môn).',
      anterior: 'Thành sau bàng quang, túi tinh và tuyến tiền liệt (nam) hoặc âm đạo (nữ).',
      posterior: 'Mặt trước xương cùng cụt và khoang trước xương cùng.',
      medialLateral: 'Mỡ quanh trực tràng (mesorectum).',
    },
    clinicalTip: 'Vẽ toàn bộ thể tích cả thành lẫn lòng trực tràng; tránh khí căng phồng quá mức lúc chụp CT mô phỏng.',
  },
];

export interface Tg263Item {
  category: 'Target' | 'Head & Neck' | 'Thorax' | 'Pelvis & Abdomen' | 'Auxiliary / PRV';
  code: string;
  meaning: string;
  example: string;
}

export const TG263_NAMING_LIST: Tg263Item[] = [
  { category: 'Target', code: 'GTV / CTV / ITV / PTV', meaning: 'Thể tích bia chuẩn (kèm mức liều cGy/Gy hoặc High/Mid/Low)', example: 'PTV_7000, PTV_High, CTVp_6000, ITV' },
  { category: 'Target', code: 'PTV_Eval / PTV!OAR', meaning: 'PTV dùng đánh giá DVH (cắt khỏi da) hoặc PTV trừ OAR', example: 'PTV_Eval, PTV_7000!Cord' },
  { category: 'Head & Neck', code: 'Brainstem / SpinalCord', meaning: 'Thân não / Tủy sống (Viết liền PascalCase, không dấu cách)', example: 'Brainstem, SpinalCord, SpinalCord_PRV05' },
  { category: 'Head & Neck', code: 'Parotid_L / Parotid_R', meaning: 'Tuyến mang tai Trái / Phải (Hậu tố _L, _R cho cơ quan đôi)', example: 'Parotid_L, Parotid_R, Glnd_Submand_L' },
  { category: 'Head & Neck', code: 'OpticChiasm / OpticNrv_L', meaning: 'Giao thoa thị giác / Dây thần kinh thị giác trái', example: 'OpticChiasm, OpticNrv_L, Cochlea_R, Lens_L' },
  { category: 'Thorax', code: 'Lung_L / Lung_R / Lungs', meaning: 'Phổi trái / Phổi phải / Tổng hai phổi (thường trừ GTV/ITV)', example: 'Lungs-GTV, Lung_L, Lung_R' },
  { category: 'Thorax', code: 'Heart / A_LAD / Esophagus', meaning: 'Tim / Động mạch liên thất trước / Thực quản', example: 'Heart, A_LAD, Esophagus, BrachialPlex_L' },
  { category: 'Pelvis & Abdomen', code: 'Bladder / Rectum / Bowel_Bag', meaning: 'Bàng quang / Trực tràng / Túi ruột non', example: 'Bladder, Rectum, Bowel_Bag, Femur_Head_L' },
  { category: 'Pelvis & Abdomen', code: 'Liver / Kidney_L / Kidney_R', meaning: 'Gan / Thận trái / Thận phải', example: 'Liver-GTV, Kidney_L, Kidney_R, Duodenum' },
  { category: 'Auxiliary / PRV', code: 'zRing / zOpt_OAR / PRVxx', meaning: 'Cấu trúc phụ trợ tối ưu hóa (tiền tố z) & PRV (mm)', example: 'zRing_2cm, zOpt_Parotid_L, Brainstem_PRV03' },
];

export interface BeamSetupGuideItem {
  technique: string;
  energy: string;
  gantryCollimator: string;
  indication: string;
  tips: string;
}

export const BEAM_SETUP_GUIDES: BeamSetupGuideItem[] = [
  {
    technique: 'Field-in-Field (FiF / 3D-CRT)',
    energy: '6 MV (vú nhỏ) hoặc phối hợp 6 MV + 10/15 MV (thành ngực dày)',
    gantryCollimator: '2 trường tiếp tuyến đối xứng (~300–310° và ~120–130° cho vú trái); Collimator xoay song song dốc thành ngực (5–15°).',
    indication: 'Xạ trị toàn bộ vú / thành ngực, xạ trị giảm nhẹ xương/não.',
    tips: 'Tạo 2–4 sub-fields che dần các vùng nóng > 105–107% để đồng nhất liều tương đương IMRT mà ít liều thấp ra phổi/tim.',
  },
  {
    technique: 'VMAT (1–3 Coplanar Arcs)',
    energy: '6 MV (Đầu cổ, Tiền liệt tuyến, Khung chậu) hoặc 6 MV FFF (SBRT)',
    gantryCollimator: 'Arc 1 CW (181° → 179°), Collimator 15–30°; Arc 2 CCW (179° → 181°), Collimator 330–345° (lệch chéo nhau giảm hiệu ứng rò rỉ rãnh lá T&G).',
    indication: 'Đầu cổ SIB, Tiền liệt tuyến, Cổ tử cung, Thực quản, Phổi.',
    tips: 'Tránh Collimator 0° hoặc 90° trên cả 2 cung; giữ góc Collimator bù trừ nhau (ví dụ 15° và 345°) để tối ưu điều biến.',
  },
  {
    technique: 'Non-Coplanar VMAT / SRS',
    energy: '6 MV FFF (suất liều 1400–2400 MU/min giảm thời gian nín thở/di động)',
    gantryCollimator: '3–5 cung bán phần với góc bàn Couch 0°, ±45°, ±90° (tránh va chạm đầu máy với bàn/bệnh nhân!).',
    indication: 'SRS di căn não, U nền sọ sát thân não/giao thoa thị giác, SBRT gan/phổi sát thành ngực.',
    tips: 'Các cung không đồng phẳng làm trải đều liều thấp theo không gian 3D, giảm mạnh Gradient Index (GI < 3.0) và bảo vệ cơ quan nối tiếp.',
  },
  {
    technique: 'Electron Boost / Bề mặt',
    energy: '6 MeV – 15 MeV (chọn năng lượng sao cho R85–R90 phủ hết đáy PTV; quy tắc d_85% ≈ E/3 cm)',
    gantryCollimator: 'Góc Gantry vuông góc bề mặt da (en face); dùng Applicator chuẩn + Cutout chì/Cerrobend cách rìa PTV 1.0–1.5 cm.',
    indication: 'Boost sẹo mổ vú, u da nông, hạch cổ nông sau phẫu thuật.',
    tips: 'Cộng thêm Bolus 0.5–1.0 cm khi cần kéo liều 95–100% lên sát bề mặt da (tăng skin dose cho 6–9 MeV).',
  },
];

export interface MonacoStepBlock {
  stepTitle: string;
  items: Array<{ label: string; value: string }>;
}

export const MONACO_WBRT_3D_GUIDE: {
  title: string;
  subtitle: string;
  steps: MonacoStepBlock[];
  qcChecklist: string[];
} = {
  title: 'Hướng dẫn Thực hành Lập kế hoạch Xạ trị Toàn não 3D (WBRT 3D-CRT) trên Elekta Monaco TPS',
  subtitle:
    'Quy trình chuẩn từng bước thiết lập kế hoạch, đặt tâm chiếu, cài đặt 2 trường đối xứng bên (German Helmet), tạo MLC trên BEV và cắt điểm nóng Field-in-Field.',
  steps: [
    {
      stepTitle: '1. Thiết lập Kế hoạch & Thuật toán (Plan Setup & Dose Calculation)',
      items: [
        {
          label: 'Delivery Mode / Kỹ thuật',
          value: '3D Conformal (3D-CRT) — Static (hoặc thêm Segment Field-in-Field nếu điểm nóng > 107%).',
        },
        {
          label: 'Máy & Năng lượng (Energy)',
          value: '6 MV Photons (tránh 10/15 MV vì vùng Build-up sâu làm giảm liều nhu mô não nông & màng não sát bản trong xương sọ).',
        },
        {
          label: 'Thuật toán tính liều (Algorithm)',
          value: 'Collapsed Cone (CC) (nhanh, chính xác vùng chuyển tiếp xương sọ–não) hoặc Monte Carlo (XVMC: Uncertainty 1% per plan).',
        },
        {
          label: 'Dose Grid & Prescription',
          value: 'Grid Spacing: 3.0 mm | Liều chuẩn: 30 Gy / 10 fx (3.0 Gy/fx) hoặc 20 Gy / 5 fx (4.0 Gy/fx).',
        },
        {
          label: 'Chuẩn hóa liều (Normalization)',
          value: 'Chuẩn hóa 100% Rx tại Isocenter (nằm vùng nhu mô não sạch trung tâm, tránh xoang khí/xương) hoặc theo Mean/Median PTV sao cho V95% ≥ 95–98%.',
        },
      ],
    },
    {
      stepTitle: '2. Đặt Tâm chiếu (Isocenter Placement)',
      items: [
        {
          label: 'Vị trí chuẩn',
          value: 'Đặt tại tâm hình học của cấu trúc Brain/PTV trên đường giữa (Midline).',
        },
        {
          label: 'Mẹo giảm phân kỳ qua Nhãn cầu (Half-beam / Anterior alignment)',
          value: 'Có thể đặt Isocenter ngang mức bờ sau hố mắt (góc ngoài mắt) hoặc dùng Jaw bất đối xứng nhẹ (Asymmetric Jaws) để bờ trước/dưới đi sát phía sau thủy tinh thể, giảm tia phân kỳ lọt vào mắt đối bên.',
        },
      ],
    },
    {
      stepTitle: '3. Cài đặt Chùm tia trên Monaco (Beam Arrangement)',
      items: [
        {
          label: 'Số lượng & Góc Gantry',
          value: '2 trường đối xứng bên (Opposed Laterals): Beam 1 (LAT_L) Gantry = 90°, Couch = 0°; Beam 2 (LAT_R) Gantry = 270°, Couch = 0° (có thể lệch 3–5° về sau để tránh phân kỳ vào mắt).',
        },
        {
          label: 'Góc Collimator (Kỹ thuật German Helmet)',
          value: 'Xoay Collimator khoảng 5°–15° sao cho bờ dưới trường chiếu chạy song song đường nền sọ (Reid’s baseline: khóe mắt ngoài – ống tai ngoài – lỗ chẩm / C1–C2). Lưu ý góc Collimator bên Trái và Phải phải đối xứng gương (ví dụ 10° và 350° theo IEC 61217) — luôn kiểm tra trực quan trên BEV.',
        },
        {
          label: 'Trọng số (Beam Weighting)',
          value: 'Chia đều 50% / 50% giữa 2 trường (chỉnh nhẹ 48/52 nếu đầu bệnh nhân xoay hoặc mật độ hộp sọ không đối xứng).',
        },
      ],
    },
    {
      stepTitle: '4. Mở trường & Tạo MLC trên BEV (Aperture & MLC Shaping)',
      items: [
        {
          label: 'Auto-Margin phía Trên / Trước / Sau (Vòm sọ)',
          value: 'Mở Flash 1.5 – 2.0 cm vượt ra ngoài đường viền da/hộp sọ (External/Skin) trên BEV để đảm bảo phủ đủ màng não và bù trừ sai số đặt bệnh nhân.',
        },
        {
          label: 'Biên phía Dưới (Nền sọ & Hố sọ giữa)',
          value: 'Mở biên 0.5 – 1.0 cm dưới sàn hố sọ giữa (Middle Cranial Fossa), bao phủ trọn mảnh sàng (Cribriform plate) và xuống tới bờ dưới đốt sống C1 (hoặc C2).',
        },
        {
          label: 'Che bảo vệ Nhãn cầu & Mặt (MLC Blocking)',
          value: 'Chỉnh lá MLC (Agility 5 mm) che khít Thủy tinh thể (Lens), Nhãn cầu, Xoang hàm/Mũi và Khoang miệng; giữ mép MLC cách Lens tối thiểu 5–7 mm.',
        },
        {
          label: 'Cắt điểm nóng Field-in-Field (FiF — nếu cần)',
          value: 'Nếu vùng trán/chẩm có điểm nóng > 107%: nhân bản beam hoặc thêm 1–2 Sub-segments mỗi bên, dùng MLC che vùng isodose 105–107% trên BEV với trọng số ~5–10% MU để đưa Dmax ≤ 105–107%.',
        },
      ],
    },
  ],
  qcChecklist: [
    'PTV / Whole Brain: V95% ≥ 95–98%, V100% ≥ 90–95%, Dmax (0.035 cc) ≤ 107% (tối đa ≤ 110%).',
    'Thủy tinh thể (Lens): Dmax < 7–10 Gy (với phác đồ 30 Gy / 10 fx).',
    'Giao thoa thị giác & Dây thị giác: Dmax ≤ 30.5–31.5 Gy (≤ 105% Rx).',
    'Kiểm tra BEV cả 2 góc 90° & 270° đảm bảo không cắt hụt mảnh sàng (cribriform plate) và đáy hố thái dương.',
  ],
};

export interface OptimizationStrategyItem {
  title: string;
  purpose: string;
  formulaOrMethod: string;
  objectiveGuide: string;
}

export const OPTIMIZATION_STRATEGIES: OptimizationStrategyItem[] = [
  {
    title: 'Cấu trúc Vòng bao (zRing / Concentric Shells)',
    purpose: 'Ép độ dốc liều rơi nhanh ra ngoài PTV, cải thiện Conformity Index (CI) và Gradient Index (GI).',
    formulaOrMethod: 'zRing_Inner = (PTV + 1.5 cm) − (PTV + 0.3 cm); zRing_Outer = (PTV + 4.0 cm) − (PTV + 1.5 cm).',
    objectiveGuide: 'Đặt Upper Objective (Max Dose) ~85–90% Rx cho Ring trong và ~50–55% Rx cho Ring ngoài; kết hợp Normal Tissue Objective (NTO).',
  },
  {
    title: 'Cấu trúc Tối ưu Tách OAR (zOAR_Opt = OAR − PTV)',
    purpose: 'Tránh xung đột mục tiêu khi PTV chồng lấn một phần lên OAR (ví dụ Tuyến mang tai hoặc Trực tràng).',
    formulaOrMethod: 'zParotid_Opt = Parotid − (PTV + 3 mm); zPTV_Opt = PTV − OAR_PRV.',
    objectiveGuide: 'Dùng zParotid_Opt để đặt Mean Dose gắt (ví dụ ≤ 20–24 Gy) trong khi vẫn giữ đủ độ phủ PTV tại vùng giao.',
  },
  {
    title: 'Kiểm soát Điểm nóng & Độ đồng nhất (PTV Objectives)',
    purpose: 'Giữ V95% ≥ 95–98% và D2% ≤ 105–107% Rx (HI → 0).',
    formulaOrMethod: 'Lower Objective: 100% V ≥ 99% Rx (Priority cao); Upper Objective: 0% V ≤ 104–105% Rx.',
    objectiveGuide: 'Với SIB nhiều mức liều (70 / 60 / 54 Gy), phải trừ PTV_70 + 3 mm ra khỏi PTV_60 (tạo PTV_60_Only) để tránh đẩy liều vùng 60 Gy lên 70 Gy.',
  },
  {
    title: 'Giới hạn Độ phức tạp (Aperture Shape Controller / Leaf Motion)',
    purpose: 'Ngăn máy tạo khe lá siêu hẹp (< 2 mm) và hàm lượng MU quá cao, đảm bảo QA Gamma ≥ 95%.',
    formulaOrMethod: 'Bật Aperture Shape Controller (ASC = Moderate) hoặc giới hạn Min Segment Width ≥ 5 mm / Max MU.',
    objectiveGuide: 'Theo dõi MCS ≥ 0.25 và SAS (< 2 mm) < 5% sau khi tối ưu xong.',
  },
];

export interface SpecialTechniqueItem {
  title: string;
  standardRef: string;
  keyRules: string[];
  warningNote: string;
}

export const SPECIAL_TECHNIQUES: SpecialTechniqueItem[] = [
  {
    title: 'Kỹ thuật Vùng nối (Junction / Craniospinal Irradiation - CSI)',
    standardRef: 'ESTRO / SIOPE CSI Guidelines',
    keyRules: [
      'Dùng VMAT đa tâm (Multi-isocenter) với vùng chồng lấn (Overlap / Feathering zone) dài 3–5 cm giữa tâm não và tâm tủy ngực, hoặc giữa tủy ngực và tủy thắt lưng.',
      'Tối ưu hóa đồng thời tất cả các tâm (Auto-feathering / Gradient matching) để liều tại vùng nối tạo độ dốc mượt, không bị quá liều (+20%) hay thiếu liều khi sai số đặt bệnh nhân ±2–3 mm.',
      'Nếu dùng 3D-CRT kinh điển: dịch chuyển vị trí khe nối (Junction shift) 0.5–1.0 cm sau mỗi 9–10 Gy.',
    ],
    warningNote: 'Kiểm tra kỹ độ lệch bàn giữa các tâm bằng IGRT/CBCT trước khi phát tia từng phân liều.',
  },
  {
    title: 'Xạ trị Bệnh nhân có Máy Tạo nhịp tim / Máy Khử rung (CIED)',
    standardRef: 'AAPM TG-203 (2019)',
    keyRules: [
      'Tuyệt đối KHÔNG dùng năng lượng photon > 10 MV (tránh tạo neutron thứ cấp gây hỏng mạch điện tử / reset máy tạo nhịp). Chọn 6 MV hoặc 6 MV FFF.',
      'Không đặt chùm tia chiếu trực tiếp qua thân máy CIED; giữ tổng liều tích lũy tại CIED < 2 Gy (nguy cơ thấp) hoặc < 5 Gy (nguy cơ trung bình — cần theo dõi tim mạch sát).',
      'Đặt đầu đo TLD / OSLD / MOSFET lên da vùng máy tạo nhịp trong buổi chiếu đầu để đo liều thực tế.',
    ],
    warningNote: 'Phân tầng bệnh nhân có phụ thuộc nhịp máy hay không để chuẩn bị bác sĩ tim mạch và nam châm/máy khử rung tại phòng máy.',
  },
  {
    title: 'Xử lý Ảnh giả Kim loại (Metal Artifact Reduction - MAR)',
    standardRef: 'AAPM TG-63 (Hip Prosthesis) / ESTRO',
    keyRules: [
      'Sử dụng thuật toán tái tạo giảm nhiễu kim loại (iMAR / O-MAR) trên CT mô phỏng; nếu có thể dùng CT hai mức năng lượng (DECT).',
      'Vẽ thủ công (Override HU / Electron Density) cho phần lõi kim loại (ví dụ Titanium ~4.5 g/cm³, Thép/CrCo ~8.0 g/cm³) và vùng vệt tối/sáng xung quanh về mật độ mô mềm (0 HU / 1.0 g/cm³) hoặc xương.',
      'Tránh đặt chùm tia đi xuyên trực tiếp qua khớp háng nhân tạo kim loại hoặc trụ răng giả bằng góc tránh (Avoidance sector) trong VMAT.',
    ],
    warningNote: 'Ưu tiên thuật toán Monte Carlo hoặc Acuros XB để mô phỏng chính xác suy giảm và tán xạ ngược tại ranh giới kim loại – mô.',
  },
  {
    title: 'Sử dụng Bolus (Tấm bù mô mềm) trong Xạ trị',
    standardRef: 'ICRU / AAPM Clinical Practice',
    keyRules: [
      'Mục đích: Kéo vùng build-up (liều 95–100%) lên sát bề mặt da khi PTV nằm nông hoặc có xâm lấn da (sẹo mổ vú, hạch cổ xâm lấn da).',
      'Độ dày chuẩn: 0.5 cm (vú/thành ngực 6 MV) hoặc 1.0 cm (10 MV / u bề mặt); Bolus 3D-printed giúp ôm khít vùng giải phẫu gồ ghề (mũi, tai, hốc mắt).',
      'Nếu không muốn bolus làm nứt da quá sớm, áp dụng bolus cách nhật (50% số phân liều) hoặc chỉ dùng một phần đợt điều trị.',
    ],
    warningNote: 'Không được để khe hở khí (air gap) dưới tấm bolus; chụp CBCT kiểm tra vị trí áp sát của bolus trước khi chiếu.',
  },
];
