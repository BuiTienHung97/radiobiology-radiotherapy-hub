import type { ClinicalProtocol } from '../types/radiobiology';

export interface MonacoGuide {
  modalityTag: string;
  algorithm: string;
  gridAndUncertainty: string;
  beamGeometry: string;
  costFunctions: {
    target: string;
    oarAndRing: string;
  };
  sequencingParams: string;
  monacoTips: string;
}

export function getMonacoPlanningGuide(siteId: string, protocol: ClinicalProtocol): MonacoGuide {
  const tech = protocol.technique.toUpperCase();

  // 1. SRS / FSRT (Brain Mets, Spine SRS)
  if (tech.includes('SRS') || tech.includes('FSRT')) {
    const isSpine = siteId === 'bone_mets';
    return {
      modalityTag: isSpine ? 'Monaco Spine SRS / SBRT' : 'Monaco Brain SRS / FSRT',
      algorithm: 'Photon Monte Carlo (XVMC) — Bắt buộc cho trường nhỏ & vùng chuyển tiếp mô',
      gridAndUncertainty: 'Dose Grid: 0.10 – 0.15 cm (1–1.5 mm) • Statistical Uncertainty: 0.5% per plan',
      beamGeometry: isSpine
        ? 'VMAT 2–3 cung đồng phẳng (360°, 6 MV FFF hoặc 10 MV FFF), Collimator xoay 30° / 330° để tránh hiệu ứng rò rỉ khe lá MLC.'
        : 'VMAT Non-coplanar 3–5 cung (6 MV FFF, Collimator 45°/315°), góc bàn 0°, ±45°, ±90° (tránh va chạm gantry).',
      costFunctions: {
        target: 'Target Penalty (độ phủ V100% ≥ 95–99%) + Target EUD (nâng liều trung bình PTV) + Quadratic Overdose (giữ Dmax trong ngưỡng).',
        oarAndRing:
          'Maximum Dose (Constrain mode) cho Tủy sống / Thân não / Giao thoa; Conformality (giảm dần từ 0.7 → 0.5) + Quadratic Overdose trên 3 vòng Shell (3 mm, 10 mm, 25 mm) để ép Gradient Index < 3.0.',
      },
      sequencingParams:
        'Min Segment Width: 0.5 cm • Fluence Smoothing: Low/Off • Max Control Points/Arc: 150–180 • Tắt Auto-Flash • Surface Margin: 0.0 cm.',
      monacoTips: isSpine
        ? 'Đặt PRV Tủy sống (Cord + 1.5 mm) ở vị trí ưu tiên cao hơn PTV trong Layering Order để Monaco tự động tạo vết lõm liều quanh tủy.'
        : 'Dùng chế độ "Constrain" cho Thân não/Giao thoa và "Pareto" cho Conformality; kiểm tra kỹ Dose to Medium (Dm) vs Dose to Water (Dw).',
    };
  }

  // 2. SBRT (Lung, Prostate, Spine SC.24)
  if (tech.includes('SBRT')) {
    const isLung = siteId === 'nsclc';
    return {
      modalityTag: isLung ? 'Monaco Lung SBRT (4DCT)' : 'Monaco Body SBRT',
      algorithm: 'Photon Monte Carlo (XVMC) — Tính chính xác tán xạ trong phổi mật độ thấp',
      gridAndUncertainty: 'Dose Grid: 0.15 – 0.20 cm • Statistical Uncertainty: 0.5 – 1.0% per plan',
      beamGeometry: isLung
        ? 'VMAT 2 cung bán phần (180°–220° cùng bên u, 6 MV FFF) tránh chiếu xuyên qua phổi đối bên; hoặc thêm 1 cung lệch bàn ±15°.'
        : 'VMAT 2 cung toàn phần (360°, 6 MV FFF hoặc 10 MV FFF, Collimator ±15°–30°).',
      costFunctions: {
        target: 'Target Penalty (D95% ≥ 100% liều kê toa) + Quadratic Overdose (cho phép Dmax 115–130% ở tâm ITV/GTV nếu kê toa đồng mức 80%).',
        oarAndRing:
          'Conformality + Quadratic Overdose trên Ring_5mm và Ring_2cm (kiểm soát R50% & D2cm); Maximum Dose cho Tủy sống / Phế quản / Trực tràng; Parallel cho Phổi lành.',
      },
      sequencingParams:
        'Min Segment Width: 0.5 cm • Fluence Smoothing: Medium • Max Control Points/Arc: 120–150 • Segment Shape Optimization (SSO): Bật.',
      monacoTips: isLung
        ? 'Với u phổi trong nhu mô khí, lưu ý đặt Density Override = 1.0 cho ITV khi tối ưu (chỉ dùng mật độ thực khi tính liều cuối) để tránh MLC mở quá rộng bù thiếu hụt điện tử.'
        : 'Dùng cấu trúc Shrink Margin 2 mm quanh Trực tràng/Niệu đạo kết hợp Maximum Dose để giữ liều điểm nóng an toàn.',
    };
  }

  // 3. Pure 3D-CRT (WBRT, Breast FiF, Palliative Bone 3D)
  if (tech.startsWith('3D-CRT')) {
    const isBreast = siteId === 'breast';
    const isBrain = siteId === 'brain_mets';
    return {
      modalityTag: isBreast ? 'Monaco 3D-CRT (Field-in-Field)' : 'Monaco 3D-CRT',
      algorithm: 'Collapsed Cone (CC) hoặc Photon Monte Carlo (XVMC, Grid 0.25–0.30 cm)',
      gridAndUncertainty: 'Dose Grid: 0.25 – 0.30 cm • Statistical Uncertainty: 1.0% (nếu dùng MC)',
      beamGeometry: isBreast
        ? '2 trường tiếp tuyến đối diện (Tangential, 6 MV / 10 MV), góc gantry căn phẳng bờ sau để cắt tối thiểu tim/phổi; thêm 2–3 subfields (FiF) xóa điểm nóng >105%.'
        : isBrain
        ? '2 trường đối diện ngang (90° và 270°, 6 MV), xoay Collimator ~10°–15° song song nền sọ để che chắn Thủy tinh thể và Tuyến mang tai.'
        : '2 trường đối diện trước-sau (AP-PA) hoặc 3–4 trường Box (6 MV / 10 MV / 15 MV cho vùng chậu/cột sống sâu).',
      costFunctions: {
        target: 'Không dùng tối ưu ngược; chuẩn hóa liều tại Isocenter hoặc Reference Point (ICRU) sao cho V95% ≥ 95% và Dmax < 107%.',
        oarAndRing: 'Dùng lá MLC che chắn chủ động (BEV) cho Tim, Thủy tinh thể, Tuyến mang tai, Phổi lành hoặc Tủy sống.',
      },
      sequencingParams:
        'Field-in-Field (Manual Segment Weighting): Giữ mỗi subfield ≥ 5–10% trọng số MU tổng để đảm bảo ổn định đầu phát.',
      monacoTips: isBreast
        ? 'Kéo mở rộng lá MLC ra ngoài không khí 1.5–2.0 cm (Skin Flash) ở trường tiếp tuyến chính để bù chuyển động thở và phù nề vú.'
        : 'Luôn kiểm tra điểm nóng ở vùng mô mỏng (trán/gáy ở WBRT) và chỉnh trọng số trường hoặc thêm subfield MLC.',
    };
  }

  // 4. HA-WBRT (Hippocampal-Avoidance WBRT)
  if (protocol.id === 'brain_hawbrt') {
    return {
      modalityTag: 'Monaco VMAT (HA-WBRT)',
      algorithm: 'Photon Monte Carlo (XVMC)',
      gridAndUncertainty: 'Dose Grid: 0.20 cm • Statistical Uncertainty: 1.0% per calculation',
      beamGeometry: 'VMAT 2 cung đồng phẳng (360°, 6 MV, Collimator 30°/330°) hoặc thêm 1 cung lệch bàn 90° (vertex arc) để bảo vệ vùng trung tâm sâu.',
      costFunctions: {
        target: 'Target Penalty (D95% ≥ 30 Gy cho PTV_Brain_Minus_HA) + Quadratic Overdose (D2% ≤ 37.5 Gy).',
        oarAndRing:
          'Maximum Dose + Serial (k=12) đặt ở chế độ Constrain cho Hippocampus_PRV (5 mm) để ép D100% ≤ 9 Gy và Dmax ≤ 16 Gy; Maximum Dose cho Lens ≤ 7 Gy.',
      },
      sequencingParams:
        'Min Segment Width: 0.5–0.7 cm • Fluence Smoothing: Medium • Max Control Points/Arc: 180 • SSO: Bật.',
      monacoTips: 'Trong Layering Order, đặt Hippocampus_PRV lên trên PTV_WBRT để đảm bảo vùng tránh hồi hải mã được ưu tiên tuyệt đối.',
    };
  }

  // 5. VMAT / IMRT (H&N, Prostate, Cervix, NSCLC Stage III, Rectum, Breast PMRT/SIB)
  return {
    modalityTag: 'Monaco VMAT / IMRT (SIB)',
    algorithm: 'Photon Monte Carlo (XVMC)',
    gridAndUncertainty: 'Dose Grid: 0.20 – 0.25 cm • Statistical Uncertainty: 1.0% per plan',
    beamGeometry:
      siteId === 'breast'
        ? 'VMAT 2–3 cung bán phần (~220°–250°, 6 MV), tránh góc chiếu đi qua cánh tay và phổi đối bên; bật Auto-Flash 1.5 cm.'
        : 'VMAT 2 cung toàn phần (360°, 6 MV hoặc 10 MV cho vùng chậu dày; Collimator ±15°–30°) hoặc IMRT 7–9 trường đều góc.',
    costFunctions: {
      target:
        'Target Penalty (độ phủ V95% ≥ 95% cho từng mức liều PTV_High / PTV_Int / PTV_Low) + Quadratic Overdose (khống chế Dmax < 107%).',
      oarAndRing:
        'Maximum Dose / Serial (k=12–16) cho Tủy sống PRV, Thân não; Parallel (k=1–3) cho Tuyến mang tai, Phổi, Tim; Conformality + Quadratic Overdose trên Ring/Normal Tissue.',
    },
    sequencingParams:
      'Min Segment Width: 0.5–0.7 cm (đầu cổ/SIB dùng 0.5 cm) • Min MU/Segment: 4 MU • Max Control Points/Arc: 150–180 • Fluence Smoothing: Medium.',
    monacoTips:
      'Tạo các cấu trúc phụ trợ cắt trừ PTV (ví dụ: PTV_Low_Eval = PTV_Low − [PTV_High + 5 mm]) và đặt đúng thứ tự Layering Priority để tránh xung đột tối ưu giữa 2 mức liều SIB.',
  };
}
