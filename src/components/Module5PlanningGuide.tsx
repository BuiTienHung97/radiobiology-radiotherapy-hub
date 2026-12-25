import React from 'react';
import { AlertTriangle, CheckCircle2, Cpu, MonitorCheck, Sliders, Zap } from 'lucide-react';
import {
  BEAM_SETUP_GUIDES,
  MONACO_WBRT_3D_GUIDE,
  OPTIMIZATION_STRATEGIES,
  SPECIAL_TECHNIQUES,
} from '../data/knowledgeAtlasData';

interface Module5Props {
  mode: 'm5_beams' | 'm5_optimization' | 'm5_special';
}

export const Module5PlanningGuide: React.FC<Module5Props> = ({ mode }) => {
  if (mode === 'm5_beams') {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-base font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
              <Cpu className="w-5 h-5" />
              <span>5.1. Kỹ thuật &amp; Bố trí Chùm tia (Gantry, Collimator &amp; Năng lượng)</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Gợi ý lựa chọn mức năng lượng (6 MV, 10 MV, 6 MV FFF, Electron), góc Gantry và góc Collimator tối ưu cho từng kỹ thuật chiếu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BEAM_SETUP_GUIDES.map((b, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-obsidian-800/50 space-y-2.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-cyan-600 dark:text-cyan-400">
                    {b.technique}
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 font-semibold">
                    {b.energy.split('(')[0].trim()}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">Năng lượng: </span>
                  <span className="text-slate-600 dark:text-slate-300">{b.energy}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">Gantry &amp; Collimator: </span>
                  <span className="text-slate-600 dark:text-slate-300">{b.gantryCollimator}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">Chỉ định điển hình: </span>
                  <span className="text-slate-600 dark:text-slate-300">{b.indication}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                  <strong>Mẹo vật lý:</strong> {b.tips}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated Elekta Monaco 3D-CRT WBRT Planning Guide */}
        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-base font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
              <MonitorCheck className="w-5 h-5 shrink-0" />
              <span>{MONACO_WBRT_3D_GUIDE.title}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {MONACO_WBRT_3D_GUIDE.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {MONACO_WBRT_3D_GUIDE.steps.map((step, sIdx) => (
              <div
                key={sIdx}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-obsidian-800/50 space-y-2.5 text-xs"
              >
                <div className="text-sm font-bold text-cyan-700 dark:text-cyan-400">
                  {step.stepTitle}
                </div>
                <div className="space-y-2">
                  {step.items.map((it, iIdx) => (
                    <div key={iIdx} className="leading-relaxed">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {it.label}:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">{it.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/25 space-y-1.5 text-xs">
            <div className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Tiêu chí Kiểm tra Kế hoạch (Plan Check) trước khi Duyệt</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
              {MONACO_WBRT_3D_GUIDE.qcChecklist.map((qc, qIdx) => (
                <li key={qIdx}>{qc}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'm5_optimization') {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-base font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
              <Sliders className="w-5 h-5" />
              <span>5.2. Chiến lược Tối ưu hóa IMRT / VMAT (Cấu trúc Phụ trợ &amp; Objectives)</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Hướng dẫn tạo Ring, Shell, Avoid, OAR-PTV và thiết lập hàm mục tiêu (Objectives) tránh xung đột liều
            </p>
          </div>

          <div className="space-y-3">
            {OPTIMIZATION_STRATEGIES.map((opt, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-obsidian-800/50 space-y-2 text-xs"
              >
                <div className="text-sm font-bold text-slate-800 dark:text-slate-100">{opt.title}</div>
                <div className="text-slate-600 dark:text-slate-300">
                  <strong>Mục đích:</strong> {opt.purpose}
                </div>
                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-obsidian-900 font-mono text-cyan-600 dark:text-cyan-400 border border-slate-200 dark:border-slate-700">
                  {opt.formulaOrMethod}
                </div>
                <div className="text-emerald-700 dark:text-emerald-300">
                  <strong>Đặt hàm mục tiêu (Objectives):</strong> {opt.objectiveGuide}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // mode === 'm5_special'
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 p-5 shadow-sm space-y-4">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-base font-bold text-amber-600 dark:text-amber-400 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            <span>5.3. Kỹ thuật Lập kế hoạch Đặc biệt (CSI, CIED TG-203, MAR &amp; Bolus)</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Quy trình xử lý các tình huống vật lý lâm sàng phức tạp theo chuẩn AAPM &amp; ESTRO
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {SPECIAL_TECHNIQUES.map((sp, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-obsidian-800/50 space-y-3 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">{sp.title}</h3>
                <span className="font-mono text-[10px] px-2.5 py-0.5 rounded bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-semibold">
                  {sp.standardRef}
                </span>
              </div>

              <ul className="space-y-1.5 list-disc list-inside text-slate-600 dark:text-slate-300 leading-relaxed">
                {sp.keyRules.map((rule, rIdx) => (
                  <li key={rIdx}>{rule}</li>
                ))}
              </ul>

              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-800 dark:text-amber-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                <span>
                  <strong>Cảnh báo An toàn:</strong> {sp.warningNote}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
