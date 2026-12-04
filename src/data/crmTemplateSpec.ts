export type CrmTabId =
  | 'dashboard'
  | 'pipeline'
  | 'contacts'
  | 'activity'
  | 'templates'
  | 'review';

export type DealStage =
  | 'Lead'
  | 'Contacted'
  | 'Proposal'
  | 'Negotiation'
  | 'Won'
  | 'Lost';

export type LeadSource = 'Referral' | 'LinkedIn' | 'Website' | 'Instagram';

export type RelationshipStatus =
  | 'Warm Lead'
  | 'Active Client'
  | 'VIP'
  | 'Partner'
  | 'Cold';

export type ClientHealth = 'Active' | 'At risk' | 'Dormant';

export type ReasonLost =
  | 'Budget / Timing'
  | 'Chose Competitor'
  | 'No Response'
  | 'Scope Mismatch';

export type ActivityType = 'Call' | 'Email' | 'Meeting';

export type ContractStatus = 'Draft' | 'Sent' | 'Signed';

export type InvoiceStatus = 'Not Issued' | 'Sent' | 'Paid' | 'Overdue';

export type TaskPriority = 'P1 High' | 'P2 Medium' | 'P3 Low';

export interface CrmCompany {
  id: string;
  name: string;
  industry: string;
  size: '1–10' | '11–50' | '51–200' | '200+';
  website: string;
}

export interface CrmContact {
  id: string;
  name: string;
  companyId: string;
  role: string;
  email: string;
  phone: string;
  source: LeadSource;
  tags: string[];
  relationshipStatus: RelationshipStatus;
  lastContactedDate: string; // YYYY-MM-DD
  nextFollowUpDate: string; // YYYY-MM-DD
  reminderType?: 'Renewal' | 'Birthday';
  reminderDate?: string; // YYYY-MM-DD
  referredBy?: string;
}

export interface CrmDeal {
  id: string;
  title: string;
  companyId: string;
  contactId: string;
  stage: DealStage;
  value: number;
  expectedCloseDate: string; // YYYY-MM-DD
  source: LeadSource;
  proposalRef: string;
  contractStatus: ContractStatus;
  invoiceStatus: InvoiceStatus;
  reasonLost?: ReasonLost;
  createdThisMonth?: boolean;
}

export interface CrmActivity {
  id: string;
  type: ActivityType;
  contactId: string;
  dealId?: string;
  summary: string;
  date: string; // YYYY-MM-DD
  owner: string;
}

export interface CrmTask {
  id: string;
  title: string;
  dueDate: string; // YYYY-MM-DD
  owner: string;
  priority: TaskPriority;
  done: boolean;
  contactId?: string;
  dealId?: string;
}

export interface MeetingActionItem {
  id: string;
  text: string;
  owner: string;
  dueDate: string;
  sentToTasks?: boolean;
}

export interface CrmMeetingNote {
  id: string;
  title: string;
  contactId: string;
  date: string;
  summary: string;
  actionItems: MeetingActionItem[];
}

export interface CrmReferral {
  id: string;
  referrerName: string;
  referredContactName: string;
  companyName: string;
  dealValue: number;
  rewardLabel: string;
  rewardStatus: 'Reward Owed' | 'Thank-You Sent' | 'Paid';
}

export interface CrmMessageTemplate {
  id: string;
  category: 'Outreach' | 'Follow-Up' | 'Proposal' | 'Thank-You';
  title: string;
  subject: string;
  body: string;
  whenToUse: string;
}

export const CRM_REFERENCE_DATE = '2026-12-02';

export const DEAL_STAGES: DealStage[] = [
  'Lead',
  'Contacted',
  'Proposal',
  'Negotiation',
  'Won',
  'Lost',
];

export const STAGE_PROBABILITIES: Record<DealStage, number> = {
  Lead: 0.15,
  Contacted: 0.25,
  Proposal: 0.5,
  Negotiation: 0.75,
  Won: 1.0,
  Lost: 0.0,
};

