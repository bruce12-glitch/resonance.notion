export const PROJECT_TRACKER_REFERENCE_DATE = '2026-12-02';

export type ProjectStatus = 'Planning' | 'Active' | 'At risk' | 'Paused' | 'Shipped';
export type ProjectType = 'Internal' | 'Client' | 'R&D' | 'Maintenance';
export type PriorityTier = 'Tier 1' | 'Tier 2' | 'Tier 3';
export type SprintPhase =
  | 'Discovery'
  | 'Architecture'
  | 'Build'
  | 'QA & Sign-Off'
  | 'Shipped / Retrospective';

export type ProjectHealth = 'On Track' | 'Watch' | 'Critical' | 'Paused' | 'Shipped';

export interface ProjectRecord {
  id: string;
  name: string;
  status: ProjectStatus;
  type: ProjectType;
  tier: PriorityTier;
  phase: SprintPhase;
  owner: string;
  raci: {
    r: string;
    a: string;
    c: string;
    i: string;
  };
  client: string;
  milestone: string;
  deliverableLink: string;
  outcome: string;
  startDate: string;
  deadline: string;
  nextReviewDate: string;
  budget: number; // ₹ INR
  spent: number; // ₹ INR
  targetMarginPct: number;
  budgetedHours: number;
  loggedHours: number;
  csatScore?: number; // 1–5
  csatFeedback?: string;
  retrospective: {
    wentWell: string;
    friction: string;
    nextTime: string;
  };
}

export type TaskPriority = 'P1' | 'P2' | 'P3';

export interface ProjectTaskRecord {
  id: string;
  projectId: string;
  title: string;
  owner: string;
  sprint: string;
  priority: TaskPriority;
  dueDate: string;
  done: boolean;
}

export type RiskCategory = 'Scope' | 'Budget' | 'Technical' | 'Schedule' | 'Client';
export type RiskStatus = 'Open' | 'Mitigated' | 'Closed';
export type RiskSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export interface ProjectRiskRecord {
  id: string;
  projectId: string;
  title: string;
  category: RiskCategory;
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  residualScore: number;
  mitigation: string;
  contingency: string;
  trigger: string;
  owner: string;
  status: RiskStatus;
  lastReviewedDate: string;
}

export type ChangeRequestStatus = 'Proposed' | 'Approved' | 'Billed' | 'Rejected';

export interface ChangeRequestRecord {
  id: string;
  projectId: string;
  title: string;
  extraScope: string;
  cost: number; // ₹ INR
  status: ChangeRequestStatus;
  requestedDate: string;
}

export type ClientApprovalStatus = 'Pending' | 'Changes Requested' | 'Approved';

export interface MilestoneDeliverableRecord {
  id: string;
  projectId: string;
  title: string;
  dueDate: string;
  internalSignOff: boolean;
  clientApproval: ClientApprovalStatus;
  artifactUrl: string;
}

export type InvoiceStatus = 'Paid' | 'Pending' | 'Overdue';

export interface ProjectInvoiceRecord {
  id: string;
  invoiceNumber: string;
  projectId: string;
  client: string;
  amount: number; // ₹ INR
  dueDate: string;
  status: InvoiceStatus;
}

export const PROJECT_STATUSES: ProjectStatus[] = [
  'Planning',
  'Active',
  'At risk',
  'Paused',
  'Shipped',
];

export const PROJECT_TYPES: ProjectType[] = [
  'Internal',
  'Client',
  'R&D',
  'Maintenance',
];

export const PRIORITY_TIERS: PriorityTier[] = ['Tier 1', 'Tier 2', 'Tier 3'];

export const SPRINT_PHASES: SprintPhase[] = [
  'Discovery',
  'Architecture',
  'Build',
  'QA & Sign-Off',
  'Shipped / Retrospective',
];

export const RISK_CATEGORIES: RiskCategory[] = [
  'Scope',
  'Budget',
  'Technical',
  'Schedule',
  'Client',
];

