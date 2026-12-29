'use client';

import {
  ArrowRightLeft,
  Compass,
  FileSpreadsheet,
  Lock,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';

export type GuideSectionId =
  | 'overview'
  | 'track-01'
  | 'track-02'
  | 'track-03'
  | 'track-04'
  | 'lane-a'
  | 'lane-b'
  | 'lane-c'
  | 'lane-d'
  | 'tools-routing';

interface GuideSidebarProps {
  activeSection: GuideSectionId;
  onSelectSection: (id: GuideSectionId) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  isUnlocked: boolean;
  trackProgress: Record<string, { done: number; total: number }>;
}

const BLUEPRINT_NAV: Array<{
  id: GuideSectionId;
  code: string;
  label: string;
  sub: string;
}> = [
  {
    id: 'track-01',
    code: '01',
    label: 'Math of Earning Power',
    sub: 'Defense vs. Offense · APR trap',
  },
  {
    id: 'track-02',
    code: '02',
    label: 'First Extra $500/mo',
    sub: 'Skill audit · Scoped offers',
  },
  {
    id: 'track-03',
    code: '03',
    label: 'Micro-Assets & Digital',
    sub: '48h prototype · Unit math',
  },
  {
    id: 'track-04',
    code: '04',
    label: 'Surplus to Wealth',
    sub: '50/30/20 rule · Tax wall',
  },
];

const LANES_NAV: Array<{
  id: GuideSectionId;
  code: string;
  label: string;
  icon: typeof FileSpreadsheet;
}> = [
  { id: 'lane-a', code: 'A', label: 'Digital Products', icon: FileSpreadsheet },
  { id: 'lane-b', code: 'B', label: 'Services & Local', icon: Wrench },
  { id: 'lane-c', code: 'C', label: 'E-Commerce Ops', icon: ShoppingBag },
  { id: 'lane-d', code: 'D', label: 'Market Discipline', icon: ShieldAlert },
];

export function GuideSidebar({
  activeSection,
  onSelectSection,
  isOpenMobile,
  onCloseMobile,
  isUnlocked,
  trackProgress,
}: GuideSidebarProps) {
  const handlePick = (id: GuideSectionId) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const navBody = (
    <div className="flex h-full w-72 flex-col justify-between overflow-y-auto p-4">
      <div className="space-y-5">
        {/* Mobile Header */}
        <div className="flex items-center justify-between lg:hidden">
          <span className="font-display text-sm font-bold text-[#141312] dark:text-[#F6F3EE]">
            Guide Navigation
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/6 text-[#141312] dark:bg-white/10 dark:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Section 0: Lane Matrix */}
        <div>
          <p className="px-2 text-[10px] font-bold uppercase tracking-widest text-[#8A847C]">
            Start Here
          </p>
          <button
            type="button"
            onClick={() => handlePick('overview')}
            className={`mt-1.5 flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition ${
              activeSection === 'overview'
                ? 'bg-[#141312] text-white shadow-sm dark:bg-[#D4F268] dark:text-[#141312]'
                : 'text-[#141312] hover:bg-black/5 dark:text-[#F6F3EE] dark:hover:bg-white/10'
            }`}
          >
            <Compass
              className={`h-4 w-4 shrink-0 ${
                activeSection === 'overview'
                  ? 'text-[#D4F268] dark:text-[#141312]'
                  : 'text-[#5C5852] dark:text-[#B9B2A8]'
              }`}
            />
            <div>
              <p className="text-xs font-bold">Lane Matrix (Pick 1–2)</p>
              <p
                className={`text-[10px] ${
                  activeSection === 'overview'
                    ? 'text-white/70 dark:text-[#141312]/70'
                    : 'text-[#8A847C]'
                }`}
              >
                Unit economics · Funnel stack
              </p>
            </div>
          </button>
        </div>

        {/* 4-Track Blueprint (16 Modules) */}
        <div>
          <p className="px-2 text-[10px] font-bold uppercase tracking-widest text-[#8A847C]">
            4-Track Blueprint (16 Modules)
          </p>
          <div className="mt-1.5 space-y-1">
            {BLUEPRINT_NAV.map((item) => {
              const active = activeSection === item.id;
              const prog = trackProgress[item.id] ?? { done: 0, total: 0 };
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePick(item.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-2xl px-3 py-2.5 text-left transition ${
                    active
                      ? 'bg-[#141312] text-white shadow-sm dark:bg-[#D4F268] dark:text-[#141312]'
                      : 'text-[#141312] hover:bg-black/5 dark:text-[#F6F3EE] dark:hover:bg-white/10'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold tabular-nums ${
                        active
                          ? 'bg-[#D4F268] text-[#141312] dark:bg-[#141312] dark:text-[#D4F268]'
                          : 'bg-black/6 text-[#141312] dark:bg-white/10 dark:text-[#D4F268]'
                      }`}
                    >
                      {item.code}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">{item.label}</p>
                      <p
                        className={`truncate text-[10px] ${
                          active
                            ? 'text-white/70 dark:text-[#141312]/70'
                            : 'text-[#8A847C]'
                        }`}
                      >
                        {item.sub}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`flex shrink-0 items-center gap-1 text-[10px] font-bold tabular-nums ${
                      active
                        ? 'text-[#D4F268] dark:text-[#141312]'
                        : 'text-[#8A847C]'
                    }`}
                  >
                    {!isUnlocked && <Lock className="h-3 w-3" />}
                    {prog.done}/{prog.total}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Original 4 Operator Lanes */}
        <div>
          <p className="px-2 text-[10px] font-bold uppercase tracking-widest text-[#8A847C]">
            Original 4 Lanes (Tracks A–D)
          </p>
          <div className="mt-1.5 space-y-1">
            {LANES_NAV.map((lane) => {
              const Icon = lane.icon;
              const active = activeSection === lane.id;
              const prog = trackProgress[lane.id] ?? { done: 0, total: 0 };
              return (
                <button
                  key={lane.id}
                  type="button"
                  onClick={() => handlePick(lane.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-2xl px-3 py-2 text-left transition ${
                    active
                      ? 'bg-[#D4F268] text-[#141312] shadow-sm'
                      : 'text-[#141312] hover:bg-black/5 dark:text-[#F6F3EE] dark:hover:bg-white/10'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate text-xs font-bold">
                      {lane.code} · {lane.label}
                    </span>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 text-[10px] font-bold tabular-nums opacity-75">
                    {!isUnlocked && <Lock className="h-3 w-3" />}
                    {prog.done}/{prog.total}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mini-Widgets & Surplus Routing */}
        <div>
          <p className="px-2 text-[10px] font-bold uppercase tracking-widest text-[#8A847C]">
            Tools &amp; Surplus Routing
          </p>
          <button
            type="button"
            onClick={() => handlePick('tools-routing')}
            className={`mt-1.5 flex w-full items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-left transition ${
              activeSection === 'tools-routing'
                ? 'bg-[#141312] text-white shadow-sm dark:bg-[#D4F268] dark:text-[#141312]'
                : 'text-[#141312] hover:bg-black/5 dark:text-[#F6F3EE] dark:hover:bg-white/10'
            }`}
          >
            <ArrowRightLeft className="h-4 w-4 shrink-0 text-[#D4F268] dark:text-current" />
            <div>
              <p className="text-xs font-bold">Calculators, Scripts &amp; Routing</p>
              <p className="text-[10px] opacity-70">
                Reverse-Calc · Script Vault · XeloFlow Sync
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Bottom Mini-Jump Card */}
      <div className="mt-6 rounded-2xl border border-black/8 bg-white/75 p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
        <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#141312] dark:text-[#D4F268]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Rule of One</span>
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-[#5C5852] dark:text-[#B9B2A8]">
          Pick <strong>1–2 lanes max</strong> for 90 days, hit your first +$500/mo, and route 50% straight into XeloFlow debt payoff.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block lg:w-72 lg:shrink-0">
        <div className="glass-bento sticky top-24 max-h-[calc(100vh-116px)] overflow-hidden">
          {navBody}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-50 flex bg-[#141312]/45 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="h-full bg-[#F4EFEA] shadow-2xl dark:bg-[#141312]"
          >
            {navBody}
          </div>
        </div>
      )}
    </>
  );
}