export const LEAD_SOURCES: LeadSource[] = [
  'Referral',
  'LinkedIn',
  'Website',
  'Instagram',
];

export const SOURCE_SCORE_WEIGHTS: Record<LeadSource, number> = {
  Referral: 30,
  Website: 22,
  LinkedIn: 18,
  Instagram: 12,
};

export const INITIAL_COMPANIES: CrmCompany[] = [
  {
    id: 'co-kanso',
    name: 'Chai Craft Co.',
    industry: 'Consumer D2C',
    size: '11–50',
    website: 'chaicraft.in',
  },
  {
    id: 'co-buildlog',
    name: 'LedgerBox',
    industry: 'B2B Accounting Software',
    size: '11–50',
    website: 'ledgerbox.in',
  },
  {
    id: 'co-nordic',
    name: 'Deccan Wire',
    industry: 'B2B Media',
    size: '1–10',
    website: 'deccanwire.com',
  },
  {
    id: 'co-veloce',
    name: 'Kaveri Looms',
    industry: 'Apparel Retail',
    size: '51–200',
    website: 'kaverilooms.com',
  },
  {
    id: 'co-harbor',
    name: 'MedPoint Clinics',
    industry: 'Healthcare Clinics',
    size: '51–200',
    website: 'medpointclinics.in',
  },
];

export const INITIAL_CONTACTS: CrmContact[] = [
  {
    id: 'ct-hannah',
    name: 'Ananya Rao',
    companyId: 'co-kanso',
    role: 'Head of Design',
    email: 'ananya@chaicraft.in',
    phone: '+91 98450 24110',
    source: 'Referral',
    tags: ['Retainer', 'Decision Maker'],
    relationshipStatus: 'Warm Lead',
    lastContactedDate: '2026-11-30',
    nextFollowUpDate: '2026-12-02',
    reminderType: 'Renewal',
    reminderDate: '2026-12-16',
    referredBy: 'Kavita Joshi',
  },
  {
    id: 'ct-david',
    name: 'Vikram Deshmukh',
    companyId: 'co-buildlog',
    role: 'Co-Founder & CTO',
    email: 'vikram@ledgerbox.in',
    phone: '+91 98201 88204',
    source: 'Website',
    tags: ['Technical', 'Q4 Sprint'],
    relationshipStatus: 'Warm Lead',
    lastContactedDate: '2026-11-28',
    nextFollowUpDate: '2026-12-01',
    reminderType: 'Birthday',
    reminderDate: '2026-12-09',
  },
  {
    id: 'ct-thomas',
    name: 'Siddharth Kapoor',
    companyId: 'co-nordic',
    role: 'Managing Editor',
    email: 'siddharth@deccanwire.com',
    phone: '+91 98114 42019',
    source: 'Referral',
    tags: ['VIP', 'Retainer'],
    relationshipStatus: 'Active Client',
    lastContactedDate: '2026-11-29',
    nextFollowUpDate: '2026-12-08',
    reminderType: 'Renewal',
    reminderDate: '2026-12-14',
    referredBy: 'Ananya Rao',
  },
  {
    id: 'ct-elena',
    name: 'Meera Kulkarni',
    companyId: 'co-veloce',
    role: 'VP of Growth',
    email: 'meera@kaverilooms.com',
    phone: '+91 98803 39109',
    source: 'LinkedIn',
    tags: ['E-Commerce', 'Enterprise'],
    relationshipStatus: 'Warm Lead',
    lastContactedDate: '2026-11-12',
    nextFollowUpDate: '2026-11-29',
    reminderType: 'Birthday',
    reminderDate: '2026-12-22',
  },
  {
    id: 'ct-marcus',
    name: 'Raghav Menon',
    companyId: 'co-harbor',
    role: 'Head of Ops',
    email: 'raghav@medpointclinics.in',
    phone: '+91 98407 74510',
    source: 'Instagram',
    tags: ['Ops Audit', 'Inbound'],
    relationshipStatus: 'Cold',
    lastContactedDate: '2026-10-24',
    nextFollowUpDate: '2026-11-25',
  },
  {
    id: 'ct-priya',
    name: 'Kavita Joshi',
    companyId: 'co-kanso',
    role: 'Managing Partner',
    email: 'kavita@chaicraft.in',
    phone: '+91 98450 99102',
    source: 'Referral',
    tags: ['VIP', 'Referrer'],
    relationshipStatus: 'VIP',
    lastContactedDate: '2026-12-01',
    nextFollowUpDate: '2026-12-12',
    reminderType: 'Renewal',
    reminderDate: '2026-12-19',
  },
];