export const INITIAL_PROJECTS: ProjectRecord[] = [
  {
    id: 'prj-01',
    name: 'Checkout & UPI Upgrade',
    status: 'At risk',
    type: 'Client',
    tier: 'Tier 1',
    phase: 'Build',
    owner: 'Inba',
    raci: { r: 'Inba', a: 'Priya', c: 'DevOps', i: 'Rohan S.' },
    client: 'Chai Craft Co.',
    milestone: 'Checkout & GST Invoice Sync',
    deliverableLink: 'figma.com/file/chaicraft-checkout',
    outcome: 'Sub-1.2s checkout flow with automated Razorpay reconciliation.',
    startDate: '2026-10-15',
    deadline: '2026-12-18',
    nextReviewDate: '2026-12-04',
    budget: 650000,
    spent: 546000, // 84% burn (>80% warning)
    targetMarginPct: 35,
    budgetedHours: 240,
    loggedHours: 208,
    csatScore: 4.6,
    csatFeedback: 'Fast architecture turnaround; eager to lock mobile cart QA.',
    retrospective: {
      wentWell: 'Weekly Loom walkthroughs cut client revision cycles by half.',
      friction: 'Third-party GST webhook spec arrived 9 days late.',
      nextTime: 'Gate Sprint 2 start on signed API contract and sandbox keys.',
    },
  },
  {
    id: 'prj-02',
    name: 'Signup & Trial Flow Fix',
    status: 'Active',
    type: 'Client',
    tier: 'Tier 1',
    phase: 'QA & Sign-Off',
    owner: 'Neha',
    raci: { r: 'Neha', a: 'Inba', c: 'QA Lead', i: 'Vikram R.' },
    client: 'LedgerBox',
    milestone: 'Self-Serve Activation Funnel',
    deliverableLink: 'github.com/team/ledgerbox-signup',
    outcome: 'Lift Day-7 trial activation from 28% to 45% without support calls.',
    startDate: '2026-11-01',
    deadline: '2026-12-22',
    nextReviewDate: '2026-12-06',
    budget: 480000,
    spent: 292000, // 60.8% burn
    targetMarginPct: 40,
    budgetedHours: 160,
    loggedHours: 102,
    csatScore: 4.9,
    csatFeedback: 'Clean instrumentation and zero handoff surprises.',
    retrospective: {
      wentWell: 'Dry-run staging checklist caught 4 edge-case auth states early.',
      friction: 'Copy sign-off bounced between product and legal.',
      nextTime: 'Freeze microcopy in Notion 5 days before QA lock.',
    },
  },
  {
    id: 'prj-03',
    name: 'Template Backup Sync Script',
    status: 'Active',
    type: 'R&D',
    tier: 'Tier 2',
    phase: 'Architecture',
    owner: 'Arjun',
    raci: { r: 'Arjun', a: 'Inba', c: 'Neha', i: 'Internal Ops' },
    client: 'Internal Ops',
    milestone: 'Two-Way Block Diff Prototype',
    deliverableLink: 'notion.so/team/backup-sync-rfc',
    outcome: 'Cut template release packaging from 4 hours to 15 minutes.',
    startDate: '2026-11-10',
    deadline: '2027-01-12',
    nextReviewDate: '2026-12-08',
    budget: 240000,
    spent: 96000, // 40% burn
    targetMarginPct: 25,
    budgetedHours: 110,
    loggedHours: 46,
    retrospective: {
      wentWell: 'Deterministic diff tests prevented schema drift across 12 DBs.',
      friction: 'Rate limits on batch relation writes needed backoff queue.',
      nextTime: 'Benchmark API throughput with 500-row fixtures on Day 1.',
    },
  },
  {
    id: 'prj-04',
    name: 'Newsroom Archive Migration',
    status: 'Shipped',
    type: 'Client',
    tier: 'Tier 2',
    phase: 'Shipped / Retrospective',
    owner: 'Priya',
    raci: { r: 'Priya', a: 'Inba', c: 'Editorial Ops', i: 'Siddharth K.' },
    client: 'Deccan Wire',
    milestone: 'Full Migration & Team Training',
    deliverableLink: 'notion.so/deccanwire/archive-live',
    outcome: 'Migrated 1,400 articles into one searchable newsroom desk.',
    startDate: '2026-09-12',
    deadline: '2026-11-24',
    nextReviewDate: '2026-12-18',
    budget: 360000,
    spent: 218000, // 60.6% burn, 39.4% actual margin vs 35% target
    targetMarginPct: 35,
    budgetedHours: 130,
    loggedHours: 118,
    csatScore: 5.0,
    csatFeedback: 'Delivered 4 days early; writers adopted it on day one.',
    retrospective: {
      wentWell: 'Recorded 6 two-minute Loom clips for every newsroom role.',
      friction: 'Legacy CSV exports had 3 conflicting date formats.',
      nextTime: 'Run automated CSV normalizer during Discovery week.',
    },
  },
  {
    id: 'prj-05',
    name: 'Design System v2 Cleanup',
    status: 'Planning',
    type: 'Internal',
    tier: 'Tier 3',
    phase: 'Discovery',
    owner: 'Inba',
    raci: { r: 'Inba', a: 'Inba', c: 'Priya', i: 'Product Team' },
    client: 'Internal Ops',
    milestone: 'Typography & Grid Spec v2',
    deliverableLink: 'figma.com/file/ui-tokens-v2',
    outcome: 'Standardize spacing, borders, and tabular number rules.',
    startDate: '2026-11-28',
    deadline: '2027-01-20',
    nextReviewDate: '2026-12-05',
    budget: 140000,
    spent: 21000, // 15% burn
    targetMarginPct: 30,
    budgetedHours: 70,
    loggedHours: 12,
    retrospective: {
      wentWell: 'Audited all templates before proposing token updates.',
      friction: 'Need clear cleanup path for older table cards.',
      nextTime: 'Ship migration script alongside component docs.',
    },
  },
  {
    id: 'prj-06',
    name: 'Clinic Login Security Patch',
    status: 'Paused',
    type: 'Maintenance',
    tier: 'Tier 3',
    phase: 'Build',
    owner: 'Arjun',
    raci: { r: 'Arjun', a: 'Neha', c: 'Security', i: 'Dr. Anil V.' },
    client: 'MedPoint Clinics',
    milestone: 'OAuth Token Rotation & Audit',
    deliverableLink: 'github.com/team/medpoint-auth',
    outcome: 'Zero critical dependency CVEs and automated staging smoke tests.',
    startDate: '2026-10-20',
    deadline: '2026-12-30',
    nextReviewDate: '2026-12-15',
    budget: 180000,
    spent: 149400, // 83% burn (>80% warning)
    targetMarginPct: 30,
    budgetedHours: 80,
    loggedHours: 72,
    csatScore: 4.3,
    csatFeedback: 'Solid security patch cadence; paused pending Q1 budget sign-off.',
    retrospective: {
      wentWell: 'Automated CVE alerts caught outdated auth middleware early.',
      friction: 'Client IT freeze paused staging deployment window.',
      nextTime: 'Include pause-window retainer clause in maintenance SOWs.',
    },
  },
];

