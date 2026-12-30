export interface GuideTask {
  id: string;
  label: string;
}

export interface BlueprintModule {
  id: string;
  number: string;
  title: string;
  summary: string;
  operatorMath: string;
  syncTarget: string;
  tasks: GuideTask[];
}

export interface BlueprintTrack {
  id: 'track-01' | 'track-02' | 'track-03' | 'track-04';
  code: string;
  title: string;
  goal: string;
  targetOutcome: string;
  modules: BlueprintModule[];
}

export interface LaneMatrixRow {
  id: 'lane-a' | 'lane-b' | 'lane-c' | 'lane-d';
  trackLabel: string;
  name: string;
  upfrontCash: string;
  timeToFirstDollar: string;
  mainFailureMode: string;
  skillCeiling: string;
  bestWhen: string;
}

export interface OriginalLaneDetail {
  id: 'lane-a' | 'lane-b' | 'lane-c' | 'lane-d';
  trackCode: string;
  title: string;
  tagline: string;
  realisticTarget: string;
  keyMetrics: Array<{ label: string; value: string }>;
  corePillars: Array<{ title: string; detail: string }>;
  guardrailNote: string;
  disclaimer?: string;
  tasks: GuideTask[];
}

export type ScriptCategory = 'Warm Ask' | 'Local Pitch' | 'Follow-Up' | 'Price Objection';

export interface VaultScript {
  id: string;
  category: ScriptCategory;
  title: string;
  context: string;
  body: string;
}

export const XELOFLOW_APP_URL =
  process.env.NEXT_PUBLIC_XELOFLOW_APP_URL || 'https://www.xeloflow.com';

export const LANE_MATRIX: LaneMatrixRow[] = [
  {
    id: 'lane-a',
    trackLabel: 'Track A',
    name: 'Digital Products & Micro-Assets',
    upfrontCash: '$0 – $50 (domain / Gumroad free)',
    timeToFirstDollar: '14 – 30 days',
    mainFailureMode: 'Building for 6 weeks before talking to 10 real buyers',
    skillCeiling: 'Medium (Packaging + Distribution)',
    bestWhen: 'You want low COGS ($19–$49 offers) and already share work online.',
  },
  {
    id: 'lane-b',
    trackLabel: 'Track B',
    name: 'Services / B2B & Local Pitches',
    upfrontCash: '$0 (uses skills you already have)',
    timeToFirstDollar: '3 – 14 days',
    mainFailureMode: 'Sending generic cold text walls or letting scope creep kill hourly pay',
    skillCeiling: 'High (Scoping + Upfront Live Demos)',
    bestWhen: 'You need your first extra $500/mo fast with zero inventory risk.',
  },
  {
    id: 'lane-c',
    trackLabel: 'Track C',
    name: 'E-Commerce & Store Operations',
    upfrontCash: '$300 – $1,500 (samples + test ads)',
    timeToFirstDollar: '21 – 45 days',
    mainFailureMode: 'Ignoring ad-spend bleed, shipping delays, and refund/chargeback drag',
    skillCeiling: 'High (Creative Testing + Unit Economics)',
    bestWhen: 'You have spare buffer cash you can afford to test without touching rent.',
  },
  {
    id: 'lane-d',
    trackLabel: 'Track D',
    name: 'Trading & Market Discipline',
    upfrontCash: '$500+ ring-fenced risk capital only',
    timeToFirstDollar: 'Uncertain (never guaranteed)',
    mainFailureMode: 'Over-leveraging, sizing too large, or trading money needed for bills',
    skillCeiling: 'Very High (Expectancy + Risk Control)',
    bestWhen: 'Your high-APR debt is managed and capital is 100% separate from living cash.',
  },
];

