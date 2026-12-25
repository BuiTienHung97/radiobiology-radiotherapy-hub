import type { ChapterCurriculumData } from './chapter01Lessons';

export const CHAPTER_02_DATA: ChapterCurriculumData = {
  chapterMeta: {
    chapterNumber: 2,
    chapterTitle: 'Tổn thương do Bức xạ và Đáp ứng Tổn thương DNA (DDR)',
    sourceReference:
      'Basic Clinical Radiobiology (6th Edition), Marianne Koritzinsky, Shane M. Harding, Conchita Vens & Bradly G. Wouters — Chapter 2',
  },
  lessons: [
    {
      lessonId: 'ch02-bai01',
      order: 1,
      title: '2.1. Tổn thương DNA do Bức xạ Ion hóa & Bằng chứng Nhân tế bào là Đích chính',
      difficulty: 'Cơ bản',
      estimatedMinutes: 5,
      recommendedWidgets: ['LQ_Survival_Curve'],
      customDiagramId: 'ch02_dna_cluster',
      customTable: {
        title: 'Bảng 2.1 — Độc tính của Đồng vị Phóng xạ phụ thuộc Phân bố Dưới tế bào (50% chết tế bào CHO)',
        headers: ['Nguồn / Loại Bức xạ', 'Liều vào Nhân (Gy)', 'Liều vào Tế bào chất (Gy)', 'Liều vào Màng tế bào (Gy)'],
        rows: [
          ['Tia X (Chiếu đồng nhất)', '3.3', '3.3', '3.3'],
          ['³H-thymidine (Gắn đặc hiệu DNA)', '3.8', '0.27', '0.01'],
          ['¹²⁵I-concanavalin (Gắn màng tế bào)', '4.1', '24.7', '516.7'],
        ],
        note: 'Chỉ có liều hấp thụ tại Nhân tế bào (3.3–4.1 Gy) là hằng định và tương quan trực tiếp với chết tế bào, bất chấp liều tại màng tế bào lên tới 516.7 Gy.',
      },
      contentBlocks: {
        summarySection: {
          intro:
            'Bức xạ ion hóa (IR) từ máy gia tốc tuyến tính 4–25 MV (năng lượng photon từ < 100 keV đến vài MeV) gây tổn thương sinh học chủ yếu thông qua các electron thứ cấp bị đánh bật ra, tạo nên các chùm ion hóa dày đặc (ionization clusters) trên phân tử DNA.',
          keyPoints: [
            {
              highlightLabel: 'Cơ chế Chùm Ion hóa (Local Multiply Damaged Site - LMDS)',
              description:
                'Ở cuối quỹ đạo electron, mật độ tương tác tăng vọt tạo các chùm ion hóa kích thước tương đương đường kính chuỗi xoắn kép DNA (2.3 nm). Đặc điểm tạo tổn thương cụm (clustered damage) này là nét đặc trưng của IR so với tia UV hay thuốc ức chế topoisomerase.',
            },
            {
              highlightLabel: 'Vì sao DNA là Đích Nhạy cảm Nhất?',
              description:
                'Nước, mRNA và protein có rất nhiều bản sao và được thay mới liên tục. Ngược lại, DNA chỉ có 2 bản sao trong nhân, tốc độ thay mới cực thấp và là đại phân tử lớn nhất điều khiển toàn bộ chức năng sống.',
            },
            {
              highlightLabel: 'Bằng chứng Thực nghiệm Kinh điển (Munro 1970 & Warters 1978)',
              description:
                'Chiếu hạt alpha tầm ngắn từ kim polonium vào màng và bào tương không gây chết tế bào, nhưng chỉ cần 1–2 hạt alpha đi vào nhân là tế bào chết. Tương tự, Bảng 2.1 chứng minh liều gây chết 50% tế bào CHO luôn tương ứng với liều tại nhân (~3.3–4.1 Gy).',
            },
            {
              highlightLabel: 'Quy mô Tổn thương trên mỗi 1 Gy & Vai trò của DSB',
              description:
                '1 Gy gây ~10⁵ ion hóa/tế bào, > 1.000 tổn thương bazơ, ~1.000 đứt gãy sợi đơn (SSB) và 20–40 đứt gãy sợi kép (DSB), nhưng chỉ giết ≤ 30% tế bào động vật có vú nhờ hệ thống sửa chữa hiệu quả. DSB là tổn thương gây chết mạnh nhất vì gây rối loạn phân ly nhiễm sắc thể trong nguyên phân.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'TƯƠNG TÁC BỨC XẠ ION HÓA VỚI PHÂN TỬ DNA',
          inputNode: 'Photon 4–25 MV → Electron thứ cấp chậm dần',
          branches: [
            {
              stepTitle: '1. Tổn thương Đơn lẻ (~90%+, sửa nhanh)',
              detail: '> 1.000 tổn thương bazơ/Gy và ~1.000 SSB/Gy (phân bố rải rác).',
              subNote: 'Có thể chuyển thành DSB thứ phát khi nhân đôi DNA',
            },
            {
              stepTitle: '2. Tổn thương Cụm (Clustered / LMDS, vài %)',
              detail: 'Nhiều ion hóa trong vòng vài cặp bazơ (2.3 nm) tạo 20–40 DSB/Gy.',
              subNote: 'Rất khó sửa chữa; nguồn gốc chính của chết tế bào',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Sửa chữa Thành công (~70%+ ở 1 Gy)',
              status: 'positive',
              impact: 'Tế bào sống sót và duy trì toàn vẹn bộ gen',
            },
            {
              outcomeName: 'DSB Không sửa / Sửa sai',
              status: 'critical',
              impact: 'Đứt gãy nhiễm sắc thể → Chết tế bào trong nguyên phân (≤ 30% ở 1 Gy)',
            },
          ],
          footerFormulaOrNote: 'Chất nhiễm sắc (Chromatin = DNA quấn quanh Histone tạo Nucleosome) phải được mở xoắn để protein sửa chữa tiếp cận.',
        },
        comparisonCards: [
          {
            cardTitle: 'Thang đo Tổn thương tại Liều 1 Gy',
            themeColor: 'cyan',
            items: [
              {
                term: 'Tổn thương Bazơ & SSB (~1.000 mỗi loại)',
                explanation:
                  'Chiếm số lượng áp đảo (gấp tới 50 lần DSB), phần lớn được sửa chữa nhanh chóng bằng BER và SSBR.',
              },
              {
                term: 'Đứt gãy Sợi kép — DSB (20–40 / tế bào)',
                explanation:
                  'Số lượng ít hơn nhiều nhưng nguy hiểm nhất; gồm DSB sơ cấp do bức xạ và DSB thứ phát xuất hiện nhiều giờ sau trong quá trình nhân đôi.',
              },
            ],
          },
          {
            cardTitle: 'Thách thức của Cấu trúc Chromatin',
            themeColor: 'amber',
            items: [
              {
                term: 'Tốc độ Phát hiện',
                explanation:
                  'Các protein cảm biến phải có độ linh động và số lượng đủ lớn để nhận diện tổn thương chỉ trong vài giây đến vài phút.',
              },
              {
                term: 'Tái cấu trúc Chromatin (Remodeling)',
                explanation:
                  'Cần tháo dỡ/dịch chuyển nucleosome quanh điểm đứt để mở đường cho phức hợp sửa chữa, sau đó phục hồi lại trạng thái ban đầu.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Hiểu rõ DNA trong nhân là đích chính giải thích vì sao các đồng vị phát tia beta/Auger gắn DNA (như ³H-thymidine) độc tính cao gấp hàng trăm lần so với đồng vị chỉ gắn màng tế bào (¹²⁵I-concanavalin). Ngoài ra, sự tồn tại của DSB thứ phát (hình thành nhiều giờ sau chiếu xạ khi chạc ba sao chép va phải tổn thương bazơ/SSB chưa sửa) là cơ sở để phối hợp chất ức chế sửa chữa với xạ trị.',
          keyEquations: [
            {
              name: 'Mật độ Tổn thương DNA trên mỗi 1 Gy (Tế bào Động vật có vú)',
              latex: '1\\text{ Gy} \\approx 10^5\\text{ ion hóa} \\rightarrow >1000\\text{ Base} + \\sim 1000\\text{ SSB} + 20\\text{--}40\\text{ DSB} \\implies \\le 30\\%\\text{ Cell Kill}',
              variables:
                'SSB: Single-Strand Break; DSB: Double-Strand Break; tỷ lệ chết tế bào thực tế được giữ ở mức thấp nhờ hệ thống Đáp ứng Tổn thương DNA (DDR).',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch02-01-01',
          questionText: 'Trung bình 1 Gy bức xạ ion hóa tạo ra khoảng bao nhiêu đứt gãy sợi kép (DSB) và đứt gãy sợi đơn (SSB) trong mỗi tế bào động vật có vú?',
          options: [
            '~40 SSB và ~1.000 DSB',
            '~1.000 SSB và 20–40 DSB',
            '~100 SSB và ~500 DSB',
            '~10^5 SSB và ~1.000 DSB',
          ],
          correctIndex: 1,
          explanation:
            'Theo mục 2.1, 1 Gy bức xạ tạo ra khoảng 10^5 sự kiện ion hóa, >1.000 tổn thương bazơ, khoảng 1.000 SSB và 20–40 DSB trong mỗi tế bào, giết không quá 30% tế bào.',
        },
        {
          questionId: 'q-ch02-01-02',
          questionText: 'Kết quả thí nghiệm trong Bảng 2.1 (Warters et al.) chứng minh điều gì?',
          options: [
            'Liều chiếu vào màng tế bào (516.7 Gy) quyết định 50% chết tế bào CHO',
            'Liều chiếu vào tế bào chất tương quan chặt chẽ nhất với chết tế bào',
            'Liều hấp thụ tại Nhân tế bào (3.3–4.1 Gy) là hằng định và tương quan trực tiếp với chết tế bào',
            'Tia X ít độc hơn ¹²⁵I-concanavalin tính trên đơn vị liều vào nhân',
          ],
          correctIndex: 2,
          explanation:
            'Bảng 2.1 cho thấy dù liều màng tế bào dao động từ 0.01 Gy đến 516.7 Gy và bào tương từ 0.27 đến 24.7 Gy, liều tại Nhân để giết 50% tế bào CHO luôn nằm quanh 3.3–4.1 Gy.',
        },
        {
          questionId: 'q-ch02-01-03',
          questionText: 'Đặc điểm độc đáo nào của bức xạ ion hóa (IR) khiến tế bào đặc biệt khó sửa chữa so với tia UV hay thuốc hóa chất?',
          options: [
            'Tạo tổn thương cụm (clustered damage / LMDS) với nhiều ion hóa tập trung trong vài cặp bazơ (2.3 nm)',
            'Chỉ gây tổn thương trên màng lipid kép',
            'Không bao giờ tạo ra đứt gãy sợi đơn SSB',
            'Chỉ tác động lên phân tử mRNA',
          ],
          correctIndex: 0,
          explanation:
            'Ở cuối quỹ đạo electron, các chùm ion hóa dày đặc ở kích thước ~2.3 nm tạo ra tổn thương cụm (LMDS) trên DNA — đặc trưng riêng của bức xạ ion hóa.',
        },
      ],
    },
    {
      lessonId: 'ch02-bai02',
      order: 2,
      title: '2.2 – 2.4. Hệ thống Cảm biến (Sensors) & Truyền tín hiệu DDR (ATM, γH2AX, DNA-PKcs, ATR, PARP)',
      difficulty: 'Trung bình',
      estimatedMinutes: 5,
      recommendedWidgets: ['LQ_Survival_Curve'],
      customDiagramId: 'ch02_ddr_irif',
      contentBlocks: {
        summarySection: {
          intro:
            'Đáp ứng Tổn thương DNA (DDR) là mạng lưới phối hợp gồm 3 tầng: Cảm biến (Sensors) phát hiện tổn thương $\\rightarrow$ Bộ truyền tín hiệu (Transducers) biến đổi hậu dịch mã $\\rightarrow$ Cơ quan thực thi (Effectors: Apoptosis, Checkpoints, DNA Repair).',
          keyPoints: [
            {
              highlightLabel: 'Cảm biến Đặc hiệu theo Loại Tổn thương & IRIF',
              description:
                'Glycosylase nhận diện bazơ hỏng; PARP1/2 nhận diện mất bazơ/SSB/đứt mạch; phức hợp MRN (MRE11–RAD50–NBS1, đột biến NBS1 gây hội chứng Nijmegen cực kỳ nhạy xạ) và Ku70/Ku80 gắn đầu DSB; RPA bọc vùng ssDNA. Cụm protein tụ lại quanh DSB quan sát được dưới kính hiển vi gọi là IRIF.',
            },
            {
              highlightLabel: 'ATM & Khuếch đại γH2AX qua MDC1',
              description:
                'Đột biến ATM gây hội chứng Ataxia-Telangiectasia (AT: giãn mao mạch mắt-da, thất điều tiểu não tiến triển, rất nhạy xạ và dễ ung thư). ATM được MRN tuyển đến DSB, phosphoryl hóa CHK2, p53 và biến thể histone H2AX thành γH2AX. MDC1 gắn cả ATM và γH2AX để khuếch đại tín hiệu lan rộng hàng megabase hai bên điểm đứt.',
            },
            {
              highlightLabel: 'DNA-PKcs & ATR–ATRIP',
              description:
                'DNA-PKcs được phức hợp Ku70/Ku80 tuyển đến đầu DSB để nối đầu không tương đồng (NHEJ) và phosphoryl hóa H2AX. ATR (qua trung gian ATRIP) gắn vùng ssDNA phủ RPA — chủ yếu ở chạc ba sao chép bị nghẽn hoặc sau khi DSB được cắt gọt đầu (resection) ở hạ lưu ATM — kích hoạt CHK1 điều hòa G2/M.',
            },
            {
              highlightLabel: 'PARP1/2 & Phản ứng Viêm Mô lành',
              description:
                'PARP1/2 xúc tác tạo chuỗi nhánh poly(ADP-ribose) (PARylation) trên chromatin và protein sửa chữa, điều hòa hàng nghìn cơ chất liên quan cả sửa chữa DNA lẫn phản ứng viêm/chuyển hóa gây độc tính mô lành.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'CHUỖI TÍN HIỆU DDR: TỪ NHẬN DIỆN ĐẾN KHUẾCH ĐẠI γH2AX',
          inputNode: 'Tổn thương DNA (DSB / SSB / ssDNA)',
          branches: [
            {
              stepTitle: '1. Nhánh DSB: MRN → ATM & Ku70/80 → DNA-PKcs',
              detail: 'Phosphoryl hóa H2AX → γH2AX; MDC1 khuếch đại tín hiệu lan rộng hàng megabase.',
              subNote: 'Tạo ổ IRIF (γH2AX / 53BP1) trong vài phút',
            },
            {
              stepTitle: '2. Nhánh ssDNA / SSB: RPA → ATRIP/ATR & PARP1/2',
              detail: 'PARP tạo chuỗi PAR tuyển XRCC1; ATR phosphoryl hóa CHK1 kiểm soát G2/M.',
              subNote: 'ATR có thể kích hoạt hạ lưu sau khi ATM-MRN cắt gọt DSB',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Khuếch đại Tín hiệu Hậu dịch mã (PTMs)',
              status: 'positive',
              impact: 'Phosphoryl hóa, Ubiquityl hóa, SUMOyl hóa, Acetyl hóa, PARyl hóa mở khóa chromatin',
            },
            {
              outcomeName: 'Đột biến ATM / NBS1 (Hội chứng AT / NBS)',
              status: 'critical',
              impact: 'Mất phối hợp DDR → Nhạy cảm bức xạ cực độ trên lâm sàng',
            },
          ],
          footerFormulaOrNote: 'Số lượng foci γH2AX/53BP1 đạt đỉnh sau ~30 phút và giảm dần sau 4–24 giờ phản ánh động học sửa chữa DSB.',
        },
        comparisonCards: [
          {
            cardTitle: 'Ba Kinase Trung tâm của DDR (PIKKs)',
            themeColor: 'cyan',
            items: [
              {
                term: 'ATM (Recruited by MRN)',
                explanation:
                  'Nhạy với DSB; phosphoryl hóa H2AX, CHK2, p53 và hàng trăm protein; thiếu hụt gây hội chứng AT rất nhạy xạ.',
              },
              {
                term: 'DNA-PKcs (Recruited by Ku70/80) & ATR (ATRIP)',
                explanation:
                  'DNA-PKcs gắn đầu DSB phục vụ NHEJ. ATR cảm nhận ssDNA bọc RPA (chạc ba sao chép nghẽn hoặc đầu DSB đã cắt gọt), kích hoạt CHK1.',
              },
            ],
          },
          {
            cardTitle: 'Hội chứng Di truyền Nhạy xạ Kinh điển',
            themeColor: 'rose',
            items: [
              {
                term: 'Ataxia-Telangiectasia (Đột biến ATM)',
                explanation:
                  'Di truyền lặn nhiễm sắc thể thường; biểu hiện giãn mao mạch mắt-da, thất điều tiểu não, tăng nguy cơ ung thư và cực kỳ nhạy xạ.',
              },
              {
                term: 'Nijmegen Breakage Syndrome (Đột biến NBS1)',
                explanation:
                  'Mất tiểu đơn vị NBS1 của phức hợp cảm biến MRN, làm suy yếu nhận diện và sửa chữa DSB gây nhạy cảm bức xạ nặng.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Định lượng ổ foci γH2AX và 53BP1 (IRIF) ở mức từng tế bào đơn lẻ là công cụ sinh học phân tử chuẩn để đo mức độ cảm ứng DSB và tốc độ sửa chữa sau các liều xạ trị (ví dụ liều 2 Gy). Trong lâm sàng, bệnh nhân mang đột biến ATM hoặc NBS1 có chống chỉ định hoặc phải giảm liều xạ trị nghiêm ngặt để tránh độc tính mô lành chí tử.',
          keyEquations: [
            {
              name: 'Vòng khuếch đại Tín hiệu DSB quanh Điểm đứt',
              latex: '\\text{DSB} \\xrightarrow{\\text{MRN}} \\text{ATM}^* \\xrightarrow{\\text{H2AX}} \\gamma\\text{H2AX} \\xleftrightarrow{\\text{MDC1}} \\text{Chromatin Remodeling (Mb)}',
              variables:
                'MDC1 gắn trực tiếp với cả ATM hoạt hóa và γH2AX, khuếch đại tín hiệu phosphoryl hóa lan rộng hàng megabase hai bên điểm đứt DSB.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch02-02-01',
          questionText: 'Phức hợp cảm biến MRN nhận diện DSB gồm ba protein nào và đột biến thành phần nào gây hội chứng Nijmegen (NBS)?',
          options: [
            'MRE11, RAD50, NBS1 — đột biến NBS1 gây hội chứng Nijmegen',
            'Ku70, Ku80, DNA-PKcs — đột biến Ku70 gây hội chứng Nijmegen',
            'ATM, ATR, CHK1 — đột biến ATM gây hội chứng Nijmegen',
            'PARP1, XRCC1, LIG3 — đột biến PARP1 gây hội chứng Nijmegen',
          ],
          correctIndex: 0,
          explanation:
            'Phức hợp MRN gồm MRE11, RAD50 và NBS1. Đột biến gen mã hóa NBS1 gây ra hội chứng đứt gãy Nijmegen (NBS) với đặc trưng rất nhạy cảm bức xạ.',
        },
        {
          questionId: 'q-ch02-02-02',
          questionText: 'Protein nào đóng vai trò cầu nối (adaptor) gắn trực tiếp cả ATM lẫn γH2AX để khuếch đại tín hiệu γH2AX lan rộng hàng megabase quanh DSB?',
          options: ['PARG', 'MDC1', 'CDC25A', 'MDM2'],
          correctIndex: 1,
          explanation:
            'Mục 2.4 nêu rõ MDC1 hoạt động như một adaptor gắn trực tiếp với cả ATM và γH2AX, khuếch đại γH2AX theo cả hai hướng của điểm đứt.',
        },
        {
          questionId: 'q-ch02-02-03',
          questionText: 'Kinase nào được kích hoạt chủ yếu bởi vùng DNA sợi đơn (ssDNA) phủ RPA tại chạc ba sao chép bị nghẽn hoặc sau khi đầu DSB bị cắt gọt (resection)?',
          options: ['DNA-PKcs', 'ATR (qua ATRIP)', 'PARP1', 'CDK4'],
          correctIndex: 1,
          explanation:
            'Khác với ATM và DNA-PKcs nhận diện trực tiếp DSB, ATR (thông qua ATRIP) được hoạt hóa bởi ssDNA phủ RPA, đóng vai trò quan trọng ở S và điểm kiểm soát G2 muộn (qua CHK1).',
        },
      ],
    },
    {
      lessonId: 'ch02-bai03',
      order: 3,
      title: '2.5 – 2.6. Chết tế bào theo Chương trình (Apoptosis) & 4 Điểm kiểm soát Chu kỳ Tế bào',
      difficulty: 'Trung bình',
      estimatedMinutes: 5,
      recommendedWidgets: ['LQ_Survival_Curve'],
      customDiagramId: 'ch02_checkpoints',
      customTable: {
        title: 'Bảng 2.2 — Đặc điểm 4 Điểm kiểm soát Chu kỳ Tế bào do Bức xạ cảm ứng',
        headers: ['Vị trí Checkpoint', 'Protein Tín hiệu Chính', 'Áp dụng cho Tế bào bị chiếu ở', 'Đặc điểm Chức năng'],
        rows: [
          ['G1 (G1/S)', 'ATM, p53, p21', 'Pha G1', 'Ngăn tế bào đi vào pha S (phụ thuộc p53/p21; p21 ức chế G1 cyclin/CDK → Rb không phosphoryl hóa → giữ E2F bất hoạt)'],
          ['S (Intra-S)', 'ATM, CHK1/2, CDC25A/C, BRCA1,2', 'Pha S', 'Làm chậm tiến trình tổng hợp DNA trong pha S (qua tăng CDK2 dạng phosphoryl hóa bất hoạt)'],
          ['‘Early’ G2 (G2 sớm)', 'ATM, CHK1/2, CDC25A/C, BRCA1,2', 'Pha G2', 'Ngăn vào nguyên phân (ức chế cyclinB/CDK1); kích hoạt ở liều thấp (< 1 Gy); mất chốt này gây HRS liều thấp'],
          ['‘Late’ G2 (G2 muộn)', 'ATR, CHK1, CDC25A/C', 'Mọi pha (G1/S đến G2)', 'Ngăn vào nguyên phân nhiều giờ sau chiếu xạ; phụ thuộc liều mạnh; ĐỘC LẬP với ATM (qua trục ATR–CHK1)'],
        ],
        note: 'Mất checkpoint G1/S hoặc S làm tăng bất ổn định bộ gen nhưng thường KHÔNG làm tế bào nhạy xạ hơn ở liều đơn; ngược lại mất checkpoint G2 (Early & Late) làm tăng rõ rệt độ nhạy bức xạ.',
      },
      contentBlocks: {
        summarySection: {
          intro:
            'Hai nhánh thực thi quan trọng của DDR là Apoptosis (loại bỏ tế bào hư hại nặng qua trục ATM–p53) và 4 Điểm kiểm soát Chu kỳ Tế bào (Cell-cycle checkpoints) nhằm tạo thời gian sửa chữa hoặc ngăn phân chia khi DNA còn đứt gãy.',
          keyPoints: [
            {
              highlightLabel: 'Cơ chế Ổn định p53 & Apoptosis (Mục 2.5)',
              description:
                'Ở tế bào bình thường, MDM2 gắn và gắn ubiquitin khiến p53 bị phân hủy liên tục qua proteasome. Sau chiếu xạ, ATM phosphoryl hóa cả p53 và MDM2 làm phá vỡ liên kết này, giúp p53 tích lũy và hoạt hóa phiên mã các gen tiền apoptosis (BAX, PUMA) và gen ngừng chu kỳ (p21).',
            },
            {
              highlightLabel: 'G1/S Checkpoint (ATM → p53 → p21)',
              description:
                'p21 (CDKN1A) ức chế phức hợp cyclinD/CDK4 và cyclinE/CDK2, ngăn phosphoryl hóa Rb nên E2F bị giữ bất hoạt, chặn tế bào G1 tiến vào pha S. Nhiều tế bào ung thư mất chốt này do đột biến p53 hoặc Rb.',
            },
            {
              highlightLabel: 'S-phase, Early G2 & Late G2 Checkpoints',
              description:
                'CHK1/2 (hoạt hóa bởi ATR/ATM) phosphoryl hóa làm bất hoạt phosphatase CDC25A/C, khiến CDK2 (pha S) và cyclinB/CDK1 (pha G2/M) không được khử phosphoryl để kích hoạt. Khác với 3 chốt kia, Late G2 độc lập với ATM (đi qua trục ATR → CHK1 → CDC25A/C).',
            },
            {
              highlightLabel: 'Liên hệ Ung thư, HRS & Phân liều (Radiosensitivity)',
              description:
                'Đột biến p53/p21 mất chốt G1/S không làm thay đổi nhiều độ nhạy xạ liều đơn. Trái lại, thất bại kích hoạt Early G2 ở liều < 1 Gy gây hiện tượng siêu nhạy bức xạ liều thấp (HRS), và ức chế Late G2 (thuốc ức chế ATR) đang được thử nghiệm lâm sàng để tăng nhạy xạ tế bào u.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'TRỤC TÍN HIỆU APOPTOSIS (p53) & CHECKPOINT CHU KỲ TẾ BÀO',
          inputNode: 'DSB → Hoạt hóa ATM (và ATR ở G2 muộn / S)',
          branches: [
            {
              stepTitle: '1. Nhánh ATM → MDM2 / p53 (Pha G1)',
              detail: 'Ổn định p53 → Bật BAX/PUMA (Apoptosis sớm) hoặc p21 (ức chế cyclin/CDK → giữ Rb–E2F).',
              subNote: 'Thường bị mất ở tế bào ung thư do đột biến p53/Rb',
            },
            {
              stepTitle: '2. Nhánh ATM/ATR → CHK1/2 ⊣ CDC25A/C (S & G2)',
              detail: 'Bất hoạt CDC25A/C → Cyclin/CDK giữ dạng phosphoryl hóa bất hoạt → Chặn S hoặc G2/M.',
              subNote: 'Early G2 (ATM) nhạy < 1 Gy; Late G2 (ATR) kéo dài theo liều',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Apoptosis / Ngừng G1, S, G2',
              status: 'positive',
              impact: 'Bảo vệ toàn vẹn bộ gen hoặc loại bỏ tế bào đột biến nguy hiểm',
            },
            {
              outcomeName: 'Mất Early/Late G2 hoặc Tiến vào M khi còn DSB',
              status: 'critical',
              impact: 'Tăng nhạy xạ rõ rệt (HRS ở < 1 Gy; thảm họa nguyên phân)',
            },
          ],
          footerFormulaOrNote: 'Trong xạ trị phân liều nhiều lần, G1/S checkpoint vẫn ảnh hưởng gián tiếp đến tái phân bố (redistribution) pha chu kỳ giữa các phân liều.',
        },
        comparisonCards: [
          {
            cardTitle: 'So sánh Early G2 vs. Late G2 Checkpoint',
            themeColor: 'cyan',
            items: [
              {
                term: 'Early G2 (G2 sớm)',
                explanation:
                  'Phụ thuộc ATM–CHK2–CDC25A/C; áp dụng cho tế bào bị chiếu khi đang ở G2; kích hoạt ở liều thấp (< 1 Gy); mất chốt này gây tăng nhạy xạ liều thấp (HRS).',
              },
              {
                term: 'Late G2 (G2 muộn)',
                explanation:
                  'ĐỘC LẬP với ATM (trục ATR–CHK1–CDC25A/C); xảy ra nhiều giờ sau chiếu xạ ở tế bào đi từ G1/S tới G2; phụ thuộc mạnh vào liều xạ.',
              },
            ],
          },
          {
            cardTitle: 'Vai trò Checkpoint đối với Độ nhạy Xạ',
            themeColor: 'rose',
            items: [
              {
                term: 'G1/S & S Checkpoints (p53, p21, Rb)',
                explanation:
                  'Chủ yếu bảo vệ tính ổn định bộ gen; mất p53 hoặc p21 hầu như không làm tế bào nhạy xạ hơn với liều đơn, nhưng ảnh hưởng tái phân bố pha khi chiếu nhiều phân liều.',
              },
              {
                term: 'G2 Checkpoints (Bảo vệ Nguyên phân)',
                explanation:
                  'Quyết định trực tiếp sự sống còn sau chiếu xạ vì ngăn tế bào mang DSB bước vào nguyên phân; đích tiềm năng cho thuốc ức chế ATR.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Vì đa số tế bào ung thư đã mất checkpoint G1/S (do đột biến p53 hoặc Rb), chúng phụ thuộc sống còn vào checkpoint G2 muộn (trục ATR–CHK1) để kịp sửa DSB trước khi nguyên phân. Do đó, phối hợp thuốc ức chế ATR hoặc CHK1 với xạ trị có tính chọn lọc cao: tiêu diệt mạnh tế bào ung thư mà ít ảnh hưởng đến tế bào lành (vốn vẫn còn checkpoint G1/S nguyên vẹn).',
          keyEquations: [
            {
              name: 'Cơ chế Ngừng G1/S qua p53 – p21 – Rb/E2F',
              latex: '\\text{ATM} \\xrightarrow{\\text{P}} \\text{p53} \\uparrow \\implies \\text{p21} \\dashv \\text{CyclinD/E-CDK4/2} \\implies \\text{Rb-E2F (Bất hoạt)}',
              variables:
                'Khi p21 ức chế CDK, Rb không được phosphoryl hóa nên tiếp tục giữ chặt yếu tố phiên mã E2F, ngăn tế bào bước vào pha S.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch02-03-01',
          questionText: 'Điểm kiểm soát chu kỳ tế bào nào ĐỘC LẬP với protein ATM và được điều khiển bởi trục ATR → CHK1 → CDC25A/C?',
          options: [
            'G1/S checkpoint',
            'Early G2 checkpoint (G2 sớm)',
            'Late G2 checkpoint (G2 muộn)',
            'Cả G1/S và Early G2 đều độc lập với ATM',
          ],
          correctIndex: 2,
          explanation:
            'Theo Bảng 2.2 và mục 2.6, khác với G1, S và Early G2 (đều phụ thuộc ATM), Late G2 checkpoint hoàn toàn độc lập với ATM và hoạt động qua trục ATR → CHK1 → CDC25A/C.',
        },
        {
          questionId: 'q-ch02-03-02',
          questionText: 'Khi tế bào không kích hoạt được "Early" G2 checkpoint ở mức liều rất thấp (< 1 Gy), hiện tượng sinh học nào xảy ra?',
          options: [
            'Kháng xạ tuyệt đối',
            'Siêu nhạy bức xạ liều thấp (Low-dose hyper-radiosensitivity - HRS)',
            'Tăng tổng hợp DNA trong pha S',
            'Tăng biểu hiện p21 và ngừng ở G1',
          ],
          correctIndex: 1,
          explanation:
            'Mục 2.6 nêu rõ: các tế bào thất bại trong việc kích hoạt Early ATM-dependent G2 checkpoint ở liều rất thấp (< 1 Gy) sẽ biểu hiện siêu nhạy bức xạ liều thấp (HRS).',
        },
        {
          questionId: 'q-ch02-03-03',
          questionText: 'Trong đáp ứng Apoptosis sau chiếu xạ, vai trò của ATM đối với cặp protein p53 và MDM2 là gì?',
          options: [
            'Kích thích MDM2 gắn ubiquitin để phá hủy p53 nhanh hơn',
            'Phosphoryl hóa cả p53 và MDM2 làm tách rời chúng, giúp p53 ổn định và kích hoạt BAX, PUMA',
            'Ức chế phiên mã BAX và PUMA để giữ tế bào sống sót',
            'Phosphoryl hóa Rb để giải phóng E2F gây chết tế bào',
          ],
          correctIndex: 1,
          explanation:
            'Bình thường MDM2 gây phân hủy p53 qua proteasome. Sau tổn thương DNA, ATM phosphoryl hóa cả p53 và MDM2, làm mất ổn định phức hợp p53–MDM2, giúp p53 tích lũy và bật các gen tiền apoptosis (BAX, PUMA).',
        },
      ],
    },
    {
      lessonId: 'ch02-bai04',
      order: 4,
      title: '2.7a. Sửa chữa Tổn thương Bazơ (BER) & Đứt gãy Sợi đơn (SSBR)',
      difficulty: 'Trung bình',
      estimatedMinutes: 4,
      recommendedWidgets: ['LQ_Survival_Curve'],
      contentBlocks: {
        summarySection: {
          intro:
            'Tổn thương bazơ và đứt gãy sợi đơn (SSB) nhiều gấp tới 50 lần so với DSB sau chiếu xạ. Hai cơ chế BER và SSBR dùng chung nhiều enzyme trung gian để xử lý hiệu quả các tổn thương này.',
          keyPoints: [
            {
              highlightLabel: 'BER: Glycosylase → APE1 → Điểm đứt trung gian (Nick)',
              description:
                'Glycosylase đặc hiệu cắt bỏ bazơ hỏng tạo vị trí mất bazơ (abasic site). Endonuclease AP (APE1) cắt khung đường-phosphate tạo SSB (hoặc glycosylase hai chức năng có sẵn hoạt tính AP lyase tự cắt tạo nick).',
            },
            {
              highlightLabel: 'Hai nhánh hoàn tất: Short-patch vs. Long-patch',
              description:
                'Short-patch (thay 1 nucleotide): DNA polymerase β (POLβ) + khung đỡ XRCC1 + DNA ligase 3 (LIG3). Long-patch (thay tới 10 nucleotide): DNA polymerase δ/ε + PCNA + Flap endonuclease 1 (FEN1) cắt đầu thừa + ligase 1 (LIG1).',
            },
            {
              highlightLabel: 'Đặc thù của SSBR sau Bức xạ ("Dirty" Ends)',
              description:
                'Khác với SSB nội sinh, SSB do bức xạ thường có đầu tận cùng bị oxy hóa, thiếu nhóm phosphate 5\'/3\' chuẩn nên cần enzyme xử lý đầu (PNK, PNKP hoặc APE1) "làm sạch" trước khi nối. PARP1/2 tạo chuỗi PAR giúp tuyển XRCC1 và LIG3 rất nhanh.',
            },
            {
              highlightLabel: 'Ý nghĩa Lâm sàng: Phối hợp Thuốc ức chế PARP',
              description:
                'Khiếm khuyết BER/SSBR đơn thuần chỉ gây nhạy xạ nhẹ vì SSB không sửa được sẽ chuyển thành DSB khi sao chép và được HR sửa bù. Tuy nhiên, ức chế PARP ở khối u vốn đã khiếm khuyết HR (đột biến BRCA1/2) tạo hiệu quả tiêu diệt chọn lọc rất mạnh.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'CON ĐƯỜNG SỬA CHỮA BER & SSBR (SHORT-PATCH VS. LONG-PATCH)',
          inputNode: 'Bazơ oxy hóa (BER) / Đầu đứt "bẩn" do tia X (SSBR)',
          branches: [
            {
              stepTitle: '1. BER: Glycosylase → APE1 | SSBR: PARP → PNK/PNKP',
              detail: 'Loại bỏ bazơ hỏng hoặc làm sạch đầu oxy hóa để tạo điểm đứt trung gian sạch (common nick).',
              subNote: 'PARP1/2 tạo chuỗi PAR tuyển XRCC1; PARG phân giải PAR',
            },
            {
              stepTitle: '2. Tổng hợp Bù: Short-patch (1 nt) vs. Long-patch (2–10 nt)',
              detail: 'Short: POLβ + XRCC1 + LIG3 | Long: POLδ/ε + PCNA + FEN1 + LIG1.',
              subNote: 'Lựa chọn nhánh phụ thuộc loại tổn thương & pha chu kỳ',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Sửa chữa Thành công',
              status: 'positive',
              impact: 'Duy trì toàn vẹn chuỗi DNA; tổn thương BER/SSBR ít gây chết trực tiếp',
            },
            {
              outcomeName: 'Ức chế PARP ở U thiếu BRCA1/2 (HR-defective)',
              status: 'warning',
              impact: 'SSB tồn dư chuyển thành DSB khi sao chép → Tế bào u chết chọn lọc',
            },
          ],
          footerFormulaOrNote: 'Tên nhiều gen sửa chữa bắt nguồn từ nghiên cứu xạ trị: XRCC (X-ray repair cross complementing), RAD (radiation).',
        },
        comparisonCards: [
          {
            cardTitle: 'Short-Patch vs. Long-Patch BER/SSBR',
            themeColor: 'cyan',
            items: [
              {
                term: 'Short-Patch (Thay 1 nucleotide)',
                explanation:
                  'Sử dụng DNA polymerase β (POLβ), protein khung đỡ XRCC1 và nối mạch bằng DNA ligase 3 (LIG3).',
              },
              {
                term: 'Long-Patch (Thay 2–10 nucleotides)',
                explanation:
                  'Sử dụng polymerase sao chép POLδ/ε cùng PCNA, cắt đoạn thừa bằng Flap endonuclease 1 (FEN1) và nối bằng DNA ligase 1 (LIG1).',
              },
            ],
          },
          {
            cardTitle: 'Vì sao Khiếm khuyết SSBR ít Nhạy xạ Đơn thuần?',
            themeColor: 'emerald',
            items: [
              {
                term: 'Cơ chế Dự phòng (Backup Pathway)',
                explanation:
                  'SSB chưa sửa sẽ chuyển thành DSB khi gặp chạc ba sao chép và được hệ thống Tái tổ hợp Tương đồng (HR) cứu vãn.',
              },
              {
                term: 'Chiến lược Tổng hợp Gây chết (Synthetic Lethality)',
                explanation:
                  'Dùng thuốc ức chế PARP chặn SSBR trên nền khối u mất BRCA1/2 (mất HR) giúp tăng mạnh hiệu quả xạ trị đặc hiệu khối u.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Bức xạ ion hóa tạo ra các SSB có đầu tận cùng "bẩn" (bị oxy hóa hoặc mất nhóm phosphate) cần PNK/PNKP xử lý trước khi LIG3/LIG1 có thể nối lại. Hiện nay, phối hợp thuốc ức chế PARP (như olaparib) với xạ trị đang được thử nghiệm lâm sàng rộng rãi, đặc biệt ở các khối u khiếm khuyết con đường HR.',
          keyEquations: [
            {
              name: 'Tỷ lệ SSB/Bazơ so với DSB & Chuyển đổi Thứ phát',
              latex: '\\text{Base/SSB} \\approx 50 \\times \\text{DSB};\\quad \\text{Unrepaired SSB} \\xrightarrow{\\text{Replication Fork}} \\text{Secondary DSB}',
              variables:
                'SSB không sửa được có tính bất ổn định và chuyển hóa thành DSB thứ phát trong pha S, đòi hỏi hệ thống HR để sửa chữa.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch02-04-01',
          questionText: 'Bộ enzyme đặc trưng của nhánh sửa chữa Short-patch trong BER/SSBR là gì?',
          options: [
            'POLδ/ε, PCNA, FEN1 và LIG1',
            'POLβ, XRCC1 và LIG3',
            'Ku70/80, DNA-PKcs và LIG4',
            'BRCA2, RAD51 và BLM',
          ],
          correctIndex: 1,
          explanation:
            'Trong nhánh Short-patch (thay 1 nucleotide), tổn thương được thay thế bởi POLβ với sự hỗ trợ của XRCC1 và nối bởi LIG3. Nhánh Long-patch (2–10 nt) dùng POLδ/ε, PCNA, FEN1 và LIG1.',
        },
        {
          questionId: 'q-ch02-04-02',
          questionText: 'Tại sao SSB do bức xạ ion hóa tạo ra khó nối trực tiếp hơn SSB nội sinh bình thường?',
          options: [
            'Vì có đầu tận cùng bị oxy hóa và thiếu nhóm phosphate cần thiết cho ligase (cần PNK/PNKP xử lý)',
            'Vì SSB do bức xạ luôn xảy ra ở màng tế bào',
            'Vì PARP không thể nhận diện SSB do tia X',
            'Vì chỉ xảy ra ở pha G1',
          ],
          correctIndex: 0,
          explanation:
            'Mục 2.7 giải thích: SSB do bức xạ thường phức tạp hơn ("dirty break"), có nucleotide oxy hóa và thiếu nhóm phosphate liên kết ở đầu tận, nên cần PNK, PNKP hoặc APE1 xử lý đầu trước khi nối.',
        },
      ],
    },
    {
      lessonId: 'ch02-bai05',
      order: 5,
      title: '2.7b. Sửa chữa Đứt gãy Sợi kép (DSBR): NHEJ vs. Tái tổ hợp Tương đồng (HR)',
      difficulty: 'Nâng cao',
      estimatedMinutes: 5,
      recommendedWidgets: ['LQ_Survival_Curve'],
      customDiagramId: 'ch02_dsbr_nhej_hr',
      customTable: {
        title: 'Bảng So sánh Toàn diện các Con đường Sửa chữa DNA (Mục 2.7)',
        headers: ['Con đường', 'Tổn thương Đích', 'Pha Chu kỳ', 'Protein Chủ chốt', 'Ảnh hưởng Độ nhạy Xạ khi Khiếm khuyết'],
        rows: [
          ['NHEJ', 'DSB (chiếm ~90% ở G2, 100% ở G1)', 'Mọi pha (G1, S, G2)', 'Ku70/80, DNA-PKcs, ARTEMIS, PNK, XRCC4, LIG4, NHEJ1, 53BP1', 'Tăng nhạy xạ CỰC MẠNH; đường sống sót thẳng (α/β cao); kèm suy giảm miễn dịch (SCID)'],
          ['HR', 'DSB & Chạc ba sao chép nghẽn', 'Pha S muộn & G2', 'MRN, CtIP, EXO1/DNA2, RPA, BRCA1/2, RAD51, BLM/TOP3α', 'Tăng nhạy xạ mức trung bình (ở tế bào đang phân chia); kháng xạ cao hơn ở cuối S/G2'],
          ['FA / ICL', 'Liên kết chéo giữa 2 sợi (ICL)', 'Pha S', 'FANC-A..M, FANC-D2/I, BRCA2 (FANC-D1), RAD51 (FANC-O)', 'Rất nhạy tác nhân tạo crosslink & nhạy xạ trung bình; bệnh nhân FA dễ suy tủy/AML'],
          ['BER / SSBR', 'Bazơ oxy hóa & SSB', 'Mọi pha', 'Glycosylase, APE1, PARP1/2, XRCC1, POLβ, LIG3, FEN1, LIG1', 'Tăng nhạy xạ nhẹ (nhờ HR dự phòng); ức chế PARP hiệu quả cao trên u mất BRCA1/2'],
          ['MMR', 'Bắt cặp sai (Mismatch)', 'Pha S', 'Phức hợp nhận diện & cắt-tổng hợp lại cặp sai', 'Ít thay đổi nhạy xạ đơn thuần; nhưng nhạy IUdR & đáp ứng mạnh liệu pháp PD-1 (FDA 2017)'],
          ['NER', 'Tổn thương cồng kềnh (UV, Cisplatin)', 'Mọi pha', 'ERCC1, XPF, Polymerase lấp khoảng trống', 'Hầu như KHÔNG ảnh hưởng độ nhạy với bức xạ ion hóa'],
        ],
        note: 'Trong khoảng 10% DNA thuộc Dị nhiễm sắc (Heterochromatin) đóng gói chặt, sửa chữa DSB diễn ra chậm hơn và bắt buộc cần ATM phosphoryl hóa KAP1 và ARTEMIS.',
      },
      contentBlocks: {
        summarySection: {
          intro:
            'Sửa chữa đứt gãy sợi kép (DSBR) là yếu tố quyết định mạnh nhất đến độ nhạy bức xạ của tế bào, vận hành qua hai cơ chế chính: Nối đầu không tương đồng (NHEJ) và Tái tổ hợp tương đồng (HR).',
          keyPoints: [
            {
              highlightLabel: 'Điều phối Lựa chọn NHEJ vs. HR (CDK1, 53BP1–Shieldin vs. RAP80)',
              description:
                'Hoạt tính CDK1 ngăn tế bào cắt gọt đầu DSB ở G1. H2AX phosphoryl hóa thúc đẩy RNF8/RNF168 gắn mono-ubiquitin lên H2A, tuyển 53BP1 và phức hợp Shieldin chặn cắt gọt ssDNA để ép sửa chữa theo NHEJ ở G1.',
            },
            {
              highlightLabel: 'NHEJ: Nhanh, Mọi pha, Dễ sai sót (Error-prone)',
              description:
                'Ku70/Ku80 gắn đầu DSB và tuyển DNA-PKcs tạo cầu nối vật lý; PNK, ARTEMIS và polymerase xử lý đầu không khớp rồi DNA ligase 4 (LIG4) + XRCC4 + NHEJ1 nối lại. Thường gây mất/thêm đoạn nhỏ. NHEJ cũng tham gia tái tổ hợp V(D)J của kháng thể/TCR nên mất DNA-PKcs/LIG4 gây suy giảm miễn dịch nặng (chuột SCID).',
            },
            {
              highlightLabel: 'HR: Chính xác Tuyệt đối ở Pha S muộn & G2',
              description:
                'MRN + CtIP + EXO1/DNA2 cắt gọt tạo ssDNA, bọc RPA rồi BRCA2 nạp RAD51 tạo sợi nucleoprotein xâm lấn nhiễm sắc tử chị em nguyên vẹn làm khuôn mẫu. BLM/BLAP75/TOP3α (phức hợp RMI) và nuclease MUS81/SLX4/GEN1 tháo nút Holliday. HR giúp tế bào kháng xạ nhất ở cuối S và G2.',
            },
            {
              highlightLabel: 'Euchromatin (90%, Nhanh) vs. Heterochromatin (10%, Chậm)',
              description:
                '90% DNA ở Euchromatin lỏng lẻo được sửa nhanh bằng NHEJ. 10% DNA ở Heterochromatin đóng gói chặt cần tái cấu trúc chậm hơn, phụ thuộc ATM phosphoryl hóa KAP1 và ARTEMIS — giải thích phần lớn sự nhạy xạ nặng của bệnh nhân thiếu ATM.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'QUYẾT ĐỊNH CON ĐƯỜNG SỬA CHỮA DSB THEO PHA CHU KỲ & CHROMATIN',
          inputNode: 'Đứt gãy Sợi kép (DSB)',
          branches: [
            {
              stepTitle: '1. Pha G1 & ~90% DSB ở G2 / Euchromatin → NHEJ',
              detail: '53BP1/Shieldin chặn cắt gọt; Ku70/80 → DNA-PKcs → ARTEMIS/PNK → LIG4/XRCC4.',
              subNote: 'Chuẩn SCID thiếu DNA-PKcs → Đường sống sót thẳng (α/β cao)',
            },
            {
              stepTitle: '2. Pha S muộn & G2 (Có khuôn chị em) → HR (hoặc FA cho ICL)',
              detail: 'MRN + CtIP cắt gọt → RPA → BRCA2 nạp RAD51 xâm lấn khuôn → DNA Pol → Tháo Holliday.',
              subNote: 'Chính xác 100%, không gây đột biến',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Mất NHEJ (DNA-PKcs / LIG4)',
              status: 'critical',
              impact: 'Nhạy xạ cực độ, mất khả năng hồi phục khi chia phân liều (α/β cao)',
            },
            {
              outcomeName: 'MMR khiếm khuyết (Non-DSBR)',
              status: 'warning',
              impact: 'Ít đổi nhạy xạ trực tiếp nhưng tải đột biến cao → Nhạy liệu pháp miễn dịch PD-1 (FDA 2017)',
            },
          ],
          footerFormulaOrNote: 'Bệnh nhân mang đột biến dị hợp tử BRCA1/2 có mô lành bình thường (còn 1 alen lành) nên không tăng độc tính mô lành sau xạ trị.',
        },
        comparisonCards: [
          {
            cardTitle: 'Fanconi Anemia (FA) & BRCA1/2',
            themeColor: 'cyan',
            items: [
              {
                term: 'Con đường FA (FANC-A..M → D2/I)',
                explanation:
                  'Đặc hiệu sửa liên kết chéo hai sợi (ICL). Đột biến cả 2 alen gây suy tủy, dễ ung thư máu cấp AML và không dung nạp nhiều phác đồ hóa-xạ.',
              },
              {
                term: 'Người mang đột biến BRCA1/2 (FANC-D1)',
                explanation:
                  'Tăng nguy cơ ung thư vú/buồng trứng, nhưng mô lành còn alen bình thường nên thực tế lâm sàng không ghi nhận tăng tác dụng phụ sau xạ trị.',
              },
            ],
          },
          {
            cardTitle: 'Vai trò MMR & NER trong Ung thư học Xạ trị',
            themeColor: 'amber',
            items: [
              {
                term: 'MMR (Mismatch Repair)',
                explanation:
                  'Ít ảnh hưởng nhạy xạ đơn thuần, nhưng tế bào thiếu MMR nhạy với chất tương tự thymidine (IUdR) và mang tải đột biến cao nên đáp ứng rất tốt với thuốc ức chế PD-1.',
              },
              {
                term: 'NER (ERCC1, XPF)',
                explanation:
                  'Sửa tổn thương cồng kềnh (UV, cisplatin); khiếm khuyết NER nhìn chung hầu như không ảnh hưởng độ nhạy với tia X.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Khi mất các protein NHEJ thiết yếu (như DNA-PKcs hoặc LIG4), tế bào mất khả năng sửa chữa khi chia liều thành nhiều phân liều (lack of sparing by fractionation), khiến đường cong sống sót trở nên thẳng đứng (tỷ số α/β rất cao). Ngoài ra, sự khác biệt sửa chữa ở heterochromatin (cần ATM–KAP1–ARTEMIS) giải thích vì sao bệnh nhân đột biến ATM nhạy xạ cực nặng.',
          keyEquations: [
            {
              name: 'Ảnh hưởng của Khiếm khuyết NHEJ lên Đường cong Sống sót LQ',
              latex: '\\text{Defective NHEJ (LIG4 / DNA-PKcs)} \\implies \\alpha \\uparrow\\uparrow,\\; \\text{Sparing} \\downarrow \\implies \\frac{\\alpha}{\\beta} \\text{ rất cao}',
              variables:
                'Thiếu NHEJ làm mất vai của đường cong sống sót tế bào, khiến chia phân liều không còn bảo vệ được tế bào khỏi chết.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch02-05-01',
          questionText: 'Tại sao mất các protein thiết yếu của NHEJ (như DNA-PKcs hoặc LIG4) không chỉ gây nhạy xạ cực mạnh mà còn dẫn đến suy giảm miễn dịch nặng (SCID)?',
          options: [
            'Vì NHEJ cũng tham gia vào quá trình tái tổ hợp V(D)J tạo kháng thể và thụ thể tế bào T',
            'Vì DNA-PKcs tổng hợp trực tiếp hồng cầu ở tủy xương',
            'Vì NHEJ chỉ hoạt động trong pha S để sửa tổn thương UV',
            'Vì LIG4 là enzyme chính của con đường MMR',
          ],
          correctIndex: 0,
          explanation:
            'Mục 2.7 nêu rõ bộ máy NHEJ đồng thời thực hiện tái tổ hợp V(D)J của kháng thể và thụ thể tế bào T, nên chuột SCID thiếu DNA-PKcs hoặc bệnh nhân đột biến LIG4 đều bị suy giảm miễn dịch nặng kèm nhạy xạ.',
        },
        {
          questionId: 'q-ch02-05-02',
          questionText: 'Phức hợp protein nào được mono-ubiquitin hóa H2A tuyển đến điểm đứt DSB ở pha G1 để chặn quá trình cắt gọt đầu (resection), hướng sửa chữa theo NHEJ?',
          options: [
            'BRCA2 và RAD51',
            '53BP1 và phức hợp Shieldin',
            'ERCC1 và XPF',
            'POLδ và FEN1',
          ],
          correctIndex: 1,
          explanation:
            'RNF8 và RNF168 gắn mono-ubiquitin lên H2A, thu hút 53BP1 và phức hợp Shieldin để ngăn tạo ssDNA, qua đó ức chế HR và định hướng sửa chữa theo NHEJ trong pha G1.',
        },
        {
          questionId: 'q-ch02-05-03',
          questionText: 'Việc sửa chữa 10% DNA nằm trong vùng Dị nhiễm sắc (Heterochromatin) đóng gói chặt diễn ra chậm hơn và phụ thuộc vào cơ chế nào?',
          options: [
            'Chỉ dùng NER với ERCC1 và XPF',
            'Phụ thuộc hoạt hóa ATM bởi MRN, phosphoryl hóa KAP1 và endonuclease ARTEMIS',
            'Chỉ dùng POLβ mà không cần tái cấu trúc chromatin',
            'Hoàn toàn không cần ATM',
          ],
          correctIndex: 1,
          explanation:
            'Mục 2.7 nêu rõ: đối với 10% DNA trong heterochromatin, cần tái cấu trúc phụ thuộc ATM (được hoạt hóa bởi MRN) phosphoryl hóa KAP1 và endonuclease ARTEMIS.',
        },
      ],
    },
    {
      lessonId: 'ch02-bai06',
      order: 6,
      title: '2.8. Mở rộng DDR: Lão hóa Tiết Cytokine (SASP) & Trục Miễn dịch cGAS/STING',
      difficulty: 'Trung bình',
      estimatedMinutes: 4,
      recommendedWidgets: ['TCP_NTCP_Window'],
      customDiagramId: 'ch02_cgas_sting',
      contentBlocks: {
        summarySection: {
          intro:
            'Đáp ứng của tế bào với bức xạ không dừng lại ở sửa chữa DNA, checkpoint hay apoptosis trong vài giờ đầu, mà còn kéo dài nhiều ngày sau dưới dạng tiết hàng loạt cytokine điều biến vi môi trường khối u và mô lành.',
          keyPoints: [
            {
              highlightLabel: 'Đáp ứng Muộn SASP (Senescence-Associated Secretory Phenotype)',
              description:
                'Nhiều ngày sau tổn thương DNA, tế bào bước vào trạng thái lão hóa (senescence) và tiết ra hàng chục loại cytokine. SASP góp phần thúc đẩy phản ứng viêm ở mô lành sau xạ trị, làm nặng thêm độc tính mô lành.',
            },
            {
              highlightLabel: 'Vi nhân (Micronuclei) & DNA Bào tương',
              description:
                'Sau chiếu xạ, các đoạn DNA sửa sai hoặc thiếu tâm động (centromere) không thể phân ly đúng trong nguyên phân và bị đẩy ra khỏi nhân dưới dạng vi nhân (micronuclei) hoặc DNA tự do trong tế bào chất.',
            },
            {
              highlightLabel: 'Cảm biến Bào tương cGAS → STING → Type I Interferon',
              description:
                'Protein canh gác cGAS (vốn dùng để phát hiện DNA virus) nhận diện DNA bào tương/vi nhân và kích hoạt chuỗi tín hiệu qua STING, sản xuất Interferon type I và tín hiệu cận tiết (paracrine). Các thụ thể nhận diện mẫu khác như RIG-I và AIM2 cũng tham gia quá trình này.',
            },
            {
              highlightLabel: 'Cầu nối Xạ trị & Liệu pháp Miễn dịch',
              description:
                'Các cytokine tiết ra từ trục cGAS/STING kích hoạt tế bào miễn dịch trong vi môi trường u, quyết định hiệu ứng toàn thân (systemic/abscopal effects) khi phối hợp xạ trị với thuốc ức chế điểm kiểm miễn dịch (immune checkpoint blockade).',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'TỪ TỔN THƯƠNG DNA ĐẾN ĐÁP ỨNG MIỄN DỊCH & VIÊM MÔ LÀNH',
          inputNode: 'DNA Sửa sai / Đứt không có Tâm động → Nguyên phân',
          branches: [
            {
              stepTitle: '1. Hình thành Vi nhân (Micronuclei) → cGAS / STING',
              detail: 'cGAS nhận diện DNA bào tương → STING → Interferon Type I (+ RIG-I, AIM2).',
              subNote: 'Hoạt hóa tế bào miễn dịch chống khối u',
            },
            {
              stepTitle: '2. Kiểu hình Tiết Lão hóa (SASP — nhiều ngày sau)',
              detail: 'Tiết hàng loạt cytokine gây viêm tại vi môi trường u và mô lành.',
              subNote: 'Góp phần gây độc tính viêm ở mô lành',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Hiệp đồng Miễn dịch Chống U',
              status: 'positive',
              impact: 'Tăng hiệu quả toàn thân khi phối hợp xạ trị + ức chế điểm kiểm miễn dịch (PD-1/CTLA-4)',
            },
            {
              outcomeName: 'Viêm & Độc tính Mô lành',
              status: 'warning',
              impact: 'Cytokine SASP kích hoạt phản ứng viêm kéo dài tại cơ quan lành bị chiếu xạ',
            },
          ],
          footerFormulaOrNote: 'Trục cGAS/STING là nền tảng sinh học phân tử giải thích khả năng kích hoạt miễn dịch của xạ trị.',
        },
        comparisonCards: [
          {
            cardTitle: 'Hai Mặt của Tín hiệu Cytokine Sau Xạ trị',
            themeColor: 'cyan',
            items: [
              {
                term: 'Mặt có lợi (Miễn dịch Chống U)',
                explanation:
                  'cGAS/STING tạo Interferon type I thu hút và hoạt hóa tế bào miễn dịch, giúp phối hợp hiệu quả với thuốc ức chế điểm kiểm miễn dịch.',
              },
              {
                term: 'Mặt bất lợi (Độc tính Mô lành)',
                explanation:
                  'SASP tiết cytokine kéo dài thúc đẩy quá trình viêm mạn tính ở mô lành, góp phần gây biến chứng sau xạ trị.',
              },
            ],
          },
          {
            cardTitle: 'Cảm biến Bào tương Tham gia Đáp ứng',
            themeColor: 'emerald',
            items: [
              {
                term: 'cGAS – STING',
                explanation:
                  'Nhận diện DNA vi nhân/DNA tự do trong bào tương, kích hoạt sản xuất Type I Interferon.',
              },
              {
                term: 'RIG-I & AIM2',
                explanation:
                  'Các thụ thể nhận diện mẫu (PRRs) bổ sung cùng tham gia điều biến đáp ứng viêm và miễn dịch sau chiếu xạ.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Hiểu biết về trục cGAS/STING và vi nhân giải thích vì sao tế bào cần đi qua nguyên phân sau chiếu xạ thì DNA đứt gãy mới thoát ra bào tương để kích hoạt miễn dịch, đồng thời mở ra hướng kết hợp xạ trị phân liều cao (SBRT) với liệu pháp miễn dịch (anti-PD-1 / anti-CTLA-4) để tạo đáp ứng toàn thân.',
          keyEquations: [
            {
              name: 'Trục Hoạt hóa Miễn dịch từ Vi nhân',
              latex: '\\text{Unrepaired DSB} \\xrightarrow{\\text{Mitosis}} \\text{Micronuclei} \\xrightarrow{\\text{cGAS}} \\text{STING} \\implies \\text{IFN-I} \\uparrow',
              variables:
                'IFN-I: Interferon type I kích hoạt tế bào trình diện kháng nguyên và tế bào T gây độc chống khối u.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch02-06-01',
          questionText: 'Cảm biến bào tương nguyên mẫu nào nhận diện DNA thoát ra tế bào chất dưới dạng vi nhân (micronuclei) sau xạ trị để kích hoạt sản xuất Interferon type I?',
          options: ['Ku70/Ku80', 'cGAS (qua STING)', 'FEN1', 'CDC25A'],
          correctIndex: 1,
          explanation:
            'Mục 2.8 nêu rõ cGAS là cảm biến canh gác nguyên mẫu nhận diện DNA bào tương/vi nhân và truyền tín hiệu qua STING để tạo Interferon type I.',
        },
        {
          questionId: 'q-ch02-06-02',
          questionText: 'Hiện tượng tế bào tiết ra hàng chục cytokine nhiều ngày sau chiếu xạ trùng với thời điểm lão hóa tế bào được gọi là gì?',
          options: [
            'IRIF (Ionizing radiation-induced foci)',
            'SASP (Senescence-associated secretory phenotype)',
            'HRS (Hyper-radiosensitivity)',
            'V(D)J recombination',
          ],
          correctIndex: 1,
          explanation:
            'SASP (kiểu hình tiết liên quan đến lão hóa) xảy ra nhiều ngày sau tổn thương DNA và đóng vai trò quan trọng trong phản ứng viêm gây độc tính mô lành sau xạ trị.',
        },
      ],
    },
    {
      lessonId: 'ch02-bai07',
      order: 7,
      title: '2.9. Chất lượng Bức xạ, Loại Tế bào & Bối cảnh Vi môi trường (Thiếu oxy)',
      difficulty: 'Nâng cao',
      estimatedMinutes: 4,
      recommendedWidgets: ['LET_RBE_OER', 'LQ_Survival_Curve'],
      contentBlocks: {
        summarySection: {
          intro:
            'Hiệu quả sinh học của tổn thương DNA phụ thuộc chặt chẽ vào chất lượng chùm bức xạ (mật độ cụm tổn thương), bản chất loại tế bào (tế bào gốc vs. biệt hóa, tế bào u vs. mô lành) và bối cảnh vi môi trường như nồng độ oxy.',
          keyPoints: [
            {
              highlightLabel: 'Tổn thương Cụm (Clustered Damage) & Chất lượng Bức xạ',
              description:
                'Khi tổn thương bazơ nằm đối diện một SSB do bức xạ, vết cắt tạm thời tạo ra trong quá trình BER có thể biến thành một DSB thực thụ. Các loại bức xạ LET cao tạo nhiều tổn thương cụm hơn nên có hiệu quả sinh học cao hơn.',
            },
            {
              highlightLabel: 'Tế bào Gốc vs. Tế bào Biệt hóa & Tế bào Nghỉ G0',
              description:
                'Tế bào gốc (của cả u và mô lành) có năng lực sửa chữa bằng HR cao hơn tế bào biệt hóa để tránh tích lũy đột biến. Ngược lại, đa số tế bào mô lành không tăng sinh (nằm ở pha G0) chỉ có thể dựa vào NHEJ để sửa DSB.',
            },
            {
              highlightLabel: 'Tổn thương DDR ở Tế bào Ung thư & Nguy cơ Sinh ung thư',
              description:
                'Bất ổn định bộ gen do khiếm khuyết DDR là đặc tính nền tảng thúc đẩy hình thành ung thư, tạo cơ hội nhắm đích đặc hiệu tế bào u. Mặt khác, tế bào lành sửa sai DNA có thể tích lũy đột biến/rối loạn nhiễm sắc thể dẫn tới ung thư thứ phát (quan sát trên người sống sót bom nguyên tử và nhân viên bức xạ).',
            },
            {
              highlightLabel: 'Ảnh hưởng của Thiếu oxy (Hypoxia) lên Tổn thương & DDR',
              description:
                'Trong điều kiện thiếu oxy, số lượng liên kết chéo DNA (crosslinks) tăng lên (đòi hỏi FA và HR), đồng thời thiếu oxy mạn làm giảm tổng hợp các protein HR khiến năng lực sửa chữa bị suy giảm nhẹ.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'CÁC YẾU TỐ ĐIỀU BIẾN LỰA CHỌN SỬA CHỮA & ĐÁP ỨNG DDR',
          inputNode: 'Bối cảnh Chiếu xạ Lâm sàng',
          branches: [
            {
              stepTitle: '1. Yếu tố Vật lý & Loại Tế bào',
              detail: 'Bức xạ tạo nhiều cụm tổn thương → DSB phức hợp; Tế bào gốc ưu thế HR; Mô lành G0 dùng NHEJ.',
              subNote: 'Tế bào u thường khiếm khuyết DDR → Cơ hội nhắm đích chọn lọc',
            },
            {
              stepTitle: '2. Vi môi trường Thiếu oxy (Hypoxia)',
              detail: 'Tăng tạo liên kết chéo DNA (cần FA/HR) nhưng lại làm giảm mức protein HR.',
              subNote: 'Làm thay đổi thành phần tổn thương và năng lực sửa chữa',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Sửa sai DNA ở Tế bào Lành',
              status: 'warning',
              impact: 'Tích lũy đột biến & sai lệch nhiễm sắc thể → Tăng nguy cơ ung thư thứ phát theo liều',
            },
            {
              outcomeName: 'DDR là Yếu tố Quyết định Mạnh nhất',
              status: 'positive',
              impact: 'Kiểu hình cực nhạy xạ của bệnh nhân ATM, NBS, FA khẳng định DDR chi phối đáp ứng mô',
            },
          ],
          footerFormulaOrNote: '7 Điểm cốt lõi Chương 2: DNA là đích chính; DDR (Sensors–Transducers–Effectors); DSB phức hợp nguy hiểm nhất; NHEJ & HR; Viêm cGAS/STING.',
        },
        comparisonCards: [
          {
            cardTitle: 'Năng lực Sửa chữa theo Trạng thái Tế bào',
            themeColor: 'cyan',
            items: [
              {
                term: 'Tế bào Gốc (Stem Cells)',
                explanation:
                  'Có khả năng sử dụng Tái tổ hợp tương đồng (HR) cao hơn tế bào biệt hóa nhằm bảo vệ tính chính xác bộ gen, tránh đột biến.',
              },
              {
                term: 'Mô lành Không tăng sinh (Pha G0)',
                explanation:
                  'Vì không có nhiễm sắc tử chị em và không bước vào pha S/G2, tế bào mô lành ở G0 phải phụ thuộc vào NHEJ để sửa DSB.',
              },
            ],
          },
          {
            cardTitle: 'Tác động Kép của Thiếu oxy (Hypoxia)',
            themeColor: 'rose',
            items: [
              {
                term: 'Thay đổi Thành phần Tổn thương',
                explanation:
                  'Chiếu xạ trong môi trường thiếu oxy tạo ra nhiều liên kết chéo (crosslinks) hơn, đòi hỏi con đường FA và HR để xử lý.',
              },
              {
                term: 'Suy giảm Protein Sửa chữa',
                explanation:
                  'Thiếu oxy mạn tính làm giảm biểu hiện các protein thuộc con đường HR, dẫn đến suy giảm nhẹ năng lực sửa chữa DSB.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Kết luận quan trọng nhất của Chương 2 là: dù có rất nhiều con đường phân tử ảnh hưởng trực tiếp hay gián tiếp đến đáp ứng bức xạ, kiểu hình cực kỳ nhạy xạ của các bệnh nhân đột biến ATM, NBS hay FA chứng minh rằng Đáp ứng Tổn thương DNA (DDR) là yếu tố quyết định mạnh nhất đến đáp ứng bức xạ ở mức tế bào và mô.',
          keyEquations: [
            {
              name: 'Chuyển hóa Tổn thương Cụm Đối xứng thành DSB',
              latex: '\\text{Base Damage (Strand 1)} + \\text{SSB (Strand 2)} \\xrightarrow{\\text{BER Nick}} \\text{Complex DSB}',
              variables:
                'Khi vết cắt tạm thời do glycosylase/APE1 của BER nằm đối diện một SSB bức xạ trên sợi kia, tế bào phát sinh thêm DSB phức hợp cực kỳ độc hại.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch02-07-01',
          questionText: 'Các tế bào mô lành bình thường không tăng sinh (đang nghỉ ở pha G0) phải dựa vào cơ chế nào để sửa chữa DSB?',
          options: [
            'Chỉ dùng Tái tổ hợp tương đồng (HR)',
            'Nối đầu không tương đồng (NHEJ)',
            'Chỉ dùng Sửa chữa bắt cặp sai (MMR)',
            'Chỉ dùng Cắt bỏ nucleotide (NER)',
          ],
          correctIndex: 1,
          explanation:
            'Vì HR chỉ hoạt động ở pha S muộn và G2 khi có nhiễm sắc tử chị em, các tế bào mô lành nghỉ ở pha G0 bắt buộc phải dựa vào NHEJ để sửa DSB.',
        },
        {
          questionId: 'q-ch02-07-02',
          questionText: 'Trong điều kiện thiếu oxy (hypoxia), tổn thương DNA và hoạt động sửa chữa thay đổi như thế nào?',
          options: [
            'Giảm hoàn toàn liên kết chéo và tăng mạnh protein HR',
            'Tăng số lượng liên kết chéo (cần FA/HR) đồng thời thiếu oxy làm giảm mức protein HR',
            'Chỉ tạo ra tổn thương bazơ đơn lẻ dễ sửa',
            'Làm mất hoàn toàn hoạt động của NHEJ ở pha G1',
          ],
          correctIndex: 1,
          explanation:
            'Mục 2.9 nêu rõ: chiếu xạ dưới điều kiện thiếu oxy tạo nhiều liên kết chéo (crosslinks) hơn đòi hỏi FA/HR, trong khi thiếu oxy lại làm giảm mức protein HR và suy giảm nhẹ năng lực sửa chữa.',
        },
      ],
    },
  ],
};