export const INITIAL_PROJECT_TASKS: ProjectTaskRecord[] = [
  {
    id: 'pt-01',
    projectId: 'prj-01',
    title: 'Finalize Razorpay webhook retry & idempotency guard',
    owner: 'Inba',
    sprint: 'Sprint 4',
    priority: 'P1',
    dueDate: '2026-11-30', // Overdue
    done: false,
  },
  {
    id: 'pt-02',
    projectId: 'prj-01',
    title: 'Verify GST HSN line-item totals on PDF invoice export',
    owner: 'Arjun',
    sprint: 'Sprint 4',
    priority: 'P1',
    dueDate: '2026-12-01', // Overdue
    done: false,
  },
  {
    id: 'pt-03',
    projectId: 'prj-01',
    title: 'Ship cart drawer latency optimization (<200ms)',
    owner: 'Inba',
    sprint: 'Sprint 3',
    priority: 'P1',
    dueDate: '2026-11-24',
    done: true,
  },
  {
    id: 'pt-04',
    projectId: 'prj-01',
    title: 'Configure staging payment sandbox for Chai Craft QA',
    owner: 'Neha',
    sprint: 'Sprint 3',
    priority: 'P2',
    dueDate: '2026-11-27',
    done: true,
  },
  {
    id: 'pt-05',
    projectId: 'prj-02',
    title: 'Run onboarding checklist sign-off with Vikram',
    owner: 'Neha',
    sprint: 'Sprint 3',
    priority: 'P1',
    dueDate: '2026-12-02', // Due today
    done: false,
  },
  {
    id: 'pt-06',
    projectId: 'prj-02',
    title: 'Wire activation funnel events into PostHog dashboard',
    owner: 'Neha',
    sprint: 'Sprint 2',
    priority: 'P1',
    dueDate: '2026-11-25',
    done: true,
  },
  {
    id: 'pt-07',
    projectId: 'prj-02',
    title: 'Polish empty-state onboarding modals on mobile 390px',
    owner: 'Priya',
    sprint: 'Sprint 2',
    priority: 'P2',
    dueDate: '2026-11-28',
    done: true,
  },
  {
    id: 'pt-08',
    projectId: 'prj-03',
    title: 'Benchmark batch relation diff on 500-row Notion fixture',
    owner: 'Arjun',
    sprint: 'Sprint 2',
    priority: 'P2',
    dueDate: '2026-12-05',
    done: false,
  },
  {
    id: 'pt-09',
    projectId: 'prj-03',
    title: 'Draft schema snapshot JSON serializer spec',
    owner: 'Arjun',
    sprint: 'Sprint 1',
    priority: 'P1',
    dueDate: '2026-11-22',
    done: true,
  },
  {
    id: 'pt-10',
    projectId: 'prj-04',
    title: 'Deliver 6 role-based Notion Loom guides to editorial team',
    owner: 'Priya',
    sprint: 'Shipped',
    priority: 'P1',
    dueDate: '2026-11-20',
    done: true,
  },
  {
    id: 'pt-11',
    projectId: 'prj-05',
    title: 'Audit tabular-num usage across all dashboard templates',
    owner: 'Inba',
    sprint: 'Discovery',
    priority: 'P2',
    dueDate: '2026-12-07',
    done: false,
  },
  {
    id: 'pt-12',
    projectId: 'prj-06',
    title: 'Rotate OAuth staging credentials after IT freeze lifts',
    owner: 'Arjun',
    sprint: 'Maint',
    priority: 'P2',
    dueDate: '2026-11-29', // Overdue
    done: false,
  },
];