export const INITIAL_DEALS: CrmDeal[] = [
  {
    id: 'dl-kanso-retainer',
    title: 'Design Ops Retainer (Q1)',
    companyId: 'co-kanso',
    contactId: 'ct-hannah',
    stage: 'Negotiation',
    value: 9600,
    expectedCloseDate: '2026-12-10',
    source: 'Referral',
    proposalRef: 'PROP-2026-108',
    contractStatus: 'Sent',
    invoiceStatus: 'Not Issued',
    createdThisMonth: true,
  },
  {
    id: 'dl-buildlog-ux',
    title: 'Docs & Onboarding Audit',
    companyId: 'co-buildlog',
    contactId: 'ct-david',
    stage: 'Proposal',
    value: 6400,
    expectedCloseDate: '2026-12-15',
    source: 'Website',
    proposalRef: 'PROP-2026-111',
    contractStatus: 'Draft',
    invoiceStatus: 'Not Issued',
    createdThisMonth: true,
  },
  {
    id: 'dl-veloce-revops',
    title: 'CRM & Retention Overhaul',
    companyId: 'co-veloce',
    contactId: 'ct-elena',
    stage: 'Contacted',
    value: 8200,
    expectedCloseDate: '2026-12-28',
    source: 'LinkedIn',
    proposalRef: 'PROP-2026-114',
    contractStatus: 'Draft',
    invoiceStatus: 'Not Issued',
    createdThisMonth: true,
  },
  {
    id: 'dl-harbor-portal',
    title: 'Ops Wiki & Intake Portal',
    companyId: 'co-harbor',
    contactId: 'ct-marcus',
    stage: 'Lead',
    value: 4500,
    expectedCloseDate: '2027-01-12',
    source: 'Instagram',
    proposalRef: 'DRAFT-115',
    contractStatus: 'Draft',
    invoiceStatus: 'Not Issued',
    createdThisMonth: true,
  },
  {
    id: 'dl-nordic-sprint',
    title: 'Editorial Hub Buildout',
    companyId: 'co-nordic',
    contactId: 'ct-thomas',
    stage: 'Won',
    value: 7500,
    expectedCloseDate: '2026-11-26',
    source: 'Referral',
    proposalRef: 'PROP-2026-102',
    contractStatus: 'Signed',
    invoiceStatus: 'Paid',
    createdThisMonth: true,
  },
  {
    id: 'dl-kanso-audit',
    title: 'Team Workspace Migration',
    companyId: 'co-kanso',
    contactId: 'ct-priya',
    stage: 'Won',
    value: 5200,
    expectedCloseDate: '2026-11-19',
    source: 'Referral',
    proposalRef: 'PROP-2026-098',
    contractStatus: 'Signed',
    invoiceStatus: 'Sent',
    createdThisMonth: false,
  },
  {
    id: 'dl-veloce-pilot',
    title: 'Influencer Seeding Tracker',
    companyId: 'co-veloce',
    contactId: 'ct-elena',
    stage: 'Lost',
    value: 3800,
    expectedCloseDate: '2026-11-18',
    source: 'LinkedIn',
    proposalRef: 'PROP-2026-094',
    contractStatus: 'Sent',
    invoiceStatus: 'Not Issued',
    reasonLost: 'Budget / Timing',
    createdThisMonth: false,
  },
  {
    id: 'dl-harbor-crm',
    title: 'Clinic Referral Desk',
    companyId: 'co-harbor',
    contactId: 'ct-marcus',
    stage: 'Lost',
    value: 2900,
    expectedCloseDate: '2026-11-10',
    source: 'Instagram',
    proposalRef: 'PROP-2026-089',
    contractStatus: 'Draft',
    invoiceStatus: 'Not Issued',
    reasonLost: 'No Response',
    createdThisMonth: false,
  },
];

