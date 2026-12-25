import React from 'react';
import {
  Activity,
  BookMarked,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Compass,
  Cpu,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  Repeat,
  ShieldCheck,
  Sliders,
  Tag,
  Target,
  X,
  Zap,
} from 'lucide-react';
import type { TabId } from '../types/radiobiology';

export interface NavItemConfig {
  id: TabId;
  code: string;
  label: string;
  shortDesc: string;
  icon: React.ReactNode;
}

export interface NavModuleConfig {
  moduleId: string;
  groupTitle: string;
  moduleTitle: string;
  accentClass: string;
  items: NavItemConfig[];
}

export const NAVIGATION_GROUPS: {
  groupId: string;
  groupLabel: string;
  groupSubtitle: string;
  modules: NavModuleConfig[];
}[] = [
  {
    groupId: 'clinical',
    groupLabel: 'NHÓM 1: CÔNG CỤ LÂM SÀNG & TÍNH TOÁN',
    groupSubtitle: 'Clinical Tools • Thao tác nhanh',
    modules: [
      {
        moduleId: 'mod1',
        groupTitle: 'Module 1',
        moduleTitle: 'Sinh học Bức xạ & Tính toán Liều',
        accentClass: 'text-cyan-600 dark:text-cyan-400',
        items: [
          {
            id: 'm1_lq',
            code: '1.1',
            label: 'Mô phỏng LQ & 6R',
            shortDesc: 'Đường cong sống sót & 6R',
            icon: <Activity className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm1_converter',
            code: '1.2',
            label: 'Quy đổi & Cộng dồn (EQD2/BED)',
            shortDesc: 'Đổi phân liều & Tái xạ trị',
            icon: <Repeat className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm1_gap',
            code: '1.3',
            label: 'Bù liều gián đoạn (RCR)',
            shortDesc: 'BID / Tăng liều phân liều',
            icon: <Clock className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm1_tcp_ntcp',
            code: '1.4',
            label: 'Mô hình TCP / NTCP',
            shortDesc: 'Đường cong & Cửa sổ điều trị',
            icon: <Target className="w-4 h-4 shrink-0" />,
          },
        ],
      },
      {
        moduleId: 'mod2',
        groupTitle: 'Module 2',
        moduleTitle: 'Giới hạn Liều & Đánh giá Kế hoạch',
        accentClass: 'text-emerald-600 dark:text-emerald-400',
        items: [
          {
            id: 'm2_constraints',
            code: '2.1',
            label: 'Giới hạn Liều & Phác đồ Chuẩn',
            shortDesc: 'QUANTEC, HyTEC, TG-101, NCCN',
            icon: <Layers className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm2_quality',
            code: '2.2',
            label: 'Đánh giá Kế hoạch & DICOM-RT',
            shortDesc: 'CI/HI/GI, MLC, QA Plan & Điểm',
            icon: <ShieldCheck className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm2_dvh',
            code: '2.3',
            label: 'Phân tích DVH (TPS Analyzer)',
            shortDesc: 'Tải .txt/.csv đối chiếu OAR',
            icon: <FileSpreadsheet className="w-4 h-4 shrink-0" />,
          },
        ],
      },
    ],
  },
  {
    groupId: 'knowledge',
    groupLabel: 'NHÓM 2: THƯ VIỆN LÂM SÀNG & HỌC THUẬT',
    groupSubtitle: 'Knowledge & Atlas • Tra cứu & Đào tạo',
    modules: [
      {
        moduleId: 'mod3',
        groupTitle: 'Module 3',
        moduleTitle: 'Phác đồ Lâm sàng Chuẩn',
        accentClass: 'text-indigo-600 dark:text-indigo-400',
        items: [
          {
            id: 'm3_protocols',
            code: '3.1',
            label: 'Phác đồ theo Vị trí Giải phẫu',
            shortDesc: 'NCCN, ESTRO, RTOG, ASTRO',
            icon: <BookMarked className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm3_oar_quantec',
            code: '3.2',
            label: 'Tiêu chí Cơ quan Lành (QUANTEC)',
            shortDesc: 'Toàn bộ giới hạn liều QUANTEC 2010',
            icon: <ShieldCheck className="w-4 h-4 shrink-0" />,
          },
        ],
      },
      {
        moduleId: 'mod4',
        groupTitle: 'Module 4',
        moduleTitle: 'Hướng dẫn Vẽ Cấu trúc & Atlas',
        accentClass: 'text-teal-600 dark:text-teal-400',
        items: [
          {
            id: 'm4_targets',
            code: '4.1',
            label: 'Quy tắc vẽ Thể tích Bia',
            shortDesc: 'GTV, CTV, ITV (4D), PTV',
            icon: <Target className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm4_oars',
            code: '4.2',
            label: 'Atlas Cơ quan Nguy cấp (OARs)',
            shortDesc: 'Ranh giới 6 hướng + CT/MRI',
            icon: <Compass className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm4_tg263',
            code: '4.3',
            label: 'Chuẩn đặt tên (AAPM TG-263)',
            shortDesc: 'Tra cứu mã cấu trúc chuẩn',
            icon: <Tag className="w-4 h-4 shrink-0" />,
          },
        ],
      },
      {
        moduleId: 'mod5',
        groupTitle: 'Module 5',
        moduleTitle: 'Vật lý Lập kế hoạch',
        accentClass: 'text-purple-600 dark:text-purple-400',
        items: [
          {
            id: 'm5_beams',
            code: '5.1',
            label: 'Kỹ thuật & Bố trí Chùm tia',
            shortDesc: 'Gantry, Collimator, Năng lượng',
            icon: <Cpu className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm5_optimization',
            code: '5.2',
            label: 'Chiến lược Tối ưu hóa',
            shortDesc: 'Ring, Shell, Avoid, Objectives',
            icon: <Sliders className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm5_special',
            code: '5.3',
            label: 'Kỹ thuật Đặc biệt',
            shortDesc: 'CSI, TG-203 CIED, MAR, Bolus',
            icon: <Zap className="w-4 h-4 shrink-0" />,
          },
        ],
      },
    ],
  },
  {
    groupId: 'academy',
    groupLabel: 'NHÓM 3: HỌC THUẬT & ĐÀO TẠO',
    groupSubtitle: 'Academy & Training • Bài giảng & Quiz',
    modules: [
      {
        moduleId: 'mod6',
        groupTitle: 'Module 6',
        moduleTitle: 'Bài giảng & Đào tạo',
        accentClass: 'text-amber-600 dark:text-amber-400',
        items: [
          {
            id: 'm6_lessons',
            code: '6.1',
            label: 'Bài học Theo Chương (Ch.1–3)',
            shortDesc: '20 Bài giảng + Hình SVG + Bảng',
            icon: <GraduationCap className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm6_handbook',
            code: '6.2',
            label: 'Giáo trình Lý thuyết & Đồ thị',
            shortDesc: 'OER, LET-RBE, 6R, Miễn dịch',
            icon: <BookOpen className="w-4 h-4 shrink-0" />,
          },
          {
            id: 'm6_quiz',
            code: '6.3',
            label: 'Ngân hàng Quiz & Thi thử',
            shortDesc: 'Câu hỏi Lý thuyết & Tính toán',
            icon: <ClipboardCheck className="w-4 h-4 shrink-0" />,
          },
        ],
      },
    ],
  },
];