export const INITIAL_PROJECT_RISKS: ProjectRiskRecord[] = [
  {
    id: 'rsk-01',
    projectId: 'prj-01',
    title: 'Checkout budget burn exceeds 85% before mobile QA completes',
    category: 'Budget',
    likelihood: 4,
    impact: 5,
    residualScore: 8,
    mitigation: 'Freeze non-critical animation polish; convert extra tax rules to CR-01.',
    contingency: 'Reallocate 18h from Q1 retainer buffer with client approval.',
    trigger: 'Spent crosses 80% with >10 days left to deadline.',
    owner: 'Inba',
    status: 'Open',
    lastReviewedDate: '2026-11-12', // 20d ago -> Stale (>14d)
  },
  {
    id: 'rsk-02',
    projectId: 'prj-01',
    title: 'GST webhook timeout spikes during peak checkout load',
    category: 'Technical',
    likelihood: 3,
    impact: 5,
    residualScore: 6,
    mitigation: 'Queue invoice PDF generation asynchronously with 3x exponential retry.',
    contingency: 'Fall back to queued email receipt if sync takes >2.5s.',
    trigger: 'Staging load test p95 exceeds 1,500ms.',
    owner: 'Arjun',
    status: 'Open',
    lastReviewedDate: '2026-11-30', // 2d ago -> Fresh
  },
  {
    id: 'rsk-03',
    projectId: 'prj-02',
    title: 'Legal copy changes delay Day-7 onboarding email launch',
    category: 'Client',
    likelihood: 3,
    impact: 3,
    residualScore: 4,
    mitigation: 'Lock legal copy in Notion 5 days ahead of QA freeze.',
    contingency: 'Ship in-app checklist first; activate email drip 48h later.',
    trigger: 'Unresolved legal comments on Dec 4 review.',
    owner: 'Neha',
    status: 'Open',
    lastReviewedDate: '2026-11-14', // 18d ago -> Stale (>14d)
  },
  {
    id: 'rsk-04',
    projectId: 'prj-03',
    title: 'Notion API burst throttling slows full-workspace diff',
    category: 'Technical',
    likelihood: 4,
    impact: 3,
    residualScore: 4,
    mitigation: 'Implement token-bucket limiter at 2.5 req/s with local block cache.',
    contingency: 'Split sync into incremental page batches.',
    trigger: 'More than 3 HTTP 429 responses in a single dry run.',
    owner: 'Arjun',
    status: 'Open',
    lastReviewedDate: '2026-11-28', // 4d ago -> Fresh
  },
  {
    id: 'rsk-05',
    projectId: 'prj-06',
    title: 'Client IT freeze slips OAuth rotation past December SLA',
    category: 'Schedule',
    likelihood: 5,
    impact: 4,
    residualScore: 10,
    mitigation: 'Send formal SLA pause memo and pre-stage migration scripts.',
    contingency: 'Execute zero-downtime key swap during Jan 3 maintenance window.',
    trigger: 'No IT access confirmation by Dec 10.',
    owner: 'Arjun',
    status: 'Open',
    lastReviewedDate: '2026-11-10', // 22d ago -> Stale (>14d)
  },
  {
    id: 'rsk-06',
    projectId: 'prj-04',
    title: 'Legacy article CSV date mismatch during editorial import',
    category: 'Scope',
    likelihood: 2,
    impact: 3,
    residualScore: 2,
    mitigation: 'Normalized all ISO/DMY dates via pre-import script.',
    contingency: 'Manual spot-check on top 50 pinned articles.',
    trigger: 'Import parser rejects >1% of rows.',
    owner: 'Priya',
    status: 'Closed',
    lastReviewedDate: '2026-11-24',
  },
];