export const BLUEPRINT_TRACKS: BlueprintTrack[] = [
  {
    id: 'track-01',
    code: 'Track 01',
    title: 'The Math of Money & Earning Power',
    goal: 'Show why cutting expenses has a hard floor, and lock in exact baseline math before chasing extra income.',
    targetOutcome: 'Baseline + 90-Day Target Locked',
    modules: [
      {
        id: 't1-m1',
        number: '01',
        title: 'The Two Levers (Defense vs. Offense)',
        summary:
          'Cutting subscriptions usually caps out around $100–$200/mo. Adding +$500/mo in net side income accelerates debt payoff by years—especially when paired with zero-leak paycheck splits.',
        operatorMath:
          'Defense ($130/mo sub cuts) + Offense (+$500/mo extra) = $630/mo principal acceleration.',
        syncTarget: 'XeloFlow Debt Simulator (+$500 chip)',
        tasks: [
          { id: 'm1-t1', label: 'Run XeloFlow Subscription Reset to find your max Defense savings ($/mo).' },
          { id: 'm1-t2', label: 'Test +$500/mo inside the Debt Kill-Switch Simulator to record months shaved off.' },
        ],
      },
      {
        id: 't1-m2',
        number: '02',
        title: 'Real Hourly Rate (After-Tax Reality)',
        summary:
          'Gross pay lies. Subtract income/self-employment taxes, commute time, software, and unpaid admin hours so you never accept a $12/hr side hustle disguised as "$30/hr."',
        operatorMath:
          'Real Hourly = (Gross Payout − Taxes − Tools − Fees) ÷ (Delivery Hours + Admin/Sales Hours).',
        syncTarget: 'Impulse Pause Check (Hours of Life)',
        tasks: [
          { id: 'm2-t1', label: 'Calculate your true after-tax net hourly rate from your primary job.' },
          { id: 'm2-t2', label: 'Set a strict minimum floor: reject any side offer below 1.25× your day-job hourly rate.' },
        ],
      },
      {
        id: 't1-m3',
        number: '03',
        title: 'The APR vs. Compounding Trap',
        summary:
          'Paying off a 22% APR credit card delivers a guaranteed 22% after-tax return. Almost no side investment or trading strategy beats a guaranteed 22% return without taking severe risk.',
        operatorMath:
          '$1,000 toward a 22.99% APR card saves ~$230/yr guaranteed vs. uncertain market swings.',
        syncTarget: 'Debt Minimum-Trap Warning',
        tasks: [
          { id: 'm3-t1', label: 'Rank every debt by APR inside XeloFlow (Avalanche mode).' },
          { id: 'm3-t2', label: 'Commit: 0% speculative bets until all >12% APR consumer debt is cleared.' },
        ],
      },
      {
        id: 't1-m4',
        number: '04',
        title: 'Setting Your 90-Day Number',
        summary:
          'Replace vague "financial freedom" goals with one concrete 90-day math target tied directly to a debt or emergency milestone.',
        operatorMath:
          'Example Target: +$400/mo net × 3 months = $1,200 principal wiped out by Day 90.',
        syncTarget: 'Local Scenario: Side-Hustle Boost',
        tasks: [
          { id: 'm4-t1', label: 'Write down your exact 90-day extra income target ($300–$1,000/mo).' },
          { id: 'm4-t2', label: 'Model that exact number inside XeloFlow’s "Side-Hustle Boost" scenario.' },
        ],
      },
    ],
  },
  {
    id: 'track-02',
    code: 'Track 02',
    title: 'First Extra $500/mo (Skill & Service Income)',
    goal: 'Fast, zero-inventory cashflow using skills you already have or can package over one weekend.',
    targetOutcome: '2 Clients × $250 = +$500/mo',
    modules: [
      {
        id: 't2-m1',
        number: '05',
        title: 'The Skill Audit Matrix',
        summary:
          'Filter your marketable skills across 3 columns: (1) What you get paid to do at work, (2) What friends ask you to fix, (3) What saves a local business 3+ hours/week.',
        operatorMath:
          'Pick ONE intersection only. Zero coding needed—spreadsheet cleanup, booking pages, video cuts, or local GBP/landing updates all work.',
        syncTarget: 'Lane Matrix (Pick 1–2)',
        tasks: [
          { id: 'm5-t1', label: 'List 3 tasks you already do faster than 90% of people around you.' },
          { id: 'm5-t2', label: 'Circle the single task a local business or creator already spends money to fix.' },
        ],
      },
      {
        id: 't2-m2',
        number: '06',
        title: 'Packaging a Fixed-Scope Offer',
        summary:
          'Vague freelancing ("I can help with marketing/admin") dies on arrival. Package a $150–$500 fixed-scope deliverable with a 5-day turnaround and hard boundaries.',
        operatorMath:
          'Fixed Scope = 1 Deliverable + 1 Revision Round + 48–72h Delivery = Predictable $50–$100/hr effective rate.',
        syncTarget: 'Income Goal Reverse-Calculator',
        tasks: [
          { id: 'm6-t1', label: 'Write a 1-sentence offer: "I deliver [X] for [Type of Business] in [Y] days for $[Price]."' },
          { id: 'm6-t2', label: 'Define 2 "Not Included" boundaries so scope creep cannot erode your profit.' },
        ],
      },
      {
        id: 't2-m3',
        number: '07',
        title: 'Low-Friction Outreach (No Spam)',
        summary:
          'Skip 500-word cold emails. Use 3 human formats: Warm Network Text, Local Business Value DM/Email, and a 60-second Live Concept Demo showing the fix upfront.',
        operatorMath:
          'Rule: Send 10 tailored messages/week → 1 polite bump 4 days later → move on cleanly.',
        syncTarget: 'Script Vault (Below)',
        tasks: [
          { id: 'm7-t1', label: 'Build 1 small before/after concept sample (screenshot, 60s Loom, or live preview link).' },
          { id: 'm7-t2', label: 'Send 5 warm network texts and 5 local business concept pitches this week.' },
        ],
      },
      {
        id: 't2-m4',
        number: '08',
        title: 'Pricing & Reality-Check Math',
        summary:
          'Never celebrate gross invoice revenue. Subtract payment processing (~3%), software tools, and 20–25% tax set-aside before transferring surplus to your bills or debt.',
        operatorMath:
          '$500 gross − $15 card fees − $110 tax reserve = $375 true spendable/debt-crushing cash.',
        syncTarget: 'XeloFlow Raise / Freelance Tool #3',
        tasks: [
          { id: 'm8-t1', label: 'Run your service rate through XeloFlow Pro Tool #3 (Raise/Freelance Reality Check).' },
          { id: 'm8-t2', label: 'Set a default 25% tax buffer transfer on every client payment received.' },
        ],
      },
    ],
  },
  {
    id: 'track-03',
    code: 'Track 03',
    title: 'Micro-Assets & Digital Products (Build Once)',
    goal: 'Move from trading hours to repeatable $15–$49 digital assets with near-zero COGS.',
    targetOutcome: '20 Sales × $25 = +$500/mo',
    modules: [
      {
        id: 't3-m1',
        number: '09',
        title: 'Problem-First Validation',
        summary:
          'Nobody wants another 10-hour video course. Buyers pay $19–$39 for speed: narrow templates, calculators, playbooks, and checklists that solve one annoying problem in 15 minutes.',
        operatorMath:
          'If a spreadsheet or manual saves someone 3 hours or prevents a $200 mistake, $24–$39 is an instant yes.',
        syncTarget: 'Gumroad Checkout Architecture',
        tasks: [
          { id: 'm9-t1', label: 'List 5 recurring headaches people ask about in your niche subreddit/TikTok comments.' },
          { id: 'm9-t2', label: 'Pick one narrow headache solvable with a 1-page calculator, Notion/Sheet, or 20-page PDF.' },
        ],
      },
      {
        id: 't3-m2',
        number: '10',
        title: 'The 48-Hour Prototype Rule',
        summary:
          'Do not spend 6 weeks polishing before testing demand. Ship a crisp 1-page landing preview or free lead magnet in 48 hours and see if real strangers click or ask for it.',
        operatorMath:
          'Target Signal: 20+ organic clicks or 10+ downloads/replies before building the expanded bundle.',
        syncTarget: 'Reverse-Calculator ($24/$39 tiers)',
        tasks: [
          { id: 'm10-t1', label: 'Create a 1-page Gumroad draft with clear locked price ($24 or $39) and 3 bullet outcomes.' },
          { id: 'm10-t2', label: 'Share 1 live walkthrough clip showing the problem solved in real time.' },
        ],
      },
      {
        id: 't3-m3',
        number: '11',
        title: 'Pricing & Checkout Math',
        summary:
          'Understand unit economics: Merchant-of-Record checkout (Gumroad ~10% + processing) handles global VAT/taxes automatically. Focus on a clean 3-rung ladder: $24 Guide → $39 Interactive OS → $49 Bundle.',
        operatorMath:
          '20 sales at $39 = $780 gross → ~$685 after MOR fees → ~$515 after 25% tax set-aside.',
        syncTarget: 'XeloFlow Funnel Stack',
        tasks: [
          { id: 'm11-t1', label: 'Set locked prices (no vague ranges like "$19–$29") on every checkout CTA.' },
          { id: 'm11-t2', label: 'Verify net take-home per sale after Gumroad/payment fees and tax reserve.' },
        ],
      },
      {
        id: 't3-m4',
        number: '12',
        title: 'Distribution Without Going Viral',
        summary:
          'You do not need 100k followers or daily burnout. Run one sustainable weekly loop: 1 specific pain-point hook → 1 short screen demo → 1 clean link.',
        operatorMath:
          '2 short demos/week × 400 targeted views × 2.5% click → 20 buyers/month without dancing on camera.',
        syncTarget: 'Paycheck Cockpit Demo Loop',
        tasks: [
          { id: 'm12-t1', label: 'Film one 20-second screen recording showing a real before/after calculation.' },
          { id: 'm12-t2', label: 'Put the direct link in bio/caption and repeat weekly with a new pain-point hook.' },
        ],
      },
    ],
  },
  {
    id: 'track-04',
    code: 'Track 04',
    title: 'Turning Surplus Into Wealth (Allocation)',
    goal: 'Stop lifestyle creep the moment extra money hits your bank and route every dollar cleanly.',
    targetOutcome: 'Zero Lifestyle Creep + Faster Debt-Free Date',
    modules: [
      {
        id: 't4-m1',
        number: '13',
        title: 'The 50 / 30 / 20 Surplus Rule',
        summary:
          'Treat side income differently from regular rent/bill paychecks. Split every net surplus payout 50% to High-APR Debt or Emergency Buffer, 30% to Assets/Tax Reserve, and 20% Guilt-Free Reward.',
        operatorMath:
          'On +$500 net surplus: $250 Debt/Buffer + $150 Investing/Tax + $100 Guilt-Free Reward.',
        syncTarget: 'XeloFlow Auto-Split Sliders',
        tasks: [
          { id: 'm13-t1', label: 'Apply the 50/30/20 rule to your next side payout instead of mixing it into checking.' },
          { id: 'm13-t2', label: 'Update your XeloFlow Extra Debt slider with the 50% boost to see your new payoff date.' },
        ],
      },
      {
        id: 't4-m2',
        number: '14',
        title: 'Building the Tax & Buffer Wall',
        summary:
          'Freelance and digital sales do not withhold taxes automatically. Separate 20–25% of every net payout into a dedicated tax/sinking sub-account so April never wipes out your progress.',
        operatorMath:
          '25% Tax Reserve + 1-Month Survival Runway = Stress-free self-employment cashflow.',
        syncTarget: 'XeloFlow Pro Tool #2 & #5',
        tasks: [
          { id: 'm14-t1', label: 'Open a separate high-yield savings pocket strictly labeled "Taxes & Runway."' },
          { id: 'm14-t2', label: 'Check your survival weeks in XeloFlow Tool #5 (Emergency Runway Countdown).' },
        ],
      },
      {
        id: 't4-m3',
        number: '15',
        title: 'Debt-Free to Investing Transition',
        summary:
          'Know exactly when to shift gears inside XeloFlow: Payoff Sprint (55% Debt) while high-APR balances exist → Balanced Reset (20/20/20/40) → Wealth Builder (45% Investing) once high-APR debt hits $0.',
        operatorMath:
          'High-APR (>10%) = Payoff Sprint | Mid-APR + Thin Buffer = Balanced Reset | Debt-Free = Wealth Builder.',
        syncTarget: 'XeloFlow 1-Click Split Presets',
        tasks: [
          { id: 'm15-t1', label: 'Define your exact trigger balance for switching from Payoff Sprint to Wealth Builder.' },
          { id: 'm15-t2', label: 'Verify your automated monthly brokerage transfer rule is ready for Day 1 post-debt.' },
        ],
      },
      {
        id: 't4-m4',
        number: '16',
        title: 'The Quarterly Reset Audit',
        summary:
          'Every 90 days, spend 15 minutes dropping dead side experiments, doubling down on the single lane that actually paid out, and archiving a clean snapshot to Google Sheets & Calendar.',
        operatorMath:
          '15 min/quarter: Keep top 1–2 cashflow channels, kill zero-ROI busywork, export CSV snapshot.',
        syncTarget: 'Sheets Bridge & .ics Calendar',
        tasks: [
          { id: 'm16-t1', label: 'Copy your 90-day XeloFlow snapshot to Google Sheets via "Copy Snapshot for Sheets."' },
          { id: 'm16-t2', label: 'Add your next Quarterly Reset reminder to Calendar via Payday .ics.' },
        ],
      },
    ],
  },
];