export const INITIAL_ACTIVITIES: CrmActivity[] = [
  {
    id: 'act-1',
    type: 'Meeting',
    contactId: 'ct-hannah',
    dealId: 'dl-kanso-retainer',
    summary: 'Walked through Q1 retainer milestones; redlines due Friday.',
    date: '2026-11-30',
    owner: 'Inba',
  },
  {
    id: 'act-2',
    type: 'Email',
    contactId: 'ct-david',
    dealId: 'dl-buildlog-ux',
    summary: 'Sent 2-option proposal PDF (Audit only vs. Audit + Build).',
    date: '2026-11-28',
    owner: 'Inba',
  },
  {
    id: 'act-3',
    type: 'Call',
    contactId: 'ct-thomas',
    dealId: 'dl-nordic-sprint',
    summary: 'Post-handoff check-in; team adopted weekly dashboard.',
    date: '2026-11-29',
    owner: 'Inba',
  },
  {
    id: 'act-4',
    type: 'Email',
    contactId: 'ct-elena',
    dealId: 'dl-veloce-revops',
    summary: 'Shared LinkedIn case study and asked for 15-min discovery slot.',
    date: '2026-11-12',
    owner: 'Neha',
  },
  {
    id: 'act-5',
    type: 'Call',
    contactId: 'ct-priya',
    dealId: 'dl-kanso-audit',
    summary: 'Confirmed referral intro to Ananya and reviewed Q1 scope.',
    date: '2026-12-01',
    owner: 'Inba',
  },
];

export const INITIAL_CRM_TASKS: CrmTask[] = [
  {
    id: 'tsk-1',
    title: 'Send revised redlines for Chai Craft Q1 retainer',
    dueDate: '2026-12-02',
    owner: 'Inba',
    priority: 'P1 High',
    done: false,
    contactId: 'ct-hannah',
    dealId: 'dl-kanso-retainer',
  },
  {
    id: 'tsk-2',
    title: 'Follow up with Vikram Deshmukh on LedgerBox proposal feedback',
    dueDate: '2026-12-02',
    owner: 'Inba',
    priority: 'P1 High',
    done: false,
    contactId: 'ct-david',
    dealId: 'dl-buildlog-ux',
  },
  {
    id: 'tsk-3',
    title: 'Re-engage Meera Kulkarni (20 days silent on LinkedIn deal)',
    dueDate: '2026-12-03',
    owner: 'Neha',
    priority: 'P2 Medium',
    done: false,
    contactId: 'ct-elena',
    dealId: 'dl-veloce-revops',
  },
  {
    id: 'tsk-4',
    title: 'Send thank-you credit to Kavita Joshi for Chai Craft intro',
    dueDate: '2026-12-04',
    owner: 'Inba',
    priority: 'P2 Medium',
    done: false,
    contactId: 'ct-priya',
  },
];

