import type { ChapterCurriculumData } from './chapter01Lessons';

export const CHAPTER_03_DATA: ChapterCurriculumData = {
  chapterMeta: {
    chapterNumber: 3,
    chapterTitle: 'Chết tế bào sau Chiếu xạ: Cơ chế, Thời điểm và Nguyên nhân',
    sourceReference:
      'Basic Clinical Radiobiology (6th Edition), Bradly G. Wouters — Chapter 3 (Cell Death After Irradiation: How, when and why cells die)',
  },
  lessons: [
    {
      lessonId: 'ch03-bai01',
      order: 1,
      title: '3.1. Định nghĩa Chết tế bào trong Sinh học Phóng xạ (Reproductive Cell Death)',
      difficulty: 'Cơ bản',
      estimatedMinutes: 4,
      recommendedWidgets: ['LQ_Survival_Curve'],
      contentBlocks: {
        summarySection: {
          intro:
            'Thành công của xạ trị ung thư bắt nguồn từ khả năng tiêu diệt từng tế bào khối u riêng lẻ. Tuy nhiên, việc định lượng trực tiếp tế bào chết ngay sau chiếu xạ rất khó khăn vì tế bào chết ở những thời điểm khác nhau, thường sau 1–2 chu kỳ phân bào.',
          keyPoints: [
            {
              highlightLabel: 'Sống sót Tạo dòng (Clonogenic Survival)',
              description:
                'Là khả năng một tế bào tiếp tục tăng sinh vô hạn định sau khi bị chiếu xạ (trong nuôi cấy mô thường quy ước tạo thành khuẩn lạc ≥ 50 tế bào). Bất kỳ tế bào u nào còn giữ năng lực tăng sinh đều có thể gây thất bại kiểm soát tại chỗ.',
            },
            {
              highlightLabel: 'Định nghĩa Chết Sinh sản (Reproductive Cell Death)',
              description:
                'Trong sinh học phóng xạ, chết tế bào được đồng nhất với bất kỳ quá trình nào dẫn đến MẤT VĨNH VIỄN khả năng tạo dòng (clonogenic capacity) — đây là tiêu chuẩn rộng và bền vững nhất cho các mô tăng sinh (khối u và phần lớn mô lành liên quan xạ trị).',
            },
            {
              highlightLabel: 'Ngoại lệ ở Mô Biệt hóa Tận cùng (Không tăng sinh)',
              description:
                'Định nghĩa chết sinh sản không có ý nghĩa khi áp dụng cho các tế bào không phân chia như tế bào thần kinh hay tế bào cơ; với các mô này cần xét đến các dạng chết phá hủy trực tiếp tế bào hoặc sự suy giảm chức năng của mô.',
            },
            {
              highlightLabel: 'Vai trò quyết định của DDR',
              description:
                'Hệ thống Đáp ứng Tổn thương DNA (DDR) không chỉ quyết định độ nhạy chết tế bào mà còn quyết định kiểu chết và thời điểm chết, vốn rất khác nhau giữa các loại mô lành và khối u.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'TIÊU CHUẨN ĐÁNH GIÁ CHẾT TẾ BÀO TRONG XẠ TRỊ',
          inputNode: 'Tế bào sau Chiếu xạ',
          branches: [
            {
              stepTitle: '1. Mô Tăng sinh (Khối u, Tủy xương, Niêm mạc)',
              detail: 'Áp dụng tiêu chuẩn Mất khả năng Tạo dòng (Reproductive Cell Death).',
              subNote: 'Đo bằng Clonogenic Survival Assay (khuẩn lạc ≥ 50 tế bào)',
            },
            {
              stepTitle: '2. Mô Không tăng sinh (Thần kinh, Cơ)',
              detail: 'Đánh giá sự phá hủy tế bào thực thể hoặc rối loạn chức năng mô/cơ quan.',
              subNote: 'Không dùng định nghĩa mất tạo dòng',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Mất vĩnh viễn Khả năng Tạo dòng',
              status: 'positive',
              impact: 'Đạt mục tiêu tiêu diệt tế bào gốc ung thư (dù tế bào chưa tan rã ngay)',
            },
            {
              outcomeName: 'Còn sót ≥ 1 Tế bào Tạo dòng',
              status: 'critical',
              impact: 'Có thể tăng sinh trở lại gây tái phát khối u tại chỗ',
            },
          ],
          footerFormulaOrNote: 'Một tế bào vẫn còn sống về mặt chuyển hóa (ví dụ tế bào lão hóa) vẫn được xem là "đã chết" theo nghĩa sinh học phóng xạ nếu mất vĩnh viễn khả năng phân chia.',
        },
        comparisonCards: [
          {
            cardTitle: 'Chết Sinh sản vs. Chết Thực thể',
            themeColor: 'cyan',
            items: [
              {
                term: 'Reproductive Cell Death (Chết Sinh sản)',
                explanation:
                  'Mất vĩnh viễn năng lực phân chia vô hạn định (bao gồm cả apoptosis, hoại tử, lão hóa vĩnh viễn, thảm họa nguyên phân).',
              },
              {
                term: 'Sống sót Tạo dòng (Clonogenic Survivor)',
                explanation:
                  'Tế bào giữ được khả năng sinh sản tạo thành một dòng tế bào mới (khuẩn lạc ≥ 50 tế bào trong nuôi cấy).',
              },
            ],
          },
          {
            cardTitle: 'Áp dụng theo Đặc tính Mô',
            themeColor: 'emerald',
            items: [
              {
                term: 'Khối u & Mô lành Thay mới nhanh',
                explanation:
                  'Định nghĩa mất tạo dòng là thước đo chuẩn xác nhất để dự báo kiểm soát u và phản ứng mô.',
              },
              {
                term: 'Tế bào Thần kinh & Cơ (Biệt hóa tận cùng)',
                explanation:
                  'Không phân chia nên phải đánh giá trực tiếp sự hủy hoại tế bào và biến đổi chức năng cơ quan.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Trong nghiên cứu và thực hành xạ trị, việc đếm số tế bào chết tại một thời điểm cố định (ví dụ 24 giờ sau chiếu xạ) thường gây sai lệch lớn vì phần lớn tế bào u chết muộn sau nhiều lần phân chia. Do đó, Clonogenic Survival Assay vẫn là tiêu chuẩn vàng để đánh giá hiệu quả diệt u.',
          keyEquations: [
            {
              name: 'Điều kiện Kiểm soát Khối u tại chỗ (TCP)',
              latex: '\\text{Local Control} \\iff N_{\\text{clonogenic survivors}} = 0',
              variables:
                'Mọi tế bào giữ được khả năng tạo dòng đều có tiềm năng gây tái phát khối u sau điều trị.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch03-01-01',
          questionText: 'Trong sinh học phóng xạ đối với các mô tăng sinh và khối u, "chết tế bào" (reproductive cell death) được định nghĩa chuẩn là gì?',
          options: [
            'Tế bào phải tan rã hoàn toàn trong vòng 6 giờ sau chiếu xạ',
            'Bất kỳ quá trình nào dẫn đến mất vĩnh viễn khả năng tạo dòng tăng sinh (clonogenic capacity)',
            'Tế bào ngừng tổng hợp ATP ngay lập tức',
            'Chỉ tính các tế bào chết bằng con đường apoptosis phụ thuộc caspase',
          ],
          correctIndex: 1,
          explanation:
            'Mục 3.1 định nghĩa chết tế bào trong sinh học phóng xạ là bất kỳ quá trình nào dẫn đến mất vĩnh viễn năng lực tạo dòng (reproductive cell death), bao gồm cả tế bào còn sống chuyển hóa nhưng không thể phân chia nữa.',
        },
        {
          questionId: 'q-ch03-01-02',
          questionText: 'Định nghĩa "mất khả năng tạo dòng" KHÔNG phù hợp khi áp dụng cho loại tế bào nào sau đây?',
          options: [
            'Tế bào biểu mô niêm mạc ruột',
            'Tế bào ung thư biểu mô vảy đầu cổ',
            'Tế bào biệt hóa tận cùng không tăng sinh như tế bào thần kinh và tế bào cơ',
            'Tế bào tiền thân tạo máu trong tủy xương',
          ],
          correctIndex: 2,
          explanation:
            'Tế bào thần kinh và tế bào cơ đã biệt hóa tận cùng và không phân chia; với chúng cần đánh giá các dạng chết phá hủy tế bào trực tiếp hoặc sự suy giảm chức năng.',
        },
      ],
    },
    {
      lessonId: 'ch03-bai02',
      order: 2,
      title: '3.2a. Apoptosis: Con đường Ngoại sinh vs. Nội sinh & Bảng 3.1 Phân biệt các Kiểu Chết',
      difficulty: 'Trung bình',
      estimatedMinutes: 5,
      recommendedWidgets: ['LQ_Survival_Curve'],
      customTable: {
        title: 'Bảng 3.1 — Đặc điểm Hình thái, Sinh hóa & Phương pháp Phát hiện các Kiểu Chết tế bào',
        headers: ['Kiểu Chết tế bào', 'Biến đổi Nhân', 'Màng tế bào', 'Tế bào chất', 'Đặc điểm Sinh hóa', 'Phương pháp Phát hiện'],
        rows: [
          ['Apoptosis', 'Cô đặc chất nhiễm sắc; phân mảnh nhân; DNA laddering', 'Phồng rộp (Blebbing)', 'Phân mảnh tạo thể vùi apoptotic (apoptotic bodies)', 'Phụ thuộc Caspase (Caspase-dependent)', 'KHV điện tử; TUNEL; Annexin V; đo hoạt tính Caspase; subG1/G0; điện thế màng ty thể'],
          ['Autophagy-dependent cell death', 'Cô đặc một phần; KHÔNG có DNA laddering', 'Blebbing', 'Tăng mạnh số lượng túi tự thực (autophagic vesicles)', 'Độc lập Caspase; tăng hoạt tính lysosome', 'KHV điện tử; đo thoái giáng protein; dấu ấn chuyển vị lên màng tự thực'],
          ['Necrosis / Necroptosis', 'Vón cục & phân hủy ngẫu nhiên DNA nhân', 'Phù nề; Vỡ màng (Rupture)', 'Tăng không bào hóa; thoái hóa bào quan; sưng ty thể', '— (Necroptosis: RIPK3, suy kiệt NAD/ATP)', 'KHV điện tử; nhuộm nhân (thường âm tính); phát hiện viêm & tổn thương mô lân cận'],
          ['Senescence (Lão hóa)', 'Cấu trúc dị nhiễm sắc đặc trưng (SAHF)', '—', 'Tế bào dẹt rộng và tăng độ hạt (granularity)', 'Hoạt tính enzyme SA-β-gal', 'KHV điện tử; nhuộm SA-β-gal; thử nghiệm ngừng tăng trưởng'],
          ['Mitotic catastrophe', 'Nhiều vi nhân (micronuclei); phân mảnh nhân; NST hai tâm', '—', '—', 'Độc lập Caspase (giai đoạn đầu); hoạt hóa bất thường CDK1/cyclin B', 'KHV điện tử; dấu ấn nguyên phân (MPM2); nhuộm TUNEL'],
        ],
        note: 'Chuyển thể từ Bảng 3.1 (Okada & Mak 2004). Cần phân biệt rõ hình thái Apoptosis (có màng bọc gọn, thực bào dọn sạch, không gây viêm) với Necrosis (vỡ màng, rò rỉ enzyme gây viêm mô xung quanh).',
      },
      contentBlocks: {
        summarySection: {
          intro:
            'Apoptosis là dạng chết tế bào theo chương trình được nghiên cứu kỹ nhất, đặc trưng bởi sự phá hủy nhanh chóng, gọn gàng tế bào thành các thể apoptotic có màng bọc và được đại thực bào dọn sạch mà không gây viêm.',
          keyPoints: [
            {
              highlightLabel: 'Bộ máy Cảm biến & Thực thi (Caspases & IAP)',
              description:
                'Caspase ban đầu ở dạng tiền enzyme bất hoạt (procaspase) và bị kiềm chế bởi họ protein ức chế apoptosis (IAP). Khi caspase cảm biến (caspase 8 hoặc 9) được hoạt hóa, chúng kích hoạt các caspase thực thi chung (như caspase 3) để cắt hàng loạt protein tế bào.',
            },
            {
              highlightLabel: 'Con đường Ngoại sinh (Extrinsic — Caspase 8)',
              description:
                'Kích hoạt khi phối tử ngoại bào (TNF, TRAIL, FAS ligand) gắn vào thụ thể chết trên màng tế bào (TNF-R, TRAIL-R, FAS). Bức xạ KHÔNG kích hoạt đáng kể con đường này, nhưng đây là đích tiềm năng để phối hợp thuốc mới với xạ trị.',
            },
            {
              highlightLabel: 'Con đường Nội sinh (Intrinsic — Caspase 9 & Ty thể)',
              description:
                'Quyết định bởi cán cân giữa protein chống chết (như BCL2) và tiền chết (như BAX, PUMA) tại ty thể. Sau chiếu xạ, p53 tăng biểu hiện BAX/PUMA làm giải phóng cytochrome C ra bào tương, tạo phức hợp apoptosome hoạt hóa caspase 9.',
            },
            {
              highlightLabel: 'Tính Phụ thuộc Bối cảnh Mô (Fibroblast vs. Lymphocyte)',
              description:
                'Dù p53 và BAX đều được bật ở hầu hết mọi tế bào sau chiếu xạ, nguyên bào sợi (fibroblast) hầu như không chết kiểu apoptosis (do tỷ lệ BCL2/IAP cao, BAX không đủ giải phóng cytochrome C), trong khi tế bào lympho và tuyến ức (thymocyte) lại chết rất nhanh qua apoptosis.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'HAI CON ĐƯỜNG APOPTOSIS: NGOẠI SINH VS. NỘI SINH',
          inputNode: 'Tín hiệu Khởi phát Apoptosis',
          branches: [
            {
              stepTitle: '1. Ngoại sinh (Caspase 8) — Ít kích hoạt bởi Xạ trị',
              detail: 'Phối tử TNF / TRAIL / FASL gắn thụ thể màng → Hoạt hóa Caspase 8.',
              subNote: 'Hướng phối hợp thuốc kích hoạt thụ thể chết + Xạ trị',
            },
            {
              stepTitle: '2. Nội sinh (Caspase 9) — Con đường Chính của Bức xạ',
              detail: 'DDR → p53 → BAX/PUMA thắng BCL2 → Giải phóng Cytochrome C → Apoptosome → Caspase 9.',
              subNote: 'Bị kìm hãm bởi họ IAP và BCL2 ở nhiều mô/khối u',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Hoạt hóa Caspase Thực thi (Caspase 3)',
              status: 'critical',
              impact: 'Cắt DNA (laddering), phồng màng (blebbing), tạo thể apoptotic cho thực bào dọn',
            },
            {
              outcomeName: 'Mất p53 hoặc Tăng BCL2 ở Khối u',
              status: 'warning',
              impact: 'Dấu ấn đặc trưng của ung thư (hallmark of cancer) làm giảm nhạy cảm apoptosis',
            },
          ],
          footerFormulaOrNote: 'Sự khác biệt cân bằng BCL2/BAX và IAP giải thích tại sao chỉ một số loại mô nhất định chết bằng apoptosis sau chiếu xạ.',
        },
        comparisonCards: [
          {
            cardTitle: 'Ngoại sinh vs. Nội sinh trong Apoptosis',
            themeColor: 'cyan',
            items: [
              {
                term: 'Con đường Ngoại sinh (Caspase 8)',
                explanation:
                  'Qua thụ thể màng (TNF, TRAIL, FAS); hầu như không do bức xạ kích hoạt trực tiếp nhưng là đích phối hợp thuốc điều trị.',
              },
              {
                term: 'Con đường Nội sinh (Caspase 9)',
                explanation:
                  'Qua ty thể (cytochrome C → apoptosome); được bức xạ kích hoạt thông qua p53 → BAX/PUMA.',
              },
            ],
          },
          {
            cardTitle: 'Đáp ứng Apoptosis Khác nhau theo Mô',
            themeColor: 'rose',
            items: [
              {
                term: 'Nguyên bào sợi (Fibroblasts)',
                explanation:
                  'Có bật p53 và BAX nhưng không giải phóng cytochrome C (nhiều BCL2/IAP) → hầu như không chết kiểu apoptosis.',
              },
              {
                term: 'Tế bào Lympho & Tuyến ức (Thymocytes)',
                explanation:
                  'Cảm ứng BAX đủ để giải phóng cytochrome C ồ ạt → chết rất nhanh bằng apoptosis sau chiếu xạ.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Mất nhạy cảm với apoptosis (ví dụ qua đột biến mất chức năng p53 hoặc tăng biểu hiện BCL2) là một dấu ấn kinh điển của tế bào ung thư. Tuy nhiên, không thể đồng nhất mức độ apoptosis với độ nhạy xạ tổng thể của khối u, vì tế bào u mất apoptosis vẫn có thể chết qua thảm họa nguyên phân ở các chu kỳ sau.',
          keyEquations: [
            {
              name: 'Cán cân Ty thể điều khiển Caspase 9',
              latex: '\\text{p53}^* \\rightarrow \\text{BAX/PUMA} > \\text{BCL2} \\implies \\text{Cytochrome C} \\rightarrow \\text{Apoptosome} \\rightarrow \\text{Caspase 9} \\rightarrow \\text{Caspase 3}',
              variables:
                'IAP (Inhibitors of Apoptosis) có thể chặn trực tiếp hoạt tính của các caspase cảm biến và thực thi.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch03-02-01',
          questionText: 'Bức xạ ion hóa kích hoạt apoptosis chủ yếu thông qua con đường nào và caspase cảm biến nào?',
          options: [
            'Con đường ngoại sinh qua caspase 8 và thụ thể TRAIL',
            'Con đường nội sinh qua ty thể (p53 → BAX/PUMA → cytochrome C → apoptosome) và caspase 9',
            'Con đường độc lập caspase qua enzyme RIPK3',
            'Con đường thủy phân bởi SA-β-gal',
          ],
          correctIndex: 1,
          explanation:
            'Bức xạ kích hoạt apoptosis qua con đường nội sinh (caspase 9) thông qua p53, BAX/PUMA và giải phóng cytochrome C tạo apoptosome. Con đường ngoại sinh (caspase 8) không được bức xạ kích hoạt đáng kể.',
        },
        {
          questionId: 'q-ch03-02-02',
          questionText: 'Theo Bảng 3.1, dấu ấn sinh hóa đặc trưng nhất để nhận diện trạng thái Lão hóa tế bào (Senescence) là gì?',
          options: [
            'Hoạt hóa caspase 3 và DNA laddering',
            'Hoạt tính SA-β-gal (Senescence-associated β-galactosidase) và cấu trúc dị nhiễm sắc SAHF',
            'Tăng số lượng túi tự thực và giảm pH bào tương',
            'Vỡ màng tế bào và phù nề ty thể',
          ],
          correctIndex: 1,
          explanation:
            'Bảng 3.1 chỉ rõ Senescence có đặc trưng nhân là SAHF, tế bào chất dẹt rộng nhiều hạt, và dấu ấn sinh hóa đặc hiệu là hoạt tính SA-β-gal.',
        },
      ],
    },
    {
      lessonId: 'ch03-bai03',
      order: 3,
      title: '3.2b. Tự thực (Autophagy), Hoại tử (Necrosis/Necroptosis), Ferroptosis & Chết Miễn dịch',
      difficulty: 'Trung bình',
      estimatedMinutes: 4,
      recommendedWidgets: ['TCP_NTCP_Window'],
      contentBlocks: {
        summarySection: {
          intro:
            'Ngoài apoptosis, bức xạ còn liên quan đến các cơ chế chết tế bào phụ thuộc lysosome/tự thực, hoại tử có điều hòa (necroptosis), các dạng chết điều hòa mới (ferroptosis, pyroptosis, entosis) và chết tế bào sinh miễn dịch (ICD).',
          keyPoints: [
            {
              highlightLabel: 'Autophagy-dependent Cell Death ("Tự ăn" — Độc lập Caspase)',
              description:
                'Điều khiển bởi > 20 protein Atg (tạo autophagosome màng kép dung hợp với lysosome) và kinase mTOR (cảm biến dinh dưỡng, năng lượng, oxy). Bình thường giúp tế bào sống sót khi thiếu dinh dưỡng, nhưng cũng có thể gây chết tế bào độc lập caspase (không cắt DNA). Beclin 1, p53 và PTEN là các gen ức chế u liên quan autophagy.',
            },
            {
              highlightLabel: 'Necrosis ("Chết do thương tích") vs. Necroptosis (Hoại tử có điều hòa)',
              description:
                'Hoại tử cổ điển là quá trình hỗn loạn do pH cực đoan, mất năng lượng, thiếu máu cục bộ: phù tế bào, vỡ màng, giải phóng enzyme lysosome gây viêm mô xung quanh. Necroptosis là dạng hoại tử có điều hòa phụ thuộc cạn kiệt NAD/ATP và các kinase như RIPK3.',
            },
            {
              highlightLabel: 'Các Kiểu Chết Điều hòa Mới: Ferroptosis, Pyroptosis & Entosis',
              description:
                'Ferroptosis phụ thuộc phản ứng oxy hóa-khử có sắt, dưới sự kiểm soát của enzyme GPX4 và bị điều biến bởi bức xạ. Pyroptosis khởi phát do caspase gây viêm tạo lỗ thủng trên màng sinh chất. Entotic cell death là hiện tượng một tế bào bị nuốt vào bên trong tế bào khác.',
            },
            {
              highlightLabel: 'Chết tế bào Sinh miễn dịch (Immunogenic Cell Death - ICD)',
              description:
                'Tế bào bị chiếu xạ biểu lộ kháng nguyên nội sinh/virus và tín hiệu vi môi trường kích hoạt hệ miễn dịch thích nghi (như tế bào T hoạt hóa) tiêu diệt cả tế bào u lẫn tế bào lành.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'PHÂN BIỆT CÁC CƠ CHẾ CHẾT KHÔNG PHẢI APOPTOSIS',
          inputNode: 'Stress / Tổn thương do Bức xạ',
          branches: [
            {
              stepTitle: '1. Tự thực (Atg / Beclin 1 / mTOR) & Hoại tử (RIPK3)',
              detail: 'Autophagy dung hợp lysosome (dễ thấy khi mất apoptosis); Necroptosis qua RIPK3 & mất NAD/ATP.',
              subNote: 'Độc lập với Caspase 3/8/9',
            },
            {
              stepTitle: '2. Cơ chế Đặc hiệu Mới & Miễn dịch (ICD)',
              detail: 'Ferroptosis (Sắt / GPX4) • Pyroptosis (lỗ màng) • ICD (Tế bào T hoạt hóa).',
              subNote: 'Mở rộng tác động của xạ trị ra ngoài bản thân tế bào bị chiếu',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Hoại tử (Necrosis / Necroptosis)',
              status: 'critical',
              impact: 'Vỡ màng phóng thích chất nội bào → Phản ứng viêm mạnh ở mô lân cận',
            },
            {
              outcomeName: 'Chết Sinh miễn dịch (ICD)',
              status: 'positive',
              impact: 'Hoạt hóa tế bào T đặc hiệu khối u hỗ trợ kiểm soát bệnh toàn thân',
            },
          ],
          footerFormulaOrNote: 'Autophagy thường được quan sát rõ hơn ở những tế bào bị khiếm khuyết con đường apoptosis.',
        },
        comparisonCards: [
          {
            cardTitle: 'Hai mặt của Autophagy & Hoại tử',
            themeColor: 'cyan',
            items: [
              {
                term: 'Autophagy (Atg, Beclin 1, mTOR)',
                explanation:
                  'Bình thường giúp sinh tồn khi thiếu dinh dưỡng; nhưng kích hoạt quá mức thành chết tế bào phụ thuộc tự thực/lysosome (ức chế u qua Beclin 1, p53, PTEN).',
              },
              {
                term: 'Necrosis vs. Necroptosis',
                explanation:
                  'Necrosis là chết hỗn loạn không kiểm soát; Necroptosis là hoại tử có lập trình điều hòa bởi kinase RIPK3 và suy kiệt NAD/ATP.',
              },
            ],
          },
          {
            cardTitle: 'Các Dạng Chết Chuyên biệt Mới',
            themeColor: 'rose',
            items: [
              {
                term: 'Ferroptosis (GPX4) & Pyroptosis',
                explanation:
                  'Ferroptosis phụ thuộc sắt và stress oxy hóa lipid (GPX4); Pyroptosis tạo lỗ màng do caspase gây viêm.',
              },
              {
                term: 'Immunogenic Cell Death (ICD)',
                explanation:
                  'Bức xạ làm tế bào phát tín hiệu kích hoạt đáp ứng miễn dịch thích nghi (tế bào T) tiêu diệt tế bào đích.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Nếu apoptosis được ví như "tự sát có trật tự", thì necrosis là "chết do thương tích". Tuy nhiên, việc phát hiện necroptosis (qua RIPK3), ferroptosis (qua GPX4) và chết sinh miễn dịch (ICD) cho thấy ngay cả các dạng chết không phải apoptosis cũng chịu sự điều hòa di truyền và có thể được khai thác để phối hợp với xạ trị.',
          keyEquations: [
            {
              name: 'Điều hòa Ferroptosis & Autophagy',
              latex: '\\text{Ferroptosis}:\\; \\text{Fe}^{2+} + \\text{ROS} \\xrightarrow{\\dashv\\,\\text{GPX4}} \\text{Lipid Peroxidation};\\quad \\text{Autophagy}:\\; \\text{mTOR} \\dashv \\text{Atg / Beclin 1}',
              variables:
                'GPX4 bảo vệ tế bào khỏi ferroptosis; mTOR ức chế autophagy khi đủ dinh dưỡng và oxy.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch03-03-01',
          questionText: 'Dạng chết tế bào có điều hòa nào phụ thuộc vào phản ứng oxy hóa-khử liên quan đến sắt và nằm dưới sự kiểm soát của enzyme GPX4?',
          options: ['Pyroptosis', 'Ferroptosis', 'Entotic cell death', 'Necroptosis'],
          correctIndex: 1,
          explanation:
            'Mục 3.2 nêu rõ Ferroptosis là dạng chết tế bào đặc hiệu liên quan đến điều hòa oxy hóa-khử phụ thuộc sắt, chịu sự kiểm soát của GPX4 và có thể bị điều biến bởi bức xạ.',
        },
        {
          questionId: 'q-ch03-03-02',
          questionText: 'Protein kinase nào đóng vai trò trung tâm trong cơ chế điều hòa của hoại tử có lập trình (Necroptosis)?',
          options: ['Caspase 8', 'RIPK3', 'SA-β-gal', 'DNA-PKcs'],
          correctIndex: 1,
          explanation:
            'Hoại tử có điều hòa (necroptosis) liên quan đến cạn kiệt NAD/ATP, acid hóa nội bào và được điều khiển bởi các đường truyền tín hiệu kinase bao gồm RIPK3.',
        },
      ],
    },
    {
      lessonId: 'ch03-bai04',
      order: 4,
      title: '3.2c. Lão hóa Tế bào (Senescence) & Thảm họa Nguyên phân (Mitotic Catastrophe)',
      difficulty: 'Trung bình',
      estimatedMinutes: 5,
      recommendedWidgets: ['LQ_Survival_Curve'],
      contentBlocks: {
        summarySection: {
          intro:
            'Lão hóa tế bào (Senescence) và Thảm họa nguyên phân (Mitotic catastrophe) là hai cơ chế cực kỳ quan trọng làm tế bào mất vĩnh viễn khả năng tăng sinh sau chiếu xạ, đặc biệt ở nguyên bào sợi và các khối u đặc.',
          keyPoints: [
            {
              highlightLabel: 'Lão hóa Sao chép (Hayflick 1965) vs. Lão hóa Sớm do Bức xạ',
              description:
                'Lão hóa sao chép (Hayflick limit) gắn liền với sự ngắn dần telomere. Ngược lại, lão hóa sớm/tăng tốc do bức xạ KHÔNG làm ngắn telomere mà làm tế bào ngừng chu kỳ vĩnh viễn, tế bào dẹt rộng, tăng hạt và dương tính SA-β-gal.',
            },
            {
              highlightLabel: 'Con đường Phân tử Lão hóa Sớm (p53 → p21 → p16/RB)',
              description:
                'Ngừng G1 tạm thời nhờ p53–p21 có thể chuyển thành ngừng vĩnh viễn ở G0 thông qua CDKI p16 và protein RB, kèm tái cấu trúc dị nhiễm sắc (SAHF) khóa phiên mã gen. Thường gặp ở nguyên bào sợi (không chết apoptosis) và góp phần gây xơ hóa da sau xạ trị.',
            },
            {
              highlightLabel: 'Thảm họa Nguyên phân (Mitotic Catastrophe)',
              description:
                'Xảy ra khi tế bào bước vào nguyên phân với DNA chưa sửa xong hoặc sửa sai, tạo tế bào khổng lồ đa nhân chứa NST không cô đặc, sai lệch NST và vi nhân. Bản thân nó gây chết sinh sản (mất phân chia), ĐỒNG THỜI kích hoạt thứ phát apoptosis, lão hóa, autophagy hoặc hoại tử.',
            },
            {
              highlightLabel: 'Điểm kiểm soát Ngăn Thảm họa Nguyên phân',
              description:
                'Hai chốt G2 (phụ thuộc DDR; mất chốt này giải thích sự nhạy xạ của tế bào thiếu ATM) và chốt thoi phân bào (spindle checkpoint: Aurora kinase A/B/C, Polo kinase PLK1/2/3, BUB1, BUBR1) giúp ngăn tế bào vào nguyên phân sai lệch.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'CON ĐƯỜNG LÃO HÓA SỚM & THẢM HỌA NGUYÊN PHÂN',
          inputNode: 'Tổn thương DNA tồn dư / Bất thường Nguyên phân',
          branches: [
            {
              stepTitle: '1. Lão hóa Sớm (Premature Senescence)',
              detail: 'p53 → p21 (tạm thời) → p16 + RB (ngừng vĩnh viễn G0) + SAHF + SA-β-gal.',
              subNote: 'Tế bào còn sống chuyển hóa nhưng không thể phân chia (xơ hóa nguyên bào sợi)',
            },
            {
              stepTitle: '2. Thảm họa Nguyên phân (Mitotic Catastrophe)',
              detail: 'Vượt chốt G2 hoặc lỗi thoi phân bào (Aurora, PLK, BUB1/R1) → Tế bào khổng lồ đa nhân, vi nhân.',
              subNote: 'Có thể kích hoạt thứ phát Apoptosis / Senescence / Necrosis',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Mất Năng lực Tạo dòng Vĩnh viễn',
              status: 'positive',
              impact: 'Đóng góp chính vào chết sinh sản ở khối u đặc và mô liên kết',
            },
            {
              outcomeName: 'Lão hóa Nguyên bào sợi ở Mô lành',
              status: 'warning',
              impact: 'Góp phần gây xơ hóa da và biến chứng mô lành muộn (kết hợp tiết SASP)',
            },
          ],
          footerFormulaOrNote: 'Trong thảm họa nguyên phân, chính nỗ lực phân chia sai lệch (chứ không phải tổn thương DNA ban đầu) mới là tín hiệu kích hoạt chết thứ phát.',
        },
        comparisonCards: [
          {
            cardTitle: 'Lão hóa Sao chép vs. Lão hóa Sớm do Bức xạ',
            themeColor: 'cyan',
            items: [
              {
                term: 'Replicative Senescence (Hayflick 1965)',
                explanation:
                  'Xảy ra sau một số lần phân chia giới hạn (giới hạn Hayflick); liên quan trực tiếp đến sự ngắn dần của đầu mút telomere.',
              },
              {
                term: 'Premature / Accelerated Senescence',
                explanation:
                  'Kích hoạt bởi stress như bức xạ hoặc oncogene; KHÔNG làm ngắn telomere; điều khiển qua p53–p21 → p16/RB, dương tính SA-β-gal.',
              },
            ],
          },
          {
            cardTitle: 'Kiểm soát Thảm họa Nguyên phân',
            themeColor: 'rose',
            items: [
              {
                term: 'Hai Chốt G2 (DDR Checkpoints)',
                explanation:
                  'Chặn tế bào mang DNA đứt gãy tiến vào kỳ M; mất chốt G2 giải thích độ nhạy xạ rất cao của tế bào thiếu ATM.',
              },
              {
                term: 'Chốt Thoi phân bào (Spindle Checkpoints)',
                explanation:
                  'Điều khiển bởi Aurora kinases (A, B, C), Polo kinases (PLK1, 2, 3), BUB1 và BUBR1; rối loạn các kinase này làm tăng thảm họa nguyên phân.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Một số tế bào ung thư dù đã thoát khỏi lão hóa sao chép (ví dụ nhờ kích hoạt telomerase) vẫn có thể bị bức xạ đẩy vào trạng thái lão hóa sớm. Tuy nhiên, nếu tế bào u bị mất các chốt kiểm soát G2 hoặc thoi phân bào, chúng sẽ đi qua nguyên phân sai lệch và bị tiêu diệt hàng loạt qua thảm họa nguyên phân.',
          keyEquations: [
            {
              name: 'Trục Ngừng Chu kỳ Vĩnh viễn trong Lão hóa Sớm',
              latex: '\\text{DDR} \\rightarrow \\text{p53} \\rightarrow \\text{p21 (G1 tạm thời)} \\implies \\text{p16} + \\text{RB} \\rightarrow \\text{Ngừng G0 vĩnh viễn (SAHF, SA-}\\beta\\text{-gal)}',
              variables:
                'SAHF: Senescence-Associated Heterochromatic Foci; SA-β-gal: Senescence-Associated β-galactosidase.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch03-04-01',
          questionText: 'Điểm khác biệt quan trọng giữa Lão hóa sớm do bức xạ (premature senescence) và Lão hóa sao chép (replicative senescence / giới hạn Hayflick) là gì?',
          options: [
            'Lão hóa sớm do bức xạ làm tế bào chết tan rã trong 2 giờ',
            'Lão hóa sớm do bức xạ thường KHÔNG gây ngắn telomere mà được điều khiển bởi các protein ức chế chu kỳ như p53, p21, p16 và RB',
            'Lão hóa sớm do bức xạ không biểu hiện SA-β-gal',
            'Lão hóa sớm chỉ xảy ra ở tế bào lympho',
          ],
          correctIndex: 1,
          explanation:
            'Mục 3.2 giải thích: lão hóa sao chép gắn với ngắn telomere, còn stress như bức xạ gây lão hóa sớm KHÔNG làm ngắn telomere mà qua trục p53–p21 → p16–RB, vẫn có tế bào dẹt và dương tính SA-β-gal.',
        },
        {
          questionId: 'q-ch03-04-02',
          questionText: 'Nhóm kinase nào điều hòa chốt kiểm soát thoi phân bào (spindle checkpoint) để ngăn ngừa thảm họa nguyên phân?',
          options: [
            'ATM, ATR và DNA-PKcs',
            'Aurora kinases (A, B, C), Polo kinases (PLK1, 2, 3), BUB1 và BUBR1',
            'Caspase 3, 8 và 9',
            'PARP1, XRCC1 và LIG3',
          ],
          correctIndex: 1,
          explanation:
            'Mục 3.2 nêu rõ chốt thoi phân bào được điều hòa bởi Aurora kinases (A, B, C), Polo kinases (PLK1, 2, 3) và BUB1, BUBR1.',
        },
      ],
    },
    {
      lessonId: 'ch03-bai05',
      order: 5,
      title: '3.3a. Khi nào & Tại sao Tế bào Chết: Chết Sớm (Trước Nguyên phân) vs. Chết Muộn (Sau Nguyên phân)',
      difficulty: 'Nâng cao',
      estimatedMinutes: 5,
      recommendedWidgets: ['LQ_Survival_Curve'],
      customDiagramId: 'ch03_early_late_death',
      contentBlocks: {
        summarySection: {
          intro:
            'Vì một tế bào có thể kích hoạt nhiều con đường chết song song nhưng chỉ chết được một lần, câu hỏi quan trọng không chỉ là tế bào chết BẰNG CÁCH NÀO mà là TẠI SAO và KHI NÀO chúng chết: trước nguyên phân (sớm) hay sau nguyên phân (muộn).',
          keyPoints: [
            {
              highlightLabel: 'Chết Sớm — Trước Nguyên phân (Interphase Death)',
              description:
                'Xảy ra nhanh trong vài giờ sau chiếu xạ (ví dụ dòng tế bào lympho ST4 trên Hình 3.2). Chỉ giới hạn ở một số ít loại tế bào: tế bào tuyến ức, lympho, tinh nguyên bào, nang lông, ruột non, phôi và u lympho (lý giải phác đồ liều thấp 2 × 2 Gy rất hiệu quả với lymphoma). Hiếm gặp ở u đặc.',
            },
            {
              highlightLabel: 'Apoptosis Màng tế bào ở Nội mô Mạch máu (> 15 Gy)',
              description:
                'Ở tế bào nội mô mạch máu giàu enzyme ceramide synthase, liều xạ cao (> 15 Gy) gây tổn thương màng tế bào sản sinh ceramide, kích hoạt apoptosis sớm. Cả apoptosis do DDR lẫn do ceramide đều xuất phát từ tổn thương ban đầu nên KHÔNG phụ thuộc sửa chữa DNA hay checkpoint.',
            },
            {
              highlightLabel: 'Chết Muộn — Sau Nguyên phân (Đa số Mô lành & U đặc)',
              description:
                'Phần lớn tế bào tăng sinh và khối u đặc chết muộn (ví dụ dòng L5178Y-S trên Hình 3.2) sau khi vượt qua checkpoint tạm thời và cố gắng phân chia 1–2 lần hoặc nhiều hơn. Lúc này sửa chữa DNA (chu kỳ bán rã NHEJ ~2–4 giờ) đã gần hoàn tất nên chỉ còn rất ít tổn thương ban đầu.',
            },
            {
              highlightLabel: 'Vai trò Sửa chữa DNA & Thảm họa Nguyên phân ở Chết Muộn',
              description:
                'Ở nhóm chết muộn, sửa chữa DSB quyết định mạnh mẽ độ nhạy xạ. Tín hiệu gây chết không đến từ tổn thương ban đầu mà từ sự thất bại khi phân chia (thảm họa nguyên phân) do mang sai lệch nhiễm sắc thể vào kỳ giữa.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'PHÂN BIỆT CHẾT SỚM (PRE-MITOTIC) VS. CHẾT MUỘN (POST-MITOTIC)',
          inputNode: 'Tổn thương Ban đầu do Bức xạ',
          branches: [
            {
              stepTitle: '1. Chết Sớm (Vài giờ, Trước Nguyên phân)',
              detail: 'Lympho, tuyến ức, tinh nguyên bào, lymphoma; hoặc tế bào nội mô (> 15 Gy via ceramide).',
              subNote: 'Phụ thuộc trực tiếp mức tổn thương đầu & gen apoptosis (p53); KHÔNG phụ thuộc sửa DNA',
            },
            {
              stepTitle: '2. Chết Muộn (Nhiều giờ/ngày, Sau Nguyên phân)',
              detail: 'Đa số tế bào u đặc & mô lành tăng sinh; sửa chữa DSB (t½ ~2–4h) diễn ra trước khi chia.',
              subNote: 'Phụ thuộc mạnh vào Sửa chữa DSB & Chốt G2; chết do Thảm họa Nguyên phân',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Mất p53 ở Nhóm Chết Sớm (VD: Lympho)',
              status: 'warning',
              impact: 'Mất apoptosis sớm → Tăng kháng xạ rõ rệt',
            },
            {
              outcomeName: 'Khiếm khuyết Sửa DSB ở Nhóm Chết Muộn (U đặc)',
              status: 'critical',
              impact: 'Tăng sai lệch NST vào kỳ M → Tăng chết muộn & tăng nhạy xạ rất mạnh',
            },
          ],
          footerFormulaOrNote: 'Hình 3.2: ST4 chết apoptosis trong pha gian kỳ (vài giờ); L5178Y-S chỉ chết apoptosis sau khi cố gắng hoàn tất nguyên phân.',
        },
        comparisonCards: [
          {
            cardTitle: 'Chết Sớm (Interphase) vs. Chết Muộn (Post-mitotic)',
            themeColor: 'cyan',
            items: [
              {
                term: 'Chết Sớm (Pre-mitotic)',
                explanation:
                  'Xảy ra trong vài giờ; gặp ở tuyến ức, lympho, tinh nguyên bào, lymphoma, nội mô (> 15 Gy qua ceramide). Gen apoptosis (p53) quyết định độ nhạy xạ.',
              },
              {
                term: 'Chết Muộn (Post-mitotic)',
                explanation:
                  'Xảy ra sau 1 hoặc nhiều lần phân bào (khi sửa NHEJ t½ 2–4h đã xong); gặp ở hầu hết u đặc. Sửa chữa DSB quyết định độ nhạy xạ.',
              },
            ],
          },
          {
            cardTitle: 'Hai Cơ chế Apoptosis Sớm Đặc biệt',
            themeColor: 'rose',
            items: [
              {
                term: 'DDR-induced (p53)',
                explanation:
                  'Kích hoạt trong vài phút sau DSB tại nhân tế bào nhạy cảm (lymphoma), giải thích hiệu quả của phác đồ 2 × 2 Gy.',
              },
              {
                term: 'Ceramide-induced (> 15 Gy)',
                explanation:
                  'Tổn thương màng tế bào nội mô mạch máu giàu ceramide synthase ở liều cao (> 15 Gy), không phụ thuộc sửa chữa DNA.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Hiểu rõ sự khác biệt giữa chết sớm và chết muộn giải thích hai hiện tượng lâm sàng nổi bật: (1) U lympho đáp ứng cực nhanh ngay sau vài phân liều nhỏ (2 × 2 Gy) nhờ chết apoptosis gian kỳ; (2) Xạ trị phân liều cực cao (> 15 Gy, như SRS/SBRT) có thể kích hoạt thêm cơ chế chết apoptosis tế bào nội mô mạch máu qua ceramide synthase bên cạnh cơ chế diệt tế bào u kinh điển.',
          keyEquations: [
            {
              name: 'Chu kỳ bán rã Sửa chữa DSB (End-Joining)',
              latex: 't_{1/2,\\,\\text{NHEJ}} \\approx 2\\text{--}4\\text{ giờ}\\quad (\\text{HR chậm hơn})',
              variables:
                'Ở tế bào chết muộn, phần lớn DSB ban đầu đã được sửa xong trước khi tế bào bước vào nguyên phân và chết.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch03-05-01',
          questionText: 'Tại liều xạ cao (> 15 Gy), tế bào nội mô mạch máu có thể chết nhanh bằng apoptosis thông qua cơ chế ngoài nhân nào?',
          options: [
            'Hoạt hóa trực tiếp p21 trong pha G1',
            'Tổn thương màng tế bào hoạt hóa enzyme ceramide synthase sinh ra lượng lớn ceramide',
            'Ức chế phức hợp RAD51',
            'Ngắn telomere tức thì',
          ],
          correctIndex: 1,
          explanation:
            'Mục 3.3 nêu rõ tế bào nội mô mạch máu chứa rất nhiều enzyme ceramide synthase; ở liều cao (> 15 Gy), tổn thương màng tế bào tạo lượng lớn ceramide gây apoptosis sớm không phụ thuộc sửa DNA.',
        },
        {
          questionId: 'q-ch03-05-02',
          questionText: 'Chu kỳ bán rã (half-time) sửa chữa đứt gãy sợi kép bằng con đường nối đầu (end joining) vào khoảng bao lâu?',
          options: ['1 mili-giây', '15 phút', '2 đến 4 giờ', '24 đến 48 giờ'],
          correctIndex: 2,
          explanation:
            'Mục 3.3 ghi rõ: chu kỳ bán rã sửa chữa khoảng 2 đến 4 giờ đối với nối đầu (end joining) và lâu hơn một chút đối với tái tổ hợp tương đồng (HR).',
        },
      ],
    },
    {
      lessonId: 'ch03-bai06',
      order: 6,
      title: '3.3b. Sai lệch Nhiễm sắc thể, Bất đồng p21/p53, Phả hệ Tế bào & Hiệu ứng Bàng quan',
      difficulty: 'Nâng cao',
      estimatedMinutes: 5,
      recommendedWidgets: ['LQ_Survival_Curve'],
      customDiagramId: 'ch03_chrom_aberrations',
      contentBlocks: {
        summarySection: {
          intro:
            'Phân tích sai lệch nhiễm sắc thể, thí nghiệm loại bỏ gen p21/p53 và quay video tua nhanh thời gian (time-lapse) lý giải vì sao tốc độ teo khối u sớm KHÔNG phản ánh độ nhạy xạ thực sự của khối u.',
          keyPoints: [
            {
              highlightLabel: 'Sai lệch Ngẫu nhiên: Chuyển đoạn Tương hỗ (~50%) vs. Hai tâm (~50%)',
              description:
                'Sửa sai DSB tạo tỷ lệ ngang nhau giữa Chuyển đoạn tương hỗ (Reciprocal translocation — ổn định qua nhiều thập kỷ, tế bào sống sót) và Nhiễm sắc thể hai tâm + mảnh không tâm (Dicentric + Acentric fragment — không thể tách ở kỳ giữa / mất gen thành vi nhân → chết qua thảm họa nguyên phân).',
            },
            {
              highlightLabel: 'Bất đồng Thử nghiệm Chết tế bào vs. Sống sót Tạo dòng (Hình 3.4 & 3.5)',
              description:
                'Tế bào mất p21 (p21⁻/⁻) có tỷ lệ apoptosis cao hơn nhiều so với p21+/+ nhưng sống sót tạo dòng KHÔNG hề nhạy hơn (thậm chí hơi kháng xạ nhẹ). Tương tự ở liều 15 Gy, khối u p53+/+ teo nhỏ rất nhanh trong tuần đầu nhờ apoptosis, còn u p53⁻/⁻ teo chậm, NHƯNG thời gian chậm tái tăng trưởng (regrowth delay) của hai khối u BẰNG HỆT NHAU!',
            },
            {
              highlightLabel: 'Phả hệ Đa dạng trên Video Time-lapse (Hình 3.6)',
              description:
                'Một tế bào bị chiếu xạ có thể sinh ra các tế bào con chết ở những thời điểm khác nhau và bằng các kiểu chết KHÁC NHAU (ví dụ một con apoptosis, một con lão hóa). Ngay cả tế bào "sống sót tạo dòng" cũng có nhiều tế bào con cháu bị chết hoặc lão hóa.',
            },
            {
              highlightLabel: 'Hiệu ứng Bàng quan (Bystander Effect)',
              description:
                'Tế bào KHÔNG bị chiếu xạ trực tiếp vẫn có thể chết hoặc chịu tổn thương DNA khi nằm gần tế bào bị chiếu xạ (chủ yếu qua kết nối khe gap junction truyền các gốc oxy hóa tồn tại lâu hoặc tiết yếu tố ra môi trường nuôi cấy). Ý nghĩa nhất ở liều rất thấp để ước tính nguy cơ.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'BẤT ĐỒNG TỐC ĐỘ ĐÁP ỨNG SỚM VS. HIỆU QUẢ DIỆT U THỰC SỰ',
          inputNode: 'Hai Khối u có Cùng Số Tế bào Tạo dòng Bị diệt',
          branches: [
            {
              stepTitle: '1. U có Khả năng Apoptosis sau Nguyên phân (p53+/+)',
              detail: 'Tế bào sau thảm họa nguyên phân bị dọn nhanh bằng apoptosis.',
              subNote: 'Khối u teo nhỏ nhanh trong tuần đầu (Hình 3.5)',
            },
            {
              stepTitle: '2. U Mất Apoptosis (p53⁻/⁻)',
              detail: 'Tế bào mất khả năng tạo dòng vẫn tồn tại lâu hơn trước khi tan rã/lão hóa.',
              subNote: 'Khối u teo chậm hơn trong tuần đầu',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Thời gian Chậm Tái tăng trưởng (Regrowth Delay)',
              status: 'positive',
              impact: 'BẰNG NHAU ở cả hai khối u → Độ nhạy xạ thực sự như nhau!',
            },
            {
              outcomeName: 'Sai lầm Lâm sàng cần tránh',
              status: 'critical',
              impact: 'KHÔNG kết luận khối u kháng xạ chỉ vì kích thước u teo chậm ngay sau điều trị',
            },
          ],
          footerFormulaOrNote: 'Sự hình thành NST hai tâm (dicentrics) và vi nhân (micronuclei) tương quan chặt chẽ với khả năng sống sót tạo dòng.',
        },
        comparisonCards: [
          {
            cardTitle: 'Hai Hệ quả Sai lệch NST (Hình 3.3)',
            themeColor: 'cyan',
            items: [
              {
                term: 'Nhiễm sắc thể Hai tâm (Dicentric) + Mảnh không tâm',
                explanation:
                  'Hai tâm động kéo về hai cực gây rối loạn kỳ giữa; mảnh không tâm tạo vi nhân (micronuclei) → chết tế bào.',
              },
              {
                term: 'Chuyển đoạn Tương hỗ (Reciprocal Translocation)',
                explanation:
                  'Mỗi NST giữ đúng 1 tâm động nên phân ly bình thường ở kỳ giữa → tế bào sống sót (tồn tại nhiều thập kỷ sau chiếu xạ).',
              },
            ],
          },
          {
            cardTitle: 'Hiệu ứng Bàng quan (Bystander Effect)',
            themeColor: 'amber',
            items: [
              {
                term: 'Cơ chế Truyền tín hiệu',
                explanation:
                  'Truyền phân tử/gốc oxy hóa (ROS) tồn tại lâu trực tiếp qua kênh khe (gap junctions) hoặc tiết yếu tố hòa tan ra môi trường.',
              },
              {
                term: 'Ý nghĩa Lâm sàng & An toàn Bức xạ',
                explanation:
                  'Chủ yếu quan sát trong điều kiện in vitro và có ý nghĩa lớn nhất ở liều bức xạ rất thấp để ước tính nguy cơ.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Trong thực hành lâm sàng ung thư, một sai lầm phổ biến là đánh giá độ nhạy xạ của khối u dựa trên tốc độ thu nhỏ thể tích ngay trong hoặc ngay sau khi kết thúc xạ trị. Thực nghiệm p53+/+ vs. p53⁻/⁻ (Hình 3.5) chứng minh rõ: dạng chết tế bào (apoptosis) chỉ thay đổi TỐC ĐỘ chết chứ KHÔNG thay đổi TỔNG SỐ tế bào mất khả năng tạo dòng; hai khối u có thể teo với tốc độ rất khác nhau nhưng vẫn đạt cùng một mức độ kiểm soát u lâu dài.',
          keyEquations: [
            {
              name: 'Tương quan Sống sót với Sai lệch Nhiễm sắc thể',
              latex: '\\text{Survival} \\propto \\text{Absence of Dicentrics / Micronuclei}\\quad (\\text{Reciprocal Translocation} \\approx \\text{Stable})',
              variables:
                'Dù mức tổn thương DNA ban đầu và DDR giống hệt nhau, số phận sống còn được quyết định bởi việc tế bào có tránh được NST hai tâm và thảm họa nguyên phân hay không.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch03-06-01',
          questionText: 'Tại sao tế bào mang nhiễm sắc thể hai tâm (dicentric) thường chết trong khi tế bào mang chuyển đoạn tương hỗ (reciprocal translocation) lại thường sống sót?',
          options: [
            'Chuyển đoạn tương hỗ kích hoạt enzyme telomerase mạnh hơn',
            'Hai tâm động trên NST hai tâm cản trở sự phân ly ở kỳ giữa gây thảm họa nguyên phân, còn chuyển đoạn tương hỗ vẫn phân ly bình thường',
            'NST hai tâm không thể nhân đôi DNA trong pha S',
            'Chuyển đoạn tương hỗ chỉ xảy ra trong bào tương',
          ],
          correctIndex: 1,
          explanation:
            'Mục 3.3 và Hình 3.3 giải thích: hai tâm động ngăn cản sự tách rời NST ở kỳ giữa dẫn đến thảm họa nguyên phân (và mảnh không tâm tạo vi nhân), trong khi chuyển đoạn tương hỗ không gây cản trở kỳ giữa nên bền vững nhiều năm.',
        },
        {
          questionId: 'q-ch03-06-02',
          questionText: 'Thí nghiệm chiếu 15 Gy lên khối u p53+/+ và p53⁻/⁻ (Hình 3.5) rút ra kết luận lâm sàng quan trọng nào?',
          options: [
            'Khối u p53+/+ luôn có độ nhạy xạ cao hơn gấp đôi về kiểm soát lâu dài',
            'U p53+/+ teo nhỏ nhanh hơn trong tuần đầu nhờ apoptosis, nhưng thời gian chậm tái tăng trưởng (regrowth delay) của hai khối u BẰNG NHAU — không thể kết luận độ nhạy xạ chỉ từ tốc độ teo u ban đầu',
            'U p53⁻/⁻ hoàn toàn kháng xạ với mọi liều bức xạ',
            'Apoptosis là nguyên nhân duy nhất gây chết tế bào ở khối u đặc',
          ],
          correctIndex: 1,
          explanation:
            'Trên Hình 3.5, khối u p53+/+ teo rất nhanh trong tuần đầu nhưng regrowth delay hoàn toàn giống p53⁻/⁻. Do đó apoptosis chỉ thay đổi tốc độ chết chứ không thay đổi tổng số tế bào bị diệt.',
        },
        {
          questionId: 'q-ch03-06-03',
          questionText: 'Hiệu ứng bàng quan (Bystander effect) dễ quan sát hơn trong điều kiện nào và có ý nghĩa nhất ở vùng liều nào?',
          options: [
            'Khi các tế bào nối với nhau qua kênh khe (gap junctions); ý nghĩa nhất ở liều thấp',
            'Khi tế bào hoàn toàn tách rời nhau ở liều > 50 Gy',
            'Chỉ xảy ra ở tế bào thần kinh biệt hóa tận cùng',
            'Chỉ xảy ra khi dùng thuốc ức chế p21',
          ],
          correctIndex: 0,
          explanation:
            'Mục 3.3 nêu rõ bystander effect dễ quan sát hơn khi tế bào liên kết vật lý qua gap junctions (truyền ROS tồn tại lâu/phân tử giữa các tế bào) và quan trọng nhất ở liều xạ thấp.',
        },
      ],
    },
  ],
};