export const ORIGINAL_LANES: OriginalLaneDetail[] = [
  {
    id: 'lane-a',
    trackCode: 'Track A',
    title: 'Digital Products & Micro-Assets',
    tagline:
      'Narrow playbooks, Notion/Sheets bridges, and micro-utilities delivered via Gumroad with near-zero COGS—where distribution, not coding, is the real bottleneck.',
    realisticTarget: '$300 – $1,200/mo extra (15–35 sales)',
    keyMetrics: [
      { label: 'Typical Price', value: '$19 – $49' },
      { label: 'Gross Margin', value: '~88% after MOR fees' },
      { label: 'Inventory / COGS', value: '$0' },
      { label: 'Main Bottleneck', value: 'Distribution' },
    ],
    corePillars: [
      {
        title: '1. Narrow Outcome Over Encyclopedia',
        detail:
          'Package one repeatable workflow (e.g., 20-page printable reset zine, spreadsheet bridge, or single-purpose calculator) instead of a bloated course.',
      },
      {
        title: '2. Clean Pricing Ladder',
        detail:
          'Anchor with a free utility (XeloFlow Cockpit), $24 PDF Playbook, $39 Interactive Guide, and $49 Complete Bundle so buyers pick their depth.',
      },
      {
        title: '3. Creator/Search Distribution Loop',
        detail:
          'Use short screen demos showing real before/after numbers (TikTok/Reels/Shorts/Reddit) rather than paying for cold ads on low-ticket items.',
      },
    ],
    guardrailNote:
      'Never spend more than 1 weekend building v1 before showing a mockup or live demo to 10 target buyers.',
    tasks: [
      { id: 'la-t1', label: 'Pick 1 narrow problem and choose PDF, Sheet/Notion, or Micro-Tool format.' },
      { id: 'la-t2', label: 'Set a single locked price ($24 or $39) and publish a Gumroad checkout page.' },
      { id: 'la-t3', label: 'Publish 3 short before/after demos pointing directly to the free tool or checkout.' },
    ],
  },
  {
    id: 'lane-b',
    trackCode: 'Track B',
    title: 'Services / B2B & Local Pitches',
    tagline:
      'The fastest cashflow lane: fixed-scope deliverables ($150–$500) pitched with upfront live concept demos instead of generic cold text walls.',
    realisticTarget: '$500 – $2,000/mo extra (2–4 clients)',
    keyMetrics: [
      { label: 'Offer Size', value: '$150 – $500' },
      { label: 'Time to 1st Dollar', value: '3 – 14 days' },
      { label: 'Upfront Capital', value: '$0' },
      { label: 'Pitch Edge', value: 'Live Demo First' },
    ],
    corePillars: [
      {
        title: '1. Upfront Proof-of-Concept Pitch',
        detail:
          'Instead of begging for a call, send a 60-second Loom or live preview showing the exact fix (cleaned booking page, menu redesign, or spreadsheet tracker).',
      },
      {
        title: '2. Fixed-Scope Deliverables & Price Floors',
        detail:
          'Cap revisions at 1 round and state exact turnaround (e.g., 72 hours) so your effective hourly rate never drops below your minimum floor.',
      },
      {
        title: '3. Scope Boundaries & 25% Tax Hold',
        detail:
          'Collect 50% upfront (or 100% under $300) and route 25% straight to your XeloFlow tax/buffer reserve before spending.',
      },
    ],
    guardrailNote:
      'Never quote open-ended hourly work to small local clients—fixed-scope packages protect both sides.',
    tasks: [
      { id: 'lb-t1', label: 'Define a $250–$500 fixed-scope package with a 3-bullet deliverable list.' },
      { id: 'lb-t2', label: 'Build 1 tailored 60-second concept demo for a local business or warm contact.' },
      { id: 'lb-t3', label: 'Send 10 pitches + 1 polite 4-day follow-up using the Script Vault below.' },
    ],
  },
  {
    id: 'lane-c',
    trackCode: 'Track C',
    title: 'E-Commerce & Store Operations',
    tagline:
      'Real store mechanics: product-market fit, creative testing, ad-spend/ROAS guardrails, fulfillment reliability, and net margin after chargeback & refund drag.',
    realisticTarget: '15% – 25% Net Margin after Ads & Returns',
    keyMetrics: [
      { label: 'Test Budget Cap', value: '$300 – $500 max' },
      { label: 'Break-Even ROAS', value: '1 / Gross Margin' },
      { label: 'Refund Drag', value: 'Reserve 5% – 8%' },
      { label: 'Kill Rule', value: 'Cut losers at 2× CPA' },
    ],
    corePillars: [
      {
        title: '1. True Unit Economics Before Ads',
        detail:
          'Calculate Selling Price − COGS − Shipping − Payment Fees (3%) − Refund/Chargeback Reserve (5%) BEFORE spending $1 on ads.',
      },
      {
        title: '2. Creative Testing & Strict Stop-Losses',
        detail:
          'Test 3–5 UGC/problem-demo hooks with a hard daily cap. If an ad hits 2× target CPA with zero sales, shut it off immediately.',
      },
      {
        title: '3. Fulfillment & Chargeback Defense',
        detail:
          'Only work with suppliers offering <7-day tracking updates and clear return policies—disputes kill payment processor accounts fast.',
      },
    ],
    guardrailNote:
      'Ring-fence ad test spend completely. Never fund Meta/TikTok ad tests with rent, bill money, or high-APR credit cards.',
    tasks: [
      { id: 'lc-t1', label: 'Calculate your exact Break-Even ROAS = 1 ÷ (Net Margin before ads).' },
      { id: 'lc-t2', label: 'Set a hard weekly test-ad budget cap in writing inside your Sinking Fund.' },
      { id: 'lc-t3', label: 'Verify supplier shipping times & build a 5% refund/chargeback reserve.' },
    ],
  },
  {
    id: 'lane-d',
    trackCode: 'Track D',
    title: 'Trading & Market Discipline',
    tagline:
      'Grounded market risk management: strict risk-per-trade caps, position sizing, drawdown math, expectancy tracking, and complete separation from rent/bill money.',
    realisticTarget: 'Capital Preservation First · Positive Expectancy',
    keyMetrics: [
      { label: 'Max Risk / Trade', value: '0.5% – 1.0% cap' },
      { label: 'Daily Loss Limit', value: '2% hard stop' },
      { label: 'Paycheck Status', value: 'NOT a guaranteed paycheck' },
      { label: 'Rule #1', value: 'Ring-fenced cash only' },
    ],
    corePillars: [
      {
        title: '1. Position Sizing & Drawdown Math',
        detail:
          'Position Size = (Account × 1% Risk) ÷ Stop-Loss Distance. Losing 10% requires an +11.1% gain to recover; losing 50% requires +100%.',
      },
      {
        title: '2. Expectancy & Journaling Over Hype',
        detail:
          'Expectancy = (Win% × Avg Win) − (Loss% × Avg Loss). Log 50 paper/micro trades before scaling size.',
      },
      {
        title: '3. Iron Wall From Bills & Debt',
        detail:
          'Never trade borrowed money, credit card cash advances, rent, or emergency buffer cash. Market payouts are irregular—never rely on them for bills.',
      },
    ],
    guardrailNote:
      'If your next bill depends on a trade winning, your position size is 100% wrong—close the chart and protect your XeloFlow Safe-to-Spend.',
    disclaimer:
      'Educational & Risk Disclaimer: Trading stocks, options, futures, or crypto carries substantial risk of loss and is NOT a guaranteed paycheck replacement. Nothing here is personalized financial or investment advice. Only risk ring-fenced capital you can afford to lose.',
    tasks: [
      { id: 'ld-t1', label: 'Write down your hard Max Risk Per Trade (<=1%) and Daily Loss Stop (<=2%).' },
      { id: 'ld-t2', label: 'Confirm 100% of trading capital is separate from XeloFlow bills & emergency buffer.' },
      { id: 'ld-t3', label: 'Log 20 consecutive trades with entry, stop-loss, R-multiple, and mistake notes.' },
    ],
  },
];