export const INITIAL_MEETING_NOTES: CrmMeetingNote[] = [
  {
    id: 'mn-1',
    title: 'Chai Craft Co. — Q1 Retainer Scope & Pricing Call',
    contactId: 'ct-hannah',
    date: '2026-11-30',
    summary:
      'Ananya confirmed team wants weekly design-ops sprints starting Jan 6. Legal needs net-15 invoice language added to SOW.',
    actionItems: [
      {
        id: 'ai-1',
        text: 'Update SOW Section 4 to net-15 terms and resend DocuSign',
        owner: 'Inba',
        dueDate: '2026-12-02',
      },
      {
        id: 'ai-2',
        text: 'Share sample Notion sprint board link with Chai Craft PM lead',
        owner: 'Neha',
        dueDate: '2026-12-03',
      },
    ],
  },
  {
    id: 'mn-2',
    title: 'LedgerBox — Signup Audit Discovery',
    contactId: 'ct-david',
    date: '2026-11-27',
    summary:
      'Activation drops 38% between signup and first bank connect. Vikram wants fixed-fee 3-week audit with Figma deliverables.',
    actionItems: [
      {
        id: 'ai-3',
        text: 'Record 4-min Loom teardown of current LedgerBox signup flow',
        owner: 'Inba',
        dueDate: '2026-12-02',
      },
    ],
  },
  {
    id: 'mn-3',
    title: 'Deccan Wire — 30-Day Post-Launch Review',
    contactId: 'ct-thomas',
    date: '2026-11-29',
    summary:
      'Newsroom calendar cut Monday planning from 90 min to 15 min. Siddharth open to renewing Q1 advisory block.',
    actionItems: [
      {
        id: 'ai-4',
        text: 'Draft Q1 advisory renewal option before Dec 14 renewal date',
        owner: 'Inba',
        dueDate: '2026-12-05',
      },
    ],
  },
];

export const INITIAL_REFERRALS: CrmReferral[] = [
  {
    id: 'ref-1',
    referrerName: 'Kavita Joshi',
    referredContactName: 'Ananya Rao',
    companyName: 'Chai Craft Co.',
    dealValue: 9600,
    rewardLabel: '$500 credit or gift',
    rewardStatus: 'Reward Owed',
  },
  {
    id: 'ref-2',
    referrerName: 'Ananya Rao',
    referredContactName: 'Siddharth Kapoor',
    companyName: 'Deccan Wire',
    dealValue: 7500,
    rewardLabel: '10% partner bonus ($750)',
    rewardStatus: 'Paid',
  },
  {
    id: 'ref-3',
    referrerName: 'Siddharth Kapoor',
    referredContactName: 'Vikram Deshmukh',
    companyName: 'LedgerBox',
    dealValue: 6400,
    rewardLabel: 'Handwritten note + coffee box',
    rewardStatus: 'Thank-You Sent',
  },
];

export const EMAIL_MESSAGE_TEMPLATES: CrmMessageTemplate[] = [
  {
    id: 'tpl-outreach',
    category: 'Outreach',
    title: 'Warm First Touch (Short)',
    subject: 'Quick question on {{Company}}’s Q1 roadmap',
    body: 'Hi {{FirstName}},\n\nNoticed {{Company}} is scaling {{ProjectArea}}. We recently helped a similar team cut weekly ops overhead in half without adding new software.\n\nWorth a 12-minute call next Tuesday or Thursday to compare notes?\n\nBest,\n{{YourName}}',
    whenToUse: 'New LinkedIn or Website lead within 24 hours',
  },
  {
    id: 'tpl-followup',
    category: 'Follow-Up',
    title: 'No-Pressure Follow-Up (7+ Days Quiet)',
    subject: 'Re: {{DealTitle}} — still a priority?',
    body: 'Hi {{FirstName}},\n\nFloating this back to the top of your inbox in case timing shifted. If {{DealTitle}} is paused until next quarter, just reply "later" and I’ll circle back in January.\n\nEither way, hope your week is going well.\n\nBest,\n{{YourName}}',
    whenToUse: 'Contact flagged Overdue or At risk (15+ days quiet)',
  },
  {
    id: 'tpl-proposal',
    category: 'Proposal',
    title: 'Proposal & Next Steps Handoff',
    subject: '{{Company}} × Scope, timeline & fixed pricing ({{ProposalRef}})',
    body: 'Hi {{FirstName}},\n\nAttached is {{ProposalRef}} covering the exact deliverables, 3-week timeline, and two scope options we discussed.\n\nIf Option A fits, reply "Approved" and I’ll send the agreement and kickoff slot for Monday.\n\nBest,\n{{YourName}}',
    whenToUse: 'Moving a deal into Proposal (50%) stage',
  },
  {
    id: 'tpl-thankyou',
    category: 'Thank-You',
    title: 'Referral Thank-You & Reward Note',
    subject: 'Huge thanks for introducing {{ReferredName}}',
    body: 'Hi {{ReferrerName}},\n\nJust wanted to say a genuine thank-you for introducing me to {{ReferredName}} at {{Company}}. We had a great kickoff conversation.\n\nI’ve queued up your {{RewardLabel}}—let me know the best way to send it over.\n\nBest,\n{{YourName}}',
    whenToUse: 'Immediately after a referral books or closes',
  },
];