export const INITIAL_CHANGE_REQUESTS: ChangeRequestRecord[] = [
  {
    id: 'cr-01',
    projectId: 'prj-01',
    title: 'Multi-state GST credit note PDF generator',
    extraScope: 'Add state-code branching, credit note numbering, and Zoho Books CSV export.',
    cost: 95000,
    status: 'Approved',
    requestedDate: '2026-11-22',
  },
  {
    id: 'cr-02',
    projectId: 'prj-01',
    title: 'Express WhatsApp order confirmation hook',
    extraScope: 'Trigger template message on Razorpay capture webhook.',
    cost: 42000,
    status: 'Proposed',
    requestedDate: '2026-11-30',
  },
  {
    id: 'cr-03',
    projectId: 'prj-02',
    title: 'Role-based onboarding checklist variant for Enterprise admins',
    extraScope: 'Separate 5-step security setup checklist for workspace admins.',
    cost: 68000,
    status: 'Billed',
    requestedDate: '2026-11-15',
  },
  {
    id: 'cr-04',
    projectId: 'prj-06',
    title: 'SOC-2 evidence export script',
    extraScope: 'Monthly JSON log export of dependency patch audit trail.',
    cost: 35000,
    status: 'Proposed',
    requestedDate: '2026-11-18',
  },
];

export const INITIAL_MILESTONES: MilestoneDeliverableRecord[] = [
  {
    id: 'ms-01',
    projectId: 'prj-01',
    title: 'Checkout UI + Razorpay Sandbox Integration',
    dueDate: '2026-12-06',
    internalSignOff: true,
    clientApproval: 'Pending',
    artifactUrl: 'staging.chaicraft.in/checkout',
  },
  {
    id: 'ms-02',
    projectId: 'prj-02',
    title: 'Self-Serve Activation Funnel & PostHog Events',
    dueDate: '2026-12-09',
    internalSignOff: true,
    clientApproval: 'Approved',
    artifactUrl: 'staging.ledgerbox.in/signup',
  },
  {
    id: 'ms-03',
    projectId: 'prj-03',
    title: 'Block Diff Spec & Benchmark Report',
    dueDate: '2026-12-14',
    internalSignOff: false,
    clientApproval: 'Pending',
    artifactUrl: 'notion.so/team/backup-sync-rfc',
  },
  {
    id: 'ms-04',
    projectId: 'prj-04',
    title: '1,400-Article Migration & Newsroom Training',
    dueDate: '2026-11-24',
    internalSignOff: true,
    clientApproval: 'Approved',
    artifactUrl: 'notion.so/deccanwire/archive-live',
  },
  {
    id: 'ms-05',
    projectId: 'prj-01',
    title: 'GST Credit Note Add-On (CR-01)',
    dueDate: '2026-12-15',
    internalSignOff: false,
    clientApproval: 'Changes Requested',
    artifactUrl: 'figma.com/file/chaicraft-gst-cr01',
  },
];