export const SCRIPT_VAULT: VaultScript[] = [
  {
    id: 'sc-warm-1',
    category: 'Warm Ask',
    title: 'Warm Network Text (Track 02)',
    context: 'Send to 5–10 former coworkers, friends, or past contacts without sounding salesy.',
    body: `Hey [Name]! Hope your week is going well. Quick heads up — I'm taking on 2 small weekend projects this month helping [type of person/business] with [specific 1-line fix, e.g. cleaning up their booking/spreadsheet workflow] for a flat $[250]. If anyone in your circle is looking to get that handled quickly without agency retainers, feel free to send them my way!`,
  },
  {
    id: 'sc-local-1',
    category: 'Local Pitch',
    title: 'Local Business Value-First DM / Email',
    context: 'Pair with a 60-second screenshot or live concept preview showing the improvement upfront.',
    body: `Hi [Name], I noticed on [Business Name]'s site/listing that [specific friction point, e.g. mobile menu / booking link takes 4 taps]. I put together a quick 60-second before/after mockup showing how it could look cleanly on phones: [Link]. Happy to set this up for a flat $[300] within 72 hours — zero monthly retainer. Want me to send over the details?`,
  },
  {
    id: 'sc-local-2',
    category: 'Local Pitch',
    title: 'Live Concept Demo Pitch (Track B)',
    context: 'Works best when you build a working 1-page preview before reaching out.',
    body: `Hey [Name] — instead of sending a long pitch, I mocked up a clean live preview of [specific deliverable] for [Business Name] here: [Link]. If you like the direction, I can finish and connect it to your domain by Friday for a one-time $[350] fee (includes 1 revision round). No worries at all if now isn't the right time!`,
  },
  {
    id: 'sc-follow-1',
    category: 'Follow-Up',
    title: 'Polite 4-Day Bump (Then Move On)',
    context: 'Send exactly once, 4 days after your first message. If no reply, archive and move on.',
    body: `Hey [Name], just floating this back to the top in case it got buried in the mid-week rush. Happy to keep the concept preview link live through Friday if you'd like to grab it — otherwise no need to reply and best of luck with [something specific to their business]!`,
  },
  {
    id: 'sc-obj-1',
    category: 'Price Objection',
    title: 'Handling "Can You Do It Cheaper?"',
    context: 'Protect your hourly floor by narrowing scope instead of discounting your rate.',
    body: `Totally understand wanting to keep initial spend tight! Instead of cutting quality on the full $[350] package, we can trim the scope down to just [Core Deliverable Only] for a flat $[175] with a 48-hour turnaround — and you can always add the extra pieces later once it pays for itself. Would that lighter version work better?`,
  },
  {
    id: 'sc-obj-2',
    category: 'Price Objection',
    title: 'Handling "Let Me Think About It"',
    context: 'Low-pressure close that gives a clean decision window.',
    body: `Makes complete sense—take your time looking it over. I only take 2 fixed-scope builds per week so I can hit the 72-hour turnaround, so just reply by Thursday if you want this week's slot. Either way, feel free to keep the concept notes!`,
  },
];

