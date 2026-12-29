'use client';

import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Circle,
  ShieldCheck,
} from 'lucide-react';
import type { OriginalLaneDetail } from '@/data/xeloflowGuideData';
import type { GuideSectionId } from '@/components/guide/GuideSidebar';

interface OriginalLaneViewProps {
  lane: OriginalLaneDetail;
  completedTasks: Record<string, boolean>;
  onToggleTask: (taskId: string) => void;
  onSelectSection: (id: GuideSectionId) => void;
}

export function OriginalLaneView({
  lane,
  completedTasks,
  onToggleTask,
  onSelectSection,
}: OriginalLaneViewProps) {
  const doneCount = lane.tasks.filter((t) => completedTasks[t.id]).length;

  return (
    <div className="space-y-5">
      {/* Lane Hero */}
      <section className="glass-bento p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#141312] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#D4F268]">
              {lane.trackCode}
            </span>
            <span className="rounded-full bg-[#D4F268] px-3 py-1 text-[11px] font-bold text-[#141312] tabular-nums">
              {lane.realisticTarget}
            </span>
          </div>
          <span className="text-xs font-bold text-[#5C5852] tabular-nums dark:text-[#B9B2A8]">
            {doneCount}/{lane.tasks.length} tasks done
          </span>
        </div>

        <h1 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#141312] dark:text-[#F6F3EE] sm:text-3xl">
          {lane.title}
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8] sm:text-sm">
          {lane.tagline}
        </p>

        {/* Grounded Operator Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {lane.keyMetrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-black/8 bg-white/85 p-3.5 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A847C]">
                {m.label}
              </p>
              <p className="font-display mt-1 text-sm font-bold text-[#141312] tabular-nums dark:text-[#F6F3EE]">
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Risk Disclaimer (for Track D Trading) */}
      {lane.disclaimer && (
        <div
          role="note"
          className="flex items-start gap-3 rounded-[22px] border border-amber-500/40 bg-amber-500/12 p-4 text-xs leading-relaxed text-[#141312] dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-100"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" />
          <p>{lane.disclaimer}</p>
        </div>
      )}

      {/* 3 Operator Pillars */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {lane.corePillars.map((pillar) => (
          <div key={pillar.title} className="glass-bento p-5">
            <h2 className="font-display text-base font-bold text-[#141312] dark:text-[#F6F3EE]">
              {pillar.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8]">
              {pillar.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Hard Guardrail */}
      <div className="rounded-[24px] bg-[#141312] p-5 text-white dark:bg-white/10">
        <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#D4F268]">
          <ShieldCheck className="h-4 w-4" />
          <span>Operator Guardrail</span>
        </div>
        <p className="mt-1.5 text-sm font-medium leading-relaxed text-white/90">
          {lane.guardrailNote}
        </p>
      </div>

      {/* Lane Execution Checklist */}
      <section className="glass-bento p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#141312] dark:text-[#F6F3EE]">
            {lane.trackCode} Execution Checklist
          </h2>
          <span className="text-xs font-bold text-[#8A847C] tabular-nums">
            {doneCount}/{lane.tasks.length}
          </span>
        </div>

        <div className="mt-3 space-y-2">
          {lane.tasks.map((task) => {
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

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-4 dark:border-white/10">
          <button
            type="button"
            onClick={() => onSelectSection('overview')}
            className="text-xs font-bold text-[#5C5852] hover:text-[#141312] dark:text-[#B9B2A8] dark:hover:text-white"
          >
            ← Back to Lane Matrix
          </button>

          <button
            type="button"
            onClick={() => onSelectSection('tools-routing')}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#141312] px-4 text-xs font-bold text-[#D4F268]"
          >
            <span>Route Payouts to XeloFlow</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
