import { OsSystemSpec } from './osSpecTypes';

export type StartupSprintStatus = 'Shipping' | 'In QA' | 'Blocked' | 'Planned';

export interface StartupRoadmapItem {
  id: string;
  feature: string;
  owner: string;
  sprint: string;
  impact: 'P0 · Critical' | 'P1 · High' | 'P2 · Standard';
  status: StartupSprintStatus;
  customerVotes: number;
}

export type InvestorStage =
  | 'Intro'
  | 'Partner Mtg'
  | 'Due Diligence'
  | 'Term Sheet'
  | 'Committed';

export interface StartupInvestor {
  id: string;
  firm: string;
  partner: string;
  checkSize: number;
  stage: InvestorStage;
  probability: number; // 0 to 100
  nextStep: string;
}

export interface StartupOkrItem {
  id: string;
  objective: string;
  keyResult: string;
  owner: string;
  current: number;
  target: number;
  unit: string;
}

export interface RunwayInput {
  cashBalance: number;
  monthlyGrossBurn: number;
  monthlyMrr: number;
}

export interface RunwayResult {
  netMonthlyBurn: number;
  runwayMonths: number;
  status: 'Profitable' | 'Healthy' | 'Watch' | 'Critical';
}

export interface FundraisingRollup {
  committedTotal: number;
  weightedPipeline: number;
  activeConversations: number;
  targetProgressPct: number;
}

export const INVESTOR_STAGE_PROBABILITIES: Record<InvestorStage, number> = {
  Intro: 15,
  'Partner Mtg': 35,
  'Due Diligence': 60,
  'Term Sheet': 85,
  Committed: 100,
};

export const INVESTOR_STAGE_ORDER: InvestorStage[] = [
  'Intro',
  'Partner Mtg',
  'Due Diligence',
  'Term Sheet',
  'Committed',
];

export function computeStartupRunway(input: RunwayInput): RunwayResult {
  const netMonthlyBurn = Math.max(0, input.monthlyGrossBurn - input.monthlyMrr);
  if (netMonthlyBurn === 0) {
    return {
      netMonthlyBurn: 0,
      runwayMonths: Infinity,
      status: 'Profitable',
    };
  }
  const runwayMonths = Math.round((input.cashBalance / netMonthlyBurn) * 10) / 10;
  const status: RunwayResult['status'] =
    runwayMonths >= 15 ? 'Healthy' : runwayMonths >= 8 ? 'Watch' : 'Critical';
  return {
    netMonthlyBurn,
    runwayMonths,
    status,
  };
}

export function computeFundraisingRollup(
  investors: StartupInvestor[],
  roundTarget = 1500000
): FundraisingRollup {
  const committedTotal = investors
    .filter((inv) => inv.stage === 'Committed')
    .reduce((sum, inv) => sum + inv.checkSize, 0);

  const weightedPipeline = Math.round(
    investors.reduce(
      (sum, inv) => sum + inv.checkSize * (inv.probability / 100),
      0
    )
  );

  const activeConversations = investors.length;
  const targetProgressPct =
    roundTarget > 0
      ? Math.min(100, Math.round((committedTotal / roundTarget) * 100))
      : 0;

  return {
    committedTotal,
    weightedPipeline,
    activeConversations,
    targetProgressPct,
  };
}

export function computeOkrAverage(okrs: StartupOkrItem[]): number {
  if (okrs.length === 0) return 0;
  const totalPct = okrs.reduce((sum, item) => {
    const pct = item.target > 0 ? Math.min(100, (item.current / item.target) * 100) : 0;
    return sum + pct;
  }, 0);
  return Math.round(totalPct / okrs.length);
}