export const FUNNEL_STACK = [
  {
    tier: 'Free',
    price: '$0',
    name: 'XeloFlow Cockpit',
    desc: 'Zero-login paycheck auto-splitter, Safe-to-Spend daily limit, Debt Kill-Switch Simulator & Impulse Pause Check.',
    badge: 'START HERE',
    highlight: false,
  },
  {
    tier: 'Playbook PDF',
    price: '$24',
    name: '2027 No-Spend & Debt-Reset Playbook',
    desc: '20-page editorial printable manual with bill negotiation scripts, 30-day reset grids & debt countdown maps.',
    badge: 'PDF MANUAL',
    highlight: false,
  },
  {
    tier: 'Interactive Guide',
    price: '$39',
    name: 'XeloFlow Income & Wealth Playbook',
    desc: 'This grounded 4-track interactive guide on earning your first extra $500–$1,000/mo and routing surplus cleanly.',
    badge: 'THIS GUIDE',
    highlight: true,
  },
  {
    tier: 'Complete Bundle',
    price: '$49',
    name: 'Complete Reset Bundle',
    desc: 'Both playbooks ($24 + $39) + Money OS Notion/Sheets + full XeloFlow Pro Unlock (.ics full schedule, .csv, all 6 Pro tools).',
    badge: 'BEST VALUE',
    highlight: false,
  },
];
