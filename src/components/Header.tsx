import React from 'react';
import { Calculator, Cpu, Menu, Moon, Sun } from 'lucide-react';
import type { TabId } from '../types/radiobiology';
import { NAVIGATION_GROUPS } from './SidebarNav';

interface HeaderProps {
  activeTab: TabId;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  isDark,
  onToggleTheme,
  onOpenMobileMenu,
}) => {
  // Find active breadcrumb info
  let activeBreadcrumb = '';
  for (const grp of NAVIGATION_GROUPS) {
    for (const mod of grp.modules) {
      const found = mod.items.find((it) => it.id === activeTab);
      if (found) {
        activeBreadcrumb = `${mod.groupTitle}: ${mod.moduleTitle} / ${found.code} ${found.label}`;
      }
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-obsidian-900/90 backdrop-blur">
      <div className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50"
            aria-label="Mở menu điều hướng"
          >
            <Menu className="w-4 h-4" />
          </button>

          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Radiobiology Simulator <span className="text-cyan-600 dark:text-cyan-400">&amp; Clinical Calculator</span>
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                <Cpu className="w-2.5 h-2.5" /> All-in-One RT Hub
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[65vw] sm:max-w-none">
              {activeBreadcrumb || 'Mô phỏng Sinh học Bức xạ & Hỗ trợ Thực hành Vật lý Xạ trị'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden xl:inline-block text-[11px] px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25">
            NCCN • QUANTEC • HyTEC • TG-101 • TG-218
          </span>
          <button
            onClick={onToggleTheme}
            title="Chuyển đổi Dark / Light Mode"
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors"
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-700" />}
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
