'use client';

import { ArrowRight, CheckCircle2, Compass, Layers, Sparkles } from 'lucide-react';
import type { GuideSectionId } from '@/components/guide/GuideSidebar';
import {
  FUNNEL_STACK,
  LANE_MATRIX,
  XELOFLOW_APP_URL,
} from '@/data/xeloflowGuideData';

interface LaneMatrixOverviewProps {
  onSelectSection: (id: GuideSectionId) => void;
}

export function LaneMatrixOverview({ onSelectSection }: LaneMatrixOverviewProps) {
  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="glass-bento overflow-hidden p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4F268] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#141312]">
            <Sparkles className="h-3.5 w-3.5" />
            $39 Interactive Guide
          </span>
          <span className="rounded-full bg-black/6 px-3 py-1 text-[11px] font-semibold text-[#5C5852] dark:bg-white/10 dark:text-[#B9B2A8]">
            Operator Math · Zero Hype
          </span>
        </div>

        <h1 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#141312] dark:text-[#F6F3EE] sm:text-4xl">
          Earn your first extra $500–$1,000/mo—and route every dollar cleanly.
        </h1>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8] sm:text-sm">
          No fake &ldquo;$30k/mo in 14 days&rdquo; claims. Pick <strong>1–2 realistic lanes</strong>, follow the 16-module blueprint, run your numbers through the Reverse-Calculator, and sweep net surplus straight into your XeloFlow Debt &amp; Investing buckets.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onSelectSection('track-01')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#141312] px-5 text-xs font-bold text-[#D4F268] shadow-sm transition hover:bg-[#2A2826] active:scale-95 dark:bg-[#D4F268] dark:text-[#141312]"
          >
            <span>Start Track 01: Earning Power Math</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onSelectSection('tools-routing')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/12 bg-white px-5 text-xs font-bold text-[#141312] transition hover:bg-black/5 dark:border-white/15 dark:bg-white/10 dark:text-white"
          >
            <span>Open Reverse-Calc &amp; Script Vault</span>
          </button>
        </div>
      </section>

      {/* Lane Matrix: Pick 1-2, Not All 5 */}
      <section className="glass-bento overflow-hidden p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/6 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5C5852] dark:bg-white/10 dark:text-[#B9B2A8]">
              <Compass className="h-3.5 w-3.5" />
              Lane Matrix · Pick 1–2, Not All
            </span>
            <h2 className="font-display mt-2 text-xl font-bold tracking-tight text-[#141312] dark:text-[#F6F3EE]">
              Compare the 4 Grounded Income Lanes
            </h2>
            <p className="mt-0.5 text-xs text-[#5C5852] dark:text-[#B9B2A8]">
              Tap any lane below to open its unit-economics breakdown, guardrails, and execution checklist.
            </p>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="mt-4 hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b-2 border-[#141312] text-[10px] font-extrabold uppercase tracking-wider text-[#5C5852] dark:border-white/25 dark:text-[#B9B2A8]">
                <th className="py-2.5 pr-3">Lane</th>
                <th className="py-2.5 px-3">Upfront Cash</th>
                <th className="py-2.5 px-3">Time to 1st $</th>
                <th className="py-2.5 px-3">Main Failure Mode</th>
                <th className="py-2.5 px-3">Skill Ceiling</th>
                <th className="py-2.5 pl-3 text-right">Open</th>
              </tr>
            </thead>
            <tbody>
              {LANE_MATRIX.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-black/8 transition hover:bg-white/60 dark:border-white/10 dark:hover:bg-white/[0.04]"
                >
                  <td className="py-3.5 pr-3 align-top">
                    <span className="inline-block rounded-full bg-[#D4F268] px-2 py-0.5 text-[10px] font-extrabold text-[#141312]">
                      {row.trackLabel}
                    </span>
                    <p className="font-display mt-1 text-sm font-bold text-[#141312] dark:text-[#F6F3EE]">
                      {row.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#8A847C]">{row.bestWhen}</p>
                  </td>
                  <td className="py-3.5 px-3 align-top font-semibold tabular-nums text-[#141312] dark:text-[#F6F3EE]">
                    {row.upfrontCash}
                  </td>
                  <td className="py-3.5 px-3 align-top font-semibold tabular-nums text-[#141312] dark:text-[#D4F268]">
                    {row.timeToFirstDollar}
                  </td>
                  <td className="py-3.5 px-3 align-top text-[#5C5852] dark:text-[#B9B2A8]">
                    {row.mainFailureMode}
                  </td>
                  <td className="py-3.5 px-3 align-top font-semibold text-[#141312] dark:text-[#F6F3EE]">
                    {row.skillCeiling}
                  </td>
                  <td className="py-3.5 pl-3 align-top text-right">
                    <button
                      type="button"
                      onClick={() => onSelectSection(row.id)}
                      className="inline-flex h-8 items-center gap-1 rounded-full bg-[#141312] px-3 text-[11px] font-bold text-[#D4F268] transition hover:bg-[#2A2826]"
                    >
                      <span>Open</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="mt-4 space-y-3 md:hidden">
          {LANE_MATRIX.map((row) => (
            <button
              key={row.id}
              type="button"
              onClick={() => onSelectSection(row.id)}
              className="w-full rounded-[20px] border border-black/8 bg-white/85 p-4 text-left transition active:scale-[0.99] dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#D4F268] px-2.5 py-0.5 text-[10px] font-extrabold text-[#141312]">
                  {row.trackLabel}
                </span>
                <span className="text-[11px] font-bold text-[#141312] tabular-nums dark:text-[#D4F268]">
                  {row.timeToFirstDollar}
                </span>
              </div>
              <p className="font-display mt-2 text-base font-bold text-[#141312] dark:text-[#F6F3EE]">
                {row.name}
              </p>
              <p className="mt-1 text-[11px] text-[#5C5852] dark:text-[#B9B2A8]">
                <strong>Cash:</strong> {row.upfrontCash} · <strong>Ceiling:</strong> {row.skillCeiling}
              </p>
              <p className="mt-1 text-[11px] text-[#8A847C]">
                <strong>Watch out:</strong> {row.mainFailureMode}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Clean Funnel & Pricing Stack */}
      <section className="glass-bento p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/6 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5C5852] dark:bg-white/10 dark:text-[#B9B2A8]">
              <Layers className="h-3.5 w-3.5" />
              XeloFlow Product Ecosystem
            </span>
            <h2 className="font-display mt-2 text-xl font-bold text-[#141312] dark:text-[#F6F3EE]">
              How Everything Fits Together
            </h2>
          </div>
          <a
            href={XELOFLOW_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#141312] underline decoration-[#D4F268] decoration-2 underline-offset-4 dark:text-[#D4F268]"
          >
            Launch Free XeloFlow Cockpit →
          </a>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FUNNEL_STACK.map((item) => (
            <div
              key={item.name}
              className={`flex flex-col justify-between rounded-[22px] border p-4 ${
                item.highlight
                  ? 'border-[#141312] bg-[#141312] text-white shadow-md dark:border-[#D4F268]'
                  : 'border-black/8 bg-white/80 text-[#141312] dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F6F3EE]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                      item.highlight
                        ? 'bg-[#D4F268] text-[#141312]'
                        : 'bg-black/6 text-[#5C5852] dark:bg-white/10 dark:text-[#B9B2A8]'
                    }`}
                  >
                    {item.badge}
                  </span>
                  <span className="font-display text-lg font-extrabold tabular-nums">
                    {item.price}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-sm font-bold">{item.name}</h3>
                <p
                  className={`mt-1.5 text-[11px] leading-relaxed ${
                    item.highlight
                      ? 'text-white/75'
                      : 'text-[#5C5852] dark:text-[#B9B2A8]'
                  }`}
                >
                  {item.desc}
                </p>
              </div>
              {item.highlight && (
                <div className="mt-3 flex items-center gap-1.5 text-[11px] font-bold text-[#D4F268]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Unlocked in this portal</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
