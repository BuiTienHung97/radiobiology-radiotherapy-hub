import React, { useMemo, useState } from 'react';
import type { ChartConfiguration } from 'chart.js';
import { Award, BookOpen, CheckCircle2, ClipboardCheck, GraduationCap, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/protocols';
import { calcOER } from '../math/radiobiology';
import { ChapterLessonsView } from './ChapterLessonsView';
import { ChartCanvas } from './ChartCanvas';
import { InlineRichText, MathFormula } from './MathFormula';
import {
  CellCycleDiagram,
  DnaDamageDiagram,
  ImmuneAbscopalDiagram,
} from './RadiobiologyDiagrams';

interface Tab5Props {
  isDark: boolean;
  activeSection?: 'lessons' | 'handbook' | 'quiz';
}

export const Tab5Handbook: React.FC<Tab5Props> = ({ isDark, activeSection }) => {
  const [internalSubTab, setInternalSubTab] = useState<'lessons' | 'handbook' | 'quiz'>('lessons');
  const subTab = activeSection ?? internalSubTab;
  const setSubTab = setInternalSubTab;
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizFilter, setQuizFilter] = useState<'all' | 'calc' | 'theory'>('all');
  const [tcpShift, setTcpShift] = useState(0);

  const textColor = isDark ? '#cbd5e1' : '#334155';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';

  const filteredQuestions = useMemo(() => {
    return QUIZ_QUESTIONS.map((q, idx) => ({ ...q, origIdx: idx })).filter((item) => {
      if (quizFilter === 'all') return true;
      const isCalc = item.q.includes('[Bài tập]');
      return quizFilter === 'calc' ? isCalc : !isCalc;
    });
  }, [quizFilter]);

  const answeredCount = Object.keys(answers).length;
  const score = useMemo(
    () =>
      Object.entries(answers).reduce((acc, [qIdx, oIdx]) => {
        return acc + (QUIZ_QUESTIONS[Number(qIdx)]?.correct === oIdx ? 1 : 0);
      }, 0),
    [answers]
  );

  // 1. OER vs pO2 Chart
  const oerConfig = useMemo<ChartConfiguration<'line'>>(() => {
    const po2Values = [0, 0.5, 1, 2, 3, 5, 10, 15, 20, 30, 40, 60, 100];
    return {
      type: 'line',
      data: {
        labels: po2Values.map((p) => `${p}`),
        datasets: [
          {
            label: 'Low-LET (Photon / Electron): OER_max ≈ 2.9',
            data: po2Values.map((p) => Number(calcOER(p, 2.9, 3.0).toFixed(2))),
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.12)',
            fill: true,
            tension: 0.3,
            borderWidth: 2.5,
          },
          {
            label: 'High-LET (Ion Carbon / Alpha): OER ≈ 1.0 – 1.3',
            data: po2Values.map((p) => Number(calcOER(p, 1.3, 3.0).toFixed(2))),
            borderColor: '#f59e0b',
            borderDash: [5, 4],
            tension: 0.3,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              title: (items) => `pO2 = ${items[0].label} mmHg`,
              label: (item) => `${(item.dataset.label ?? '').split(':')[0]}: OER = ${item.parsed.y}`,
            },
          },
        },
        scales: {
          x: { ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Áp suất riêng phần Oxy pO₂ (mmHg)', color: textColor } },
          y: { min: 0.8, max: 3.2, ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Hệ số tăng cường Oxy (OER)', color: textColor } },
        },
      },
    };
  }, [textColor, gridColor]);

  // 2. LET vs RBE & OER Chart
  const letRbeConfig = useMemo<ChartConfiguration<'line'>>(() => {
    const letLabels = ['0.2 (Co-60)', '2 (Proton)', '10', '30', '60', '100 (Đỉnh)', '150 (Carbon)', '300 (Overkill)'];
    const rbeData = [1.0, 1.1, 1.4, 2.3, 3.8, 5.2, 4.1, 2.2];
    const oerData = [2.9, 2.8, 2.6, 2.1, 1.6, 1.2, 1.05, 1.0];
    return {
      type: 'line',
      data: {
        labels: letLabels,
        datasets: [
          {
            label: 'RBE (Hiệu quả Sinh học Tương đối)',
            data: rbeData,
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.12)',
            fill: true,
            tension: 0.35,
            borderWidth: 2.5,
          },
          {
            label: 'OER (Tỷ số tăng cường Oxy)',
            data: oerData,
            borderColor: '#f43f5e',
            borderDash: [5, 4],
            tension: 0.35,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } } },
        scales: {
          x: { ticks: { color: textColor, font: { size: 10 } }, grid: { color: gridColor }, title: { display: true, text: 'LET (keV/µm)', color: textColor } },
          y: { min: 0, max: 6, ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Giá trị RBE / OER', color: textColor } },
        },
      },
    };
  }, [textColor, gridColor]);

  // 3. TCP vs NTCP Therapeutic Window Chart
  const tcpNtcpConfig = useMemo<ChartConfiguration<'line'>>(() => {
    const doses = Array.from({ length: 21 }, (_, i) => 30 + i * 3);
    const sigmoid = (D: number, D50: number, k: number) => 100 / (1 + Math.exp(-(D - D50) / k));
    return {
      type: 'line',
      data: {
        labels: doses.map((d) => `${d}`),
        datasets: [
          {
            label: 'TCP — Xác suất kiểm soát khối u (%)',
            data: doses.map((d) => Number(sigmoid(d, 58 - tcpShift, 4.2).toFixed(1))),
            borderColor: '#06b6d4',
            backgroundColor: 'rgba(6, 182, 212, 0.12)',
            fill: true,
            tension: 0.3,
            borderWidth: 2.5,
            pointRadius: 0,
          },
          {
            label: 'NTCP — Xác suất biến chứng mô lành (%)',
            data: doses.map((d) => Number(sigmoid(d, 72 + tcpShift * 0.5, 4.0).toFixed(1))),
            borderColor: '#f43f5e',
            backgroundColor: 'rgba(244, 63, 94, 0.1)',
            fill: true,
            tension: 0.3,
            borderWidth: 2.5,
            pointRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } } },
        scales: {
          x: { ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Liều xạ trị EQD2 (Gy)', color: textColor } },
          y: { min: 0, max: 100, ticks: { color: textColor }, grid: { color: gridColor }, title: { display: true, text: 'Xác suất (%)', color: textColor } },
        },
      },
    };
  }, [tcpShift, textColor, gridColor]);

  return (
    <div className="space-y-6">
      {/* Sub-navigation inside Tab 5 (hidden when controlled directly from Sidebar) */}
      {!activeSection && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSubTab('lessons')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              subTab === 'lessons'
                ? 'bg-cyan-500 text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-obsidian-800'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Bài học Theo Chương (Chương 1–3 • 20 Bài)</span>
          </button>
          <button
            onClick={() => setSubTab('handbook')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              subTab === 'handbook'
                ? 'bg-cyan-500 text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-obsidian-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Giáo trình Lý thuyết &amp; Đồ thị</span>
          </button>
          <button
            onClick={() => setSubTab('quiz')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              subTab === 'quiz'
                ? 'bg-cyan-500 text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-obsidian-800'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>Ngân hàng Kiểm tra ({QUIZ_QUESTIONS.length} Câu)</span>
          </button>
        </div>

        <div className="text-xs font-mono text-slate-500 dark:text-slate-400 px-2">
          Điểm ngân hàng: <strong className="text-cyan-600 dark:text-cyan-400">{score}/{QUIZ_QUESTIONS.length}</strong>
        </div>
      </div>
      )}

      {/* ==================== SUBTAB 0: STRUCTURED CHAPTER LESSONS ==================== */}
      {subTab === 'lessons' && <ChapterLessonsView />}

      {/* ==================== SUBTAB A: COMPREHENSIVE HANDBOOK ==================== */}
      {subTab === 'handbook' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-5">

            {/* Chapter 1 */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <h2 className="text-base font-bold text-cyan-600 dark:text-cyan-400">
                  Chương 1: Vật lý – Hóa học Bức xạ, Tổn thương DNA &amp; Chết tế bào
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">Cơ bản</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Quá trình tương tác bức xạ ion hóa với mô sinh học diễn ra qua 3 giai đoạn thời gian liên tiếp:<br />
                • <strong>Giai đoạn Vật lý (<MathFormula tex="\sim 10^{-15}\text{ s}" />):</strong> Photon/hạt mang điện đánh bật electron khỏi quỹ đạo nguyên tử (ion hóa) hoặc nâng mức năng lượng (kích thích).<br />
                • <strong>Giai đoạn Hóa học (<MathFormula tex="10^{-12} - 10^{-5}\text{ s}" />):</strong> Thủy phân nước (<MathFormula tex="\text{H}_2\text{O} \rightarrow \text{H}_2\text{O}^+ + e^-_{\text{aq}}" />) sinh ra các gốc tự do cực hoạt động, quan trọng nhất là gốc hydroxyl (<MathFormula tex="\text{OH}^\bullet" />) khuếch tán <MathFormula tex="\sim 4\text{ nm}" /> gây <strong>~70% tổn thương DNA</strong> với bức xạ Photon (<em>Tác dụng gián tiếp</em>). Ngược lại, <em>Tác dụng trực tiếp</em> chiếm ưu thế với bức xạ High-LET.<br />
                • <strong>Giai đoạn Sinh học (giờ – nhiều năm):</strong> Ở liều <MathFormula tex="1\text{ Gy}" />, mỗi tế bào chịu khoảng <MathFormula tex="1000\text{ SSB}" /> (đứt sợi đơn — dễ sửa chữa qua BER) và <MathFormula tex="\sim 40\text{ DSB}" /> (đứt sợi kép — tổn thương chí mạng chính).
              </p>
              <DnaDamageDiagram />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
                  <strong className="text-cyan-600 dark:text-cyan-400">2 Con đường Sửa chữa DSB:</strong><br />
                  • <strong>NHEJ</strong> (Ku70/80, DNA-PKcs, Ligase IV): Nhanh, hoạt động ở mọi pha chu kỳ nhưng dễ gây đột biến mất đoạn.<br />
                  • <strong>HRR</strong> (ATM, BRCA1/2, RAD51): Chính xác tuyệt đối nhờ dùng nhiễm sắc thể chị em làm khuôn, chỉ hoạt động ở pha S/G2.
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
                  <strong className="text-rose-600 dark:text-rose-400">Các kiểu Chết tế bào do Bức xạ:</strong><br />
                  • <strong>Mitotic Catastrophe (Chết nguyên phân):</strong> Cơ chế chính ở hầu hết khối u đặc (tế bào chết sau 1–3 lần phân chia lỗi).<br />
                  • <strong>Apoptosis:</strong> Chiếm ưu thế ở Lymphocyte, Lymphoma, tinh hoàn.<br />
                  • <strong>Senescence:</strong> Ngừng phân chia vĩnh viễn nhưng vẫn sống chuyển hóa.
                </div>
              </div>
            </div>

            {/* Chapter 2 */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <h2 className="text-base font-bold text-cyan-600 dark:text-cyan-400">
                  Chương 2: Mô hình Sống sót Tế bào (Target Theory → LQ → Giới hạn Liều cao)
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">Cốt lõi</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Độ sống sót tế bào (<MathFormula tex="SF" />) được đo bằng <em>Clonogenic Assay</em> (khả năng tạo khuẩn lạc <MathFormula tex="\ge 50" /> tế bào con). Mô hình <strong>Linear-Quadratic (LQ)</strong> là tiêu chuẩn vàng trong xạ trị lâm sàng:
              </p>
              <MathFormula tex="SF(D) = \exp\left[-(\alpha D + \beta D^2)\right] \qquad \text{Phân liều } n\text{ lần liều } d:\; SF = \exp\left[-D(\alpha + \beta d)\right]" block />
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                • <strong><MathFormula tex="\alpha" /> (<MathFormula tex="\text{Gy}^{-1}" />):</strong> Thành phần tuyến tính (1 hạt xuyên qua gây DSB kép không sửa được — chi phối ở liều thấp).<br />
                • <strong><MathFormula tex="\beta" /> (<MathFormula tex="\text{Gy}^{-2}" />):</strong> Thành phần toàn phương (tích lũy 2 sự kiện độc lập — chi phối ở liều cao và có thể sửa chữa được giữa các phân liều).<br />
                • <strong>Tỷ số <MathFormula tex="\alpha/\beta" /> (Gy):</strong> Mức liều mà tại đó <MathFormula tex="\alpha D = \beta D^2" />.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/70">
                <table className="w-full text-xs">
                  <thead className="bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300">
                    <tr>
                      <th className="py-2 px-3 text-left">Nhóm mô / Bệnh lý</th>
                      <th className="py-2 px-2 text-center"><MathFormula tex="\alpha/\beta" /> (Gy)</th>
                      <th className="py-2 px-3 text-left">Ý nghĩa phân liều lâm sàng</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    <tr>
                      <td className="py-2 px-3 font-medium">Tủy sống, Thân não, Mô não lành</td>
                      <td className="py-2 px-2 text-center font-mono text-rose-500 font-bold">2.0</td>
                      <td className="py-2 px-3">Đáp ứng muộn; cực nhạy với tăng liều/fx <MathFormula tex="d" />.</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium">Phổi, Tim, Trực tràng, Thận, Xương</td>
                      <td className="py-2 px-2 text-center font-mono text-rose-500 font-bold">3.0</td>
                      <td className="py-2 px-3">Cần giữ <MathFormula tex="d" /> thấp hoặc tối ưu DVH để bảo vệ OAR.</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium">Ung thư Tuyến tiền liệt</td>
                      <td className="py-2 px-2 text-center font-mono text-cyan-500 font-bold">1.5</td>
                      <td className="py-2 px-3">Thấp hơn OAR (<MathFormula tex="3\text{ Gy}" />) → Rất có lợi khi giảm phân liều (CHHiP, SBRT).</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium">Ung thư Vú</td>
                      <td className="py-2 px-2 text-center font-mono text-cyan-500 font-bold">3.5 – 4.0</td>
                      <td className="py-2 px-3">Tương đương mô lành → Giảm phân liều (START-B, FAST-Forward) hiệu quả cao.</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-medium">U biểu mô (Đầu cổ, Phổi NSCLC, CTC) &amp; Mô cấp</td>
                      <td className="py-2 px-2 text-center font-mono text-emerald-500 font-bold">10.0</td>
                      <td className="py-2 px-3">Đường cong thẳng hơn; nhạy với tổng liều và thời gian điều trị <MathFormula tex="T" />.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
                <strong>Nâng cao — Giới hạn LQ ở liều siêu cao (<MathFormula tex="d > 10 - 15\text{ Gy/fx}" /> trong SRS/SBRT):</strong> Mô hình LQ thuần túy uốn cong xuống quá nhanh nên phóng đại mức chết tế bào ở liều cao. Thực tế đường cong trở nên thẳng hơn (mô hình <em>Universal Survival Curve — USC</em> hoặc <em>LQ-L</em>), đồng thời xuất hiện thêm cơ chế <strong>phá hủy nội mô vi mạch (ASMase/Ceramide)</strong> và <strong>đáp ứng miễn dịch</strong>.
              </div>
            </div>

            {/* Chapter 3 */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <h2 className="text-base font-bold text-cyan-600 dark:text-cyan-400">
                  Chương 3: BED, EQD2, Cộng liều &amp; Mô hình TCP / NTCP
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">Tính toán Lâm sàng</span>
              </div>
              <MathFormula tex="\text{BED} = n d \left(1 + \frac{d}{\alpha/\beta}\right), \qquad \text{EQD2} = D \cdot \frac{d + \alpha/\beta}{2 + \alpha/\beta} = \frac{\text{BED}}{1 + \frac{2}{\alpha/\beta}}" block />
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                • <strong>Nguyên tắc cộng liều sinh học:</strong> Không bao giờ cộng trực tiếp liều vật lý (<MathFormula tex="\text{Gy}" />) khi phối hợp 2 phác đồ khác phân liều (ví dụ EBRT <MathFormula tex="45\text{ Gy}/25\text{ fx}" /> + Brachytherapy <MathFormula tex="7\text{ Gy}\times 4\text{ fx}" /> hoặc Tái chiếu xạ). Phải quy đổi từng phần về <MathFormula tex="\text{EQD2}" /> với đúng <MathFormula tex="\alpha/\beta" /> của từng mô rồi mới cộng.<br />
                • <strong>TCP (Tumor Control Probability):</strong> Theo thống kê Poisson, <MathFormula tex="\text{TCP} = \exp(-N_0 \cdot SF)" /> với <MathFormula tex="N_0" /> là số tế bào gốc khối u (<MathFormula tex="\sim 10^9\text{ tế bào/cm}^3" />). Muốn đạt TCP &gt; 90%, cần giảm <MathFormula tex="SF" /> xuống <MathFormula tex="< 10^{-10}" />.<br />
                • <strong>NTCP (Normal Tissue Complication Probability) &amp; Kiến trúc Cơ quan:</strong><br />
                &nbsp;&nbsp;– <em>Cơ quan nối tiếp (Serial — Tủy sống, Dây thần kinh thị, Thân não):</em> Chỉ cần 1 điểm nhỏ vượt ngưỡng là mất chức năng toàn bộ → Kiểm soát chặt <strong><MathFormula tex="D_{\max}" /> / <MathFormula tex="D_{0.03\text{cc}}" /></strong>.<br />
                &nbsp;&nbsp;– <em>Cơ quan song song (Parallel — Phổi, Gan, Thận, Tuyến mang tai):</em> Có đơn vị chức năng dự phòng → Kiểm soát chặt <strong><MathFormula tex="D_{\text{mean}}" /></strong> và các ngưỡng thể tích (<strong><MathFormula tex="V_{20}, V_{30}" /></strong>).
              </p>
            </div>

            {/* Chapter 4 */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <h2 className="text-base font-bold text-cyan-600 dark:text-cyan-400">
                  Chương 4: Nguyên lý 6R trong Sinh học Bức xạ Hiện đại
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/15 text-purple-600 dark:text-purple-400">Nâng cao</span>
              </div>
              <CellCycleDiagram />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
                  <strong className="text-cyan-600 dark:text-cyan-400">1. Repair (Sửa chữa):</strong> Mô lành sửa chữa tổn thương dưới liều (<MathFormula tex="T_{1/2}\approx 1.5 - 4\text{ h}" />). Khi chiếu BID bắt buộc cách nhau <MathFormula tex="\ge 6\text{ h}" /> (tủy sống <MathFormula tex="\ge 8\text{ h}" />) để tránh <em>Incomplete Repair</em>.
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
                  <strong className="text-emerald-600 dark:text-emerald-400">2. Redistribution (Tái phân bố):</strong> Tế bào sống sót ở pha S kháng xạ tiến vào pha <MathFormula tex="G_2/M" /> nhạy xạ trước phân liều kế tiếp (kiểm soát bởi ATM/ATR–Chk1/Chk2).
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
                  <strong className="text-amber-600 dark:text-amber-400">3. Reoxygenation (Tái oxy hóa):</strong> Khắc phục thiếu oxy mạn tính (vùng cách mạch máu <MathFormula tex=">100-150\,\mu\text{m}" />) và thiếu oxy cấp tính (co mạch tạm thời) giữa các phân liều.
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
                  <strong className="text-purple-600 dark:text-purple-400">4. Repopulation (Tái tăng sinh):</strong> U biểu mô kích hoạt tái tăng sinh nhanh sau <MathFormula tex="T_k \approx 21-28\text{ ngày}" />, gây mất <MathFormula tex="K = \frac{\ln 2}{\alpha T_{\text{pot}}} \approx 0.6-0.9\text{ Gy/ngày}" />.
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
                  <strong className="text-indigo-600 dark:text-indigo-400">5. Radiosensitivity (Steel&apos;s 5th R):</strong> Độ nhạy nội tại (<MathFormula tex="SF_2" />) quyết định bởi đột biến sửa chữa DNA (<MathFormula tex="ATM, BRCA, TP53" />), mở đường cho cá thể hóa liều (<em>GARD</em>).
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/60">
                  <strong className="text-rose-600 dark:text-rose-400">6. Reactivation (Miễn dịch — 6th R):</strong> Chết sinh miễn dịch (ICD), trục <strong>cGAS-STING → IFN-I</strong> (tối ưu ở <MathFormula tex="8\text{ Gy}\times 3\text{ fx}" />, bị TREX1 ức chế ở <MathFormula tex=">12-18\text{ Gy}" />) tạo <strong>Hiệu ứng Abscopal</strong>.
                </div>
              </div>
              <ImmuneAbscopalDiagram />
            </div>

            {/* Chapter 5 & 6 */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <h2 className="text-base font-bold text-cyan-600 dark:text-cyan-400">
                  Chương 5: Chiến lược Phân liều, Hóa-Xạ trị, Suất liều &amp; Tái chiếu xạ
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/15 text-purple-600 dark:text-purple-400">Lâm sàng Nâng cao</span>
              </div>
              <div className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  • <strong>4 Chiến lược Phân liều:</strong> <em>Conventional</em> (<MathFormula tex="1.8-2\text{ Gy/fx}" />); <em>Hyperfractionation</em> (<MathFormula tex="1.1-1.2\text{ Gy/fx}" /> BID, tăng tổng liều để bảo vệ mô muộn); <em>Accelerated</em> (6 fx/tuần — DAHANCA, chống tái tăng sinh nhanh); và <em>Hypofractionation / SBRT</em> (rút ngắn thời gian, tận dụng <MathFormula tex="\alpha/\beta" /> thấp hoặc liều hủy diệt cao).
                </p>
                <p>
                  • <strong>Hóa - Xạ trị đồng thời (Chemoradiation):</strong> Dựa trên 4 cơ chế của Steel &amp; Peckham, nổi bật nhất là <strong>Hợp tác không gian</strong> (xạ diệt u tại chỗ, hóa chất diệt vi di căn) và <strong>Tăng nhạy phóng xạ</strong> (Cisplatin tạo liên kết chéo DNA cản trở NHEJ/HRR; 5-FU/Capecitabine ức chế tổng hợp dTMP giữ tế bào ở pha nhạy; Temozolomide alkyl hóa DNA; Cetuximab ức chế EGFR).
                </p>
                <p>
                  • <strong>Hiệu ứng Suất liều (Dose-Rate Effect) &amp; FLASH-RT:</strong> Ở suất liều rất thấp (LDR Brachytherapy <MathFormula tex="<0.1\text{ Gy/h}" />), sửa chữa xảy ra ngay trong lúc chiếu khiến đường cong sống sót thẳng ra. Ngược lại, công nghệ tương lai <strong>FLASH-RT</strong> (suất liều siêu cao <MathFormula tex=">40\text{ Gy/s}" />) tiêu thụ oxy tức thời trong mô lành, giúp giảm mạnh độc tính mô lành mà vẫn giữ nguyên hiệu quả diệt u.
                </p>
                <p>
                  • <strong>Độc tính Cấp vs. Muộn &amp; Tái chiếu xạ (Re-irradiation):</strong> Độc tính cấp (&lt;90 ngày: viêm da, viêm niêm mạc) liên quan mô tăng sinh nhanh và hồi phục tốt. Độc tính muộn (&gt;90 ngày: xơ hóa, liệt tủy, hoại tử não) thường không hồi phục hoàn toàn; tuy nhiên tủy sống có thể hồi phục ~50–70% dung nạp sau 1–2 năm khi cân nhắc tái chiếu xạ.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Interactive Charts */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold">Đồ thị TCP / NTCP &amp; Cửa sổ Điều trị</h3>
                <span className="text-[11px] font-mono text-cyan-500">Therapeutic Window</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Kéo thanh trượt để mô phỏng tác dụng của phân liều chuẩn / chất tăng nhạy phóng xạ làm mở rộng khoảng cách giữa đường TCP (xanh) và NTCP (đỏ):
              </p>
              <div className="flex items-center justify-between gap-3 text-xs">
                <span>Mở rộng cửa sổ điều trị: <strong className="text-cyan-500">+{tcpShift} Gy</strong></span>
                <input type="range" min="0" max="12" step="1" value={tcpShift} onChange={(e) => setTcpShift(parseInt(e.target.value, 10))} className="clinical-slider w-40" />
              </div>
              <div className="h-56"><ChartCanvas config={tcpNtcpConfig} /></div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm">
              <h3 className="text-sm font-bold mb-1">Mối liên hệ LET — RBE &amp; OER</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                <MathFormula tex="\text{RBE} = \frac{D_{\text{Photon}}}{D_{\text{Test}}}" /> đạt đỉnh tại <MathFormula tex="\text{LET} \approx 100\text{ keV}/\mu\text{m}" /> (trùng đường kính chuỗi xoắn kép DNA ~2 nm), sau đó giảm do hiệu ứng Overkill; đồng thời OER giảm từ <MathFormula tex="2.9 \rightarrow 1.0" />.
              </p>
              <div className="h-56"><ChartCanvas config={letRbeConfig} /></div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm">
              <h3 className="text-sm font-bold mb-1">Hiệu ứng Oxy (OER) theo áp suất <MathFormula tex="p\text{O}_2" /></h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                <InlineRichText text="Theo giả thuyết cố định gốc tự do ($\text{DNA}^\bullet + \text{O}_2 \rightarrow \text{DNA-OO}^\bullet$), độ nhạy Photon tăng vọt trong khoảng $p\text{O}_2 = 0 - 20\text{ mmHg}$, trong khi Ion nặng (High-LET) ít phụ thuộc oxy." />
              </p>
              <div className="h-56"><ChartCanvas config={oerConfig} /></div>
            </div>

            {/* Quick Summary Formula Card */}
            <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 dark:bg-cyan-950/20 p-5 space-y-2 text-xs">
              <h3 className="text-sm font-bold text-cyan-600 dark:text-cyan-400">Tóm tắt Công thức Vàng trong Xạ trị</h3>
              <div className="space-y-1.5 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                <div>1. LQ: <MathFormula tex="SF = \exp[-(\alpha D + \beta d D)]" /></div>
                <div>2. BED: <MathFormula tex="\text{BED} = D(1 + \frac{d}{\alpha/\beta})" /></div>
                <div>3. EQD2: <MathFormula tex="\text{EQD2} = D \cdot \frac{d + \alpha/\beta}{2 + \alpha/\beta}" /></div>
                <div>4. RCR Gap: <MathFormula tex="\text{BED}_{\text{corr}} = \text{BED} - K \cdot \max(0, T - T_k)" /></div>
                <div>5. OER: <MathFormula tex="\text{OER}(p\text{O}_2) = \frac{m \cdot p\text{O}_2 + K_{\text{O}_2}}{p\text{O}_2 + K_{\text{O}_2}}" /></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SUBTAB B: DEDICATED PRACTICE & ASSESSMENT PAGE ==================== */}
      {subTab === 'quiz' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-500">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base font-bold">Trang Bài tập &amp; Kiểm tra Kiến thức Sinh học Bức xạ</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Đã trả lời {answeredCount}/{QUIZ_QUESTIONS.length} câu • Điểm đúng: <strong className="text-emerald-500">{score}</strong> ({QUIZ_QUESTIONS.length > 0 ? Math.round((score / QUIZ_QUESTIONS.length) * 100) : 0}%)
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-100 dark:bg-obsidian-800 text-xs">
                {[
                  { id: 'all' as const, label: 'Tất cả (15)' },
                  { id: 'theory' as const, label: 'Lý thuyết (11)' },
                  { id: 'calc' as const, label: 'Bài tập tính toán (4)' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setQuizFilter(f.id)}
                    className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                      quizFilter === f.id
                        ? 'bg-white dark:bg-obsidian-900 text-cyan-600 dark:text-cyan-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setAnswers({})}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-obsidian-800 font-medium"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm lại toàn bộ</span>
              </button>
            </div>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-obsidian-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${(answeredCount / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredQuestions.map((qObj) => {
              const qIdx = qObj.origIdx;
              const userChoice = answers[qIdx];
              const isAnswered = userChoice !== undefined;
              const isCorrect = userChoice === qObj.correct;

              return (
                <div
                  key={qIdx}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
                        Câu {qIdx + 1} / {QUIZ_QUESTIONS.length}
                      </span>
                      {qObj.category && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          {qObj.category}
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-semibold mb-3 leading-relaxed">
                      <InlineRichText text={qObj.q} />
                    </div>
                    <div className="space-y-2">
                      {qObj.options.map((opt, oIdx) => {
                        let cls = 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-800/50 hover:border-cyan-500';
                        if (isAnswered) {
                          if (oIdx === qObj.correct) {
                            cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-medium';
                          } else if (oIdx === userChoice) {
                            cls = 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
                          } else {
                            cls = 'border-slate-200 dark:border-slate-800 opacity-55';
                          }
                        }
                        return (
                          <button
                            key={oIdx}
                            disabled={isAnswered}
                            onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-all ${cls}`}
                          >
                            <span className="font-mono font-bold mr-2 text-cyan-600 dark:text-cyan-400">
                              {String.fromCharCode(65 + oIdx)}.
                            </span>
                            <InlineRichText text={opt} />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-4 p-3 rounded-xl text-xs leading-relaxed flex gap-2 ${
                        isCorrect
                          ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-200 border border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-800 dark:text-amber-200 border border-amber-500/30'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <strong>{isCorrect ? 'Chính xác!' : 'Chưa chính xác.'}</strong>{' '}
                        <InlineRichText text={qObj.explanation} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
