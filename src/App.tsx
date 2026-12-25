import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Module3ClinicalProtocols } from './components/Module3ClinicalProtocols';
import { Module3OarQuantec } from './components/Module3OarQuantec';
import { Module4ContouringAtlas } from './components/Module4ContouringAtlas';
import { Module5PlanningGuide } from './components/Module5PlanningGuide';
import { SidebarNav } from './components/SidebarNav';
import { Tab1LQModel } from './components/Tab1LQModel';
import { Tab1_4TcpNtcp } from './components/Tab1_4TcpNtcp';
import { Tab2Protocols } from './components/Tab2Protocols';
import { Tab2_3DvhAnalyzer } from './components/Tab2_3DvhAnalyzer';
import { Tab3Converter } from './components/Tab3Converter';
import { Tab4GapCompensation } from './components/Tab4GapCompensation';
import { Tab5Handbook } from './components/Tab5Handbook';
import { Tab6PlanQuality } from './components/Tab6PlanQuality';
import type { TabId } from './types/radiobiology';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('m1_lq');
  const [isDark, setIsDark] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-obsidian-950 dark:text-slate-100 transition-colors duration-200">
      <Header
        activeTab={activeTab}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <div className="flex-1 flex min-h-0">
        <SidebarNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 min-w-0 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
          {activeTab === 'm1_lq' && <Tab1LQModel isDark={isDark} />}
          {activeTab === 'm1_converter' && <Tab3Converter isDark={isDark} />}
          {activeTab === 'm1_gap' && <Tab4GapCompensation isDark={isDark} />}
          {activeTab === 'm1_tcp_ntcp' && <Tab1_4TcpNtcp isDark={isDark} />}
          {activeTab === 'm2_constraints' && <Tab2Protocols isDark={isDark} />}
          {activeTab === 'm2_quality' && <Tab6PlanQuality isDark={isDark} />}
          {activeTab === 'm2_dvh' && <Tab2_3DvhAnalyzer isDark={isDark} />}
          {activeTab === 'm3_protocols' && <Module3ClinicalProtocols />}
          {activeTab === 'm3_oar_quantec' && <Module3OarQuantec />}
          {(activeTab === 'm4_targets' || activeTab === 'm4_oars' || activeTab === 'm4_tg263') && (
            <Module4ContouringAtlas mode={activeTab} />
          )}
          {(activeTab === 'm5_beams' || activeTab === 'm5_optimization' || activeTab === 'm5_special') && (
            <Module5PlanningGuide mode={activeTab} />
          )}
          {activeTab === 'm6_lessons' && <Tab5Handbook isDark={isDark} activeSection="lessons" />}
          {activeTab === 'm6_handbook' && <Tab5Handbook isDark={isDark} activeSection="handbook" />}
          {activeTab === 'm6_quiz' && <Tab5Handbook isDark={isDark} activeSection="quiz" />}
        </main>
      </div>

      <footer className="border-t border-slate-200 dark:border-slate-800/80 py-3.5 px-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Radiobiology in Radiotherapy Simulator &amp; Clinical Calculator • NCCN, RTOG, ESTRO, QUANTEC, HyTEC, TG-101, TG-218 &amp; RCR Guidelines. Chỉ phục vụ mục đích đào tạo &amp; tham khảo chuyên môn.
      </footer>
    </div>
  );
};

export default App;
