'use client';

import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Layers,
  ListChecks,
  ShieldAlert,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { OriginalLaneDetail } from '@/data/xeloflowGuideData';
import type { GuideSectionId } from '@/components/guide/GuideSidebar';

interface OriginalLaneViewProps {
  lane: OriginalLaneDetail;
  completedTasks: Record<string, boolean>;
  onToggleTask: (taskId: string) => void;
  onSelectSection: (id: GuideSectionId) => void;
}

type LaneSubTab = 'math' | 'playbook' | 'scripts' | 'traps';

const SUB_TABS: Array<{
  id: LaneSubTab;
  label: string;
  icon: typeof Calculator;
}> = [
  { id: 'math', label: 'Unit Math & System', icon: Calculator },
  { id: 'playbook', label: 'Step-by-Step Playbook', icon: Layers },
  { id: 'scripts', label: 'Scripts & Formulas', icon: Copy },
  { id: 'traps', label: 'Failure Traps & Checklist', icon: ListChecks },
];

export function OriginalLaneView({
  lane,
  completedTasks,
  onToggleTask,
  onSelectSection,
}: OriginalLaneViewProps) {
  const [activeTab, setActiveTab] = useState<LaneSubTab>('math');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const calcDefaults = lane.unitEconomics.calculator;
  const [priceInput, setPriceInput] = useState(calcDefaults.defaultPrice);
  const [volumeInput, setVolumeInput] = useState(calcDefaults.defaultVolume);
  const [costInput, setCostInput] = useState(calcDefaults.defaultCostPerUnit);

  useEffect(() => {
    setActiveTab('math');
    setCopiedIdx(null);
    setPriceInput(lane.unitEconomics.calculator.defaultPrice);
    setVolumeInput(lane.unitEconomics.calculator.defaultVolume);
    setCostInput(lane.unitEconomics.calculator.defaultCostPerUnit);
  }, [lane.id, lane.unitEconomics.calculator]);

  const estimate = useMemo(() => {
    const gross = Math.max(0, priceInput) * Math.max(0, volumeInput);
    const fees = gross * (calcDefaults.feePct / 100);
    const variableCost = Math.max(0, costInput) * Math.max(0, volumeInput);
    const net =
      gross - fees - variableCost - Math.max(0, calcDefaults.fixedOverhead);
    const netMarginPct = gross > 0 ? Math.round((net / gross) * 100) : 0;
    const taxHold = Math.max(0, Math.round(net * 0.25));
    const debtPush = Math.max(0, Math.round((net - taxHold) * 0.5));
    return {
      gross: Math.round(gross),
      net: Math.round(net),
      netMarginPct,
      taxHold,
      debtPush,
    };
  }, [priceInput, volumeInput, costInput, calcDefaults.feePct, calcDefaults.fixedOverhead]);

  const doneCount = lane.tasks.filter((t) => completedTasks[t.id]).length;

  const handleCopyScript = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedIdx(idx);
    window.setTimeout(() => setCopiedIdx(null), 2200);
  };

  return (
    <div className="space-y-5">
      {/* Lane Hero */}
      <section className="glass-bento p-5 sm:p-6">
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

        {/* Sub-Tab Switcher for Deep Playbook Navigation */}
        <div
          role="tablist"
          aria-label="Lane playbook sections"
          className="no-scrollbar mt-5 flex items-center gap-2 overflow-x-auto border-t border-black/8 pt-4 dark:border-white/10"
        >
          {SUB_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-[#141312] text-[#D4F268] shadow-sm dark:bg-[#D4F268] dark:text-[#141312]'
                    : 'border border-black/10 bg-white/80 text-[#5C5852] hover:bg-white hover:text-[#141312] dark:border-white/12 dark:bg-white/5 dark:text-[#B9B2A8]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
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

      {/* TAB 1: UNIT MATH & SYSTEM PIPELINE */}
      {activeTab === 'math' && (
        <div className="space-y-5">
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

          {/* Interactive Lane Unit-Economics Estimator + P&L Breakdown */}
          <section className="glass-bento p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4F268] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#141312]">
                  Operator Math
                </span>
                <h2 className="font-display mt-2 text-lg font-bold text-[#141312] dark:text-[#F6F3EE]">
                  {lane.unitEconomics.headline}
                </h2>
              </div>
              <code className="rounded-xl bg-black/5 px-3 py-1.5 text-[11px] font-semibold text-[#141312] dark:bg-white/10 dark:text-[#D4F268]">
                {lane.unitEconomics.formula}
              </code>
            </div>

            {/* Live Estimator Controls */}
            <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-black/10 bg-[#F4EFEA]/80 p-4 dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-4">
              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A847C]">
                  Unit / Avg Win ($)
                </span>
                <input
                  type="number"
                  min={0}
                  value={priceInput}
                  onChange={(e) => setPriceInput(Number(e.target.value) || 0)}
                  className="mt-1 h-10 w-full rounded-xl border border-black/10 bg-white px-3 text-sm font-bold text-[#141312] tabular-nums outline-none dark:border-white/12 dark:bg-[#1C1B19] dark:text-white"
                />
              </label>

              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A847C]">
                  {calcDefaults.unitLabel}
                </span>
                <input
                  type="number"
                  min={0}
                  value={volumeInput}
                  onChange={(e) => setVolumeInput(Number(e.target.value) || 0)}
                  className="mt-1 h-10 w-full rounded-xl border border-black/10 bg-white px-3 text-sm font-bold text-[#141312] tabular-nums outline-none dark:border-white/12 dark:bg-[#1C1B19] dark:text-white"
                />
              </label>

              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A847C]">
                  COGS / Ad / Loss Cost ($)
                </span>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={costInput}
                  onChange={(e) => setCostInput(Number(e.target.value) || 0)}
                  className="mt-1 h-10 w-full rounded-xl border border-black/10 bg-white px-3 text-sm font-bold text-[#141312] tabular-nums outline-none dark:border-white/12 dark:bg-[#1C1B19] dark:text-white"
                />
              </label>

              <div className="flex flex-col justify-center rounded-xl bg-[#141312] px-3.5 py-2 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4F268]">
                  Est. Net / mo ({estimate.netMarginPct}%)
                </span>
                <span className="font-display text-lg font-extrabold tabular-nums">
                  ${estimate.net.toLocaleString()}
                </span>
                <span className="text-[10px] text-white/70 tabular-nums">
                  Tax hold: ${estimate.taxHold} · Debt push: ${estimate.debtPush}
                </span>
              </div>
            </div>

            {/* Reference P&L Table */}
            <div className="mt-4 divide-y divide-black/8 overflow-hidden rounded-2xl border border-black/8 bg-white/85 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]">
              {lane.unitEconomics.rows.map((row) => (
                <div
                  key={row.item}
                  className="flex flex-col justify-between gap-1 px-4 py-3 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-xs font-bold text-[#141312] dark:text-[#F6F3EE]">
                      {row.item}
                    </p>
                    <p className="text-[11px] text-[#5C5852] dark:text-[#B9B2A8]">
                      {row.note}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-black/6 px-3 py-1 text-xs font-extrabold text-[#141312] tabular-nums dark:bg-white/10 dark:text-[#D4F268]">
                    {row.benchmark}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 5-Stage Cashflow Pipeline */}
          <section className="glass-bento p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-[#141312] dark:text-[#F6F3EE]">
              5-Stage Operating Pipeline
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {lane.pipelineStages.map((s) => (
                <div
                  key={s.stage}
                  className="flex flex-col justify-between rounded-2xl border border-black/8 bg-white/85 p-3.5 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8A847C]">
                      {s.stage}
                    </span>
                    <h3 className="font-display mt-1 text-sm font-bold text-[#141312] dark:text-[#F6F3EE]">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#5C5852] dark:text-[#B9B2A8]">
                      {s.mechanism}
                    </p>
                  </div>
                  <span className="mt-3 inline-block rounded-full bg-[#D4F268]/60 px-2.5 py-0.5 text-[10px] font-bold text-[#141312]">
                    {s.output}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: STEP-BY-STEP PLAYBOOK & TOOL STACK */}
      {activeTab === 'playbook' && (
        <div className="space-y-5">
          {lane.executionSteps.map((step) => (
            <section key={step.stepNumber} className="glass-bento p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#141312] text-xs font-extrabold text-[#D4F268]">
                    {step.stepNumber}
                  </span>
                  <h2 className="font-display text-base font-bold text-[#141312] dark:text-[#F6F3EE] sm:text-lg">
                    {step.title}
                  </h2>
                </div>
                <span className="rounded-full bg-black/6 px-3 py-1 text-[11px] font-bold text-[#5C5852] dark:bg-white/10 dark:text-[#B9B2A8]">
                  {step.timeframe}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8]">
                {step.summary}
              </p>

              <ul className="mt-3 space-y-2">
                {step.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-black/6 bg-white/80 px-3.5 py-2.5 text-xs font-medium text-[#141312] dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F6F3EE]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#141312] dark:text-[#D4F268]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 rounded-xl bg-[#D4F268]/35 px-3.5 py-2.5 text-xs font-semibold text-[#141312] dark:bg-[#D4F268]/15 dark:text-[#D4F268]">
                Rule: {step.goldenRule}
              </div>
            </section>
          ))}

          {/* Recommended Lean Tool Stack */}
          <section className="glass-bento p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[#141312] dark:text-[#D4F268]" />
              <h2 className="font-display text-lg font-bold text-[#141312] dark:text-[#F6F3EE]">
                Lean Operator Stack
              </h2>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {lane.toolStack.map((tool) => (
                <div
                  key={tool.name}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-black/8 bg-white/85 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#141312] dark:text-[#F6F3EE]">
                      {tool.name}
                    </p>
                    <p className="truncate text-[11px] text-[#5C5852] dark:text-[#B9B2A8]">
                      {tool.role}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-black/6 px-2.5 py-1 text-[10px] font-extrabold text-[#141312] tabular-nums dark:bg-white/10 dark:text-[#D4F268]">
                    {tool.cost}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: SCRIPTS, PROMPTS & FORMULAS */}
      {activeTab === 'scripts' && (
        <div className="space-y-4">
          {lane.templatesAndScripts.map((tpl, idx) => (
            <section key={tpl.title} className="glass-bento p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="rounded-full bg-[#141312] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#D4F268]">
                    {tpl.badge}
                  </span>
                  <h2 className="font-display mt-2 text-base font-bold text-[#141312] dark:text-[#F6F3EE] sm:text-lg">
                    {tpl.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#5C5852] dark:text-[#B9B2A8]">
                    {tpl.whenToUse}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyScript(tpl.body, idx)}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#D4F268] px-3.5 text-xs font-extrabold text-[#141312] transition hover:brightness-95 active:scale-95"
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-black/10 bg-[#141312] p-4 font-mono text-xs leading-relaxed text-white/90">
                {tpl.body}
              </pre>
            </section>
          ))}
        </div>
      )}

      {/* TAB 4: FAILURE TRAPS & CHECKLIST */}
      {activeTab === 'traps' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {lane.failureTraps.map((trap) => (
              <div
                key={trap.number}
                className="glass-bento flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-red-700 dark:text-amber-300">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>Trap {trap.number}</span>
                  </div>
                  <h3 className="font-display mt-1.5 text-base font-bold text-[#141312] dark:text-[#F6F3EE]">
                    {trap.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852] dark:text-[#B9B2A8]">
                    <strong>Mistake:</strong> {trap.mistake}
                  </p>
                </div>
                <p className="mt-3 rounded-xl bg-emerald-500/12 px-3 py-2 text-xs font-semibold text-[#141312] dark:bg-[#D4F268]/15 dark:text-[#D4F268]">
                  <strong>Fix:</strong> {trap.fix}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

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

      {/* Lane Execution Checklist (Always Visible at Bottom) */}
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