export const INITIAL_STARTUP_ROADMAP: StartupRoadmapItem[] = [
  {
    id: 'sr-1',
    feature: 'Self-Serve Team Billing & Seat Upgrades',
    owner: 'Nikhil R.',
    sprint: 'Sprint 14',
    impact: 'P0 · Critical',
    status: 'Shipping',
    customerVotes: 29,
  },
  {
    id: 'sr-2',
    feature: 'SSO & SAML Enterprise Login Flow',
    owner: 'Aisha K.',
    sprint: 'Sprint 14',
    impact: 'P0 · Critical',
    status: 'In QA',
    customerVotes: 18,
  },
  {
    id: 'sr-3',
    feature: 'Webhook Retry Queue & Failure Alerts',
    owner: 'Sam T.',
    sprint: 'Sprint 14',
    impact: 'P1 · High',
    status: 'Blocked',
    customerVotes: 14,
  },
  {
    id: 'sr-4',
    feature: 'CSV Importer with Auto Field Mapping',
    owner: 'Nikhil R.',
    sprint: 'Sprint 15',
    impact: 'P1 · High',
    status: 'Planned',
    customerVotes: 22,
  },
];

export const INITIAL_STARTUP_INVESTORS: StartupInvestor[] = [
  {
    id: 'inv-1',
    firm: 'Redwood Seed Partners',
    partner: 'Claire Bennett',
    checkSize: 500000,
    stage: 'Committed',
    probability: 100,
    nextStep: 'Wire signed SAFE',
  },
  {
    id: 'inv-2',
    firm: 'Foundry Operator Fund',
    partner: 'Devon Patel',
    checkSize: 350000,
    stage: 'Term Sheet',
    probability: 85,
    nextStep: 'Review pro-rata clause Thu',
  },
  {
    id: 'inv-3',
    firm: 'Harborline Ventures',
    partner: 'Jules Park',
    checkSize: 400000,
    stage: 'Due Diligence',
    probability: 60,
    nextStep: 'Send 2 customer references',
  },
  {
    id: 'inv-4',
    firm: 'Bridgeport Capital',
    partner: 'Omar Haddad',
    checkSize: 250000,
    stage: 'Partner Mtg',
    probability: 35,
    nextStep: 'Live product demo Mon 11 AM',
  },
];

export const INITIAL_STARTUP_OKRS: StartupOkrItem[] = [
  {
    id: 'okr-1',
    objective: 'Hit Seed-Ready Recurring Revenue',
    keyResult: 'Grow Net MRR from $18k to $32k',
    owner: 'Founders',
    current: 26,
    target: 32,
    unit: 'k MRR',
  },
  {
    id: 'okr-2',
    objective: 'Eliminate Week-1 Onboarding Drop-Off',
    keyResult: 'Raise Day-7 Activation Rate to 60%',
    owner: 'Product',
    current: 48,
    target: 60,
    unit: '%',
  },
  {
    id: 'okr-3',
    objective: 'Close $1.5M Seed Extension',
    keyResult: 'Convert 4 Lead/Co-Lead Commitments',
    owner: 'CEO',
    current: 2,
    target: 4,
    unit: 'funds',
  },
];

