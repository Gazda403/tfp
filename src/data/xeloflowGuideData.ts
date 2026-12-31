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

export interface OriginalLaneStep {
  stepNumber: string;
  title: string;
  timeframe: string;
  summary: string;
  checklist: string[];
  goldenRule: string;
}

export interface OriginalLaneScript {
  badge: string;
  title: string;
  whenToUse: string;
  body: string;
}

export interface OriginalLaneTrap {
  number: string;
  title: string;
  mistake: string;
  fix: string;
}

export interface OriginalLaneDetail {
  id: 'lane-a' | 'lane-b' | 'lane-c' | 'lane-d';
  trackCode: string;
  title: string;
  tagline: string;
  realisticTarget: string;
  keyMetrics: Array<{ label: string; value: string }>;
  corePillars: Array<{ title: string; detail: string }>;
  toolStack: Array<{ name: string; role: string; cost: string }>;
  unitEconomics: {
    headline: string;
    formula: string;
    rows: Array<{ item: string; benchmark: string; note: string }>;
    calculator: {
      unitLabel: string;
      defaultPrice: number;
      defaultVolume: number;
      defaultCostPerUnit: number;
      feePct: number;
      fixedOverhead: number;
    };
  };
  pipelineStages: Array<{
    stage: string;
    title: string;
    mechanism: string;
    output: string;
  }>;
  executionSteps: OriginalLaneStep[];
  failureTraps: OriginalLaneTrap[];
  templatesAndScripts: OriginalLaneScript[];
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
      'Narrow playbooks, Notion/Sheets bridges, and single-purpose utilities delivered via Gumroad with ~88–90% net margins—where packaging & distribution, not coding, are the real bottlenecks.',
    realisticTarget: '$300 – $1,500/mo extra (15–40 sales)',
    keyMetrics: [
      { label: 'Front-End Price', value: '$19 – $59' },
      { label: 'Gross Margin', value: '~88% after Gumroad fees' },
      { label: 'Inventory / COGS', value: '$0' },
      { label: 'Main Bottleneck', value: 'Distribution' },
    ],
    corePillars: [
      {
        title: '1. Narrow Outcome Over Bloated Courses',
        detail:
          'Course completion rates sit below 5%. Buyers pay for compressed speed: a 20-page printable manual, Notion tracker, spreadsheet bridge, or single-purpose calculator they can use in 15 minutes.',
      },
      {
        title: '2. 3-Tier Pricing Ladder + Order Bumps',
        detail:
          'Anchor with a free utility (like XeloFlow Cockpit), $24 PDF Playbook, $39 Interactive Guide, and $59 Complete Bundle. Even a simple $12–$19 checklist bump lifts average order value by 25–40%.',
      },
      {
        title: '3. Creator & Search Demo Loop',
        detail:
          'Skip cold ads on low-ticket items. Publish short before/after screen demos (TikTok/Reels/Shorts/Reddit/X) solving one painful workflow and route straight to a 1-page checkout.',
      },
    ],
    toolStack: [
      { name: 'Gumroad', role: 'Merchant of Record, EU/UK VAT & license keys', cost: '$0 upfront (~10% fee)' },
      { name: 'Notion / Google Sheets', role: 'Templates, operating systems & bridges', cost: '$0 Free tier' },
      { name: 'Next.js / Vercel or Framer', role: '1-page interactive utility or landing page', cost: '$0 – $15/mo' },
      { name: 'Beehiiv / ConvertKit', role: 'Free lead-magnet email capture & follow-up', cost: '$0 Free tier' },
      { name: 'Shots.so / Figma', role: 'Crisp device mockups & cover visuals', cost: '$0 Free' },
    ],
    unitEconomics: {
      headline: 'Unit Economics: Low-Ticket Impulse Assets + Order Bumps',
      formula: 'Net Profit = (Orders × (Price − Gumroad ~10% − Ad Cost/Order)) − Fixed Software',
      rows: [
        { item: 'Core Micro-Asset ($24 – $39)', benchmark: '15–40 sales / mo', note: 'Impulse threshold below $50' },
        { item: '1-Click Bundle Upgrade ($59)', benchmark: '20–35% upgrade rate', note: 'Zero extra delivery cost' },
        { item: 'Gumroad Merchant Fee + VAT', benchmark: '~10% + $0.50/tx', note: 'Handles global tax compliance automatically' },
        { item: 'Fixed Software Overhead', benchmark: '$0 – $20/mo', note: 'No warehouse, shipping, or payroll drag' },
        { item: 'Net Operating Margin (Organic)', benchmark: '87% – 90% Net', note: 'Route 25% tax hold + 50% surplus to XeloFlow' },
      ],
      calculator: {
        unitLabel: 'Digital Orders / mo',
        defaultPrice: 39,
        defaultVolume: 20,
        defaultCostPerUnit: 0,
        feePct: 10,
        fixedOverhead: 15,
      },
    },
    pipelineStages: [
      { stage: '01 · Hook', title: 'Short Demo / Flaw Breakdown', mechanism: 'Show the exact spreadsheet, script, or tool fixing a daily money/work pain in 20–45 seconds.', output: 'Targeted clicks' },
      { stage: '02 · Opt-In', title: 'Free Tool or 1-Page Cheat Sheet', mechanism: 'Give immediate free utility (e.g., XeloFlow Cockpit) or a 1-page sample PDF to build trust.', output: 'Email list + goodwill' },
      { stage: '03 · Offer', title: 'Locked Front-End ($24–$39)', mechanism: 'Present a clean 1-page Gumroad offer with crystal-clear deliverables and exact price.', output: '3% – 6% buyer conversion' },
      { stage: '04 · Lift', title: 'Tiered Bundle ($59)', mechanism: 'Combine the PDF, interactive tracker, and scripts into a single discounted complete kit.', output: '+30% average order value' },
      { stage: '05 · Compound', title: 'Proof & Iteration', mechanism: 'Turn real buyer questions into v1.1 updates and new demo clips every week.', output: 'Zero-CAC compounding' },
    ],
    executionSteps: [
      {
        stepNumber: '01',
        title: '48-Hour Problem & Competitor Validation',
        timeframe: '3–4 Hours',
        summary: 'Confirm people already pay to save time on this exact headache before designing anything.',
        checklist: [
          'Search Reddit (r/freelance, r/personalfinance, r/spreadsheets) and Gumroad for "template", "tracker", or "playbook".',
          'Confirm at least 3 existing sellers have 25+ ratings between $19 and $59.',
          'Write one crisp promise: "Go from [Messy Pain] to [Clean Result] in [15–30 min] without [Hated Task]."',
        ],
        goldenRule: 'Never build for 6 weeks in silence. If 10 target buyers won’t click a mockup or free sample, adjust the angle first.',
      },
      {
        stepNumber: '02',
        title: 'Weekend Asset Assembly & Packaging',
        timeframe: '6–10 Hours',
        summary: 'Strip out theory and pack the asset with concrete templates, formulas, scripts, and checklists.',
        checklist: [
          'Build the core deliverable (Notion system, PDF zine, Sheet calculator, or license-gated micro-app).',
          'Create 2 clean mockup visuals on Shots.so showing what the buyer actually receives.',
          'Set a single locked price ($24 or $39) + optional $59 Complete Bundle.',
        ],
        goldenRule: 'Visual clarity sells digital tools. Show screenshots of real tabs, checklists, and numbers.',
      },
      {
        stepNumber: '03',
        title: 'Gumroad License & Weekly Demo Loop',
        timeframe: '2 Hours Setup · 30m/day',
        summary: 'Turn on unique Gumroad license keys, publish the page, and ship 3 short problem-solution demos per week.',
        checklist: [
          'Enable "Generate a unique license key per sale" if gating an interactive web toolkit.',
          'Film 3 short screen recordings showing real problem → exact tool/template fix.',
          'Pin the link directly in bio/comments and track conversions weekly.',
        ],
        goldenRule: 'Distribution is 70% of the game once v1 exists. Ship 10 demos before changing the product.',
      },
    ],
    failureTraps: [
      {
        number: '01',
        title: 'Building in a Silo for 2 Months Before Showing Anyone',
        mistake: 'Writing a 120-page manual or coding 15 features without validating demand.',
        fix: 'Ship a 48-hour prototype or 2-page waitlist/sample first and gather 10 real reactions.',
      },
      {
        number: '02',
        title: 'Pricing Unproven Front-Ends at $197–$497',
        mistake: 'Expecting cold social traffic to drop $299 on an unfamiliar creator.',
        fix: 'Price v1 at impulse-friendly tiers ($19–$49) where proof-to-price ratio feels obvious.',
      },
      {
        number: '03',
        title: 'Relying on Gumroad Search Alone',
        mistake: 'Uploading a PDF link and waiting passively for marketplace traffic.',
        fix: 'Create your own weekly demo loop (short video, Reddit case breakdown, or free micro-tool funnel).',
      },
      {
        number: '04',
        title: 'Vague Academic Titles',
        mistake: 'Selling "Finance Guide 2027" instead of a tangible concrete tool.',
        fix: 'Lead with the exact artifact & outcome (e.g., "20-Page Bill Scripts + 4-Step Payday Split Sheet").',
      },
    ],
    templatesAndScripts: [
      {
        badge: 'VALIDATION PROMPT',
        title: 'Niche & Pain-Point Audit Prompt',
        whenToUse: 'Use before building v1 to sharpen the exact deliverables and checkout headline.',
        body: `Act as a practical digital product strategist.
Niche / Audience: [e.g. Hourly workers paying off high-APR credit cards / Freelance designers]
Core Headache: [e.g. Bills & subscriptions drain checking before payday]

Give me:
1. The 3 most concrete, annoying manual tasks they repeat every week.
2. A 48-hour MVP product outline (PDF manual + 1 interactive calculator/sheet) priced at $24–$39.
3. Three clear headlines using: "[Exact Outcome] in [Timeframe] without [Hated Chore]."
4. One $19–$29 bundle/add-on idea that takes <2 hours to build.`,
      },
      {
        badge: 'CHECKOUT COPY',
        title: 'Clean Bundle Upgrade Blurb',
        whenToUse: 'Place directly below your main checkout button or product description.',
        body: `Complete Reset Bundle ($59 — Save $33):
Includes the full $24 Printable Playbook (negotiation scripts + 30-day reset tracker), the $39 Interactive Guide (4-track calculators + script vault), and full $29 Pro Tools access (sinking funds, .ics calendar & .csv export). Delivered instantly with a single license key.`,
      },
    ],
    guardrailNote:
      'Never spend more than 1 weekend building v1 before showing a live mockup or working demo to 10 real target buyers.',
    tasks: [
      { id: 'la-t1', label: 'Pick 1 narrow problem and choose PDF, Sheet/Notion, or Micro-Tool format.' },
      { id: 'la-t2', label: 'Set a single locked price ($24 or $39) and publish a Gumroad checkout page.' },
      { id: 'la-t3', label: 'Publish 3 short before/after demos pointing directly to the free tool or checkout.' },
      { id: 'la-t4', label: 'Add a higher-value Bundle tier ($59) so buyers can upgrade without extra ad cost.' },
    ],
  },
  {
    id: 'lane-b',
    trackCode: 'Track B',
    title: 'Services / B2B & Local Pitches',
    tagline:
      'The fastest cashflow lane: fixed-scope deliverables ($250–$1,500) pitched with an upfront 60–90 second live demo instead of generic cold text walls.',
    realisticTarget: '$500 – $3,000/mo extra (2–4 sprints)',
    keyMetrics: [
      { label: 'Sprint Price', value: '$250 – $1,500' },
      { label: 'Time to 1st Dollar', value: '3 – 14 days' },
      { label: 'Upfront Capital', value: '$0 – $20' },
      { label: 'Pitch Edge', value: 'Live Demo First' },
    ],
    corePillars: [
      {
        title: '1. Show the Fix Before Asking for a Call',
        detail:
          'Business owners delete generic "I do web design/marketing" emails. Sending a 60–90s Loom or screenshot showing a fixed mobile booking page, menu, or automation triples reply rates.',
      },
      {
        title: '2. Fixed Scope + Speed Wins Over Hourly Rates',
        detail:
          'Package a clear 72-hour or 5-day turnaround with capped revisions (1–2 rounds max). Clients pay more for fast certainty than open-ended hourly billing.',
      },
      {
        title: '3. 50% Deposit + 25% Tax Reserve',
        detail:
          'Collect 50% upfront (100% under $300) before opening a single file. Route 25% straight to your XeloFlow tax reserve before spending.',
      },
    ],
    toolStack: [
      { name: 'Google Maps', role: 'Find local businesses with reviews + weak mobile UX', cost: '$0 Free' },
      { name: 'Loom / Tella', role: 'Record 60–90s side-by-side pitch audits', cost: '$0 – $10/mo' },
      { name: 'Vercel / Figma / Sheets', role: 'Build fast live proof-of-concept previews', cost: '$0 Free tier' },
      { name: 'Stripe / Wave / Wise', role: 'Send 1-click fixed-fee deposit invoices', cost: '~2.9% per invoice' },
      { name: 'Cal.com', role: 'Optional 10-min scope sign-off slot', cost: '$0 Free tier' },
    ],
    unitEconomics: {
      headline: 'Unit Economics: Fixed-Scope Weekend Sprints',
      formula: 'Real Hourly = (Sprint Price − Payment Fees − Tax Reserve 25%) ÷ Total Delivery & Outreach Hours',
      rows: [
        { item: 'Starter Local Fix ($250 – $500)', benchmark: '2–3 clients / mo', note: 'Delivered in 48–72 hours over a weekend' },
        { item: 'Full Redesign / Workflow Sprint ($1,000+)', benchmark: '1–2 clients / mo', note: 'Requires live preview + 5-day SLA' },
        { item: 'Optional Care Retainer ($150–$400/mo)', benchmark: '30–50% take rate', note: 'Hosting, edits & monthly conversion check' },
        { item: 'Outreach Cost (Warm + Manual Loom)', benchmark: '$0 – $20/mo', note: 'Secondary inbox recommended only at scale' },
        { item: 'Effective After-Tax Floor', benchmark: '$60 – $150/hr', note: 'Strict 1–2 revision cap prevents bleed' },
      ],
      calculator: {
        unitLabel: 'Closed Sprints / mo',
        defaultPrice: 350,
        defaultVolume: 3,
        defaultCostPerUnit: 10,
        feePct: 3,
        fixedOverhead: 15,
      },
    },
    pipelineStages: [
      { stage: '01 · Filter', title: 'High-Value Local Prospects', mechanism: 'Pick niches where 1 new customer is worth $500–$3,000 (dentists, clinics, HVAC, contractors, studios).', output: '30 verified contacts' },
      { stage: '02 · Mockup', title: '15-Minute Proof-of-Concept', mechanism: 'Spot 2 obvious friction points (slow mobile site, buried phone CTA, broken form) & mock the fix.', output: 'Visual before/after' },
      { stage: '03 · Pitch', title: '90-Second Video / Screenshot DM', mechanism: 'Send concise message linking the preview with zero pushy "book a discovery call" fluff.', output: '15–25% reply rate' },
      { stage: '04 · Deposit', title: 'Fixed Scope + 50% Upfront', mechanism: 'Agree exact deliverables in 3 bullets, collect invoice deposit, deliver within 72h–5 days.', output: 'Cash before work starts' },
      { stage: '05 · Retain', title: 'Care Plan or Referral Ask', mechanism: 'After smooth handoff, offer light monthly upkeep ($150–$300/mo) and ask for 1 intro.', output: 'Recurring baseline' },
    ],
    executionSteps: [
      {
        stepNumber: '01',
        title: 'Target Niches Where 1 Lead Pays for Your Fee',
        timeframe: '2 Hours',
        summary: 'Skip low-margin businesses and target local/B2B services with $1,000+ customer value.',
        checklist: [
          'Good fits: dental practices, med spas, physical therapists, roofers/HVAC, boutique studios, B2B consultants.',
          'Build a 30-lead list on Google Maps looking for good reviews (20+) paired with outdated mobile websites or messy booking flows.',
          'Verify the owner/manager’s direct email or Instagram/LinkedIn.',
        ],
        goldenRule: 'If one booked appointment earns them $1,200, a $350–$1,000 fix is an easy business math decision.',
      },
      {
        stepNumber: '02',
        title: 'Create a Reusable Master Template + 1-Line Scope',
        timeframe: '4 Hours',
        summary: 'Write a strict 3-bullet deliverable sheet so you deliver in days without reinventing the wheel.',
        checklist: [
          'Define exact deliverable (e.g., "Mobile speed & booking redesign + click-to-call bar + updated lead form").',
          'Lock terms: 50% deposit upfront, 50% on preview approval before live launch, max 1–2 revision rounds.',
          'Prepare one reusable clean layout so tailoring a prospect preview takes 15 minutes.',
        ],
        goldenRule: 'Never start production work without a signed 3-line email confirmation and upfront deposit.',
      },
      {
        stepNumber: '03',
        title: 'Send 10 Value-First Audits + 1 Follow-Up',
        timeframe: '45 Min/day',
        summary: 'Lead with proof of work instead of begging for time on their calendar.',
        checklist: [
          'Record a crisp 60–90s Loom or attach 1 clean before/after mobile screenshot.',
          'Send 10 personalized pitches this week using the Script Vault.',
          'Follow up exactly once 4 days later; if no response, archive politely.',
        ],
        goldenRule: 'One custom before/after screenshot outperforms 100 generic copy-paste cold emails.',
      },
    ],
    failureTraps: [
      {
        number: '01',
        title: 'The "I Can Do Anything" Generalist Pitch',
        mistake: 'Offering vague SEO, ads, design, and copywriting all at once.',
        fix: 'Pitch ONE specific visible fix (mobile booking conversion, spreadsheet automation, Google Business cleanup).',
      },
      {
        number: '02',
        title: 'Billing Hourly Instead of Fixed Deliverables',
        mistake: 'Getting punished for being fast and triggering client clock-watching anxiety.',
        fix: 'Sell a fixed outcome + timeline ("Delivered Friday for $400 flat").',
      },
      {
        number: '03',
        title: 'Working Without a Deposit or Revision Limit',
        mistake: 'Delivering 80% of work first and getting stuck in 9 endless tweak emails.',
        fix: '50% upfront minimum (100% under $300) + strict 1–2 revision rounds in writing.',
      },
      {
        number: '04',
        title: 'Sending Cold Blasts From Your Main Domain',
        mistake: 'Ruining deliverability on your primary email address with automated blasts.',
        fix: 'Send manual personalized audits first; only use warmed secondary domains if running volume email.',
      },
    ],
    templatesAndScripts: [
      {
        badge: 'LOOM / DEMO PITCH',
        title: '90-Second Visual Audit Pitch',
        whenToUse: 'Use when sending a tailored screenshot or 60–90s Loom video to a local business owner.',
        body: `Subject: Quick mobile fix idea for [Company Name]

Hi [First Name] — I saw [Company Name] has great reviews in [City], and noticed on phones your [booking button / menu] takes a few extra taps and loads slowly.

I put together a quick 60-second preview showing how clean a click-to-book version looks on mobile: [Link]

No monthly retainer or long call needed—I can finish and wire this up for a flat $[350] within 72 hours (includes 1 revision round). Want me to send the live preview link?

Best,
[Your Name]`,
      },
      {
        badge: 'REBUTTAL',
        title: '"We Already Have a Web Guy / Agency"',
        whenToUse: 'Reply calmly when a prospect says they already work with someone.',
        body: `Totally makes sense [First Name]! I don't ask to replace your current team at all.

I only handle quick one-off conversion sprints—like wiring up this mobile booking bar & speed patch—that busy agencies usually schedule 4 weeks out. Happy to send the 3-bullet breakdown so your current team can implement it directly if they have bandwidth, or handle it for you this week for a flat $[350].`,
      },
      {
        badge: 'DNS CHECKLIST',
        title: 'Email Deliverability Basics (Before Scaled Outreach)',
        whenToUse: 'Check these 3 DNS records if you ever run cold email on a secondary domain.',
        body: `1. SPF (TXT record): v=spf1 include:_spf.google.com ~all
2. DKIM: Enable 2048-bit key inside Google Workspace / Zoho Admin and publish TXT record.
3. DMARC (TXT @ _dmarc): v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com
Keep daily volume low (15–30/day per inbox) and prioritize personalized Loom/visual previews over bulk blasts.`,
      },
    ],
    guardrailNote:
      'Never quote open-ended hourly work to small local clients—fixed-scope deliverables + 50% upfront protect both sides.',
    tasks: [
      { id: 'lb-t1', label: 'Define a $250–$500 fixed-scope package with a 3-bullet deliverable list.' },
      { id: 'lb-t2', label: 'Build 1 tailored 60-second concept demo for a local business or warm contact.' },
      { id: 'lb-t3', label: 'Send 10 pitches + 1 polite 4-day follow-up using the scripts above.' },
      { id: 'lb-t4', label: 'Run net profit minus 25% taxes & fees to verify your real hourly floor.' },
    ],
  },
  {
    id: 'lane-c',
    trackCode: 'Track C',
    title: 'E-Commerce & Micro-Dropshipping',
    tagline:
      'Single-problem hero stores backed by fast local US/EU fulfillment (3–7 days)—built on strict break-even ROAS math, creative hook testing, and a 5–8% refund reserve.',
    realisticTarget: '15% – 25% Net Margin after Ads & Returns',
    keyMetrics: [
      { label: 'Test Budget Cap', value: '$150 – $500 max' },
      { label: 'Break-Even ROAS', value: '1 / Gross Margin' },
      { label: 'Refund Reserve', value: '5% – 8% set aside' },
      { label: 'Kill Rule', value: 'Cut at 1.5–2× CPA' },
    ],
    corePillars: [
      {
        title: '1. Single-Problem Hero Store > 50-Item Junk Store',
        detail:
          'Random 40-item AliExpress catalogs convert under 0.6% and bleed ad spend. Modern profitable micro-stores focus on 1 visceral problem solver (posture, sleep, kitchen prep, pet comfort) with 3–7 day US/EU warehouse shipping.',
      },
      {
        title: '2. True Margin & Break-Even ROAS Before $1 of Ads',
        detail:
          'Know exact landed COGS, payment fees (~3.5%), and 5% return/chargeback drag first. If your gross margin before ads is 55%, your Break-Even ROAS is 1 ÷ 0.55 = 1.82x—anything lower loses money.',
      },
      {
        title: '3. $5/Day Hook Testing + Bundles for AOV Lift',
        detail:
          'Film 3 short vertical demos testing different 3-second hooks. Use Dual Packs or accessories ("Buy 2 Save 25%") to raise AOV above $65 so ad CPA has breathing room.',
      },
    ],
    toolStack: [
      { name: 'Shopify', role: '1-product storefront with Shop Pay / Apple Pay', cost: '$39/mo (trial $1/mo)' },
      { name: 'Meta Ad Library / TikTok Creative Center', role: 'Spot active 14+ day winning ads', cost: '$0 Free' },
      { name: 'CJ Dropshipping / AutoDS (US/EU stock)', role: '3–7 day tracked local fulfillment', cost: '$0 – $19/mo' },
      { name: 'CapCut', role: 'Fast 15s vertical UGC & hook editing', cost: '$0 Free tier' },
      { name: 'Judge.me / Loox', role: 'Clean photo reviews & social proof', cost: '$0 – $10/mo' },
    ],
    unitEconomics: {
      headline: 'Unit Economics: Single-Product Hero Store ($59–$79 AOV)',
      formula: 'Break-Even ROAS = Selling Price ÷ (Selling Price − Landed COGS − Payment Fees − 5% Return Reserve)',
      rows: [
        { item: 'Average Order Value (Single + 2-Pack mix)', benchmark: '$64.00 (100%)', note: 'Bundles lift AOV without raising ad cost' },
        { item: 'Landed COGS + 3–7d Tracked Shipping', benchmark: '$18.50 (28.9%)', note: 'US/EU stock prevents 25-day disputes' },
        { item: 'Payment Fees + 5% Refund/Damage Reserve', benchmark: '$5.44 (8.5%)', note: '3.5% Stripe/Shopify + 5% return buffer' },
        { item: 'Allowable Ad Spend (CPA at ~2.8x ROAS)', benchmark: '$22.85 (35.7%)', note: 'Break-even CPA = $40.06 (1.60x BE ROAS)' },
        { item: 'Net Operating Profit per Order', benchmark: '$17.21 (26.9% Net)', note: 'Real cash left before scaling winners' },
      ],
      calculator: {
        unitLabel: 'Shipped Orders / mo',
        defaultPrice: 64,
        defaultVolume: 40,
        defaultCostPerUnit: 41.35, // COGS + Ad CPA + Reserve combined per unit
        feePct: 3.5,
        fixedOverhead: 60,
      },
    },
    pipelineStages: [
      { stage: '01 · Validate', title: '14-Day Ad Library Spy', mechanism: 'Look for pain-solving items actively running ads for 14+ days with a $35+ margin spread.', output: '1 candidate product' },
      { stage: '02 · Supply', title: 'Verify 3–7d Warehouse + Order Sample', mechanism: 'Confirm local US/EU stock on CJ/private agent and order 1 sample to test quality yourself.', output: 'Sample in hand + COGS' },
      { stage: '03 · Store', title: 'Clean 1-Product Mobile Lander', mechanism: 'Build distraction-free page with 3 action GIFs, bundle tiers, Apple Pay, and zero scammy countdowns.', output: '2.5%–3.8% store CVR' },
      { stage: '04 · Creative', title: '3x $5/Day Hooks + Organic Reels', mechanism: 'Test Problem, Side-by-Side Contrast, and ASMR hooks organically + at $5/day ad sets for 48h.', output: 'Winning >2.5x ROAS hook' },
      { stage: '05 · Fulfill', title: 'Automate Tracking & Renegotiate', mechanism: 'Sync tracking within 48h; at 15+ orders/day negotiate 20% lower COGS with a private agent.', output: 'Protected Stripe/Shopify' },
    ],
    executionSteps: [
      {
        stepNumber: '01',
        title: 'Product Margin & Supplier Verification',
        timeframe: '4 Hours',
        summary: 'Filter for active problem-solvers with verified fast shipping before designing a store.',
        checklist: [
          'Check Meta Ad Library & TikTok Creative Center for products running 14+ consecutive days.',
          'Confirm landed cost + 3–7 day US/EU shipping leaves at least a $35 spread below retail.',
          'Order 1 physical sample so you can inspect build quality and shoot real iPhone clips.',
        ],
        goldenRule: 'Never market an item with 20-day shipping or untested quality—refunds and chargebacks freeze payouts fast.',
      },
      {
        stepNumber: '02',
        title: '1-Product Editorial Store & Bundle Ladder',
        timeframe: '4–5 Hours',
        summary: 'Build a clean mobile checkout optimized for 1-tap Apple Pay and double-pack upgrades.',
        checklist: [
          'Set Single Unit ($49–$59), Popular Dual Pack ($79–$89), and $12–$14 accessory/warranty bump.',
          'Include 3 compressed demo GIFs showing the product fixing the exact pain point.',
          'Remove clutter: no fake countdown timers, spinning wheels, or broken-English reviews.',
        ],
        goldenRule: 'Clean trust + clear 3-second action GIFs convert 2–3× better than loud gimmicks.',
      },
      {
        stepNumber: '03',
        title: 'Strict $15–$30 Creative Test Protocol',
        timeframe: '48-Hour Window',
        summary: 'Test 3 iPhone hooks on tiny budgets and enforce ruthless automated stop-losses.',
        checklist: [
          'Record Hook A (pain reaction), Hook B (competitor vs hero contrast), Hook C (ASMR unboxing).',
          'Post daily as organic Reels/TikToks AND run 3 × $5/day broad ad sets for 48 hours.',
          'Kill any ad set hitting 1.5–2× target CPA with zero sales—never fund test ads with bill/rent money.',
        ],
        goldenRule: 'Treat test ad spend like lab tuition: cap weekly loss in writing before opening Ads Manager.',
      },
    ],
    failureTraps: [
      {
        number: '01',
        title: 'Ignoring Break-Even ROAS Math',
        mistake: 'Celebrating $3,000 in Shopify sales while losing -$400 net after ads, COGS, fees, and returns.',
        fix: 'Track Net Profit Daily = Revenue − COGS − Ad Spend − 3.5% Fees − 5% Return Reserve.',
      },
      {
        number: '02',
        title: 'Slow 20-Day Mystery Shipping',
        mistake: 'Using slow ePacket lines that trigger "Item Not Received" PayPal/Stripe disputes.',
        fix: 'Only list items with confirmed 3–7 day local warehouse stock and auto-emailed tracking.',
      },
      {
        number: '03',
        title: 'Scaling Losing Ad Sets Out of Ego',
        mistake: 'Letting an ad spend $150 hoping "the pixel just needs time to optimize".',
        fix: 'Set a hard 48-hour / 2× target CPA shutoff rule before launching any campaign.',
      },
      {
        number: '04',
        title: 'Funding Ad Spend With Rent or 22% APR Cards',
        mistake: 'Putting unvalidated Meta ads on revolving credit card debt.',
        fix: 'Fund a dedicated E-Com Sinking Fund inside XeloFlow first—never risk living cash.',
      },
    ],
    templatesAndScripts: [
      {
        badge: '15s UGC AD SCRIPT',
        title: 'Hook → Contrast → Proof → CTA Frame',
        whenToUse: 'Shoot on your phone in natural window light using your physical sample.',
        body: `[00:00–00:03 | VISCERAL HOOK]
Show the everyday annoyance immediately (e.g., stiff neck, messy cables).
"If you deal with [specific annoyance] every single morning, watch this..."

[00:03–00:09 | SIDE-BY-SIDE DEMONSTRATION]
Show old broken solution vs your hero product solving it smoothly in 1 second.
"Regular [old way] does [flaw]. This [mechanism] locks [benefit] in place effortlessly."

[00:09–00:15 | GUARANTEE + CTA]
Show clean packaging + happy result.
"30-day risk-free guarantee + fast tracked shipping. Tap below to grab the dual pack before restock."`,
      },
      {
        badge: 'SUPPLIER NEGOTIATION',
        title: 'Private Fulfillment Agent Quote Request',
        whenToUse: 'Send to CJ Dropshipping / private sourcing agents once hitting 10+ orders/day.',
        body: `Hi [Agent Name],
We are scaling [Product Name] in the US/EU market (currently 10–25 orders/day and stepping up volume).
Right now our landed cost is $[X]/unit. Can you confirm:
1. Best unit quote + 3–7 day tracked local US/EU warehouse shipping?
2. Current local warehouse inventory count?
3. Tracking sync turnaround (must be <48 hours)?
Looking for a long-term reliable partner for our store.`,
      },
    ],
    guardrailNote:
      'Ring-fence ad test spend completely. Never fund Meta/TikTok ad tests with rent, bill money, or high-APR credit cards.',
    tasks: [
      { id: 'lc-t1', label: 'Calculate your exact Break-Even ROAS = Price ÷ (Price − Landed COGS − Fees − 5% Reserve).' },
      { id: 'lc-t2', label: 'Set a hard weekly test-ad budget cap in writing inside your XeloFlow Sinking Fund.' },
      { id: 'lc-t3', label: 'Verify 3–7 day supplier tracking times & order 1 quality sample before running ads.' },
      { id: 'lc-t4', label: 'Write & film 3 distinct 15-second UGC video hooks for your test campaign.' },
    ],
  },
  {
    id: 'lane-d',
    trackCode: 'Track D',
    title: 'Trading & Market Discipline',
    tagline:
      'Grounded risk-management rules: strict 0.5%–1% risk per trade, exact position sizing, positive expectancy math, hardware OpSec, and an iron wall separating market capital from bills.',
    realisticTarget: 'Capital Preservation First · Positive Expectancy',
    keyMetrics: [
      { label: 'Max Risk / Trade', value: '0.5% – 1.0% cap' },
      { label: 'Daily Loss Limit', value: '2% / 2-loss stop' },
      { label: 'Paycheck Status', value: 'NOT guaranteed income' },
      { label: 'Rule #1', value: 'Ring-fenced cash only' },
    ],
    corePillars: [
      {
        title: '1. Position Sizing & Drawdown Asymmetry',
        detail:
          'Never guess lot sizes. Position Size = (Account × Risk %) ÷ |Entry − Stop Loss|. Remember drawdown math: losing 10% requires +11.1% to recover; losing 50% requires +100% just to get back to even.',
      },
      {
        title: '2. Expectancy & R-Multiples Over Win Rate',
        detail:
          'Expectancy = (Win% × Avg Win R) − (Loss% × 1R). A disciplined 45% win rate targeting 3R setups beats a reckless 80% win rate that ignores stop-losses and blows up in one bad week.',
      },
      {
        title: '3. Iron Wall From Bills & Debt + OpSec',
        detail:
          'Never trade borrowed cash, credit card advances, rent, or emergency buffers. For on-chain markets, separate a cold hardware vault (80–90%) from a small trading wallet and revoke token approvals.',
      },
    ],
    toolStack: [
      { name: 'TradingView', role: 'Multi-timeframe charting (4H / 1H / 15M) & alerts', cost: '$0 – $15/mo' },
      { name: 'Broker / DEX Terminal (Spot First)', role: 'Limit execution without reckless 50x leverage', cost: 'Spread / gas only' },
      { name: 'Notion Trade Journal', role: 'Log entry, stop, R-multiple & emotion rating', cost: '$0 Free tier' },
      { name: 'Hardware Wallet (Ledger / Keystone)', role: 'Cold storage vault for 80–90% of crypto reserves', cost: '$79 – $149 once' },
      { name: 'Revoke.cash', role: 'Audit & revoke active on-chain token approvals', cost: '$0 Free' },
    ],
    unitEconomics: {
      headline: 'Expectancy Math: How 1:3 R/R Survives a 55% Loss Rate',
      formula: 'Position Size = (Account × Risk %) ÷ |Entry Price − Stop-Loss Price|',
      rows: [
        { item: 'Risk Per Setup (1R Cap)', benchmark: '0.5% – 1.0% max', note: 'Even 6 losses in a row leaves >94% capital intact' },
        { item: 'Minimum Setup Asymmetry', benchmark: '1 : 2.5 to 1 : 3.0+', note: 'Skip setups where nearest support/target is <2.5R' },
        { item: 'Daily Circuit Breaker', benchmark: '2 Losses = Done', note: 'Protects account from emotional revenge trades' },
        { item: '20-Trade Expectancy Example (45% Win @ 3R)', benchmark: '(9 × +3R) − (11 × −1R) = +16R', note: 'Profitable math requires obeying stops every time' },
        { item: 'Monthly Profit Extraction Rule', benchmark: 'Sweep 50% of net gains', note: 'Move realized surplus to cash/XeloFlow rather than all-in compounding' },
      ],
      calculator: {
        unitLabel: 'Tracked Setups / mo',
        defaultPrice: 300, // Avg winning trade value ($10k * 1% * 3R)
        defaultVolume: 12,
        defaultCostPerUnit: 120, // Blended avg loss/fee drag per trade cycle
        feePct: 1,
        fixedOverhead: 15,
      },
    },
    pipelineStages: [
      { stage: '01 · Fence', title: 'Ring-Fenced Capital Only', mechanism: 'Confirm zero rent, bills, debt minimums, or emergency runway depend on this account.', output: 'Calm, unforced decisions' },
      { stage: '02 · Plan', title: '4H Key Levels & Watchlist', mechanism: 'Mark major multi-day consolidation boundaries and high-liquidity assets before session open.', output: 'Top 5 A+ chart alerts' },
      { stage: '03 · Size', title: 'Calculate 1R Position Size First', mechanism: 'Measure distance to invalidation stop FIRST, then calculate exact share/token size.', output: 'Fixed capped downside' },
      { stage: '04 · Scale', title: '3-Tier Profit De-Risking', mechanism: 'Trim 33% at 2R + move stop to break-even, trim 33% at 3R, trail final third under 20 EMA.', output: 'Banked realized gains' },
      { stage: '05 · Audit', title: 'Journal & Monthly Sweep', mechanism: 'Score discipline (rule adherence 1–10) every weekend and sweep 50% of net gains to cash/XeloFlow.', output: 'Real-world net worth gain' },
    ],
    executionSteps: [
      {
        stepNumber: '01',
        title: 'Write Your 1-Page Trading Constitution',
        timeframe: '2 Hours',
        summary: 'Lock non-negotiable risk rules in writing before placing a single live order.',
        checklist: [
          'Cap risk per trade at <=1% of ring-fenced trading capital (0.5% while learning).',
          'Enforce a hard 2-loss daily shutoff so one tilted afternoon never erases a month.',
          'Ban leverage while proving profitability across 50 consecutive logged spot/micro trades.',
        ],
        goldenRule: 'If rules aren’t written down before market open, emotion decides your size in real time.',
      },
      {
        stepNumber: '02',
        title: 'Pre-Calculate Stop & Size Before Clicking Buy',
        timeframe: '2 Min / Trade',
        summary: 'Master one high-liquidity setup (consolidation breakout → patient retest) with fixed invalidation.',
        checklist: [
          'Wait for price to consolidate clearly on the 4H chart and break out with strong volume.',
          'Prefer patient pullback retests over chasing parabolic green candles.',
          'Compute exact position size from your stop distance—never enter without a hard stop order.',
        ],
        goldenRule: 'You control 100% of your downside before entry; the market controls whether the target hits.',
      },
      {
        stepNumber: '03',
        title: 'Take Systematic Profits & Protect OpSec',
        timeframe: 'Weekly Review',
        summary: 'Prevent round-tripping winning trades and protect self-custody wallets from drainer links.',
        checklist: [
          'Scale out systematically (33% @ 2R -> move stop to entry, 33% @ 3R, trail runner).',
          'Keep 80–90% of crypto reserves on cold hardware storage; never photograph or store seed phrases in cloud notes.',
          'Sweep 50% of net monthly realized gains out into bank cash / XeloFlow debt & investing buckets.',
        ],
        goldenRule: 'Paper profits vanish fastest when you refuse to take partial gains at targets.',
      },
    ],
    failureTraps: [
      {
        number: '01',
        title: 'Revenge Sizing After a Loss',
        mistake: 'Doubling size right after getting stopped out to "make it back before close".',
        fix: '2-Loss Daily Circuit Breaker: two consecutive losses = close charts until tomorrow.',
      },
      {
        number: '02',
        title: 'Moving Stop-Losses Further Down',
        mistake: 'Canceling a -$100 stop hoping price rebounds, turning it into a -$1,200 bag.',
        fix: 'Your stop is where the thesis is wrong—never widen risk after entry.',
      },
      {
        number: '03',
        title: 'Trading Rent, Tax, or Credit Card Cash',
        mistake: 'Needing a trade to pay Friday’s electric bill forces premature exits and panic errors.',
        fix: 'Only fund a trading account after your XeloFlow Bills + Emergency Runway are covered.',
      },
      {
        number: '04',
        title: 'On-Chain OpSec & Unlimited Approvals',
        mistake: 'Clicking spoofed airdrop/support DMs or storing seed phrases in iCloud/Notes.',
        fix: 'Paper/steel offline backups only, hardware cold storage for reserves, revoke approvals at revoke.cash.',
      },
    ],
    templatesAndScripts: [
      {
        badge: 'RISK CALCULATOR',
        title: 'Exact Position Sizing Formula & Code',
        whenToUse: 'Check before EVERY trade entry so a stop-out always equals your exact 1R budget.',
        body: `Formula:
  Dollar Risk   = Account Balance × (Risk % / 100)
  Risk Per Unit = |Entry Price − Stop-Loss Price|
  Position Size = Dollar Risk ÷ Risk Per Unit

Example ($5,000 account, 1% max risk = $50):
  Entry = $25.00 | Hard Stop = $23.75  ->  Risk/Unit = $1.25
  Max Units to Buy = $50 ÷ $1.25 = 40 units ($1,000 position value).
  Even if stopped out, max loss is capped strictly at -$50 (1%).`,
      },
      {
        badge: 'OPSEC CHECKLIST',
        title: 'Self-Custody & Execution Checklist',
        whenToUse: 'Run once during setup and review weekly if trading on-chain.',
        body: `1. Seed Phrase: Hand-written offline only—NEVER screenshot or upload to cloud drive/notes.
2. Dual-Wallet Split: 85% cold storage vault vs 15% active trading wallet.
3. Contract Hygiene: Verify official links independently; revoke unused token approvals at revoke.cash.
4. Pre-Entry Gate: Is this trade an A+ rulebook setup? Is R:R >= 1:2.5? Hard stop set?`,
      },
    ],
    guardrailNote:
      'If your next bill depends on a trade winning, your position size is 100% wrong—close the chart and protect your XeloFlow Safe-to-Spend.',
    disclaimer:
      'Educational & Risk Disclaimer: Trading stocks, options, futures, or crypto carries substantial risk of loss and is NOT a guaranteed paycheck replacement. Nothing here is personalized financial or investment advice. Only risk ring-fenced capital you can afford to lose.',
    tasks: [
      { id: 'ld-t1', label: 'Write down your hard Max Risk Per Trade (<=1%) and 2-Loss Daily Circuit Breaker.' },
      { id: 'ld-t2', label: 'Confirm 100% of trading capital is separate from XeloFlow bills & emergency buffer.' },
      { id: 'ld-t3', label: 'Log 20 consecutive setups with entry, stop-loss, R-multiple, and rule-adherence score.' },
      { id: 'ld-t4', label: 'Practice calculating exact position size from |Entry − Stop| before any order.' },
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
    price: '$59',
    name: 'Complete Reset Bundle',
    desc: 'Both playbooks ($24 + $39) + full XeloFlow Pro Unlock (.ics full schedule, .csv export, printable PDF & all 5 Pro tools).',
    badge: 'BEST VALUE',
    highlight: false,
  },
];
