export interface LessonKeyPoint {
  highlightLabel: string;
  description: string;
}

export interface LessonFlowBranch {
  stepTitle: string;
  detail: string;
  subNote: string;
}

export interface LessonFlowOutcome {
  outcomeName: string;
  status: 'positive' | 'warning' | 'critical';
  impact: string;
}

export interface LessonComparisonCard {
  cardTitle: string;
  themeColor: 'cyan' | 'rose' | 'emerald' | 'amber';
  items: {
    term: string;
    explanation: string;
  }[];
}

export interface LessonEquation {
  name: string;
  latex: string;
  variables: string;
}

export interface LessonQuizQuestion {
  questionId: string;
  questionText: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonCustomTable {
  title: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export type LessonDiagramId =
  | 'ch02_dna_cluster'
  | 'ch02_ddr_irif'
  | 'ch02_checkpoints'
  | 'ch02_dsbr_nhej_hr'
  | 'ch02_cgas_sting'
  | 'ch03_early_late_death'
  | 'ch03_chrom_aberrations'
  | 'ch03_discordance_p53';

export interface ChapterLesson {
  lessonId: string;
  order: number;
  title: string;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Nâng cao';
  estimatedMinutes: number;
  recommendedWidgets: string[];
  customDiagramId?: LessonDiagramId;
  customTable?: LessonCustomTable;
  contentBlocks: {
    summarySection: {
      intro: string;
      keyPoints: LessonKeyPoint[];
    };
    flowDiagram: {
      diagramTitle: string;
      inputNode: string;
      branches: LessonFlowBranch[];
      outcomes: LessonFlowOutcome[];
      footerFormulaOrNote: string;
    };
    comparisonCards: LessonComparisonCard[];
    deepDiveNote: {
      clinicalSignificance: string;
      keyEquations: LessonEquation[];
    };
  };
  quizzes: LessonQuizQuestion[];
}

export interface ChapterCurriculumData {
  chapterMeta: {
    chapterNumber: number;
    chapterTitle: string;
    sourceReference: string;
  };
  lessons: ChapterLesson[];
}

export const CHAPTER_01_DATA: ChapterCurriculumData = {
  chapterMeta: {
    chapterNumber: 1,
    chapterTitle: 'Giới thiệu: Ý nghĩa của Sinh học Phóng xạ và Xạ trị trong Điều trị Ung thư',
    sourceReference: 'Basic Clinical Radiobiology (6th Edition), Michael C. Joiner, Albert J. van der Kogel & G. Gordon Steel — Chapter 1',
  },
  lessons: [
    {
      lessonId: 'ch01-bai01',
      order: 1,
      title: '1.1. Vai trò của Xạ trị trong Điều trị Ung thư',
      difficulty: 'Cơ bản',
      estimatedMinutes: 5,
      recommendedWidgets: ['TCP_NTCP_Window', 'BED_EQD2_Converter'],
      contentBlocks: {
        summarySection: {
          intro:
            'Xạ trị là một trong những phương thức điều trị ung thư hiệu quả nhất, đóng vai trò chủ lực trong kiểm soát khối u tại chỗ với khoảng một nửa số bệnh nhân ung thư được chỉ định xạ trị trong quá trình điều trị.',
          keyPoints: [
            {
              highlightLabel: 'Tỷ lệ sử dụng tối ưu (48.3% tổng ca ung thư)',
              description:
                'Theo Bảng 1.1 (Barton et al.), khoảng 48.3% toàn bộ bệnh nhân ung thư cần xạ trị tối ưu, nổi bật ở ung thư âm đạo (94%), vú (87%), não (80%), phổi (77%), đầu cổ (74%), lymphoma (73%) và cổ tử cung (71%).',
            },
            {
              highlightLabel: 'Đóng góp vào tỷ lệ chữa khỏi (~15% so với ~2% của hóa trị)',
              description:
                'Các phương pháp tại chỗ (phẫu thuật/xạ trị) chữa khỏi khoảng 40% ca ung thư; riêng xạ trị là phương thức chính ở ~15% tổng số ca, cao gấp khoảng 7 lần so với hóa trị đơn thuần (~2% chữa khỏi, ~10% kéo dài sống thêm).',
            },
            {
              highlightLabel: 'Hiệu quả theo vị trí bệnh lý',
              description:
                'Tiền liệt tuyến giai đoạn sớm đạt kiểm soát bệnh đặc hiệu 5 năm > 95%; u lympho Hodgkin giai đoạn sớm đạt 80–90%; vú giai đoạn sớm phẫu thuật bảo tồn đạt 50–70% và xạ trị bổ trợ tăng thêm tới 20%; cổ tử cung dao động từ ~70% (giai đoạn I) xuống ~7% (giai đoạn IV); phổi tiến xa tại chỗ hóa-xạ trị sống 5 năm ~5% nhưng SBRT giai đoạn sớm đạt kiểm soát tại chỗ rất cao.',
            },
            {
              highlightLabel: '4 hướng nâng cao hiệu quả xạ trị',
              description:
                '(1) Chuẩn hóa chỉ định và thực hành liều tại các trung tâm; (2) Cải thiện phân bố liều (IMRT, proton, ion carbon); (3) Tích hợp xạ trị hướng dẫn hình ảnh (IGRT) và tái lập kế hoạch thích ứng; (4) Khai thác các tiến bộ sinh học bức xạ.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'CHIẾN LƯỢC TỐI ƯU HÓA HIỆU QUẢ XẠ TRỊ LÂM SÀNG',
          inputNode: 'Bệnh nhân Ung thư (~50% cần Xạ trị)',
          branches: [
            {
              stepTitle: '1. Đảm bảo Chất lượng (QA) & Chuẩn hóa Phân liều',
              detail: 'Tác động lớn nhất ở quy mô quốc gia/quốc tế mà không cần đầu tư thiết bị quá đắt đỏ.',
              subNote: 'Giảm sai số kê toa & gián đoạn điều trị',
            },
            {
              stepTitle: '2. Công nghệ Phân bố liều & Hình ảnh (IMRT / Ion / IGRT)',
              detail: 'Tăng liều tập trung vào bia, giảm liều mô lành qua điều biến cường độ và tái lập kế hoạch thích ứng.',
              subNote: 'Chùm tia Proton / Carbon-ion',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Kiểm soát Tại chỗ (Local Control)',
              status: 'positive',
              impact: 'Tăng tỷ lệ chữa khỏi toàn diện (nâng từ 15% lên 17% hiệu quả hơn gấp đôi hóa trị)',
            },
            {
              outcomeName: 'Bảo tồn Cơ quan & Thẩm mỹ',
              status: 'positive',
              impact: 'Thay thế phẫu thuật cắt bỏ ở đầu cổ, bàng quang, tiền liệt tuyến, vú',
            },
          ],
          footerFormulaOrNote: "Trong phối hợp đa mô thức khối u đặc tại chỗ, xạ trị hoặc phẫu thuật vẫn là trụ cột chính ('heavy lifting').",
        },
        comparisonCards: [
          {
            cardTitle: 'So sánh Vai trò Xạ trị vs. Hóa trị',
            themeColor: 'cyan',
            items: [
              {
                term: 'Xạ trị (Radiotherapy)',
                explanation:
                  'Phương thức điều trị tại chỗ - tại vùng; đóng góp ~15% tổng tỷ lệ chữa khỏi ung thư (gấp ~7 lần hóa trị đơn thuần) và giúp giảm nhẹ triệu chứng hiệu quả.',
              },
              {
                term: 'Hóa trị (Chemotherapy)',
                explanation:
                  'Điều trị toàn thân; chữa khỏi đơn thuần chỉ ~2% các ca (chủ yếu bệnh nhạy hóa chất), kéo dài sống thêm ~10%, thường phối hợp đồng thời như chất tăng nhạy xạ (ví dụ Cisplatin).',
              },
            ],
          },
          {
            cardTitle: 'Phân tầng Trung tâm & Đòn bẩy Cải thiện',
            themeColor: 'emerald',
            items: [
              {
                term: 'Trung tâm Học thuật (< 5% toàn cầu)',
                explanation:
                  'Tiếp cận sớm liệu pháp chùm ion, chất tăng nhạy thiếu oxy và thuốc nhắm trúng đích phân tử mới.',
              },
              {
                term: 'Đảm bảo Chất lượng (QA) Toàn cầu',
                explanation:
                  'Nâng chuẩn kê toa, giao liều và tối ưu phân liều là con đường hiệu quả nhất để cải thiện tỷ lệ chữa khỏi ở mọi khoa xạ trị.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Tăng hiệu quả của xạ trị thêm 2% (từ 15% lên 17%) mang lại số bệnh nhân được chữa khỏi lớn hơn nhiều so với việc tăng gấp đôi hiệu quả của hóa trị đơn thuần. Do đó, kiểm soát chất lượng (QA) trong chỉ định liều, tối ưu lịch phân liều và giảm thiểu gián đoạn điều trị tại từng khoa lâm sàng có ý nghĩa sống còn.',
          keyEquations: [
            {
              name: 'Tỷ lệ sử dụng xạ trị tối ưu toàn dân số',
              latex: 'U_{\\text{opt}} = \\sum_{i} P_i \\cdot R_i \\approx 48.3\\%',
              variables:
                'P_i: tỷ lệ mắc loại ung thư thứ i trong tổng số ung thư; R_i: tỷ lệ bệnh nhân loại i có chỉ định xạ trị tối ưu theo hướng dẫn thực hành.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch01-01-01',
          questionText:
            'Theo phân tích của Barton et al. (Bảng 1.1) trong Chương 1, tỷ lệ bệnh nhân trên tổng số các ca ung thư được chỉ định xạ trị tối ưu là bao nhiêu?',
          options: ['Khoảng 15.0%', 'Khoảng 28.5%', 'Khoảng 48.3%', 'Khoảng 74.0%'],
          correctIndex: 2,
          explanation:
            'Bảng 1.1 thống kê tổng tỷ lệ bệnh nhân nhận xạ trị tối ưu trên tất cả các loại ung thư là 48.3% (xấp xỉ một nửa số bệnh nhân ung thư). Con số 15% là tỷ lệ đóng góp của xạ trị vào tổng số ca được chữa khỏi.',
        },
        {
          questionId: 'q-ch01-01-02',
          questionText:
            'Theo tác giả, biện pháp nào mang lại hiệu quả thực tế lớn nhất để cải thiện tỷ lệ chữa khỏi ung thư bằng xạ trị trên quy mô quốc gia và quốc tế?',
          options: [
            'Thay thế hoàn toàn máy gia tốc photon bằng chùm ion carbon ở mọi bệnh viện',
            'Đảm bảo chất lượng (QA) trong kê toa, giao liều và tối ưu hóa lịch phân liều',
            'Chỉ tập trung nghiên cứu hóa chất độc tế bào mới',
            'Chuyển toàn bộ bệnh nhân sang điều trị tại các trung tâm học thuật',
          ],
          correctIndex: 1,
          explanation:
            'Chỉ dưới 5% bác sĩ xạ trị làm việc tại các trung tâm học thuật lớn. Chương 1 nhấn mạnh QA trong kê toa và giao liều, cùng tối ưu phân liều và xử lý gián đoạn điều trị, là con đường hiệu quả và khả thi nhất trên quy mô toàn cầu.',
        },
        {
          questionId: 'q-ch01-01-03',
          questionText: 'Phát biểu nào sau đây ĐÚNG về vai trò xạ trị theo vị trí bệnh lý được nêu trong mục 1.1?',
          options: [
            'Ung thư tiền liệt tuyến giai đoạn sớm xạ trị đạt kiểm soát bệnh đặc hiệu 5 năm > 95%',
            'Xạ trị bổ trợ sau phẫu thuật bảo tồn vú chỉ tăng kiểm soát tại chỗ thêm 2%',
            'Ung thư phổi giai đoạn sớm không thể kiểm soát tại chỗ bằng SBRT',
            'Hóa trị đơn thuần đóng góp khoảng 40% tỷ lệ chữa khỏi toàn bộ ung thư',
          ],
          correctIndex: 0,
          explanation:
            'Ung thư tiền liệt tuyến giai đoạn sớm điều trị bằng xạ trị ngoài hoặc xạ trị áp sát đạt tỷ lệ kiểm soát đặc hiệu bệnh 5 năm > 95%. Xạ trị bổ trợ vú tăng kiểm soát lên tới 20%, SBRT phổi giai đoạn sớm đạt kiểm soát tại chỗ rất cao, còn 40% là tổng đóng góp của các phương pháp tại chỗ (phẫu thuật + xạ trị).',
        },
      ],
    },
    {
      lessonId: 'ch01-bai02',
      order: 2,
      title: '1.2. Ba Cấp độ Đóng góp của Sinh học Phóng xạ',
      difficulty: 'Cơ bản',
      estimatedMinutes: 3,
      recommendedWidgets: ['LQ_Survival_Curve', 'BED_EQD2_Converter'],
      contentBlocks: {
        summarySection: {
          intro:
            'Nghiên cứu thực nghiệm và lý thuyết trong sinh học phóng xạ đóng góp vào sự phát triển của xạ trị lâm sàng thông qua ba cấp độ từ khái quát đến cụ thể.',
          keyPoints: [
            {
              highlightLabel: 'Cấp độ 1 — Ý tưởng (Ideas)',
              description:
                'Cung cấp nền tảng khái niệm giải thích đáp ứng của khối u và mô lành với bức xạ, ví dụ: thiếu oxy/tái oxy hóa (hypoxia/reoxygenation), tái sinh sản tế bào u (repopulation) và cơ chế sửa chữa tổn thương DNA.',
            },
            {
              highlightLabel: 'Cấp độ 2 — Chiến lược điều trị (Treatment strategy)',
              description:
                'Phát triển các hướng tiếp cận mới như chất tăng nhạy tế bào thiếu oxy, thuốc nhắm trúng đích, xạ trị LET cao (high-LET), xạ trị tăng tốc (accelerated), siêu phân liều (hyperfractionation) và giảm phân liều (hypofractionation).',
            },
            {
              highlightLabel: 'Cấp độ 3 — Phác đồ lâm sàng (Protocols)',
              description:
                'Tư vấn lựa chọn lịch chiếu cụ thể: công thức quy đổi khi thay đổi phân liều hoặc suất liều dựa trên mô hình Tuyến tính - Bậc hai (LQ), phối hợp hóa-xạ trị đồng thời hay tuần tự, và xạ trị cá thể hóa.',
            },
            {
              highlightLabel: 'Giới hạn của mô hình lý thuyết',
              description:
                'Các công thức quy đổi theo phương trình LQ đạt thành công rõ rệt ở cấp độ 3, nhưng mô hình thực nghiệm vẫn còn hạn chế nên thử nghiệm lâm sàng (clinical trials) luôn là tiêu chuẩn cuối cùng để quyết định phác đồ.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'CHUỖI CHUYỂN GIAO TỪ SINH HỌC PHÓNG XẠ ĐẾN LÂM SÀNG',
          inputNode: 'Nghiên cứu Thực nghiệm & Lý thuyết',
          branches: [
            {
              stepTitle: '1. Ý tưởng (Ideas) & Chiến lược (Strategy)',
              detail: 'Giải thích cơ chế sửa chữa DNA, thiếu oxy, tái sinh sản; đề xuất High-LET, tăng/giảm phân liều.',
              subNote: 'Nhiều ý tưởng hay nhưng ít chiến lược tạo lợi ích lâm sàng rõ rệt',
            },
            {
              stepTitle: '2. Phác đồ (Protocols) & Mô hình LQ',
              detail: 'Xây dựng công thức quy đổi liều phân liều, suất liều và cá thể hóa điều trị.',
              subNote: 'Công thức quy đổi dựa trên LQ đạt thành công cao',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Ứng dụng trực tiếp (LQ Conversion)',
              status: 'positive',
              impact: 'Quy đổi an toàn khi thay đổi số phân liều, liều/fx hoặc bù liều gián đoạn',
            },
            {
              outcomeName: 'Kiểm chứng Phác đồ Mới',
              status: 'warning',
              impact: 'Bắt buộc phải thông qua Thử nghiệm Lâm sàng (Clinical Trials) để khẳng định',
            },
          ],
          footerFormulaOrNote: 'Khoa học phòng thí nghiệm định hướng cơ chế; thử nghiệm lâm sàng quyết định phác đồ chuẩn.',
        },
        comparisonCards: [
          {
            cardTitle: 'Từ Khái niệm đến Chiến lược',
            themeColor: 'cyan',
            items: [
              {
                term: 'Ý tưởng (Ideas)',
                explanation:
                  'Giải thích hiện tượng quan sát được: thiếu oxy, tái oxy hóa, tái sinh sản khối u, cơ chế sửa chữa tổn thương DNA.',
              },
              {
                term: 'Chiến lược (Treatment Strategy)',
                explanation:
                  'Biến ý tưởng thành phương pháp cụ thể: chất tăng nhạy xạ, xạ trị LET cao, xạ trị tăng tốc, siêu phân liều và giảm phân liều.',
              },
            ],
          },
          {
            cardTitle: 'Phác đồ & Giới hạn Mô hình',
            themeColor: 'amber',
            items: [
              {
                term: 'Thành công của Mô hình LQ',
                explanation:
                  'Các công thức quy đổi liều dựa trên phương trình Tuyến tính - Bậc hai (LQ) rất thành công trong thực hành đổi phân liều và suất liều.',
              },
              {
                term: 'Vai trò Thử nghiệm Lâm sàng',
                explanation:
                  'Mô hình lý thuyết/thực nghiệm không bao quát hết mọi biến số sinh học cơ thể, nên thử nghiệm lâm sàng luôn bắt buộc trước khi chuẩn hóa phác đồ.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Trong thực hành vật lý y khoa hàng ngày, cấp độ 3 (Protocols) được sử dụng thường xuyên nhất thông qua công thức BED/EQD2 của mô hình LQ để điều chỉnh lịch phân liều khi máy hỏng, bệnh nhân nghỉ lễ, hoặc chuyển đổi sang các phác đồ giảm phân liều mới.',
          keyEquations: [
            {
              name: 'Hiệu ứng sinh học tương đương (Mô hình LQ)',
              latex: 'E = n(\\alpha d + \\beta d^2) = \\alpha \\cdot \\text{BED}',
              variables:
                'n: số phân liều; d: liều mỗi phân liều (Gy); \\alpha, \\beta: hệ số nhạy bức xạ tuyến tính và bậc hai của mô.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch01-02-01',
          questionText: 'Ba cấp độ đóng góp của sinh học phóng xạ đối với xạ trị (từ khái quát đến cụ thể) theo mục 1.2 là gì?',
          options: [
            'Vật lý — Hóa học — Sinh học',
            'Ý tưởng (Ideas) — Chiến lược điều trị (Treatment strategy) — Phác đồ (Protocols)',
            'Phẫu thuật — Xạ trị — Hóa trị',
            'Chẩn đoán — Lập kế hoạch — Theo dõi',
          ],
          correctIndex: 1,
          explanation:
            'Mục 1.2 phân chia đóng góp của sinh học phóng xạ thành 3 cấp độ: Ideas (cung cấp nền tảng khái niệm), Treatment strategy (phát triển hướng tiếp cận mới) và Protocols (hướng dẫn lựa chọn phác đồ cụ thể).',
        },
        {
          questionId: 'q-ch01-02-02',
          questionText: 'Ở cấp độ Phác đồ (Protocols), công cụ nào được đánh giá là đã chứng minh thành công rõ rệt trong lâm sàng?',
          options: [
            'Các công thức quy đổi phân liều và suất liều dựa trên phương trình Tuyến tính - Bậc hai (LQ)',
            'Thuốc tăng nhạy tế bào thiếu oxy thế hệ đầu tiên',
            'Bỏ qua thử nghiệm lâm sàng để áp dụng ngay mô hình chuột',
            'Chỉ dùng một liều duy nhất cho mọi loại khối u',
          ],
          correctIndex: 0,
          explanation:
            'Tác giả khẳng định các công thức quy đổi mới dựa trên phương trình Tuyến tính - Bậc hai (LQ) đã tỏ ra thành công, dù việc lựa chọn phác đồ cuối cùng vẫn phải dựa vào thử nghiệm lâm sàng.',
        },
        {
          questionId: 'q-ch01-02-03',
          questionText: 'Vì sao không thể chỉ dựa vào mô hình sinh học phòng thí nghiệm để chốt phác đồ điều trị cuối cùng cho bệnh nhân?',
          options: [
            'Vì liều bức xạ trong phòng thí nghiệm không thể đo bằng đơn vị Gray',
            'Vì các mô hình lý thuyết và thực nghiệm còn nhiều hạn chế, không phản ánh đủ tính phức tạp lâm sàng',
            'Vì mô hình LQ không áp dụng được cho tia X',
            'Vì sinh học phân tử không liên quan đến sửa chữa DNA',
          ],
          correctIndex: 1,
          explanation:
            'Mục 1.2 nêu rõ khả năng của khoa học phòng thí nghiệm bị giới hạn bởi sự chưa hoàn thiện của các mô hình lý thuyết và thực nghiệm, do đó luôn cần thử nghiệm lâm sàng để chọn phác đồ cuối cùng.',
        },
      ],
    },
    {
      lessonId: 'ch01-bai03',
      order: 3,
      title: '1.3. Thang thời gian các Hiệu ứng Sinh học Bức xạ',
      difficulty: 'Trung bình',
      estimatedMinutes: 5,
      recommendedWidgets: ['LQ_Survival_Curve'],
      contentBlocks: {
        summarySection: {
          intro:
            'Chiếu xạ lên hệ thống sinh học khởi phát một chuỗi quá trình liên hoàn trải dài trên thang thời gian khổng lồ, từ $10^{-18}\\text{ s}$ đến nhiều năm sau chiếu xạ, chia thành 3 pha chính.',
          keyPoints: [
            {
              highlightLabel: 'Pha Vật lý (Physical phase: 10^-18 đến 10^-14 giây)',
              description:
                'Electron tốc độ cao đi qua phân tử DNA trong ~$10^{-18}\\text{ s}$ và đi qua tế bào động vật có vú trong ~$10^{-14}\\text{ s}$, gây ion hóa và kích thích nguyên tử. Với $1\\text{ Gy}$ liều hấp thụ, có hơn $10^5$ sự kiện ion hóa trong mỗi tế bào đường kính $10\\,\\mu\\text{m}$.',
            },
            {
              highlightLabel: 'Pha Hóa học (Chemical phase: hoàn tất trong ~1 ms)',
              description:
                'Đứt gãy liên kết hóa học tạo các gốc tự do (free radicals) hoạt tính rất cao. Xảy ra sự cạnh tranh quyết định giữa phản ứng thu dọn gốc tự do (scavenging, ví dụ hợp chất sulfhydryl) và phản ứng cố định tổn thương (fixation) tạo biến đổi hóa học bền vững.',
            },
            {
              highlightLabel: 'Pha Sinh học — Đáp ứng Sớm (vài tuần đến vài tháng)',
              description:
                'Enzyme sửa chữa phần lớn tổn thương DNA; các tổn thương không sửa được dẫn đến chết tế bào (thường sau vài lần nguyên phân ở liều nhỏ). Sự mất tế bào gốc gây phản ứng sớm ở da, niêm mạc, ruột và hệ tạo máu, kèm tăng sinh bù trừ.',
            },
            {
              highlightLabel: 'Pha Sinh học — Đáp ứng Muộn & Sinh ung thư (nhiều tháng đến nhiều năm)',
              description:
                'Phản ứng muộn ở mô lành gồm xơ hóa (fibrosis), giãn mao mạch da (telangiectasia), tổn thương tủy sống và mạch máu. Biểu hiện muộn nhất là xuất hiện khối u thứ phát do bức xạ (radiation carcinogenesis) nhiều năm sau.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'DIỄN TIẾN 3 PHA TÁC ĐỘNG CỦA BỨC XẠ ION HÓA',
          inputNode: 'Bức xạ Ion hóa (1 Gy → > 10⁵ ion hóa / tế bào 10 µm)',
          branches: [
            {
              stepTitle: '1. Pha Vật lý (10⁻¹⁸ – 10⁻¹⁴ s) → Pha Hóa học (≤ 1 ms)',
              detail: 'Ion hóa & kích thích tạo gốc tự do; cạnh tranh giữa thu dọn (sulfhydryl) và cố định tổn thương.',
              subNote: 'Cân bằng điện tích đạt lại sau ~1 ms',
            },
            {
              stepTitle: '2. Pha Sinh học (Giây → Nhiều năm)',
              detail: 'Enzyme sửa chữa DNA; tổn thương tồn dư gây chết tế bào gốc qua các chu kỳ phân bào.',
              subNote: 'Kèm tăng sinh bù trừ ở cả u và mô lành',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Tác dụng Sớm (Vài tuần – Vài tháng)',
              status: 'warning',
              impact: 'Viêm da/niêm mạc, bong biểu mô ruột, suy giảm tạo máu và đáp ứng thoái lui khối u',
            },
            {
              outcomeName: 'Tác dụng Muộn & Ung thư thứ phát (Vài tháng – Nhiều năm)',
              status: 'critical',
              impact: 'Xơ hóa, tổn thương tủy sống, mạch máu và nguy cơ sinh ung thư thứ phát',
            },
          ],
          footerFormulaOrNote: 'Khi đánh giá một tiêu điểm lâm sàng (endpoint), không được bỏ quên toàn bộ chuỗi tiến triển dài hạn này.',
        },
        comparisonCards: [
          {
            cardTitle: 'Cạnh tranh trong Pha Hóa học (~1 ms)',
            themeColor: 'cyan',
            items: [
              {
                term: 'Phản ứng Thu dọn (Scavenging)',
                explanation:
                  'Các hợp chất chứa nhóm sulfhydryl (-SH) bất hoạt gốc tự do, giúp bảo vệ phân tử sinh học khỏi hư hại cố định.',
              },
              {
                term: 'Phản ứng Cố định (Fixation)',
                explanation:
                  'Gốc tự do phản ứng tạo biến đổi hóa học bền vững trên phân tử sinh học quan trọng (như DNA), không thể đảo ngược bằng hóa học đơn thuần.',
              },
            ],
          },
          {
            cardTitle: 'Phản ứng Mô lành Sớm vs. Muộn',
            themeColor: 'rose',
            items: [
              {
                term: 'Phản ứng Sớm (Tuần – Tháng)',
                explanation:
                  'Xảy ra ở mô thay mới nhanh (tạo máu, da, niêm mạc, biểu mô ruột) do chết tế bào gốc và mất nguồn tế bào biệt hóa.',
              },
              {
                term: 'Phản ứng Muộn (Tháng – Năm)',
                explanation:
                  'Xơ hóa, giãn mao mạch, tổn thương tủy sống, mạch máu; riêng ung thư thứ phát có thể xuất hiện sau nhiều năm.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Sự khác biệt khổng lồ về thang thời gian giải thích vì sao ngay sau chiếu xạ bệnh nhân chưa có triệu chứng ngay, phản ứng cấp (niêm mạc, da) chỉ bộc lộ sau 2–4 tuần, trong khi biến chứng tủy sống hay xơ hóa phổi phải theo dõi hàng năm sau kết thúc xạ trị.',
          keyEquations: [
            {
              name: 'Mật độ sự kiện ion hóa ở mức liều 1 Gy',
              latex: 'N_{\\text{ion}} > 10^5\\;\\text{ionizations / cell}\\quad (d_{\\text{cell}} = 10\\,\\mu\\text{m},\\; D = 1\\text{ Gy})',
              variables:
                'D: liều hấp thụ; d_cell: đường kính tế bào động vật có vú điển hình; phần lớn tổn thương DNA được sửa chữa, chỉ một tỷ lệ nhỏ tồn dư gây chết tế bào.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch01-03-01',
          questionText:
            'Với liều hấp thụ 1 Gy, số sự kiện ion hóa xảy ra bên trong thể tích một tế bào có đường kính 10 µm là khoảng bao nhiêu?',
          options: [
            'Khoảng 100 sự kiện',
            'Khoảng 1.000 sự kiện',
            'Hơn 10^5 (100.000) sự kiện',
            'Khoảng 10^9 sự kiện',
          ],
          correctIndex: 2,
          explanation:
            'Mục 1.3 ghi rõ: với 1 Gy liều hấp thụ, có hơn 10^5 sự kiện ion hóa xảy ra bên trong thể tích mỗi tế bào có đường kính 10 µm.',
        },
        {
          questionId: 'q-ch01-03-02',
          questionText:
            'Các phản ứng của gốc tự do (free radicals) trong pha hóa học thường hoàn tất trong khoảng thời gian nào sau chiếu xạ?',
          options: ['10^-18 giây', '10^-14 giây', 'Khoảng 1 mili-giây (1 ms)', 'Khoảng 24 giờ'],
          correctIndex: 2,
          explanation:
            '10^-18 s và 10^-14 s là thời gian electron đi qua DNA và tế bào (pha vật lý). Các phản ứng gốc tự do trong pha hóa học hoàn tất trong khoảng 1 ms sau phơi nhiễm bức xạ.',
        },
        {
          questionId: 'q-ch01-03-03',
          questionText: 'Phản ứng nào sau đây thuộc nhóm phản ứng muộn (late reactions) của mô lành sau xạ trị?',
          options: [
            'Viêm niêm mạc miệng cấp tính',
            'Bong biểu mô niêm mạc ruột non trong vài tuần đầu',
            'Suy giảm bạch cầu hạt cấp tính',
            'Xơ hóa mô liên kết, giãn mao mạch da và tổn thương tủy sống',
          ],
          correctIndex: 3,
          explanation:
            'Tổn thương tạo máu, da/niêm mạc và biểu mô ruột xuất hiện trong vài tuần đến vài tháng đầu là phản ứng sớm. Xơ hóa, telangiectasia, tổn thương tủy sống và mạch máu xuất hiện muộn hơn (hàng tháng đến hàng năm).',
        },
      ],
    },
    {
      lessonId: 'ch01-bai04',
      order: 4,
      title: '1.4. Đáp ứng Mô Lành, Mô U và Các Phương pháp Đo lường',
      difficulty: 'Cơ bản',
      estimatedMinutes: 4,
      recommendedWidgets: ['LQ_Survival_Curve'],
      contentBlocks: {
        summarySection: {
          intro:
            'Đáp ứng của khối u và mô lành nằm trong vùng chiếu xạ được đánh giá thông qua các thuật ngữ lâm sàng chuẩn và ba nhóm phương pháp đo lường (assays) đặc thù.',
          keyPoints: [
            {
              highlightLabel: 'Đáp ứng Khối u',
              description:
                'Biểu hiện bằng sự thoái lui (regression), có thể tái phát (regrowth/recurrence), hoặc không mọc lại trong suốt phần đời bình thường còn lại của bệnh nhân — gọi là khỏi bệnh hay kiểm soát tại chỗ (local control).',
            },
            {
              highlightLabel: 'Động học Mô lành Sớm vs. Muộn & Phân liều',
              description:
                'Mô tạo máu và biểu mô biểu hiện tổn thương trong vài tuần, còn mô liên kết xuất hiện muộn hơn. Phát hiện thập niên 1980 cho thấy đáp ứng sớm và muộn chịu ảnh hưởng khác nhau khi thay đổi phân liều, dẫn tới siêu phân liều và giảm phân liều.',
            },
            {
              highlightLabel: 'Assay 1: Chấm điểm Tổn thương Đại thể (Scoring of gross tissue effects)',
              description:
                'Đánh giá mức độ nặng bằng thang điểm chuẩn (ví dụ viêm niêm mạc miệng ở Bảng 14.1), rất thành công ở mô bề mặt để xác lập quan hệ đồng hiệu ứng.',
            },
            {
              highlightLabel: 'Assay 2 & 3: Đo Chức năng Mô & Thử nghiệm Tạo khuẩn lạc (Clonogenic)',
              description:
                'Đo chức năng gồm nhịp thở (phổi), độ thanh thải EDTA (thận), công thức máu (tủy xương). Thử nghiệm tạo khuẩn lạc (clonogenic assay) đếm khuẩn lạc mọc từ một tế bào đơn lẻ sống sót — đặc biệt quan trọng vì tái phát u xuất phát từ số ít tế bào còn khả năng tạo dòng.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'PHÂN LOẠI ĐÁP ỨNG MÔ & PHƯƠNG PHÁP ĐO LƯỜNG (ASSAYS)',
          inputNode: 'Mô Lành & Khối U trong Trường chiếu Xạ trị',
          branches: [
            {
              stepTitle: '1. Đánh giá Khối U (Tumor Response)',
              detail: 'Thoái lui (Regression) → Tái phát hoặc Kiểm soát tại chỗ lâu dài.',
              subNote: 'Tái phát do tế bào u còn khả năng tạo khuẩn lạc (clonogenic)',
            },
            {
              stepTitle: '2. Đánh giá Mô Lành (3 nhóm Assays)',
              detail: 'Chấm điểm đại thể (niêm mạc) • Đo chức năng (phổi/thận/máu) • Tạo khuẩn lạc.',
              subNote: 'Khác biệt nhạy cảm phân liều giữa mô sớm và mô muộn',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Xác định Quan hệ Đồng hiệu ứng (Isoeffect)',
              status: 'positive',
              impact: 'Làm cơ sở định lượng ngưỡng dung nạp mô lành khi đổi liều/phân liều',
            },
            {
              outcomeName: 'Sống sót Tế bào Gốc U',
              status: 'critical',
              impact: 'Chỉ cần một số ít tế bào giữ được khả năng tạo dòng là đủ gây tái phát u',
            },
          ],
          footerFormulaOrNote: 'Đo lường chính xác và tin cậy (assay) là nhiệm vụ đầu tiên của nhà sinh học phóng xạ.',
        },
        comparisonCards: [
          {
            cardTitle: 'Ba Loại Assay Đánh giá Mô Lành',
            themeColor: 'cyan',
            items: [
              {
                term: '1. Chấm điểm Đại thể & 2. Chức năng',
                explanation:
                  'Chấm điểm thang độ tổn thương bề mặt (viêm niêm mạc miệng) hoặc đo chức năng sinh lý (nhịp thở, độ thanh thải EDTA thận, công thức máu).',
              },
              {
                term: '3. Thử nghiệm Tạo khuẩn lạc (Clonogenic)',
                explanation:
                  'Quan sát cụm tế bào (colony) sinh ra từ một tế bào đơn lẻ sống sót sau chiếu xạ; phản ánh trực tiếp năng lực tái sinh sản gây tái phát u.',
              },
            ],
          },
          {
            cardTitle: 'Phát hiện Bản lề Thập niên 1980',
            themeColor: 'emerald',
            items: [
              {
                term: 'Mô Sớm (Tạo máu / Biểu mô)',
                explanation:
                  'Biểu hiện tổn thương trong vài tuần; ít nhạy cảm hơn với sự thay đổi kích thước liều mỗi phân liều.',
              },
              {
                term: 'Mô Muộn (Mô liên kết / Mạch máu)',
                explanation:
                  'Biểu hiện chậm hơn nhưng đáp ứng thay đổi mạnh theo liều mỗi phân liều, thúc đẩy siêu phân liều và giảm phân liều.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Sự tái phát khối u sau điều trị không triệt căn bắt nguồn từ sự tăng sinh của một lượng nhỏ tế bào u còn giữ được khả năng tạo dòng (clonogenic survival). Vì vậy trong xạ trị triệt căn, mục tiêu là tiêu diệt toàn bộ các tế bào gốc khối u có khả năng tạo khuẩn lạc.',
          keyEquations: [
            {
              name: 'Tỷ lệ sống sót tạo khuẩn lạc (Surviving Fraction)',
              latex: 'SF = \\frac{\\text{Colonies counted}}{\\text{Cells seeded} \\times PE}',
              variables:
                'PE (Plating Efficiency): hiệu suất tạo khuẩn lạc ở nhóm chứng không chiếu xạ; SF giảm theo hàm mũ - LQ khi tăng liều.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch01-04-01',
          questionText:
            'Trong sinh học phóng xạ khối u, nguyên nhân trực tiếp gây ra sự tái phát (regrowth) của khối u sau một đợt xạ trị chưa đủ liều tiệt căn là gì?',
          options: [
            'Sự tăng sinh của một số lượng nhỏ tế bào u còn giữ được khả năng tạo khuẩn lạc (colony-forming ability)',
            'Phản ứng viêm cấp tính của mô liên kết xung quanh',
            'Sự thanh thải EDTA của thận giảm xuống',
            'Tế bào bình thường biến đổi ngay lập tức thành tế bào u trong 24 giờ',
          ],
          correctIndex: 0,
          explanation:
            'Mục 1.4 nhấn mạnh tái phát u sau điều trị dưới ngưỡng chữa khỏi là do sự tăng sinh của một lượng nhỏ tế bào u vẫn giữ được khả năng tạo khuẩn lạc (clonogenic cells).',
        },
        {
          questionId: 'q-ch01-04-02',
          questionText: 'Ví dụ nào sau đây thuộc nhóm phương pháp đo chức năng mô (Assays of tissue function)?',
          options: [
            'Chấm điểm độ nặng viêm niêm mạc miệng',
            'Đếm số khuẩn lạc tế bào trên đĩa nuôi cấy',
            'Đo nhịp thở đánh giá chức năng phổi, độ thanh thải EDTA đánh giá tổn thương thận, hoặc đếm tế bào máu',
            'Đo kích thước đường kính khối u bằng thước kẹp',
          ],
          correctIndex: 2,
          explanation:
            'Mục 1.4 liệt kê rõ ba ví dụ kinh điển của assay chức năng mô: nhịp thở (phổi ở chuột), độ thanh thải EDTA (thận) và công thức máu (tủy xương).',
        },
      ],
    },
    {
      lessonId: 'ch01-bai05',
      order: 5,
      title: '1.5. Đường cong Đáp ứng – Liều và Quan hệ Đồng hiệu ứng (Isoeffect)',
      difficulty: 'Trung bình',
      estimatedMinutes: 5,
      recommendedWidgets: ['LQ_Survival_Curve', 'BED_EQD2_Converter'],
      contentBlocks: {
        summarySection: {
          intro:
            'Từ diễn tiến tổn thương theo thời gian, các nhà sinh học phóng xạ xây dựng lần lượt đáp ứng tích lũy, đường cong đáp ứng – liều và biểu đồ đồng hiệu ứng (isoeffect plot) để tối ưu hóa số phân liều.',
          keyPoints: [
            {
              highlightLabel: 'Hình 1.2a → 1.2b: Đáp ứng theo thời gian & Đáp ứng tích lũy',
              description:
                'Lấy tích phân đường cong diễn tiến tổn thương theo thời gian tạo ra đường cong tích lũy. Mô sớm thường tiến tới mức bình nguyên (plateau), trong khi tổn thương muộn ở mô liên kết và mạch máu có tính tiến triển nên đường tích lũy tiếp tục tăng.',
            },
            {
              highlightLabel: 'Hình 1.2c: Đường cong Đáp ứng – Liều (Dose-response curve)',
              description:
                'Biểu diễn mức độ đáp ứng theo tổng liều bức xạ. Vị trí đường cong trên trục liều cho biết độ nhạy xạ của mô/u; độ dốc (steepness) phản ánh mức thay đổi đáp ứng khi tăng hoặc giảm liều.',
            },
            {
              highlightLabel: 'Hình 1.2d: Biểu đồ Đồng hiệu ứng (Isoeffect plot)',
              description:
                'Chọn một mức hiệu ứng cố định R (ví dụ giới hạn dung nạp mô lành) rồi đọc tổng liều tương ứng ở các lịch phân liều khác nhau để vẽ đồ thị Tổng liều theo Số phân liều.',
            },
            {
              highlightLabel: 'Quy tắc rút ra từ đường Đồng hiệu ứng',
              description:
                'Nếu đường đồng hiệu ứng của khối u phẳng hơn (dốc ít hơn) so với đường giới hạn dung nạp mô lành, việc chia thành NHIỀU phân liều nhỏ (tăng số phân liều) sẽ mang lại lợi thế điều trị rõ rệt.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'QUY TRÌNH 4 BƯỚC XÂY DỰNG BIỂU ĐỒ ĐỒNG HIỆU ỨNG (HÌNH 1.2)',
          inputNode: 'Số liệu Tổn thương Thực nghiệm / Lâm sàng',
          branches: [
            {
              stepTitle: 'Bước (a) → (b): Diễn tiến Thời gian → Tích lũy',
              detail: 'Tích phân đáp ứng theo thời gian để đo tổng gánh nặng tổn thương tại mỗi mức liều.',
              subNote: 'Mô sớm đạt plateau; mô muộn tiếp tục tăng',
            },
            {
              stepTitle: 'Bước (c) → (d): Đáp ứng – Liều → Đồng hiệu ứng',
              detail: 'Cố định mức hiệu ứng R trên các đường liều-đáp ứng của nhiều lịch phân liều khác nhau.',
              subNote: 'Vẽ Tổng liều cần thiết theo Số phân liều',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Đường U phẳng hơn Mô lành',
              status: 'positive',
              impact: 'Ưu thế khi dùng số lượng phân liều lớn (phân liều chuẩn / siêu phân liều)',
            },
            {
              outcomeName: 'Giảm số phân liều quá mức ở trường hợp trên',
              status: 'warning',
              impact: 'Liều dung nạp mô lành sẽ thấp hơn nhiều so với liều hiệu quả diệt u',
            },
          ],
          footerFormulaOrNote: 'Chiếu nhiều phân liều trong vài tuần mang lại hiệu quả chữa khỏi tốt hơn hẳn chiếu một liều duy nhất.',
        },
        comparisonCards: [
          {
            cardTitle: 'Thông tin từ Đường cong Đáp ứng – Liều',
            themeColor: 'cyan',
            items: [
              {
                term: 'Vị trí trên trục liều',
                explanation:
                  'Phản ánh độ nhạy bức xạ (radiosensitivity) của khối u, mô lành hoặc dòng tế bào đang khảo sát.',
              },
              {
                term: 'Độ dốc đường cong (Steepness)',
                explanation:
                  'Cho biết mức độ biến thiên nhanh hay chậm của đáp ứng sinh học khi tăng hoặc giảm một lượng liều bức xạ.',
              },
            ],
          },
          {
            cardTitle: 'Đáp ứng Tích lũy Sớm vs. Muộn',
            themeColor: 'amber',
            items: [
              {
                term: 'Mô phản ứng Sớm',
                explanation:
                  'Tổn thương đạt đỉnh rồi hồi phục nên đường đáp ứng tích lũy tiến tới một mức bình nguyên (plateau) ổn định.',
              },
              {
                term: 'Mô phản ứng Muộn',
                explanation:
                  'Tổn thương mô liên kết và mạch máu có tính tiến triển âm thầm, đường cong tích lũy tiếp tục đi lên theo thời gian.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Biểu đồ đồng hiệu ứng là cầu nối trực quan giải thích nguyên lý phân liều kinh điển trong ung thư học bức xạ: vì mô lành đáp ứng muộn có độ dốc đường đồng hiệu ứng cao hơn hầu hết khối u biểu mô (nhờ hệ số alpha/beta thấp), chia nhỏ liều thành nhiều phân liều cho phép nâng tổng liều diệt u trong khi vẫn giữ mô lành trong ngưỡng dung nạp.',
          keyEquations: [
            {
              name: 'Quan hệ Tổng liều Đồng hiệu ứng theo kích thước phân liều',
              latex: 'D_{\\text{total}}(d) = \\frac{\\text{Constant}}{\\alpha/\\beta + d}',
              variables:
                'D_total: tổng liều đạt cùng một mức hiệu ứng sinh học R; d: liều mỗi phân liều; mô có \\alpha/\\beta nhỏ sẽ có đường cong D_total dốc mạnh khi giảm d (tăng số phân liều).',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch01-05-01',
          questionText: 'Trên đồ thị Đáp ứng – Liều (Hình 1.2c), độ dốc (steepness) của đường cong cho biết điều gì?',
          options: [
            'Thời gian xuất hiện phản ứng muộn sau chiếu xạ',
            'Mức độ thay đổi đáp ứng sinh học khi tăng hoặc giảm liều bức xạ',
            'Thể tích khối u ban đầu trước điều trị',
            'Năng lượng chùm tia photon sử dụng',
          ],
          correctIndex: 1,
          explanation:
            'Mục 1.5 giải thích: vị trí đường cong trên thang liều phản ánh độ nhạy xạ, còn độ dốc (steepness) chỉ ra mức độ thay đổi của đáp ứng đi kèm với việc tăng hoặc giảm liều bức xạ.',
        },
        {
          questionId: 'q-ch01-05-02',
          questionText:
            'Theo phân tích biểu đồ Đồng hiệu ứng (Hình 1.2d), khi đường cong đáp ứng khối u phẳng hơn đường giới hạn dung nạp mô lành, chiến lược nào tạo lợi thế điều trị?',
          options: [
            'Dùng số lượng phân liều rất nhỏ (1–2 phân liều)',
            'Sử dụng số lượng phân liều lớn',
            'Chỉ chiếu xạ khi đường tích lũy của mô lành đi ngang',
            'Giảm tổng liều xuống dưới ngưỡng dung nạp',
          ],
          correctIndex: 1,
          explanation:
            'Nếu đường đồng hiệu ứng của khối u phẳng hơn mô lành, khi dùng ít phân liều thì liều dung nạp của mô lành thấp xa so với liều hiệu quả diệt u; ngược lại khi dùng số phân liều lớn, hai đường tiến gần hoặc đảo chiều có lợi cho kiểm soát u.',
        },
      ],
    },
    {
      lessonId: 'ch01-bai06',
      order: 6,
      title: '1.6. Chỉ số Điều trị (Therapeutic Index) & Cửa sổ Điều trị',
      difficulty: 'Trung bình',
      estimatedMinutes: 4,
      recommendedWidgets: ['TCP_NTCP_Window'],
      contentBlocks: {
        summarySection: {
          intro:
            'Mọi đánh giá lợi ích của một chiến lược xạ trị mới đều phải xét đồng thời cả đáp ứng kiểm soát khối u (TCP) và độc tính mô lành (NTCP) thông qua khái niệm Chỉ số Điều trị.',
          keyPoints: [
            {
              highlightLabel: 'Định nghĩa Chỉ số Điều trị (Therapeutic Index)',
              description:
                'Là mức đáp ứng kiểm soát khối u đạt được tại một mức độ tổn thương mô lành cố định (ngưỡng dung nạp tối đa chấp nhận được). Đây chính là phép phân tích lợi ích – nguy cơ (cost-benefit analysis) trong xạ trị.',
            },
            {
              highlightLabel: 'Cửa sổ Điều trị (Therapeutic Window)',
              description:
                'Mô tả khoảng chênh lệch có thể khai thác giữa liều kiểm soát khối u (TCP) và liều dung nạp của mô lành (NTCP).',
            },
            {
              highlightLabel: 'Đánh giá phối hợp Hóa – Xạ trị (Hình 1.3)',
              description:
                'Thêm thuốc độc tế bào thường làm cả đường cong kiểm soát u lẫn đường cong độc tính mô lành cùng dịch chuyển sang trái (giảm liều gây tác dụng). Do độ dịch chuyển khác nhau, việc chỉ nhìn một đường cong không thể kết luận có lợi ích thực sự hay không.',
            },
            {
              highlightLabel: 'Tiêu chuẩn Khẳng định Lợi ích Điều trị (Điểm B vs. Điểm A)',
              description:
                'Cố định cùng một mức dung nạp mô lành (đường nét đứt trên Hình 1.3), liều xạ tối đa khi phối hợp thuốc sẽ thấp hơn nhưng cho mức kiểm soát u tương ứng là điểm B. Nếu B cao hơn A (xạ trị đơn thuần), phác đồ phối hợp mang lại lợi ích điều trị thực sự (therapeutic gain).',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'QUY TRÌNH XÁC ĐỊNH LỢI ÍCH ĐIỀU TRỊ KHI PHỐI HỢP THUỐC (HÌNH 1.3)',
          inputNode: 'Phối hợp Xạ trị + Hóa chất / Thuốc nhắm trúng đích',
          branches: [
            {
              stepTitle: '1. Đường cong Kiểm soát U (TCP) dịch trái',
              detail: 'Tăng hiệu quả tiêu diệt tế bào u ở cùng mức liều xạ.',
              subNote: 'Có lợi nếu dịch trái mạnh hơn mô lành',
            },
            {
              stepTitle: '2. Đường cong Độc tính Mô lành (NTCP) cũng dịch trái',
              detail: 'Ngưỡng dung nạp tối đa đối với liều xạ giảm xuống khi có thuốc.',
              subNote: 'Xác định điểm cắt mới trên đường dung nạp',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Điểm B > Điểm A (tại cùng ngưỡng độc tính)',
              status: 'positive',
              impact: 'Lợi ích điều trị thực sự (Therapeutic Gain) — Tăng kiểm soát u mà không tăng biến chứng',
            },
            {
              outcomeName: 'Điểm B ≤ Điểm A',
              status: 'critical',
              impact: 'Không có lợi ích chỉ số điều trị (chỉ tăng độc tính tương đương tăng liều xạ)',
            },
          ],
          footerFormulaOrNote: 'Điểm A: TCP tại ngưỡng dung nạp khi xạ trị đơn thuần; Điểm B: TCP tại cùng ngưỡng dung nạp khi phối hợp thuốc.',
        },
        comparisonCards: [
          {
            cardTitle: 'Khái niệm Cốt lõi',
            themeColor: 'cyan',
            items: [
              {
                term: 'Chỉ số Điều trị (Therapeutic Index)',
                explanation:
                  "Mức kiểm soát khối u đạt được ứng với một mức tổn thương mô lành cố định; luôn là 'quy tắc tối thượng' trong xạ trị triệt căn.",
              },
              {
                term: 'Cửa sổ Điều trị (Therapeutic Window)',
                explanation:
                  'Khoảng cách giữa liều cần để kiểm soát khối u và liều giới hạn dung nạp của mô lành xung quanh.',
              },
            ],
          },
          {
            cardTitle: 'Cạm bẫy khi Đánh giá Phối hợp',
            themeColor: 'rose',
            items: [
              {
                term: 'Đánh giá phiến diện',
                explanation:
                  'Chỉ chứng minh thuốc làm tăng kiểm soát u tại một mức liều xạ cố định là chưa đủ nếu độc tính mô lành cũng tăng tương ứng.',
              },
              {
                term: 'So sánh Đẳng độc tính (Iso-toxicity)',
                explanation:
                  'Phải hạ liều xạ trong nhóm phối hợp về đúng mức dung nạp chuẩn để so sánh trực tiếp điểm B với điểm A.',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Không thể bàn luận một cách tin cậy về lợi ích của bất kỳ kỹ thuật xạ trị hay thuốc phối hợp mới nào nếu không quy chiếu về tác động của nó lên Chỉ số Điều trị. Trên lâm sàng, bên cạnh TCP/NTCP định lượng, bác sĩ còn phải cân nhắc thêm các yếu tố khó lượng hóa như dạng độc tính mới, sự thuận tiện cho người bệnh, nhân lực và chi phí.',
          keyEquations: [
            {
              name: 'Điều kiện Lợi ích Điều trị (Therapeutic Gain)',
              latex: '\\text{Gain} \\iff \\text{TCP}_B\\big|_{\\text{NTCP}=\\text{tol}} > \\text{TCP}_A\\big|_{\\text{NTCP}=\\text{tol}}',
              variables:
                '\\text{TCP}_A: kiểm soát u khi xạ trị đơn thuần tại ngưỡng dung nạp mô lành; \\text{TCP}_B: kiểm soát u khi phối hợp liệu pháp mới tại đúng ngưỡng dung nạp mô lành đó.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch01-06-01',
          questionText: "Theo định nghĩa sinh học phóng xạ trong mục 1.6, 'Chỉ số Điều trị' (Therapeutic Index) là gì?",
          options: [
            'Tỷ số giữa tổng liều kê toa cho PTV và liều tối đa tại tủy sống',
            'Mức độ đáp ứng kiểm soát khối u đạt được tại một mức độ tổn thương mô lành cố định',
            'Tốc độ thoái lui kích thước khối u trong tuần chiếu đầu tiên',
            'Tỷ lệ phần trăm bệnh nhân nhận hóa trị bổ trợ sau xạ trị',
          ],
          correctIndex: 1,
          explanation:
            'Mục 1.6 định nghĩa chính xác: Chỉ số Điều trị là đáp ứng khối u ứng với một mức độ tổn thương mô lành cố định, thể hiện sự cân bằng giữa hiệu quả và độc tính.',
        },
        {
          questionId: 'q-ch01-06-02',
          questionText:
            'Trên Hình 1.3 khi phối hợp thêm hóa trị vào xạ trị, điều kiện nào chứng minh phác đồ phối hợp tạo ra Lợi ích Điều trị thực sự (Therapeutic Gain)?',
          options: [
            'Đường cong độc tính mô lành dịch sang phải',
            'Cả hai đường cong đều đứng yên không đổi',
            'Tại cùng mức dung nạp tối đa của mô lành, mức kiểm soát u phối hợp (điểm B) cao hơn xạ trị đơn thuần (điểm A)',
            'Tổng liều xạ trị có thể tăng gấp đôi mà không cần giảm liều',
          ],
          correctIndex: 2,
          explanation:
            'Khi thêm hóa chất, cả đường TCP và độc tính đều dịch sang trái. Nếu tại cùng mức dung nạp mô lành (đường nét đứt), kiểm soát u mới (điểm B) cao hơn điểm A (xạ trị đơn thuần) thì mới có lợi ích điều trị thực sự.',
        },
      ],
    },
    {
      lessonId: 'ch01-bai07',
      order: 7,
      title: '1.7. Tương lai Xạ trị: Từ Sinh học Cổ điển đến Xạ trị Phân tử',
      difficulty: 'Nâng cao',
      estimatedMinutes: 5,
      recommendedWidgets: ['LQ_Survival_Curve', 'BED_EQD2_Converter', 'TCP_NTCP_Window'],
      contentBlocks: {
        summarySection: {
          intro:
            'Khi các cải tiến thuần túy về kỹ thuật phân bố liều dần tiệm cận giới hạn, những đột phá tiếp theo của xạ trị sẽ đến từ sự kết hợp giữa công nghệ chiếu xạ chính xác cao với sinh học phân tử và lập kế hoạch dựa trên sinh học.',
          keyPoints: [
            {
              highlightLabel: 'Lập kế hoạch Sinh học & Hình ảnh Chức năng',
              description:
                "Kết hợp điều biến cường độ (IMRT) với fMRI và PET/CT mở ra các khái niệm 'nhắm đích sinh học' (biological targeting), 'vẽ liều' (dose painting) và 'hình ảnh điều trị-chẩn đoán' (theragnostic imaging).",
            },
            {
              highlightLabel: 'Nghiên cứu Toàn hệ gen & Điều biến Biểu hiện Gen',
              description:
                'Phân tích hàng chục nghìn gen (DNA, RNA, protein) cùng kỹ thuật RNA-interference / microRNA giúp tìm các đích phân tử chỉ rối loạn đặc hiệu trong khối u, nâng cao tính đặc hiệu khối u và dự báo cá thể hóa đáp ứng xạ trị.',
            },
            {
              highlightLabel: 'Đổi mới Quan niệm α/β trong Giảm phân liều',
              description:
                'Quan niệm cũ cho rằng mọi khối u có $\\alpha/\\beta$ cao còn mô lành muộn có $\\alpha/\\beta$ thấp đã thay đổi: một số khối u (như ung thư tiền liệt tuyến, ung thư vú) có $\\alpha/\\beta$ thấp hơn cả mô lành xung quanh, tạo cơ sở cho các phác đồ giảm phân liều (hypofractionation).',
            },
            {
              highlightLabel: 'Nhắm đích Con đường Sửa chữa DNA, Thiếu oxy & Mạch máu',
              description:
                'Ức chế con đường EGFR làm suy giảm sửa chữa đứt gãy sợi kép DNA (ví dụ dùng cetuximab trong ung thư đầu cổ); khai thác cơ chế đáp ứng thiếu oxy dao động và ức chế yếu tố tăng trưởng nội mô mạch máu (VEGF) để tăng hiệu quả xạ trị.',
            },
          ],
        },
        flowDiagram: {
          diagramTitle: 'HỘI TỤ CÔNG NGHỆ CHÍNH XÁC & SINH HỌC PHÂN TỬ TRONG XẠ TRỊ',
          inputNode: 'Kỹ thuật Chiếu xạ Chính xác Cao (IMRT / SBRT / IGRT)',
          branches: [
            {
              stepTitle: '1. Hướng Hình ảnh Sinh học & Phân liều Mới',
              detail: 'PET/CT, fMRI → Dose painting; tận dụng α/β thấp của u (vú, tiền liệt tuyến) để giảm phân liều.',
              subNote: 'Biologically based treatment planning',
            },
            {
              stepTitle: '2. Hướng Sinh học Phân tử & Vi môi trường U',
              detail: 'Genome-wide, RNAi, ức chế EGFR (sửa chữa DSB), nhắm đích thiếu oxy & VEGF.',
              subNote: 'Tăng nhạy xạ đặc hiệu khối u, bảo vệ mô lành',
            },
          ],
          outcomes: [
            {
              outcomeName: 'Xạ trị Cá thể hóa (Individualized RT)',
              status: 'positive',
              impact: 'Dự báo chính xác bệnh nhân nào đáp ứng tốt và ai có nguy cơ biến chứng nặng',
            },
            {
              outcomeName: 'Mở rộng Chỉ số Điều trị',
              status: 'positive',
              impact: 'Tối ưu đồng thời cả yếu tố vật lý (liều cao/fx, IGRT) và yếu tố sinh học phân tử',
            },
          ],
          footerFormulaOrNote: 'Ung thư học bức xạ luôn nằm ở giao điểm giữa Vật lý, Sinh học và Y học.',
        },
        comparisonCards: [
          {
            cardTitle: 'Sinh học Bức xạ Cổ điển vs. Hiện đại',
            themeColor: 'cyan',
            items: [
              {
                term: 'Cổ điển (Classic Radiobiology)',
                explanation:
                  'Tập trung vào mô hình LQ, hiện tượng sửa chữa tổn thương dưới gây chết (SLD) và có thể gây chết (PLD), cùng vai trò tái sinh sản trong phân liều.',
              },
              {
                term: 'Hiện đại (Molecular Radiation Oncology)',
                explanation:
                  'Giải mã con đường tín hiệu sửa chữa base/SSB/DSB (ví dụ EGFR–DSB), đa gen (genome-wide), miễn dịch xạ trị và vi môi trường thiếu oxy/VEGF.',
              },
            ],
          },
          {
            cardTitle: "Thay đổi 'Giáo điều' về Tỷ số α/β",
            themeColor: 'rose',
            items: [
              {
                term: 'Quan niệm cũ',
                explanation:
                  'Mọi khối u có α/β cao (như đầu cổ, phổi) tương tự mô sớm, còn mô lành phản ứng muộn luôn có α/β thấp.',
              },
              {
                term: 'Quan niệm mới (Phân hóa theo loại u)',
                explanation:
                  'Ung thư tiền liệt tuyến và vú có α/β thấp hơn mô lành kế cận, dẫn đến sự bùng nổ của phác đồ giảm phân liều (hypofractionation).',
              },
            ],
          },
        ],
        deepDiveNote: {
          clinicalSignificance:
            'Cả bác sĩ xạ trị và kỹ sư vật lý y khoa thế hệ mới đều cần nắm vững đồng thời nền tảng vật lý (giao liều chính xác, hình ảnh phân tử) lẫn sinh học phân tử (tỷ số α/β đặc thù từng loại u, con đường sửa chữa DSB như EGFR, thiếu oxy và đáp ứng miễn dịch) để triển khai kế hoạch điều trị dựa trên sinh học.',
          keyEquations: [
            {
              name: 'Nguyên lý Giảm phân liều khi U có α/β thấp hơn Mô lành',
              latex: '\\left(\\frac{\\alpha}{\\beta}\\right)_{\\text{tumor}} < \\left(\\frac{\\alpha}{\\beta}\\right)_{\\text{normal}} \\implies \\text{Hypofractionation } (d \\uparrow)\\text{ có lợi}',
              variables:
                'Khi (\\alpha/\\beta)_tumor < (\\alpha/\\beta)_normal (ví dụ tiền liệt tuyến, vú), tăng liều mỗi phân liều d làm hiệu ứng sinh học lên u tăng nhanh hơn lên mô lành.',
            },
          ],
        },
      },
      quizzes: [
        {
          questionId: 'q-ch01-07-01',
          questionText:
            'Sự thay đổi quan niệm nào về tỷ số α/β đã thúc đẩy mạnh mẽ việc áp dụng các phác đồ giảm phân liều (hypofractionation) trong ung thư vú và tiền liệt tuyến?',
          options: [
            'Nhận thức rằng một số khối u (như tiền liệt tuyến, vú) có giá trị α/β thấp hơn cả mô lành xung quanh',
            'Phát hiện rằng mọi khối u đều có α/β cao hơn 20 Gy',
            'Mô hình LQ không còn áp dụng được cho tia X năng lượng cao',
            'Tất cả mô lành phản ứng muộn đều có α/β bằng 10 Gy',
          ],
          correctIndex: 0,
          explanation:
            "Mục 1.7 chỉ rõ 'giáo điều' cũ (u luôn có α/β cao, mô muộn có α/β thấp) đã thay đổi: một số khối u như tiền liệt tuyến và vú có α/β thấp hơn mô lành kế cận, mở đường cho giảm phân liều.",
        },
        {
          questionId: 'q-ch01-07-02',
          questionText:
            'Ví dụ kinh điển nào được nêu trong mục 1.7 về việc nhắm đích con đường sửa chữa đứt gãy sợi kép DNA (DSB) để cải thiện hiệu quả xạ trị ung thư đầu cổ?',
          options: [
            'Ức chế thụ thể yếu tố tăng trưởng biểu bì (EGFR, ví dụ cetuximab) kết hợp xạ trị',
            'Bổ sung vitamin C liều cao sau chiếu xạ',
            'Sử dụng EDTA để tăng thanh thải thận',
            'Giảm độ phân giải lưới tính liều xuống 5 mm',
          ],
          correctIndex: 0,
          explanation:
            'Mục 1.7 nêu rõ mối liên hệ giữa con đường thụ thể yếu tố tăng trưởng biểu bì (EGFR) và sửa chữa đứt gãy sợi kép DNA: ức chế EGFR có thể cải thiện hiệu quả xạ trị ở một số ung thư đầu và cổ.',
        },
        {
          questionId: 'q-ch01-07-03',
          questionText:
            "Khái niệm 'Biological targeting', 'Dose painting' và 'Theragnostic imaging' ra đời từ sự kết hợp giữa kỹ thuật nào?",
          options: [
            'Phẫu thuật nội soi và hóa trị liều cao',
            'Xạ trị điều biến cường độ (IMRT) kết hợp với hình ảnh chức năng như fMRI và PET/CT',
            'Xạ trị áp sát cổ tử cung và siêu âm ổ bụng',
            'Đo nhịp thở và thử nghiệm tạo khuẩn lạc trên đĩa',
          ],
          correctIndex: 1,
          explanation:
            'Mục 1.7 nêu rõ việc kết hợp điều biến cường độ (intensity modulation) với các phương tiện hình ảnh chức năng như fMRI và PET/CT đã dẫn đến các khái niệm nhắm đích sinh học, vẽ liều (dose painting) và theragnostic imaging.',
        },
      ],
    },
  ],
};
