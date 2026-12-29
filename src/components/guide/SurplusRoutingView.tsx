'use client';

import { ArrowRightLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { IncomeGoalReverseCalc } from '@/components/guide/IncomeGoalReverseCalc';
import { ScriptVaultWidget } from '@/components/guide/ScriptVaultWidget';
import { XELOFLOW_APP_URL } from '@/data/xeloflowGuideData';

export function SurplusRoutingView() {
  return (
    <div className="space-y-6">
      {/* Widget 1: Income Goal Reverse-Calculator */}
      <IncomeGoalReverseCalc />

      {/* Widget 2: Interactive Copy-Paste Script Vault */}
      <ScriptVaultWidget />

      {/* Surplus Routing Back to XeloFlow */}
      <section className="glass-bento p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4F268] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#141312]">
              <ArrowRightLeft className="h-3.5 w-3.5" />
              Surplus Routing Back to XeloFlow
            </span>
            <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-[#141312] dark:text-[#F6F3EE]">
              Turn Side Payouts Into Debt-Free Velocity
            </h3>
            <p className="mt-1 text-xs text-[#5C5852] dark:text-[#B9B2A8]">
              Never let freelance, Gumroad, or e-com payouts dissolve into everyday checking. Route them in 3 steps:
            </p>
          </div>

          <a
            href={XELOFLOW_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#141312] px-4 text-xs font-bold text-[#D4F268] transition hover:bg-[#2A2826]"
          >
            <span>Open XeloFlow Cockpit</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-black/8 bg-white/85 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <span className="rounded-full bg-[#141312] px-2.5 py-0.5 text-[10px] font-extrabold text-[#D4F268]">
              STEP 01 · TAX WALL
            </span>
            <h4 className="font-display mt-2.5 text-sm font-bold text-[#141312] dark:text-[#F6F3EE]">
              Slice 20–25% First
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8]">
              Move estimated taxes into a separate Sinking Fund vault before counting profit.
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/85 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <span className="rounded-full bg-[#D4F268] px-2.5 py-0.5 text-[10px] font-extrabold text-[#141312]">
              STEP 02 · DEBT SIMULATOR
            </span>
            <h4 className="font-display mt-2.5 text-sm font-bold text-[#141312] dark:text-[#F6F3EE]">
              Boost Extra Debt Slider
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8]">
              Add 50% of your net surplus into XeloFlow&apos;s Avalanche / Snowball slider to lock in months shaved off.
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/85 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <span className="rounded-full bg-[#F2C4CE]/70 px-2.5 py-0.5 text-[10px] font-extrabold text-[#141312]">
              STEP 03 · PRESET SHIFT
            </span>
            <h4 className="font-display mt-2.5 text-sm font-bold text-[#141312] dark:text-[#F6F3EE]">
              Payoff Sprint → Wealth Builder
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8]">
              Once high-APR debt hits $0, click <strong>Wealth Builder (45% Invest)</strong> inside XeloFlow and export to Sheets/Calendar.
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#141312] px-4 py-3 text-xs font-semibold text-white dark:bg-white/10">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4F268]" />
          <span>
            Tip: Use XeloFlow&apos;s <strong>Side-Hustle Boost</strong> scenario card to compare your normal paycheck vs. extra income side-by-side.
          </span>
        </div>
      </section>
    </div>
  );
}