export const STARTUP_OS_SPEC: OsSystemSpec = {
  slug: 'startup-os',
  name: 'Startup OS',
  eyebrow: 'Inside Startup OS · Company Architecture',
  sectionHeadline: '1 Founder HQ, 10 Modules, 13 Linked Databases',
  sectionSubheadline:
    'Quarterly OKRs, product roadmap, sprint board, fundraising CRM, live cash runway, customer discovery, hiring, and board updates in one workspace.',
  overviewPillars: [
    {
      id: 'st-hub-modules',
      label: 'Founder HQ + Modules',
      metric: '1 + 10',
      detail: 'Executive pulse desk plus 10 operating modules.',
    },
    {
      id: 'st-linked-dbs',
      label: 'Connected Databases',
      metric: '13 DBs',
      detail: 'OKRs, sprints, investors, runway, hiring & wiki.',
    },
    {
      id: 'st-prebuilt-views',
      label: 'Ready Views',
      metric: '28+ Views',
      detail: 'Sprint boards, investor funnels & burn tables.',
    },
    {
      id: 'st-ready-templates',
      label: 'Founder Templates',
      metric: '8 Templates',
      detail: 'PRDs, monthly investor updates & post-mortems.',
    },
  ],
  moduleCategories: [
    'All',
    'Strategy & Product',
    'Fundraising & Cash',
    'Customers & Growth',
    'Team & Ops',
  ],
  modules: [
    {
      id: 'founder-hq',
      number: '01',
      shortLabel: 'Founder HQ',
      title: 'Founder HQ & Company Pulse',
      category: 'Strategy & Product',
      summary:
        'Start every Monday standup with live cash runway, MRR, active OKR progress, and blocked sprint tickets on one screen.',
      whatItContains: [
        'Runway & MRR Strip — Live months of cash remaining and net monthly burn.',
        'Weekly Founder Priorities — Lock the top three company bets for the next seven days.',
        'Decision Log — Record why key product or pricing calls were made so nobody relitigates them.',
      ],
      includedViews: [
        {
          name: 'Executive KPI Bar',
          layout: 'Gallery',
          description: 'Cash, MRR, runway, and OKR score live.',
        },
        {
          name: 'Blocked Sprint Risks',
          layout: 'List',
          description: 'Surface P0 blockers before standup.',
        },
        {
          name: 'Decision Archive',
          layout: 'Table',
          description: 'Owner, context, date, and final call.',
        },
      ],
      keyFormulasAndProperties: [
        'Live runway months = Cash / (Gross Burn - MRR)',
        'Quarterly OKR rollup percentage',
      ],
      connectedDatabases: ['Executive OKRs', 'Product Roadmap', 'Runway Ledger', 'Decisions Log'],
      includedSubTemplates: ['Monday Standup Agenda', 'Decision Memo'],
    },
    {
      id: 'okrs-kpis',
      number: '02',
      shortLabel: 'OKRs & KPIs',
      title: 'Quarterly OKRs & North Star KPIs',
      category: 'Strategy & Product',
      summary:
        'Tie every engineering sprint and growth test directly to measurable 90-day Key Results.',
      whatItContains: [
        'Objective-to-KR Rollups — Update one weekly number and watch Objective % recalculate.',
        'Confidence Traffic Lights — Flag On Track, At Risk, or Off Track early in the quarter.',
        'Weekly KPI Snapshot — Track MRR, churn, activation, and payback period in one table.',
      ],
      includedViews: [
        {
          name: 'Active Quarter OKRs',
          layout: 'Table',
          description: 'Grouped by company objective with live %.',
        },
        {
          name: 'Weekly KPI Trend',
          layout: 'Table',
          description: 'MRR, net retention, and activation logs.',
        },
      ],
      keyFormulasAndProperties: [
        'Auto-calculated KR completion %',
        'Risk status alert formula',
      ],
      connectedDatabases: ['Executive OKRs', 'Product Roadmap', 'Growth Experiments'],
      includedSubTemplates: ['Quarterly OKR Planning Sheet'],
    },
    {
      id: 'product-roadmap',
      number: '03',
      shortLabel: 'Product & Sprints',
      title: 'Product Roadmap, PRDs & Sprints',
      category: 'Strategy & Product',
      summary:
        'Connect customer pain requests to scoped PRDs, two-week sprints, and launch checklists.',
      whatItContains: [
        'Customer-Voted Backlog — Rank features by real demand and revenue impact, not loudest voice.',
        '2-Week Sprint Board — Track Planned, Shipping, In QA, Blocked, and Shipped.',
        'One-Click PRD Pages — Problem statement, non-goals, edge cases, and success metric.',
      ],
      includedViews: [
        {
          name: 'Active Sprint Board',
          layout: 'Board',
          description: 'Move tickets across build, QA, and ship.',
        },
        {
          name: 'Quarter Roadmap Timeline',
          layout: 'Timeline',
          description: 'Sequence launches across engineering capacity.',
        },
        {
          name: 'Feature Request Triage',
          layout: 'Table',
          description: 'Sorted by customer votes and P0–P2 impact.',
        },
      ],
      keyFormulasAndProperties: [
        'Customer vote rollup per feature',
        'Sprint scope-creep warning',
      ],
      connectedDatabases: ['Product Roadmap', 'Engineering Sprints', 'Customer Feedback'],
      includedSubTemplates: ['1-Page Product PRD', 'Launch Readiness Checklist'],
    },
    {
      id: 'investor-crm',
      number: '04',
      shortLabel: 'Investor CRM',
      title: 'Fundraising & Investor Pipeline CRM',
      category: 'Fundraising & Cash',
      summary:
        'Run a disciplined pre-seed, seed, or Series A raise with warm intro paths, check sizes, and weighted commitments.',
      whatItContains: [
        '5-Stage Investor Funnel — Intro, Partner Mtg, Due Diligence, Term Sheet, and Committed.',
        'Weighted Raise Forecast — Multiply check size by stage odds so you know real progress.',
        'Data Room Checklist — Keep deck, cap table, financial model, and references ready.',
      ],
      includedViews: [
        {
          name: 'Fundraising Pipeline Board',
          layout: 'Board',
          description: 'Track partner meetings and diligence requests.',
        },
        {
          name: 'Weighted Round Ledger',
          layout: 'Table',
          description: 'Compare target check vs. probability-weighted cash.',
        },
      ],
      keyFormulasAndProperties: [
        'Probability-weighted round total',
        'Days since last investor touch alert',
      ],
      connectedDatabases: ['Investor CRM', 'Board Updates', 'Legal & Cap Table'],
      includedSubTemplates: ['Investor Call Notes', 'Data Room Index'],
    },
    {
      id: 'runway-burn',
      number: '05',
      shortLabel: 'Runway & Burn',
      title: 'Cash Runway, Burn & Scenario Ledger',
      category: 'Fundraising & Cash',
      summary:
        'Know exact cash on hand, monthly payroll plus infra burn, and zero-cash date before approving a single new hire.',
      whatItContains: [
        'Live Runway Calculator — Automatically subtracts MRR from gross burn to show true net burn.',
        'Department Spend Breakdown — Track payroll, cloud infra, SaaS tools, and paid acquisition.',
        'Hiring Impact Scenarios — Model how two new hires shift your zero-cash date.',
      ],
      includedViews: [
        {
          name: 'Monthly Burn Ledger',
          layout: 'Table',
          description: 'Cash balance, gross burn, MRR, and net runway.',
        },
        {
          name: 'Vendor & Cloud Audit',
          layout: 'Table',
          description: 'Spot bloated SaaS contracts before renewal.',
        },
      ],
      keyFormulasAndProperties: [
        'Net burn = Gross Burn - Monthly MRR',
        'Runway status badge (Healthy / Watch / Critical)',
      ],
      connectedDatabases: ['Runway Ledger', 'Hiring Pipeline', 'Board Updates'],
      includedSubTemplates: ['Monthly Cash Close'],
    },
    {
      id: 'customer-discovery',
      number: '06',
      shortLabel: 'Customer Insights',
      title: 'Customer Discovery & Feedback Vault',
      category: 'Customers & Growth',
      summary:
        'Turn raw user interviews, churn exit notes, and support tickets into structured product evidence.',
      whatItContains: [
        'Interview Notes Hub — Capture verbatim quotes, workflows, and willingness-to-pay signals.',
        'Pain-to-Feature Relations — Link every recurring complaint directly to a Roadmap item.',
        'Churn Autopsy Log — Record exact reasons accounts canceled so fixes happen fast.',
      ],
      includedViews: [
        {
          name: 'Recent Interviews',
          layout: 'Gallery',
          description: 'Verbatim quotes tagged by segment and ICP.',
        },
        {
          name: 'Top Unsolved Pains',
          layout: 'Table',
          description: 'Ranked by number of paying customers affected.',
        },
      ],
      keyFormulasAndProperties: [
        'Account MRR at risk rollup',
        'Linked roadmap ticket count',
      ],
      connectedDatabases: ['Customer Feedback', 'Product Roadmap'],
      includedSubTemplates: ['Customer Discovery Script'],
    },
    {
      id: 'growth-experiments',
      number: '07',
      shortLabel: 'Growth Lab',
      title: 'Growth Experiments & Launch Playbooks',
      category: 'Customers & Growth',
      summary:
        'Test acquisition channels, pricing pages, and onboarding flows using clear hypotheses instead of random tactics.',
      whatItContains: [
        'ICE-Scored Backlog — Rank growth tests by Impact, Confidence, and Ease.',
        'Experiment Log — Track hypothesis, target metric, result, and Ship/Kill verdict.',
        'Launch Checklists — Product Hunt, changelog drops, and outbound sequences ready to clone.',
      ],
      includedViews: [
        {
          name: 'Experiment Pipeline',
          layout: 'Board',
          description: 'Backlog, Running, Analyzing, and Shipped.',
        },
        {
          name: 'Winning Playbooks',
          layout: 'List',
          description: 'Repeatable loops that lowered CAC.',
        },
      ],
      keyFormulasAndProperties: [
        'ICE priority score formula',
        'Win rate across completed experiments',
      ],
      connectedDatabases: ['Growth Experiments', 'Executive OKRs'],
      includedSubTemplates: ['Growth Test Card'],
    },
    {
      id: 'hiring-pipeline',
      number: '08',
      shortLabel: 'Hiring & Roles',
      title: 'Hiring Pipeline & Role Scorecards',
      category: 'Team & Ops',
      summary:
        'Hire your first 15 teammates without paying for a bloated ATS—complete with scorecards and work-trial rubrics.',
      whatItContains: [
        'Candidate Stage Board — Sourced, Intro, Work Trial, Final Panel, Offer, and Hired.',
        '30-60-90 Role Scorecards — Define clear outcomes before interviewing a single candidate.',
        'Onboarding Checklist — Day-1 accounts, repo access, and first-week shipping goal.',
      ],
      includedViews: [
        {
          name: 'Candidates by Stage',
          layout: 'Board',
          description: 'Prevent strong candidates from sitting in review.',
        },
        {
          name: 'Open Roles & Budget',
          layout: 'Table',
          description: 'Compensation band tied to Runway Ledger.',
        },
      ],
      keyFormulasAndProperties: [
        'Days in current interview stage alert',
        'Annualized payroll impact on burn',
      ],
      connectedDatabases: ['Hiring Pipeline', 'Runway Ledger', 'Team Wiki'],
      includedSubTemplates: ['Role Scorecard & Work Trial'],
    },
    {
      id: 'board-updates',
      number: '09',
      shortLabel: 'Investor Updates',
      title: 'Monthly Investor & Board Updates',
      category: 'Fundraising & Cash',
      summary:
        'Draft crisp 5-minute monthly investor updates with Highlights, Lowlights, KPIs, Runway, and specific Asks.',
      whatItContains: [
        'Standard Update Template — Metrics table, wins, misses, cash left, and intros needed.',
        'Board Deck Prep Tracker — Assign slides and data checks two weeks ahead of meetings.',
        'Update Archive — Prove consistent execution to future Series A diligence teams.',
      ],
      includedViews: [
        {
          name: 'Monthly Update Archive',
          layout: 'Table',
          description: 'Date sent, MRR snapshot, and open investor asks.',
        },
        {
          name: 'Open Investor Asks',
          layout: 'List',
          description: 'Track warm intros promised by angels and VCs.',
        },
      ],
      keyFormulasAndProperties: [
        'Consecutive monthly update streak',
        'Ask resolution rate',
      ],
      connectedDatabases: ['Board Updates', 'Investor CRM', 'Runway Ledger'],
      includedSubTemplates: ['Monthly Investor Update'],
    },
    {
      id: 'team-wiki-legal',
      number: '10',
      shortLabel: 'Team Wiki & Legal',
      title: 'Team Wiki, SOPs & Cap Table Vault',
      category: 'Team & Ops',
      summary:
        'Keep handbooks, incident post-mortems, incorporation docs, SAFEs, and IP assignments tidy from Day 1.',
      whatItContains: [
        'Company Handbook & SOPs — Remote norms, support escalation, and deploy checklists.',
        'Legal & SAFE Vault — Incorporation filings, 83(b) receipts, advisor agreements, and cap table.',
        'Incident Post-Mortems — Blameless root-cause logs linked back to Engineering Sprints.',
      ],
      includedViews: [
        {
          name: 'Handbook Directory',
          layout: 'Gallery',
          description: 'Onboarding, engineering, and support playbooks.',
        },
        {
          name: 'Corporate & SAFE Vault',
          layout: 'Table',
          description: 'Signed documents ready for diligence.',
        },
      ],
      keyFormulasAndProperties: [
        'SOP last-reviewed freshness flag',
        'Diligence readiness checklist %',
      ],
      connectedDatabases: ['Team Wiki', 'Legal & Cap Table', 'Engineering Sprints'],
      includedSubTemplates: ['Incident Post-Mortem'],
    },
  ],
  databaseCountLabel: '13 Connected Databases',
  databases: [
    { id: 'st-db-1', name: 'Executive OKRs', category: 'Strategy & Product', purpose: 'Quarterly company objectives & live Key Result tracking.', keyProperties: ['Quarter', 'Owner', 'Current', 'Target', 'Progress %', 'Status'], relations: ['Product Roadmap', 'Growth Experiments'], viewsIncluded: ['Active Quarter OKRs', 'Weekly KPI Trend'] },
    { id: 'st-db-2', name: 'Product Roadmap', category: 'Strategy & Product', purpose: 'Prioritized initiatives, PRDs & customer vote rollups.', keyProperties: ['Initiative', 'Impact', 'Quarter', 'Owner', 'Votes', 'Status'], relations: ['Engineering Sprints', 'Customer Feedback', 'Executive OKRs'], viewsIncluded: ['Quarter Timeline', 'Feature Triage'] },
    { id: 'st-db-3', name: 'Engineering Sprints', category: 'Strategy & Product', purpose: '2-week shipping cycles, QA status & blockers.', keyProperties: ['Ticket', 'Sprint', 'Owner', 'Status', 'Blocked Reason'], relations: ['Product Roadmap', 'Team Wiki'], viewsIncluded: ['Active Sprint Board', 'Blocked List'] },
    { id: 'st-db-4', name: 'Investor CRM', category: 'Fundraising & Cash', purpose: 'Fundraising pipeline from intro to wired SAFE.', keyProperties: ['Firm', 'Partner', 'Check Size', 'Stage', 'Odds %', 'Next Step'], relations: ['Board Updates', 'Legal & Cap Table'], viewsIncluded: ['Fundraising Board', 'Weighted Ledger'] },
    { id: 'st-db-5', name: 'Runway Ledger', category: 'Fundraising & Cash', purpose: 'Monthly cash balance, gross burn, MRR & net runway.', keyProperties: ['Month', 'Cash $', 'Gross Burn $', 'MRR $', 'Net Burn', 'Runway Mo'], relations: ['Hiring Pipeline', 'Board Updates'], viewsIncluded: ['Monthly Burn Ledger', 'Vendor Audit'] },
    { id: 'st-db-6', name: 'Customer Feedback', category: 'Customers & Growth', purpose: 'Discovery calls, verbatim pain quotes & churn reasons.', keyProperties: ['Account', 'MRR', 'Pain Tag', 'Linked Feature', 'Interview Date'], relations: ['Product Roadmap'], viewsIncluded: ['Recent Interviews', 'Top Unsolved Pains'] },
    { id: 'st-db-7', name: 'Growth Experiments', category: 'Customers & Growth', purpose: 'ICE-scored acquisition & activation tests.', keyProperties: ['Hypothesis', 'Channel', 'ICE Score', 'Result', 'Verdict'], relations: ['Executive OKRs'], viewsIncluded: ['Experiment Pipeline', 'Winning Playbooks'] },
    { id: 'st-db-8', name: 'Hiring Pipeline', category: 'Team & Ops', purpose: 'Open roles, candidate stages & work-trial scorecards.', keyProperties: ['Candidate', 'Role', 'Stage', 'Comp Band', 'Reviewer'], relations: ['Runway Ledger', 'Team Wiki'], viewsIncluded: ['Candidates Board', 'Open Roles Budget'] },
    { id: 'st-db-9', name: 'Board Updates', category: 'Fundraising & Cash', purpose: 'Monthly investor letters, metrics & follow-up asks.', keyProperties: ['Month', 'MRR', 'Runway', 'Highlights', 'Lowlights', 'Sent'], relations: ['Investor CRM', 'Runway Ledger'], viewsIncluded: ['Monthly Archive', 'Open Investor Asks'] },
    { id: 'st-db-10', name: 'Team Wiki', category: 'Team & Ops', purpose: 'Company SOPs, onboarding playbooks & incident reviews.', keyProperties: ['Department', 'Owner', 'Last Reviewed', 'Status'], relations: ['Hiring Pipeline', 'Engineering Sprints'], viewsIncluded: ['Handbook Directory', 'Incident Logs'] },
    { id: 'st-db-11', name: 'Legal & Cap Table', category: 'Team & Ops', purpose: 'Incorporation docs, SAFEs, option pool & diligence files.', keyProperties: ['Document Type', 'Entity', 'Signed Date', 'Diligence Ready'], relations: ['Investor CRM'], viewsIncluded: ['SAFE Vault', 'Diligence Checklist'] },
    { id: 'st-db-12', name: 'Decisions Log', category: 'Strategy & Product', purpose: 'Dated record of strategic product & pricing calls.', keyProperties: ['Decision', 'Owner', 'Context', 'Date', 'Revisit Date'], relations: ['Executive OKRs', 'Product Roadmap'], viewsIncluded: ['Decision Archive', 'Revisit Queue'] },
    { id: 'st-db-13', name: 'Launch Checklists', category: 'Customers & Growth', purpose: 'Coordinated release tasks across product & marketing.', keyProperties: ['Release', 'Launch Date', 'Owner', 'Ready %', 'Status'], relations: ['Product Roadmap', 'Growth Experiments'], viewsIncluded: ['Upcoming Releases', 'Shipped Log'] },
  ],
  readyTemplates: [
    { id: 'st-t1', title: '1-Page Product PRD', triggerContext: 'Product Roadmap', contains: 'User pain, non-goals, core flow, edge cases, analytics events & launch date.' },
    { id: 'st-t2', title: 'Monthly Investor Update', triggerContext: 'Board Updates', contains: 'TL;DR metrics box, 3 wins, 2 misses, cash runway & specific intro asks.' },
    { id: 'st-t3', title: 'Customer Discovery Script', triggerContext: 'Customer Feedback', contains: 'Non-leading questions, workflow walk-through, budget check & quote capture.' },
    { id: 'st-t4', title: 'Role Scorecard & Work Trial', triggerContext: 'Hiring Pipeline', contains: '90-day outcomes, paid trial prompt, rubric weights & debrief notes.' },
    { id: 'st-t5', title: 'Growth Test Card', triggerContext: 'Growth Experiments', contains: 'Hypothesis, target metric, sample size, ICE score & ship/kill readout.' },
    { id: 'st-t6', title: 'Decision Memo', triggerContext: 'Decisions Log', contains: 'Problem framing, options weighed, reversibility & owner sign-off.' },
    { id: 'st-t7', title: 'Incident Post-Mortem', triggerContext: 'Team Wiki', contains: 'Timeline, customer impact, root cause & preventive engineering tickets.' },
    { id: 'st-t8', title: 'Monday Standup Agenda', triggerContext: 'Founder HQ', contains: '15-minute review of KPIs, sprint blockers, investor calls & top 3 bets.' },
  ],
  weeklyRhythm: [
    { day: 'Monday · 15 min', focus: 'Runway & Blockers', checklist: 'Check runway, update KR numbers, and clear P0 sprint blockers.' },
    { day: 'Tue–Thu · Build & Talk', focus: 'Ship & Discover', checklist: 'Ship sprint tickets, run 3+ customer interviews, and log feedback.' },
    { day: 'Friday · 20 min', focus: 'Demo & Raise', checklist: 'Demo shipped work, update investor stages, and score growth tests.' },
    { day: 'Month-End · 30 min', focus: 'Cash & Update', checklist: 'Reconcile cash & burn ledger, then send the monthly investor update.' },
  ],
};