export const INITIAL_INVOICES: ProjectInvoiceRecord[] = [
  {
    id: 'inv-01',
    invoiceNumber: 'RS-2026-118',
    projectId: 'prj-01',
    client: 'Chai Craft Co.',
    amount: 325000,
    dueDate: '2026-11-15',
    status: 'Paid',
  },
  {
    id: 'inv-02',
    invoiceNumber: 'RS-2026-124',
    projectId: 'prj-01',
    client: 'Chai Craft Co.',
    amount: 220000,
    dueDate: '2026-12-05',
    status: 'Pending',
  },
  {
    id: 'inv-03',
    invoiceNumber: 'RS-2026-121',
    projectId: 'prj-02',
    client: 'LedgerBox',
    amount: 240000,
    dueDate: '2026-11-20',
    status: 'Paid',
  },
  {
    id: 'inv-04',
    invoiceNumber: 'RS-2026-125',
    projectId: 'prj-02',
    client: 'LedgerBox',
    amount: 68000,
    dueDate: '2026-12-10',
    status: 'Pending',
  },
  {
    id: 'inv-05',
    invoiceNumber: 'RS-2026-112',
    projectId: 'prj-04',
    client: 'Deccan Wire',
    amount: 360000,
    dueDate: '2026-11-24',
    status: 'Paid',
  },
  {
    id: 'inv-06',
    invoiceNumber: 'RS-2026-119',
    projectId: 'prj-06',
    client: 'MedPoint Clinics',
    amount: 90000,
    dueDate: '2026-11-25',
    status: 'Overdue',
  },
];

export function formatInr(amount: number): string {
  const isNeg = amount < 0;
  const abs = Math.round(Math.abs(amount));
  const formatted = abs.toLocaleString('en-IN');
  return `${isNeg ? '-' : ''}₹${formatted}`;
}

export function diffDays(fromIso: string, toIso: string): number {
  const fromMs = Date.parse(`${fromIso}T00:00:00Z`);
  const toMs = Date.parse(`${toIso}T00:00:00Z`);
  if (Number.isNaN(fromMs) || Number.isNaN(toMs)) return 0;
  return Math.round((toMs - fromMs) / (1000 * 60 * 60 * 24));
}

export function computeRiskScore(likelihood: number, impact: number): number {
  return likelihood * impact;
}

export function computeRiskSeverity(score: number): RiskSeverity {
  if (score >= 16) return 'Critical';
  if (score >= 10) return 'High';
  if (score >= 5) return 'Medium';
  return 'Low';
}

export function isRiskReviewStale(
  risk: Pick<ProjectRiskRecord, 'status' | 'lastReviewedDate'>,
  referenceDate = PROJECT_TRACKER_REFERENCE_DATE
): boolean {
  if (risk.status !== 'Open') return false;
  return diffDays(risk.lastReviewedDate, referenceDate) > 14;
}

export function isTaskOverdue(
  task: Pick<ProjectTaskRecord, 'done' | 'dueDate'>,
  referenceDate = PROJECT_TRACKER_REFERENCE_DATE
): boolean {
  if (task.done) return false;
  return diffDays(referenceDate, task.dueDate) < 0;
}

export function computeReviewLabel(daysUntilReview: number, status: ProjectStatus): string {
  if (status === 'Shipped') return 'Retro logged';
  if (daysUntilReview < 0) return `Overdue ${Math.abs(daysUntilReview)}d`;
  if (daysUntilReview === 0) return 'Due today';
  if (daysUntilReview <= 7) return `In ${daysUntilReview}d (Next 7d)`;
  return `In ${daysUntilReview}d`;
}

export interface EnrichedProject extends ProjectRecord {
  budgetLeft: number;
  budgetVariance: number;
  burnPct: number;
  burnWarning: boolean;
  projectedMarginPct: number;
  marginDeltaPct: number;
  daysLeft: number;
  timeUsedPct: number;
  reviewInDays: number;
  reviewLabel: string;
  isReviewInNext7Days: boolean;
  tasksDone: number;
  tasksTotal: number;
  overdueTasksCount: number;
  progressPct: number;
  openRisksCount: number;
  staleRisksCount: number;
  hoursUtilizationPct: number;
  health: ProjectHealth;
}

