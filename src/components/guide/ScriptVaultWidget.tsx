'use client';

import { Check, Copy, MessageSquareQuote } from 'lucide-react';
import { useState } from 'react';
import { SCRIPT_VAULT, type ScriptCategory } from '@/data/xeloflowGuideData';

const FILTERS: Array<'All' | ScriptCategory> = [
  'All',
  'Warm Ask',
  'Local Pitch',
  'Follow-Up',
  'Price Objection',
];

export function ScriptVaultWidget() {
  const [filter, setFilter] = useState<'All' | ScriptCategory>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleScripts =
    filter === 'All'
      ? SCRIPT_VAULT
      : SCRIPT_VAULT.filter((s) => s.category === filter);

  const handleCopy = async (id: string, body: string) => {
    try {
      await navigator.clipboard.writeText(body);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = body;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      id="widget-script-vault"
      className="glass-bento scroll-mt-24 overflow-hidden p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141312] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D4F268]">
            <MessageSquareQuote className="h-3.5 w-3.5" />
            Widget 02 · Script Vault
          </span>
          <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-[#141312] dark:text-[#F6F3EE]">
            Copy-Paste Outreach &amp; Objection Scripts
          </h3>
          <p className="mt-0.5 text-xs text-[#5C5852] dark:text-[#B9B2A8]">
            Human, low-friction messages—no spam walls, no fake urgency.
          </p>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {FILTERS.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`min-h-[36px] rounded-full px-3.5 text-xs font-bold transition ${
                active
                  ? 'bg-[#141312] text-[#D4F268] shadow-sm dark:bg-[#D4F268] dark:text-[#141312]'
                  : 'border border-black/10 bg-white/80 text-[#5C5852] hover:text-[#141312] dark:border-white/15 dark:bg-white/5 dark:text-[#B9B2A8]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Script Cards */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {visibleScripts.map((script) => {
          const isCopied = copiedId === script.id;
          return (
            <div
              key={script.id}
              className="flex flex-col justify-between rounded-[20px] border border-black/8 bg-white/85 p-4 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#D4F268]/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#141312]">
                    {script.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(script.id, script.body)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#141312] px-3 text-[11px] font-bold text-[#D4F268] transition hover:bg-[#2A2826] active:scale-95"
                  >
                    {isCopied ? (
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

                <h4 className="font-display mt-2.5 text-sm font-bold text-[#141312] dark:text-[#F6F3EE]">
                  {script.title}
                </h4>
                <p className="mt-0.5 text-[11px] text-[#8A847C]">{script.context}</p>

                <p className="mt-2.5 rounded-xl bg-[#F4EFEA] p-3 text-xs leading-relaxed text-[#141312] dark:bg-[#141312] dark:text-[#F6F3EE]/90">
                  {script.body}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