/**
 * Pure date difference in whole calendar days: referenceDate - isoDate.
 */
export function computeDaysSince(
  isoDate: string,
  referenceDate: string = CRM_REFERENCE_DATE
): number {
  const from = Date.parse(`${isoDate}T00:00:00Z`);
  const to = Date.parse(`${referenceDate}T00:00:00Z`);
  if (!Number.isFinite(from) || !Number.isFinite(to)) return 0;
  return Math.max(0, Math.round((to - from) / 86_400_000));
}

/**
 * Whole days remaining until a future date (negative if already passed).
 */
export function computeDaysUntil(
  isoDate: string,
  referenceDate: string = CRM_REFERENCE_DATE
): number {
  const from = Date.parse(`${referenceDate}T00:00:00Z`);
  const to = Date.parse(`${isoDate}T00:00:00Z`);
  if (!Number.isFinite(from) || !Number.isFinite(to)) return 0;
  return Math.round((to - from) / 86_400_000);
}

/**
 * Client health status based strictly on days since last contact:
 * <= 14 days: Active | 15–30 days: At risk | > 30 days: Dormant
 */
export function computeClientHealth(daysSinceLastContact: number): ClientHealth {
  if (daysSinceLastContact <= 14) return 'Active';
  if (daysSinceLastContact <= 30) return 'At risk';
  return 'Dormant';
}

export function isFollowUpOverdue(
  nextFollowUpDate: string,
  referenceDate: string = CRM_REFERENCE_DATE
): boolean {
  return computeDaysUntil(nextFollowUpDate, referenceDate) < 0;
}

/**
 * Lead scoring formula (0–100) combining:
 * - Deal size (up to 45 pts)
 * - Source quality (Referral 30, Website 22, LinkedIn 18, Instagram 12)
 * - Engagement (activity count + recency bonus, up to 25 pts)
 */
export function computeLeadScore(params: {
  dealValue: number;
  source: LeadSource;
  activityCount: number;
  daysSinceLastContact: number;
}): { score: number; tier: 'Hot' | 'Warm' | 'Cool' } {
  const dealPoints = Math.min(45, Math.round((Math.max(0, params.dealValue) / 10000) * 45));
  const sourcePoints = SOURCE_SCORE_WEIGHTS[params.source] ?? 12;
  const activityPoints = Math.min(15, Math.max(0, params.activityCount) * 5);
  const recencyPoints =
    params.daysSinceLastContact <= 7
      ? 10
      : params.daysSinceLastContact <= 14
      ? 6
      : params.daysSinceLastContact <= 30
      ? 2
      : 0;
  const score = Math.max(0, Math.min(100, dealPoints + sourcePoints + activityPoints + recencyPoints));
  const tier: 'Hot' | 'Warm' | 'Cool' =
    score >= 75 ? 'Hot' : score >= 45 ? 'Warm' : 'Cool';
  return { score, tier };
}

