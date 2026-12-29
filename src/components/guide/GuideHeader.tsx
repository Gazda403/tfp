'use client';

import { ArrowUpRight, CheckCircle2, Lock, Menu, Moon, Sun, Unlock } from 'lucide-react';
import { XELOFLOW_APP_URL } from '@/data/xeloflowGuideData';

interface GuideHeaderProps {
  completedCount: number;
  totalTasks: number;
  isDark: boolean;
  isUnlocked: boolean;
  onOpenGate: () => void;
  onToggleDevUnlock: () => void;
  onToggleTheme: () => void;
  onToggleMobileMenu: () => void;
}

const SHOW_DEV_UNLOCK =
  process.env.NODE_ENV === 'development' ||
  process.env.NEXT_PUBLIC_ENABLE_DEMO_GUIDE_SWITCH === 'true';

export function GuideHeader({
  completedCount,
  totalTasks,
  isDark,
  isUnlocked,
  onOpenGate,
  onToggleDevUnlock,
  onToggleTheme,
  onToggleMobileMenu,
}: GuideHeaderProps) {
  const pct = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 rounded-full border border-white/85 bg-white/80 px-2.5 py-1.5 shadow-[0_10px_28px_rgba(20,19,18,0.06)] backdrop-blur-2xl saturate-150 dark:border-white/10 dark:bg-[#1C1B19]/85 sm:px-4 sm:py-2">
        {/* Left: Mobile Drawer Button + XeloFlow Logo */}
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Open guide sections"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white/85 text-[#141312] lg:hidden dark:border-white/15 dark:bg-white/10 dark:text-white"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-[#F4EFEA] shadow-sm dark:border-white/15 sm:h-9 sm:w-9">
              <img
                src="/logo.jpg"
                alt="XeloFlow logo"
                className="h-full w-full scale-125 object-cover object-top"
              />
            </span>
            <div className="min-w-0 leading-none">
              <div className="flex items-center gap-2">
                <span className="font-display truncate text-sm font-bold tracking-tight text-[#141312] dark:text-[#F6F3EE] sm:text-base">
                  XeloFlow <span className="hidden sm:inline">Playbook</span>
                </span>
                <span className="hidden rounded-full bg-[#D4F268] px-2 py-0.5 text-[10px] font-extrabold text-[#141312] md:inline-block">
                  $39 EDITION
                </span>
              </div>
              <p className="hidden truncate text-[11px] font-medium text-[#8A847C] md:block">
                Income &amp; Wealth Interactive Guide · 4 Tracks · 16 Modules
              </p>
            </div>
          </div>
        </div>

        {/* Right: Unlock Pill / Dev Switch / Cockpit Link / Theme / Progress */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {SHOW_DEV_UNLOCK && (
            <button
              type="button"
              onClick={onToggleDevUnlock}
              title="Dev testing toggle for Guide access"
              className={`hidden h-9 items-center gap-1 rounded-full border px-2.5 text-[11px] font-bold transition sm:inline-flex ${
                isUnlocked
                  ? 'border-[#141312] bg-[#D4F268] text-[#141312]'
                  : 'border-black/10 bg-white/80 text-[#5C5852]'
              }`}
            >
              {isUnlocked ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
              <span>{isUnlocked ? 'Paid (Dev)' : 'Free (Dev)'}</span>
            </button>
          )}

          {!isUnlocked && (
            <button
              type="button"
              onClick={onOpenGate}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#D4F268] px-3 text-xs font-extrabold text-[#141312] shadow-sm transition hover:brightness-95 active:scale-95"
            >
              <Lock className="h-3 w-3" />
              <span>Unlock</span>
            </button>
          )}

          <a
            href={XELOFLOW_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-3 text-xs font-bold text-[#141312] transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-[#F6F3EE] sm:inline-flex"
          >
            <span>Open Cockpit</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white/80 text-[#141312] transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Working Top-Right Progress Bar & Counter */}
          <div
            aria-label="Module completion progress"
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#141312] px-2.5 py-1.5 text-[11px] font-bold text-white shadow-sm dark:bg-[#D4F268] dark:text-[#141312] sm:gap-2 sm:px-3 sm:text-xs"
          >
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D4F268] dark:text-[#141312]" />
            <span className="tabular-nums">
              {completedCount}/{totalTasks}
            </span>
            <div className="hidden h-1.5 w-14 overflow-hidden rounded-full bg-white/20 dark:bg-black/20 sm:block">
              <div
                className="h-full rounded-full bg-[#D4F268] transition-all duration-300 dark:bg-[#141312]"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="tabular-nums text-[#D4F268] dark:text-[#141312]">
              {pct}%
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