export interface EnrichedRisk extends ProjectRiskRecord {
  projectName: string;
  score: number;
  severity: RiskSeverity;
  daysSinceReview: number;
  isStale14d: boolean;
}

export interface ProjectTrackerTelemetry {
  activeProjectsCount: number;
  totalBudget: number;
  totalSpent: number;
  portfolioBurnPct: number;
  openRisksCount: number;
  staleRisksCount: number;
  overdueTasksCount: number;
  upcomingReviewsCount: number;
  approvedCrValue: number;
  paidInvoicesTotal: number;
  pendingInvoicesTotal: number;
  avgCsat: number;
  enrichedProjects: EnrichedProject[];
  upcomingReviewProjects: EnrichedProject[];
  enrichedRisks: EnrichedRisk[];
  heatmapMatrix: number[][]; // [impactIndex 0..4 (5 down to 1)][likelihoodIndex 0..4 (1..5)]
}

export function computeProjectHealth(params: {
  status: ProjectStatus;
  burnPct: number;
  openRisksCount: number;
  overdueTasksCount: number;
  daysLeft: number;
}): ProjectHealth {
  const { status, burnPct, openRisksCount, overdueTasksCount, daysLeft } = params;
  if (status === 'Shipped') return 'Shipped';
  if (status === 'Paused') return 'Paused';
  if (status === 'At risk' || burnPct > 90 || overdueTasksCount >= 2 || daysLeft < 0) {
    return 'Critical';
  }
  if (burnPct > 80 || openRisksCount >= 2 || overdueTasksCount === 1) {
    return 'Watch';
  }
  return 'On Track';
}