export function computeWeightedDealValue(deal: Pick<CrmDeal, 'value' | 'stage'>): number {
  return Math.round(deal.value * STAGE_PROBABILITIES[deal.stage]);
}

export interface EnrichedContact extends CrmContact {
  companyName: string;
  daysSinceLastContact: number;
  health: ClientHealth;
  isOverdue: boolean;
  leadScore: number;
  leadTier: 'Hot' | 'Warm' | 'Cool';
  openDealValue: number;
  activityCount: number;
}

export interface ChannelMetric {
  source: LeadSource;
  totalDeals: number;
  wonDeals: number;
  conversionRatePct: number;
  wonRevenue: number;
  weightedOpen: number;
}

export interface LossReasonMetric {
  reason: ReasonLost;
  count: number;
  lostValue: number;
}

export interface UpcomingReminder {
  contactId: string;
  contactName: string;
  companyName: string;
  type: 'Renewal' | 'Birthday';
  date: string;
  daysUntil: number;
}

export interface CrmTelemetry {
  openDealsCount: number;
  openPipelineValue: number;
  weightedForecastValue: number;
  wonDealsCount: number;
  wonRevenueValue: number;
  lostDealsCount: number;
  winRatePct: number;
  tasksDueTodayCount: number;
  overdueFollowUpsCount: number;
  newLeadsThisMonthCount: number;
  rewardsOwedCount: number;
  enrichedContacts: EnrichedContact[];
  channelMetrics: ChannelMetric[];
  lossReasons: LossReasonMetric[];
  stageFunnel: Array<{
    stage: DealStage;
    count: number;
    rawValue: number;
    weightedValue: number;
    probabilityPct: number;
  }>;
  upcomingReminders: UpcomingReminder[];
}