interface SidebarNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  const navContent = (
    <div className="flex flex-col h-full">
      {/* Sidebar Header / Collapse Toggle */}
      <div className="flex items-center justify-between px-3 py-3 border-b border-slate-200 dark:border-slate-800">
        {!collapsed && (
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            All-in-One RT Hub
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          title={collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
          className="hidden lg:inline-flex p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-cyan-500 hover:border-cyan-500/50 transition-colors ml-auto"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 ml-auto"
          aria-label="Đóng menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Groups & Modules */}
      <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-5">
        {NAVIGATION_GROUPS.map((group) => (
          <div key={group.groupId} className="space-y-3">
            {!collapsed && (
              <div className="px-2">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {group.groupLabel}
                </div>
                <div className="text-[10px] text-slate-400/80">{group.groupSubtitle}</div>
              </div>
            )}

            <div className="space-y-3">
              {group.modules.map((mod) => (
                <div key={mod.moduleId} className="space-y-1">
                  {!collapsed && (
                    <div className={`px-2 text-[11px] font-bold ${mod.accentClass}`}>
                      {mod.groupTitle}: {mod.moduleTitle}
                    </div>
                  )}

                  <div className="space-y-1">
                    {mod.items.map((item) => {
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            onSelectTab(item.id);
                            onCloseMobile();
                          }}
                          title={collapsed ? `${item.code} ${item.label}` : undefined}
                          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left transition-all border ${
                            isActive
                              ? 'bg-cyan-500/15 border-cyan-500/45 text-cyan-700 dark:text-cyan-300 shadow-sm'
                              : 'border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-obsidian-800/70'
                          }`}
                        >
                          <span className={isActive ? 'text-cyan-600 dark:text-cyan-400' : 'text-slate-400'}>
                            {item.icon}
                          </span>
                          {!collapsed && (
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-semibold truncate">
                                <span className="font-mono text-[10px] opacity-70 mr-1">{item.code}</span>
                                {item.label}
                              </div>
                              <div className="text-[10px] text-slate-400 truncate">{item.shortDesc}</div>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 border-r border-slate-200 dark:border-slate-800/90 bg-white/95 dark:bg-obsidian-900/95 transition-all duration-200 ${
          collapsed ? 'w-16' : 'w-72'
        }`}
      >
        {navContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs" onClick={onCloseMobile} />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white dark:bg-obsidian-900 border-r border-slate-200 dark:border-slate-800 h-full shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
};
