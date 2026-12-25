import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  GitBranch,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { CHAPTER_01_DATA } from '../data/chapter01Lessons';
import { CHAPTER_02_DATA } from '../data/chapter02Lessons';
import { CHAPTER_03_DATA } from '../data/chapter03Lessons';
import { Chapter02DiagramRenderer } from './Chapter02Diagrams';
import { Chapter03DiagramRenderer } from './Chapter03Diagrams';
import { InlineRichText, MathFormula } from './MathFormula';

const ALL_CHAPTERS = [CHAPTER_01_DATA, CHAPTER_02_DATA, CHAPTER_03_DATA];

export const ChapterLessonsView: React.FC = () => {
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(2); // Default to newly added Chapter 3
  const [activeLessonIdx, setActiveLessonIdx] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const chapter = ALL_CHAPTERS[activeChapterIdx] ?? ALL_CHAPTERS[0];
  const lesson = chapter.lessons[activeLessonIdx] ?? chapter.lessons[0];

  const handleSelectChapter = (idx: number) => {
    setActiveChapterIdx(idx);
    setActiveLessonIdx(0);
  };

  const lessonQuizStats = useMemo(() => {
    const total = lesson.quizzes.length;
    const answered = lesson.quizzes.filter((q) => quizAnswers[q.questionId] !== undefined).length;
    const correct = lesson.quizzes.filter(
      (q) => quizAnswers[q.questionId] === q.correctIndex
    ).length;
    return { total, answered, correct };
  }, [lesson, quizAnswers]);

  const totalChapterProgress = useMemo(() => {
    const allQuizzes = chapter.lessons.flatMap((l) => l.quizzes);
    const answered = allQuizzes.filter((q) => quizAnswers[q.questionId] !== undefined).length;
    const correct = allQuizzes.filter((q) => quizAnswers[q.questionId] === q.correctIndex).length;
    return { total: allQuizzes.length, answered, correct };
  }, [chapter.lessons, quizAnswers]);

  const resetLessonQuiz = () => {
    setQuizAnswers((prev) => {
      const next = { ...prev };
      for (const q of lesson.quizzes) {
        delete next[q.questionId];
      }
      return next;
    });
  };

  return (
    <div className="space-y-5">
      {/* Chapter Selector Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {ALL_CHAPTERS.map((ch, idx) => {
          const isSelected = idx === activeChapterIdx;
          return (
            <button
              key={ch.chapterMeta.chapterNumber}
              onClick={() => handleSelectChapter(idx)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                isSelected
                  ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/50 shadow-sm'
                  : 'bg-white dark:bg-obsidian-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-cyan-400'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>
                Chương {ch.chapterMeta.chapterNumber}: {ch.lessons.length} Bài học
              </span>
            </button>
          );
        })}
      </div>

      {/* Chapter Header Banner */}
      <div className="rounded-2xl border border-cyan-500/30 bg-white dark:bg-obsidian-900 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Chương {chapter.chapterMeta.chapterNumber} • {chapter.lessons.length} Bài học Tương tác</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
            {chapter.chapterMeta.chapterTitle}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Nguồn: {chapter.chapterMeta.sourceReference}
          </p>
        </div>

        <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-obsidian-800/70 border border-slate-200 dark:border-slate-700/70">
          <Award className="w-5 h-5 text-amber-500 shrink-0" />
          <div className="text-xs">
            <div className="text-slate-400 text-[10px] uppercase font-semibold">
              Tiến độ Quiz Chương {chapter.chapterMeta.chapterNumber}
            </div>
            <div className="font-mono font-bold text-slate-800 dark:text-slate-100">
              {totalChapterProgress.correct}/{totalChapterProgress.total} câu đúng{' '}
              <span className="text-slate-400 font-normal">
                ({totalChapterProgress.answered} đã làm)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-column layout: Lesson Sidebar + Lesson Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Sidebar: Lesson List */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-3.5 shadow-sm space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1.5 pb-1">
            Danh sách Bài học ({chapter.lessons.length} bài)
          </div>
          <div className="space-y-1.5">
            {chapter.lessons.map((l, idx) => {
              const isActive = idx === activeLessonIdx;
              const lAnswered = l.quizzes.filter((q) => quizAnswers[q.questionId] !== undefined).length;
              const lCorrect = l.quizzes.filter((q) => quizAnswers[q.questionId] === q.correctIndex).length;
              const isCompleted = lAnswered === l.quizzes.length && l.quizzes.length > 0;

              return (
                <button
                  key={l.lessonId}
                  onClick={() => setActiveLessonIdx(idx)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    isActive
                      ? 'border-cyan-500 bg-cyan-500/10 ring-1 ring-cyan-500/40'
                      : 'border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-obsidian-800/40 hover:border-cyan-400/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-xs font-bold leading-snug ${
                        isActive
                          ? 'text-cyan-700 dark:text-cyan-300'
                          : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {l.title}
                    </span>
                    {isCompleted && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[10px]">
                    <span
                      className={`px-1.5 py-0.5 rounded font-semibold ${
                        l.difficulty === 'Cơ bản'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : l.difficulty === 'Trung bình'
                          ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                          : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {l.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Clock className="w-3 h-3" /> {l.estimatedMinutes} phút
                    </span>
                    <span className="ml-auto font-mono text-slate-400">
                      Quiz: {lCorrect}/{l.quizzes.length}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Main Content: Selected Lesson */}
        <div className="lg:col-span-8 space-y-5">
          {/* Lesson Header & Summary */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-semibold">
                    Bài {lesson.order}/{chapter.lessons.length}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300">
                    Mức độ: {lesson.difficulty}
                  </span>
                  <span className="text-[11px] inline-flex items-center gap-1 text-slate-400">
                    <Clock className="w-3 h-3" /> ~{lesson.estimatedMinutes} phút đọc
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  {lesson.title}
                </h3>
              </div>

              {lesson.recommendedWidgets.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {lesson.recommendedWidgets.map((w) => (
                    <span
                      key={w}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
                    >
                      Widget: {w}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="p-3.5 rounded-xl bg-cyan-500/5 border border-cyan-500/20 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              <InlineRichText text={lesson.contentBlocks.summarySection.intro} />
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-cyan-500" />
                Kiến thức Cốt lõi
              </div>
              <div className="space-y-2">
                {lesson.contentBlocks.summarySection.keyPoints.map((kp, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/50 border border-slate-200/70 dark:border-slate-800 text-xs leading-relaxed"
                  >
                    <div className="font-bold text-cyan-700 dark:text-cyan-400 mb-0.5">
                      • {kp.highlightLabel}
                    </div>
                    <div className="text-slate-600 dark:text-slate-300">
                      <InlineRichText text={kp.description} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Custom SVG Diagram if present */}
          {lesson.customDiagramId && lesson.customDiagramId.startsWith('ch02_') && (
            <Chapter02DiagramRenderer diagramId={lesson.customDiagramId} />
          )}
          {lesson.customDiagramId && lesson.customDiagramId.startsWith('ch03_') && (
            <Chapter03DiagramRenderer diagramId={lesson.customDiagramId} />
          )}

          {/* Custom Reference Table if present */}
          {lesson.customTable && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                {lesson.customTable.title}
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-xs">
                  <thead className="bg-slate-50 dark:bg-obsidian-800/80 text-slate-600 dark:text-slate-300">
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      {lesson.customTable.headers.map((h, i) => (
                        <th key={i} className="py-2 px-3 text-left font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {lesson.customTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/70 dark:hover:bg-obsidian-800/40">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-2 px-3 ${
                              cIdx === 0
                                ? 'font-semibold text-slate-800 dark:text-slate-100'
                                : 'text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {lesson.customTable.note && (
                <div className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                  {lesson.customTable.note}
                </div>
              )}
            </div>
          )}

          {/* Flow Diagram Block */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <GitBranch className="w-4 h-4" />
              <span>{lesson.contentBlocks.flowDiagram.diagramTitle}</span>
            </div>

            {/* Input Node */}
            <div className="flex justify-center">
              <div className="px-4 py-2 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-xs font-bold text-cyan-700 dark:text-cyan-300 text-center">
                {lesson.contentBlocks.flowDiagram.inputNode}
              </div>
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Branches */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {lesson.contentBlocks.flowDiagram.branches.map((br, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-indigo-500/25 bg-indigo-500/5 space-y-1"
                >
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-300">
                    {br.stepTitle}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {br.detail}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 pt-1">
                    ↳ {br.subNote}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center text-slate-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Outcomes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {lesson.contentBlocks.flowDiagram.outcomes.map((out, idx) => {
                const style =
                  out.status === 'positive'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : out.status === 'warning'
                    ? 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300';
                return (
                  <div key={idx} className={`p-3.5 rounded-xl border ${style}`}>
                    <div className="text-xs font-bold">{out.outcomeName}</div>
                    <div className="text-xs opacity-90 mt-1 leading-relaxed">{out.impact}</div>
                  </div>
                );
              })}
            </div>

            <div className="text-[11px] text-center text-slate-500 dark:text-slate-400 italic pt-1">
              {lesson.contentBlocks.flowDiagram.footerFormulaOrNote}
            </div>
          </div>

          {/* Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lesson.contentBlocks.comparisonCards.map((card, idx) => {
              const borderTone =
                card.themeColor === 'rose'
                  ? 'border-rose-500/30'
                  : card.themeColor === 'emerald'
                  ? 'border-emerald-500/30'
                  : card.themeColor === 'amber'
                  ? 'border-amber-500/30'
                  : 'border-cyan-500/30';
              const titleTone =
                card.themeColor === 'rose'
                  ? 'text-rose-600 dark:text-rose-400'
                  : card.themeColor === 'emerald'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : card.themeColor === 'amber'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-cyan-600 dark:text-cyan-400';

              return (
                <div
                  key={idx}
                  className={`rounded-2xl border ${borderTone} bg-white dark:bg-obsidian-900 p-4 shadow-sm space-y-3`}
                >
                  <div className={`text-xs font-bold uppercase tracking-wider ${titleTone}`}>
                    {card.cardTitle}
                  </div>
                  <div className="space-y-2.5">
                    {card.items.map((item, j) => (
                      <div
                        key={j}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-obsidian-800/60 text-xs space-y-1"
                      >
                        <div className="font-bold text-slate-800 dark:text-slate-100">
                          {item.term}
                        </div>
                        <div className="text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.explanation}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Deep Dive Note & Key Equations */}
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              <Lightbulb className="w-4 h-4" />
              <span>Ghi chú Lâm sàng Mở rộng &amp; Công thức Trọng tâm</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {lesson.contentBlocks.deepDiveNote.clinicalSignificance}
            </p>
            {lesson.contentBlocks.deepDiveNote.keyEquations.map((eq, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <div className="text-xs font-bold text-cyan-600 dark:text-cyan-400">{eq.name}</div>
                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-obsidian-800 overflow-x-auto">
                  <MathFormula tex={eq.latex} className="text-sm" />
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  <InlineRichText text={eq.variables} />
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Quiz for this Lesson */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-1.5 text-sm font-bold text-slate-800 dark:text-slate-100">
                <HelpCircle className="w-4 h-4 text-cyan-500" />
                <span>Trắc nghiệm Lượng giá — {lesson.title}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  Đúng {lessonQuizStats.correct}/{lessonQuizStats.total}
                </span>
                <button
                  onClick={resetLessonQuiz}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border border-slate-200 dark:border-slate-700 hover:border-cyan-400 text-slate-600 dark:text-slate-300"
                >
                  <RotateCcw className="w-3 h-3" /> Làm lại
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {lesson.quizzes.map((q, qIdx) => {
                const chosen = quizAnswers[q.questionId];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === q.correctIndex;

                return (
                  <div
                    key={q.questionId}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-obsidian-800/40 space-y-3"
                  >
                    <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100">
                      Câu {qIdx + 1}: {q.questionText}
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = chosen === oIdx;
                        const isRightOpt = q.correctIndex === oIdx;
                        let btnStyle =
                          'border-slate-200 dark:border-slate-700 bg-white dark:bg-obsidian-900 hover:border-cyan-400 text-slate-700 dark:text-slate-200';
                        if (isAnswered) {
                          if (isRightOpt) {
                            btnStyle =
                              'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold';
                          } else if (isPicked) {
                            btnStyle =
                              'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300';
                          } else {
                            btnStyle =
                              'border-slate-200/70 dark:border-slate-800 bg-white/50 dark:bg-obsidian-900/50 text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.questionId]: oIdx }))
                            }
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition-colors flex items-start gap-2 ${btnStyle}`}
                          >
                            <span className="font-mono font-bold shrink-0">
                              {String.fromCharCode(65 + oIdx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`p-3 rounded-xl text-xs leading-relaxed border ${
                          isCorrect
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                            : 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-200'
                        }`}
                      >
                        <div className="font-bold flex items-center gap-1.5 mb-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          {isCorrect ? 'Chính xác!' : `Chưa chính xác (Đáp án đúng: ${String.fromCharCode(65 + q.correctIndex)})`}
                        </div>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Prev / Next Lesson Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                disabled={activeLessonIdx === 0}
                onClick={() => setActiveLessonIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:border-cyan-400"
              >
                <ChevronLeft className="w-4 h-4" /> Bài trước
              </button>
              <button
                disabled={activeLessonIdx === chapter.lessons.length - 1}
                onClick={() =>
                  setActiveLessonIdx((i) => Math.min(chapter.lessons.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500 text-slate-950 disabled:opacity-40 hover:bg-cyan-400"
              >
                Bài tiếp theo <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