export function computeCrmTelemetry(
  companies: CrmCompany[],
  contacts: CrmContact[],
  deals: CrmDeal[],
  activities: CrmActivity[],
  tasks: CrmTask[],
  referrals: CrmReferral[],
  referenceDate: string = CRM_REFERENCE_DATE
): CrmTelemetry {
  const companyMap = new Map(companies.map((c) => [c.id, c]));

  const openDeals = deals.filter((d) => d.stage !== 'Won' && d.stage !== 'Lost');
  const wonDeals = deals.filter((d) => d.stage === 'Won');
  const lostDeals = deals.filter((d) => d.stage === 'Lost');

  const openPipelineValue = openDeals.reduce((sum, d) => sum + d.value, 0);
  const weightedForecastValue = openDeals.reduce(
    (sum, d) => sum + computeWeightedDealValue(d),
    0
  );
  const wonRevenueValue = wonDeals.reduce((sum, d) => sum + d.value, 0);
  const closedCount = wonDeals.length + lostDeals.length;
  const winRatePct =
    closedCount > 0 ? Math.round((wonDeals.length / closedCount) * 100) : 0;

  const tasksDueTodayCount = tasks.filter(
    (t) => !t.done && computeDaysUntil(t.dueDate, referenceDate) <= 0
  ).length;

  const enrichedContacts: EnrichedContact[] = contacts
    .map((ct) => {
      const contactActivities = activities.filter((a) => a.contactId === ct.id);
      const latestActivityDate = contactActivities.reduce((latest, act) => {
        return act.date > latest ? act.date : latest;
      }, ct.lastContactedDate);

      const daysSinceLastContact = computeDaysSince(latestActivityDate, referenceDate);
      const health = computeClientHealth(daysSinceLastContact);
      const isOverdue = isFollowUpOverdue(ct.nextFollowUpDate, referenceDate);

      const contactDeals = deals.filter((d) => d.contactId === ct.id);
      const openDealValue = contactDeals
        .filter((d) => d.stage !== 'Lost')
        .reduce((sum, d) => sum + d.value, 0);

      const { score, tier } = computeLeadScore({
        dealValue: openDealValue,
        source: ct.source,
        activityCount: contactActivities.length,
        daysSinceLastContact,
      });

      return {
        ...ct,
        lastContactedDate: latestActivityDate,
        companyName: companyMap.get(ct.companyId)?.name ?? 'Independent',
        daysSinceLastContact,
        health,
        isOverdue,
        leadScore: score,
        leadTier: tier,
        openDealValue,
        activityCount: contactActivities.length,
      };
    })
    .sort((a, b) => b.leadScore - a.leadScore);

  const overdueFollowUpsCount = enrichedContacts.filter((c) => c.isOverdue).length;

  const channelMetrics: ChannelMetric[] = LEAD_SOURCES.map((source) => {
    const channelDeals = deals.filter((d) => d.source === source);
    const channelWon = channelDeals.filter((d) => d.stage === 'Won');
    const channelOpen = channelDeals.filter(
      (d) => d.stage !== 'Won' && d.stage !== 'Lost'
    );
    const conversionRatePct =
      channelDeals.length > 0
        ? Math.round((channelWon.length / channelDeals.length) * 100)
        : 0;
    return {
      source,
      totalDeals: channelDeals.length,
      wonDeals: channelWon.length,
      conversionRatePct,
      wonRevenue: channelWon.reduce((s, d) => s + d.value, 0),
      weightedOpen: channelOpen.reduce((s, d) => s + computeWeightedDealValue(d), 0),
    };
  }).sort((a, b) => b.conversionRatePct - a.conversionRatePct || b.wonRevenue - a.wonRevenue);

  const lossReasonMap = new Map<ReasonLost, { count: number; lostValue: number }>();
  for (const deal of lostDeals) {
    const reason: ReasonLost = deal.reasonLost ?? 'Budget / Timing';
    const prev = lossReasonMap.get(reason) ?? { count: 0, lostValue: 0 };
    lossReasonMap.set(reason, {
      count: prev.count + 1,
      lostValue: prev.lostValue + deal.value,
    });
  }
  const lossReasons: LossReasonMetric[] = Array.from(lossReasonMap.entries())
    .map(([reason, stats]) => ({
      reason,
      count: stats.count,
      lostValue: stats.lostValue,
    }))
    .sort((a, b) => b.count - a.count || b.lostValue - a.lostValue);

  const stageFunnel = DEAL_STAGES.map((stage) => {
    const stageDeals = deals.filter((d) => d.stage === stage);
    return {
      stage,
      count: stageDeals.length,
      rawValue: stageDeals.reduce((s, d) => s + d.value, 0),
      weightedValue: stageDeals.reduce((s, d) => s + computeWeightedDealValue(d), 0),
      probabilityPct: Math.round(STAGE_PROBABILITIES[stage] * 100),
    };
  });

  const upcomingReminders: UpcomingReminder[] = contacts
    .filter((c) => Boolean(c.reminderType && c.reminderDate))
    .map((c) => ({
      contactId: c.id,
      contactName: c.name,
      companyName: companyMap.get(c.companyId)?.name ?? 'Independent',
      type: c.reminderType!,
      date: c.reminderDate!,
      daysUntil: computeDaysUntil(c.reminderDate!, referenceDate),
    }))
    .filter((r) => r.daysUntil >= 0)
    .sort((a, b) => a.daysUntil - b.daysUntil);

  const newLeadsThisMonthCount = deals.filter((d) => d.createdThisMonth).length;
  const rewardsOwedCount = referrals.filter(
    (r) => r.rewardStatus === 'Reward Owed'
  ).length;

  return {
    openDealsCount: openDeals.length,
    openPipelineValue,
    weightedForecastValue,
    wonDealsCount: wonDeals.length,
    wonRevenueValue,
    lostDealsCount: lostDeals.length,
    winRatePct,
    tasksDueTodayCount,
    overdueFollowUpsCount,
    newLeadsThisMonthCount,
    rewardsOwedCount,
    enrichedContacts,
    channelMetrics,
    lossReasons,
    stageFunnel,
    upcomingReminders,
  };
}
