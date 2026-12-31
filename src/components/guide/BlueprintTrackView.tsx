'use client';

import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  ListChecks,
} from 'lucide-react';
import { useState } from 'react';
import type { BlueprintTrack } from '@/data/xeloflowGuideData';
import type { GuideSectionId } from '@/components/guide/GuideSidebar';

interface BlueprintTrackViewProps {
  track: BlueprintTrack;
  completedTasks: Record<string, boolean>;
  onToggleTask: (taskId: string) => void;
  onSelectSection: (id: GuideSectionId) => void;
}

const NEXT_TRACK_MAP: Record<BlueprintTrack['id'], { id: GuideSectionId; label: string }> = {
  'track-01': { id: 'track-02', label: 'Continue to Track 02: First Extra $500/mo' },
  'track-02': { id: 'track-03', label: 'Continue to Track 03: Micro-Assets & Digital' },
  'track-03': { id: 'track-04', label: 'Continue to Track 04: Surplus to Wealth' },
  'track-04': { id: 'tools-routing', label: 'Open Calculators, Script Vault & Routing' },
};

export function BlueprintTrackView({
  track,
  completedTasks,
  onToggleTask,
  onSelectSection,
}: BlueprintTrackViewProps) {
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});
  const allTasks = track.modules.flatMap((m) => m.tasks);
  const doneCount = allTasks.filter((t) => completedTasks[t.id]).length;
  const nextStep = NEXT_TRACK_MAP[track.id];

  const isExpanded = (modId: string, index: number) => {
    if (modId in expandedModules) return expandedModules[modId];
    return index === 0; // Expand Module 1 of each track by default so deep guidance shows right away
  };

  const toggleExpand = (modId: string, index: number) => {
    const current = isExpanded(modId, index);
    setExpandedModules((prev) => ({ ...prev, [modId]: !current }));
  };

  return (
    <div className="space-y-5">
      {/* Track Hero Card */}
      <section className="glass-bento p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#141312] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#D4F268]">
              {track.code}
            </span>
            <span className="rounded-full bg-[#D4F268] px-3 py-1 text-[11px] font-bold text-[#141312]">
              {track.targetOutcome}
            </span>
          </div>
          <span className="text-xs font-bold text-[#5C5852] tabular-nums dark:text-[#B9B2A8]">
            {doneCount} / {allTasks.length} tasks done
          </span>
        </div>

        <h1 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#141312] dark:text-[#F6F3EE] sm:text-3xl">
          {track.title}
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8] sm:text-sm">
          {track.goal}
        </p>

        {/* Plain-English Context: Why This Track Matters */}
        <div className="mt-4 rounded-2xl border border-black/8 bg-white/80 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#8A847C]">
            <BookOpenCheck className="h-3.5 w-3.5 text-[#141312] dark:text-[#D4F268]" />
            <span>Why This Track Matters</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#141312]/90 dark:text-[#F6F3EE]/90 sm:text-sm">
            {track.whyThisMatters}
          </p>

          {track.recommendedLanes.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {track.recommendedLanes.map((laneLink) => (
                <button
                  key={laneLink.id}
                  type="button"
                  onClick={() => onSelectSection(laneLink.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#141312] px-3 py-1.5 text-[11px] font-bold text-[#D4F268] transition hover:bg-[#2A2826]"
                >
                  <span>{laneLink.label}</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4 Deep-Dive Actionable Modules */}
      <div className="space-y-4">
        {track.modules.map((mod, idx) => {
          const modDone = mod.tasks.filter((t) => completedTasks[t.id]).length;
          const open = isExpanded(mod.id, idx);

          return (
            <article
              key={mod.id}
              className="glass-bento overflow-hidden p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#141312] text-base font-extrabold text-[#D4F268] tabular-nums">
                    {mod.number}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#141312] dark:text-[#F6F3EE]">
                      {mod.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8] sm:text-sm">
                      {mod.summary}
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-black/6 px-2.5 py-1 text-[10px] font-bold text-[#141312] dark:bg-white/10 dark:text-[#D4F268]">
                  <Compass className="h-3 w-3" />
                  {mod.syncTarget}
                </span>
              </div>

              {/* Operator Math Callout */}
              <div className="mt-4 rounded-2xl border border-[#cde95d] bg-[#D4F268]/35 px-4 py-3 text-xs font-semibold text-[#141312] tabular-nums dark:border-[#D4F268]/30 dark:bg-[#D4F268]/15 dark:text-[#FAF8F5]">
                <span className="mr-2 rounded-full bg-[#141312] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#D4F268]">
                  Operator Math
                </span>
                {mod.operatorMath}
              </div>

              {/* Toggle Full Breakdown & Worked Example */}
              <button
                type="button"
                onClick={() => toggleExpand(mod.id, idx)}
                aria-expanded={open}
                className="mt-3 flex min-h-[38px] w-full items-center justify-between rounded-xl border border-black/10 bg-white/80 px-3.5 py-2 text-xs font-bold text-[#141312] transition hover:bg-white dark:border-white/12 dark:bg-white/[0.05] dark:text-[#F6F3EE]"
              >
                <span>
                  {open
                    ? 'Hide Full Explanation, Real Numbers & Steps'
                    : 'Read Full Explanation, Real Numbers & Steps'}
                </span>
                {open ? (
                  <ChevronUp className="h-4 w-4 shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0" />
                )}
              </button>

              {open && (
                <div className="mt-3 space-y-3 rounded-2xl border border-black/8 bg-[#F4EFEA]/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  {/* Deep Explanation */}
                  <div className="space-y-2 text-xs leading-relaxed text-[#141312]/90 dark:text-[#F6F3EE]/90 sm:text-sm">
                    {mod.deepExplanation.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>

                  {/* Worked Numbers Example */}
                  <div className="rounded-2xl border border-black/8 bg-white/90 p-3.5 dark:border-white/10 dark:bg-[#191816]">
                    <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#141312] dark:text-[#D4F268]">
                      <Calculator className="h-3.5 w-3.5 shrink-0" />
                      <span>{mod.workedExample.label}</span>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#5C5852] tabular-nums dark:text-[#B9B2A8]">
                      {mod.workedExample.breakdown.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141312] dark:bg-[#D4F268]" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Step-by-Step How to Execute */}
                  <div className="rounded-2xl border border-black/8 bg-white/90 p-3.5 dark:border-white/10 dark:bg-[#191816]">
                    <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#141312] dark:text-[#D4F268]">
                      <ListChecks className="h-3.5 w-3.5 shrink-0" />
                      <span>How to Apply This Today</span>
                    </div>
                    <ol className="mt-2 space-y-1.5 text-xs text-[#141312] dark:text-[#F6F3EE]">
                      {mod.howToExecute.map((step, stepIdx) => (
                        <li key={step} className="flex items-start gap-2">
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#D4F268] text-[10px] font-extrabold text-[#141312]">
                            {stepIdx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Watch Out For */}
                  <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/12 px-3.5 py-2.5 text-xs text-[#141312] dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-100">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" />
                    <p>
                      <strong>Watch out for:</strong> {mod.watchOutFor}
                    </p>
                  </div>
                </div>
              )}

              {/* Module Completion Checkboxes */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#8A847C]">
                  <span>Action Checklist</span>
                  <span className="tabular-nums">
                    {modDone}/{mod.tasks.length}
                  </span>
                </div>

                {mod.tasks.map((task) => {
                  const checked = Boolean(completedTasks[task.id]);
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      className={`flex min-h-[44px] w-full items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left text-xs font-semibold transition active:scale-[0.99] ${
                        checked
                          ? 'border-[#141312]/20 bg-[#D4F268]/35 text-[#141312] dark:border-[#D4F268]/40 dark:bg-[#D4F268]/15 dark:text-white'
                          : 'border-black/8 bg-white/80 text-[#141312] hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F6F3EE]'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#141312] dark:text-[#D4F268]" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-[#8A847C]" />
                      )}
                      <span className={checked ? 'line-through opacity-75' : ''}>
                        {task.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>

      {/* Next Track CTA */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onSelectSection(nextStep.id)}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#141312] px-5 text-xs font-bold text-[#D4F268] shadow-sm transition hover:bg-[#2A2826] active:scale-95 dark:bg-[#D4F268] dark:text-[#141312]"
        >
          <span>{nextStep.label}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
