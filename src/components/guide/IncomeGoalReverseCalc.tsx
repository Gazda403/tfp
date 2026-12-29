'use client';

import { ArrowRight, Calculator, Sparkles } from 'lucide-react';
import { useState } from 'react';

export function IncomeGoalReverseCalc() {
  const [monthlyTarget, setMonthlyTarget] = useState(500);
  const [productPrice, setProductPrice] = useState(25);
  const [servicePrice, setServicePrice] = useState(250);

  const cleanTarget = Math.max(50, Number(monthlyTarget) || 0);
  const cleanProduct = Math.max(1, Number(productPrice) || 1);
  const cleanService = Math.max(25, Number(servicePrice) || 25);

  const productSalesNeeded = Math.ceil(cleanTarget / cleanProduct);
  const serviceClientsNeeded = Math.ceil(cleanTarget / cleanService);
  const weeklySales = Math.max(1, Math.ceil(productSalesNeeded / 4));

  // Realistic 50/30/20 Surplus Routing after ~22% tax/fee hold
  const estimatedNetAfterTax = Math.round(cleanTarget * 0.78);
  const toDebtOrBuffer = Math.round(estimatedNetAfterTax * 0.5);
  const toAssets = Math.round(estimatedNetAfterTax * 0.3);
  const toReward = Math.max(0, estimatedNetAfterTax - toDebtOrBuffer - toAssets);

  return (
    <section
      id="widget-reverse-calc"
      className="glass-bento scroll-mt-24 overflow-hidden p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4F268] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#141312]">
            <Calculator className="h-3.5 w-3.5" />
            Widget 01 · Reverse-Calculator
          </span>
          <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-[#141312] dark:text-[#F6F3EE]">
            Income Goal Reverse-Calculator
          </h3>
          <p className="mt-0.5 text-xs text-[#5C5852] dark:text-[#B9B2A8]">
            Turn a monthly cash target into exact unit volume—no fake run-rate hype.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[300, 500, 1000].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setMonthlyTarget(preset)}
              className={`h-8 rounded-full px-3 text-xs font-bold tabular-nums transition ${
                monthlyTarget === preset
                  ? 'bg-[#141312] text-[#D4F268] dark:bg-[#D4F268] dark:text-[#141312]'
                  : 'border border-black/10 bg-white/80 text-[#5C5852] hover:text-[#141312] dark:border-white/15 dark:bg-white/5 dark:text-[#B9B2A8]'
              }`}
            >
              +${preset}/mo
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label
            htmlFor="calc-target"
            className="block text-[11px] font-semibold text-[#5C5852] dark:text-[#B9B2A8]"
          >
            Monthly Extra Goal ($)
          </label>
          <input
            id="calc-target"
            type="number"
            min={50}
            step={50}
            value={monthlyTarget}
            onChange={(e) => setMonthlyTarget(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1.5 h-11 w-full rounded-2xl border border-black/10 bg-white/90 px-3.5 text-sm font-bold text-[#141312] tabular-nums outline-none focus:border-[#141312] dark:border-white/15 dark:bg-white/5 dark:text-white"
          />
        </div>

        <div>
          <label
            htmlFor="calc-product-price"
            className="block text-[11px] font-semibold text-[#5C5852] dark:text-[#B9B2A8]"
          >
            Digital Product Price ($)
          </label>
          <input
            id="calc-product-price"
            type="number"
            min={1}
            step={5}
            value={productPrice}
            onChange={(e) => setProductPrice(Math.max(1, Number(e.target.value) || 1))}
            className="mt-1.5 h-11 w-full rounded-2xl border border-black/10 bg-white/90 px-3.5 text-sm font-bold text-[#141312] tabular-nums outline-none focus:border-[#141312] dark:border-white/15 dark:bg-white/5 dark:text-white"
          />
        </div>

        <div>
          <label
            htmlFor="calc-service-price"
            className="block text-[11px] font-semibold text-[#5C5852] dark:text-[#B9B2A8]"
          >
            Fixed-Scope Service ($)
          </label>
          <input
            id="calc-service-price"
            type="number"
            min={25}
            step={25}
            value={servicePrice}
            onChange={(e) => setServicePrice(Math.max(25, Number(e.target.value) || 25))}
            className="mt-1.5 h-11 w-full rounded-2xl border border-black/10 bg-white/90 px-3.5 text-sm font-bold text-[#141312] tabular-nums outline-none focus:border-[#141312] dark:border-white/15 dark:bg-white/5 dark:text-white"
          />
        </div>
      </div>

      {/* Live Output Headline */}
      <div className="mt-4 rounded-[22px] bg-[#141312] p-4 text-white dark:bg-white/10 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
              Your Exact Monthly Requirement
            </p>
            <p className="font-display mt-1 text-xl font-bold text-[#D4F268] tabular-nums sm:text-2xl">
              You need {productSalesNeeded} sales/mo or {serviceClientsNeeded}{' '}
              {serviceClientsNeeded === 1 ? 'client' : 'clients'}/mo
            </p>
            <p className="mt-1 text-xs text-white/75 tabular-nums">
              Product pace: ~{weeklySales} sales/week at ${cleanProduct} · Service pace:{' '}
              {serviceClientsNeeded} scoped deliverable{serviceClientsNeeded === 1 ? '' : 's'} at $
              {cleanService}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4F268] px-3 py-1.5 text-xs font-bold text-[#141312] tabular-nums">
            <Sparkles className="h-3.5 w-3.5" />
            ~${estimatedNetAfterTax}/mo net after 22% tax/fee hold
          </span>
        </div>

        {/* 50 / 30 / 20 Surplus Routing Preview */}
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/15 pt-3 text-xs tabular-nums">
          <div className="rounded-xl bg-white/8 p-2.5">
            <p className="text-[10px] text-white/60">50% Debt / Buffer</p>
            <p className="font-display mt-0.5 text-base font-bold text-[#D4F268]">
              ${toDebtOrBuffer}
            </p>
          </div>
          <div className="rounded-xl bg-white/8 p-2.5">
            <p className="text-[10px] text-white/60">30% Long-Term Assets</p>
            <p className="font-display mt-0.5 text-base font-bold text-white">${toAssets}</p>
          </div>
          <div className="rounded-xl bg-white/8 p-2.5">
            <p className="text-[10px] text-white/60">20% Guilt-Free</p>
            <p className="font-display mt-0.5 text-base font-bold text-[#F2C4CE]">
              ${toReward}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[#8A847C]">
        <ArrowRight className="h-3.5 w-3.5 text-[#141312] dark:text-[#D4F268]" />
        <span>
          Plug that ${toDebtOrBuffer}/mo extra debt payment straight into XeloFlow&apos;s Debt Simulator to see your exact months saved.
        </span>
      </p>
    </section>
  );
}