export function computeProjectTrackerTelemetry(
  projects: ProjectRecord[],
  tasks: ProjectTaskRecord[],
  risks: ProjectRiskRecord[],
  changeRequests: ChangeRequestRecord[],
  invoices: ProjectInvoiceRecord[],
  referenceDate = PROJECT_TRACKER_REFERENCE_DATE
): ProjectTrackerTelemetry {
  const projectMap = new Map(projects.map((p) => [p.id, p]));

  const enrichedRisks: EnrichedRisk[] = risks
    .map((r) => {
      const score = computeRiskScore(r.likelihood, r.impact);
      const daysSinceReview = Math.max(0, diffDays(r.lastReviewedDate, referenceDate));
      return {
        ...r,
        projectName: projectMap.get(r.projectId)?.name ?? 'General',
        score,
        severity: computeRiskSeverity(score),
        daysSinceReview,
        isStale14d: isRiskReviewStale(r, referenceDate),
      };
    })
    .sort((a, b) => {
      if (a.status === 'Open' && b.status !== 'Open') return -1;
      if (a.status !== 'Open' && b.status === 'Open') return 1;
      return b.score - a.score;
    });

  // 5x5 matrix: row 0 = Impact 5 .. row 4 = Impact 1; col 0 = Likelihood 1 .. col 4 = Likelihood 5
  const heatmapMatrix: number[][] = Array.from({ length: 5 }, () => [0, 0, 0, 0, 0]);
  for (const r of enrichedRisks) {
    if (r.status !== 'Open') continue;
    const row = 5 - r.impact;
    const col = r.likelihood - 1;
    if (row >= 0 && row < 5 && col >= 0 && col < 5) {
      heatmapMatrix[row][col] += 1;
    }
  }

  const enrichedProjects: EnrichedProject[] = projects.map((p) => {
    const pTasks = tasks.filter((t) => t.projectId === p.id);
    const tasksTotal = pTasks.length;
    const tasksDone = pTasks.filter((t) => t.done).length;
    const overdueTasksCount = pTasks.filter((t) =>
      isTaskOverdue(t, referenceDate)
    ).length;
    const progressPct =
      p.status === 'Shipped'
        ? 100
        : tasksTotal > 0
        ? Math.round((tasksDone / tasksTotal) * 100)
        : 0;

    const pRisks = enrichedRisks.filter(
      (r) => r.projectId === p.id && r.status === 'Open'
    );
    const openRisksCount = pRisks.length;
    const staleRisksCount = pRisks.filter((r) => r.isStale14d).length;

    const budgetLeft = p.budget - p.spent;
    const budgetVariance = budgetLeft;
    const burnPct = p.budget > 0 ? Math.round((p.spent / p.budget) * 100) : 0;
    const burnWarning = burnPct > 80;

    const projectedMarginPct =
      p.budget > 0 ? Math.round(((p.budget - p.spent) / p.budget) * 100) : 0;
    const marginDeltaPct = projectedMarginPct - p.targetMarginPct;

    const totalDurationDays = Math.max(1, diffDays(p.startDate, p.deadline));
    const elapsedDays = diffDays(p.startDate, referenceDate);
    const daysLeft = diffDays(referenceDate, p.deadline);
    const timeUsedPct =
      p.status === 'Shipped'
        ? 100
        : Math.max(0, Math.min(100, Math.round((elapsedDays / totalDurationDays) * 100)));

    const reviewInDays = diffDays(referenceDate, p.nextReviewDate);
    const reviewLabel = computeReviewLabel(reviewInDays, p.status);
    const isReviewInNext7Days =
      p.status !== 'Shipped' && reviewInDays >= 0 && reviewInDays <= 7;

    const hoursUtilizationPct =
      p.budgetedHours > 0
        ? Math.round((p.loggedHours / p.budgetedHours) * 100)
        : 0;

    const health = computeProjectHealth({
      status: p.status,
      burnPct,
      openRisksCount,
      overdueTasksCount,
      daysLeft,
    });

    return {
      ...p,
      budgetLeft,
      budgetVariance,
      burnPct,
      burnWarning,
      projectedMarginPct,
      marginDeltaPct,
      daysLeft,
      timeUsedPct,
      reviewInDays,
      reviewLabel,
      isReviewInNext7Days,
      tasksDone,
      tasksTotal,
      overdueTasksCount,
      progressPct,
      openRisksCount,
      staleRisksCount,
      hoursUtilizationPct,
      health,
    };
  });

  const activeProjectsCount = enrichedProjects.filter(
    (p) => p.status === 'Active' || p.status === 'At risk'
  ).length;
  const totalBudget = enrichedProjects.reduce((sum, p) => sum + p.budget, 0);
  const totalSpent = enrichedProjects.reduce((sum, p) => sum + p.spent, 0);
  const portfolioBurnPct =
    totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

  const openRisksCount = enrichedRisks.filter((r) => r.status === 'Open').length;
  const staleRisksCount = enrichedRisks.filter((r) => r.isStale14d).length;
  const overdueTasksCount = tasks.filter((t) =>
    isTaskOverdue(t, referenceDate)
  ).length;

  const upcomingReviewProjects = enrichedProjects
    .filter((p) => p.isReviewInNext7Days)
    .sort((a, b) => a.reviewInDays - b.reviewInDays);

  const approvedCrValue = changeRequests
    .filter((cr) => cr.status === 'Approved' || cr.status === 'Billed')
    .reduce((sum, cr) => sum + cr.cost, 0);

  const paidInvoicesTotal = invoices
    .filter((inv) => inv.status === 'Paid')
    .reduce((sum, inv) => sum + inv.amount, 0);
  const pendingInvoicesTotal = invoices
    .filter((inv) => inv.status !== 'Paid')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const ratedProjects = enrichedProjects.filter(
    (p) => typeof p.csatScore === 'number'
  );
  const avgCsat =
    ratedProjects.length > 0
      ? Number(
          (
            ratedProjects.reduce((sum, p) => sum + (p.csatScore ?? 0), 0) /
            ratedProjects.length
          ).toFixed(1)
        )
      : 0;

  return {
    activeProjectsCount,
    totalBudget,
    totalSpent,
    portfolioBurnPct,
    openRisksCount,
    staleRisksCount,
    overdueTasksCount,
    upcomingReviewsCount: upcomingReviewProjects.length,
    approvedCrValue,
    paidInvoicesTotal,
    pendingInvoicesTotal,
    avgCsat,
    enrichedProjects,
    upcomingReviewProjects,
    enrichedRisks,
    heatmapMatrix,
  };
}
