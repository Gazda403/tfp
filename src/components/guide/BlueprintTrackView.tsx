'use client';

import { ArrowRight, CheckCircle2, Circle, Compass } from 'lucide-react';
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
  const allTasks = track.modules.flatMap((m) => m.tasks);
  const doneCount = allTasks.filter((t) => completedTasks[t.id]).length;
  const nextStep = NEXT_TRACK_MAP[track.id];

  return (
    <div className="space-y-5">
      {/* Track Hero Card */}
      <section className="glass-bento p-6">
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
      </section>

      {/* 4 Actionable Modules */}
      <div className="space-y-4">
        {track.modules.map((mod) => {
          const modDone = mod.tasks.filter((t) => completedTasks[t.id]).length;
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
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-lg font-bold text-[#141312] dark:text-[#F6F3EE]">
                        {mod.title}
                      </h2>
                    </div>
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
