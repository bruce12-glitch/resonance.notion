import { OsSystemSpec } from './osSpecTypes';

export type CreatorContentStage =
  | 'Idea'
  | 'Scripting'
  | 'Filming'
  | 'Editing'
  | 'Scheduled'
  | 'Published';

export interface CreatorContentItem {
  id: string;
  title: string;
  channel: 'YouTube' | 'Newsletter' | 'X / LinkedIn' | 'Podcast';
  stage: CreatorContentStage;
  publishDate: string;
  repurposedClips: number;
  sponsorTag?: string;
}

export type SponsorDealStage =
  | 'Pitch'
  | 'Negotiating'
  | 'Signed'
  | 'Delivered'
  | 'Paid';

export interface CreatorSponsorDeal {
  id: string;
  brand: string;
  deliverable: string;
  amount: number;
  stage: SponsorDealStage;
  dueDate: string;
  overdue?: boolean;
}

export interface CreatorProductLine {
  id: string;
  name: string;
  kind: 'Digital Product' | 'Cohort' | 'Affiliate';
  monthlyRevenue: number;
  customers: number;
  conversionRate: string;
}

export interface CreatorKpiSummary {
  activeDrafts: number;
  scheduledCount: number;
  signedSponsorTotal: number;
  paidSponsorTotal: number;
  overdueSponsorAmount: number;
  monthlyProductRevenue: number;
  totalBookedRevenue: number;
}

export const CONTENT_STAGE_ORDER: CreatorContentStage[] = [
  'Idea',
  'Scripting',
  'Filming',
  'Editing',
  'Scheduled',
  'Published',
];

export function advanceContentStage(stage: CreatorContentStage): CreatorContentStage {
  const idx = CONTENT_STAGE_ORDER.indexOf(stage);
  if (idx === -1 || idx === CONTENT_STAGE_ORDER.length - 1) return 'Idea';
  return CONTENT_STAGE_ORDER[idx + 1];
}

export function computeCreatorKpis(
  contentItems: CreatorContentItem[],
  sponsorDeals: CreatorSponsorDeal[],
  products: CreatorProductLine[]
): CreatorKpiSummary {
  const activeDrafts = contentItems.filter(
    (c) => c.stage === 'Scripting' || c.stage === 'Filming' || c.stage === 'Editing'
  ).length;

  const scheduledCount = contentItems.filter(
    (c) => c.stage === 'Scheduled'
  ).length;

  const signedSponsorTotal = sponsorDeals
    .filter((d) => d.stage === 'Signed' || d.stage === 'Delivered' || d.stage === 'Paid')
    .reduce((sum, d) => sum + d.amount, 0);

  const paidSponsorTotal = sponsorDeals
    .filter((d) => d.stage === 'Paid')
    .reduce((sum, d) => sum + d.amount, 0);

  const overdueSponsorAmount = sponsorDeals
    .filter((d) => d.overdue && d.stage !== 'Paid')
    .reduce((sum, d) => sum + d.amount, 0);

  const monthlyProductRevenue = products.reduce(
    (sum, p) => sum + p.monthlyRevenue,
    0
  );

  return {
    activeDrafts,
    scheduledCount,
    signedSponsorTotal,
    paidSponsorTotal,
    overdueSponsorAmount,
    monthlyProductRevenue,
    totalBookedRevenue: signedSponsorTotal + monthlyProductRevenue,
  };
}

export const INITIAL_CREATOR_CONTENT: CreatorContentItem[] = [
  {
    id: 'cc-1',
    title: 'How I Built a $14k/mo Solo Media Desk in Notion',
    channel: 'YouTube',
    stage: 'Editing',
    publishDate: 'Thu, Nov 26',
    repurposedClips: 6,
    sponsorTag: 'Linear',
  },
  {
    id: 'cc-2',
    title: 'Why 80% of Creator Newsletters Stall at 3,000 Readers',
    channel: 'Newsletter',
    stage: 'Scheduled',
    publishDate: 'Tue, Nov 24',
    repurposedClips: 4,
    sponsorTag: 'Readwise',
  },
  {
    id: 'cc-3',
    title: 'My 3-Step Sponsor Pricing Sheet (With Real Rates)',
    channel: 'X / LinkedIn',
    stage: 'Scripting',
    publishDate: 'Sat, Nov 28',
    repurposedClips: 3,
  },
  {
    id: 'cc-4',
    title: 'Behind the Numbers: Q4 Digital Product Launch Teardown',
    channel: 'YouTube',
    stage: 'Filming',
    publishDate: 'Thu, Dec 3',
    repurposedClips: 5,
    sponsorTag: 'Descript',
  },
  {
    id: 'cc-5',
    title: 'Stop Posting Daily: The Weekly Pillar Method',
    channel: 'Podcast',
    stage: 'Published',
    publishDate: 'Mon, Nov 16',
    repurposedClips: 7,
  },
];

export const INITIAL_CREATOR_SPONSORS: CreatorSponsorDeal[] = [
  {
    id: 'sp-1',
    brand: 'Linear',
    deliverable: '60s YouTube Mid-Roll + Pinned Link',
    amount: 3200,
    stage: 'Signed',
    dueDate: 'Nov 26',
  },
  {
    id: 'sp-2',
    brand: 'Readwise',
    deliverable: 'Dedicated Newsletter Top Slot',
    amount: 1850,
    stage: 'Delivered',
    dueDate: 'Nov 14',
    overdue: true,
  },
  {
    id: 'sp-3',
    brand: 'Descript',
    deliverable: 'YouTube Integration + 2 Shorts',
    amount: 2600,
    stage: 'Negotiating',
    dueDate: 'Dec 3',
  },
  {
    id: 'sp-4',
    brand: 'Cron / Notion Cal',
    deliverable: 'Newsletter + X Thread Bundle',
    amount: 2400,
    stage: 'Paid',
    dueDate: 'Nov 8',
  },
];

export const INITIAL_CREATOR_PRODUCTS: CreatorProductLine[] = [
  {
    id: 'pr-1',
    name: 'Video Script Vault & Hook Pack',
    kind: 'Digital Product',
    monthlyRevenue: 3180,
    customers: 106,
    conversionRate: '4.2%',
  },
  {
    id: 'pr-2',
    name: 'Creator Systems Live Cohort',
    kind: 'Cohort',
    monthlyRevenue: 4400,
    customers: 22,
    conversionRate: '6.8%',
  },
  {
    id: 'pr-3',
    name: 'Camera, Audio & Software Affiliates',
    kind: 'Affiliate',
    monthlyRevenue: 1140,
    customers: 38,
    conversionRate: '2.9%',
  },
];

export const CREATOR_OS_SPEC: OsSystemSpec = {
  slug: 'creator-os',
  name: 'Creator OS',
  eyebrow: 'Inside Creator OS · Studio Architecture',
  sectionHeadline: '1 Creator Hub, 10 Modules, 12 Linked Databases',
  sectionSubheadline:
    'Content pipeline, pillar-to-clip repurposing, sponsor CRM, digital product revenue, hook vault, and channel metrics in one Notion workspace.',
  overviewPillars: [
    {
      id: 'cr-hub-modules',
      label: 'Studio Hub + Modules',
      metric: '1 + 10',
      detail: 'Weekly publishing desk plus 10 focused creator modules.',
    },
    {
      id: 'cr-linked-dbs',
      label: 'Connected Databases',
      metric: '12 DBs',
      detail: 'Content, ideas, clips, sponsors, products & payouts.',
    },
    {
      id: 'cr-prebuilt-views',
      label: 'Ready Views',
      metric: '26+ Views',
      detail: 'Kanban boards, drop calendars & brand deal ledgers.',
    },
    {
      id: 'cr-ready-templates',
      label: 'Creator Templates',
      metric: '8 Templates',
      detail: 'YouTube scripts, sponsor briefs & launch checklists.',
    },
  ],
  moduleCategories: [
    'All',
    'Content & Publishing',
    'Sponsors & Revenue',
    'Audience & Growth',
    'System Backend',
  ],
  modules: [
    {
      id: 'creator-hub',
      number: '01',
      shortLabel: 'Creator Hub',
      title: 'Creator Studio Hub',
      category: 'Content & Publishing',
      summary:
        'Your Monday-to-Friday publishing desk uniting active shoots, overdue sponsor invoices, and monthly revenue.',
      whatItContains: [
        'Quick Capture Bar — Drop raw hooks, title angles, or sponsor leads in two seconds.',
        'This Week’s Drops — Filtered queue of scripts, edits, and scheduled posts due now.',
        'Revenue & Invoice Strip — Live rollup of signed brand deals and product sales.',
      ],
      includedViews: [
        {
          name: 'Active Production Board',
          layout: 'Board',
          description: 'See drafts moving from Idea to Published.',
        },
        {
          name: 'Weekly Drop Calendar',
          layout: 'Calendar',
          description: 'Every YouTube, newsletter, and social date.',
        },
        {
          name: 'Unpaid Sponsor Alerts',
          layout: 'List',
          description: 'Surface overdue brand payouts immediately.',
        },
      ],
      keyFormulasAndProperties: [
        'Days-to-publish countdown formula',
        'Overdue sponsor invoice flag',
      ],
      connectedDatabases: ['Content Pipeline', 'Sponsor Deals', 'Digital Products', 'Tasks'],
      includedSubTemplates: ['Weekly Studio Reset', 'Quick Hook Capture'],
    },
    {
      id: 'content-pipeline',
      number: '02',
      shortLabel: 'Content Pipeline',
      title: 'Multi-Channel Content Pipeline',
      category: 'Content & Publishing',
      summary:
        'Track every long-form video, newsletter issue, podcast episode, and thread from rough spark to live link.',
      whatItContains: [
        '6-Stage Production Kanban — Idea, Scripting, Filming, Editing, Scheduled, and Published.',
        'Title & Thumbnail A/B Box — Test three title variants and thumbnail sketches before filming.',
        'Linked Sponsor Slot — Attach paid brand reads directly to the episode brief.',
      ],
      includedViews: [
        {
          name: 'Production Stages Board',
          layout: 'Board',
          description: 'Drag items across scripting, filming, and edit.',
        },
        {
          name: 'Channel Filter Table',
          layout: 'Table',
          description: 'Isolate YouTube, Newsletter, X, or Podcast.',
        },
        {
          name: 'Master Drop Calendar',
          layout: 'Calendar',
          description: 'Spot open weeks before gaps happen.',
        },
      ],
      keyFormulasAndProperties: [
        'Stage readiness % checklist rollup',
        'Sponsor slot occupancy indicator',
      ],
      connectedDatabases: ['Content Pipeline', 'Repurposed Clips', 'Sponsor Deals'],
      includedSubTemplates: ['YouTube Pillar Script', 'Weekly Newsletter Issue'],
    },
    {
      id: 'repurposing-engine',
      number: '03',
      shortLabel: 'Repurposing',
      title: 'Pillar-to-Clip Repurposing Matrix',
      category: 'Content & Publishing',
      summary:
        'Turn one weekly flagship script into 6 to 10 linked Shorts, Reels, threads, and newsletter essays.',
      whatItContains: [
        'Parent-Child Content Relation — Every short clip points back to its flagship script.',
        'Format Checkboxes — Track Shorts, Reels, X Thread, LinkedIn Carousel, and Email cuts.',
        'Editor Handoff Links — Keep raw footage, frame notes, and final cuts in one row.',
      ],
      includedViews: [
        {
          name: 'By Flagship Pillar',
          layout: 'Table',
          description: 'Group child clips directly under each pillar.',
        },
        {
          name: 'Short-Form Queue',
          layout: 'Board',
          description: 'Track cut, captioned, and scheduled clips.',
        },
      ],
      keyFormulasAndProperties: [
        'Clips-per-pillar multiplier count',
        'Asset handoff status badge',
      ],
      connectedDatabases: ['Repurposed Clips', 'Content Pipeline', 'Collaborators'],
      includedSubTemplates: ['Clip Extraction Checklist'],
    },
    {
      id: 'sponsor-crm',
      number: '04',
      shortLabel: 'Sponsor CRM',
      title: 'Sponsor & Brand Deals CRM',
      category: 'Sponsors & Revenue',
      summary:
        'Manage inbound sponsor pitches, negotiated rates, usage rights, talking points, and net-30 invoices.',
      whatItContains: [
        '5-Stage Brand Pipeline — Pitch, Negotiating, Signed, Delivered, and Paid.',
        'Rate Card & CPM Calculator — Compare flat fees against average 30-day views.',
        'Net-30 Overdue Tracker — Highlights unpaid brand checks past due date.',
      ],
      includedViews: [
        {
          name: 'Sponsor Deals Board',
          layout: 'Board',
          description: 'Move brand partners from pitch to paid.',
        },
        {
          name: 'Invoice & Payout Ledger',
          layout: 'Table',
          description: 'Track invoice numbers, due dates, and received cash.',
        },
      ],
      keyFormulasAndProperties: [
        'Effective CPM rate formula',
        'Signed vs. collected cash rollup',
      ],
      connectedDatabases: ['Sponsor Deals', 'Content Pipeline', 'Brand Contacts'],
      includedSubTemplates: ['Sponsor Integration Brief', 'Rate Card Sheet'],
    },
    {
      id: 'products-affiliates',
      number: '05',
      shortLabel: 'Products & Revenue',
      title: 'Digital Products & Affiliate Hub',
      category: 'Sponsors & Revenue',
      summary:
        'Track your own templates, courses, cohorts, and recurring affiliate links alongside launch calendars.',
      whatItContains: [
        'Product Catalog & Pricing — Keep landing URLs, checkout links, and promo codes handy.',
        'Monthly Sales Rollup — Log gross sales, refunds, and conversion rates by product.',
        'Affiliate Link Vault — Copy tracked referral links and commission tiers fast.',
      ],
      includedViews: [
        {
          name: 'Active Revenue Streams',
          layout: 'Table',
          description: 'Compare product, cohort, and affiliate income.',
        },
        {
          name: 'Launch Campaign Timeline',
          layout: 'Timeline',
          description: 'Plan email sequences and promo windows.',
        },
      ],
      keyFormulasAndProperties: [
        'Monthly recurring vs. launch revenue split',
        'Average revenue per buyer formula',
      ],
      connectedDatabases: ['Digital Products', 'Revenue Ledger', 'Affiliate Links'],
      includedSubTemplates: ['Product Launch Runbook'],
    },
    {
      id: 'hook-idea-vault',
      number: '06',
      shortLabel: 'Idea & Hook Vault',
      title: 'Hook, Title & Swipe Vault',
      category: 'Audience & Growth',
      summary:
        'Never lose a sharp opening line, thumbnail concept, or reader question to scattered phone notes.',
      whatItContains: [
        'Opening Hook Swipe File — Tag hooks by Contrarian, Story, Case Study, or Teardown.',
        'Audience Pain Questions — Save real comments and replies to turn into next week’s video.',
        '1-Click Promote — Move a validated spark straight into the Content Pipeline.',
      ],
      includedViews: [
        {
          name: 'Hook Gallery',
          layout: 'Gallery',
          description: 'Browse proven titles and thumbnail references.',
        },
        {
          name: 'Top Reader Questions',
          layout: 'List',
          description: 'High-demand topics pulled from comments.',
        },
      ],
      keyFormulasAndProperties: [
        'Retention potential score (1–5)',
        'Idea-to-published conversion tracker',
      ],
      connectedDatabases: ['Idea & Hook Vault', 'Content Pipeline'],
      includedSubTemplates: ['Swipe File Entry'],
    },
    {
      id: 'channel-analytics',
      number: '07',
      shortLabel: 'Channel Scorecard',
      title: 'Channel Growth & Analytics Log',
      category: 'Audience & Growth',
      summary:
        'Log monthly subscribers, open rates, click-through rates, and top performers without getting trapped in real-time stats.',
      whatItContains: [
        'Monthly Channel Snapshot — Record YouTube subs, newsletter list size, and open rates.',
        'Post-Mortem Scorecard — Tag why a video outperformed or flopped so you repeat wins.',
        'Media Kit Auto-Stats — Pull fresh audience totals when pitching new sponsors.',
      ],
      includedViews: [
        {
          name: 'Monthly Growth Ledger',
          layout: 'Table',
          description: 'Track subscriber delta month over month.',
        },
        {
          name: 'Top 10 Winners',
          layout: 'Gallery',
          description: 'Study highest CTR and retention hits.',
        },
      ],
      keyFormulasAndProperties: [
        'Month-over-month subscriber growth %',
        'Sponsor media kit summary rollup',
      ],
      connectedDatabases: ['Channel Analytics', 'Content Pipeline'],
      includedSubTemplates: ['Monthly Metrics Review'],
    },
    {
      id: 'gear-assets',
      number: '08',
      shortLabel: 'Gear & Assets',
      title: 'Equipment, Software & Brand Kit',
      category: 'System Backend',
      summary:
        'Centralize camera settings, LUTs, B-roll folders, recurring creator SaaS tools, and media kit links.',
      whatItContains: [
        'Studio Gear & Settings — Lighting notes, mic gain presets, and serial numbers.',
        'Creator SaaS Subscriptions — Monitor monthly software overhead against revenue.',
        'Brand Kit & Bio Links — Headshots, hex codes, and press bios ready for podcasts.',
      ],
      includedViews: [
        {
          name: 'Software Spend Table',
          layout: 'Table',
          description: 'Annualized tool costs and renewal dates.',
        },
        {
          name: 'Brand Asset Cards',
          layout: 'Gallery',
          description: 'One-click links for guests and sponsors.',
        },
      ],
      keyFormulasAndProperties: [
        'Annualized tool cost formula',
        'Warranty & upgrade tracking tags',
      ],
      connectedDatabases: ['Gear & Subscriptions', 'Revenue Ledger'],
      includedSubTemplates: ['Shoot Setup Checklist'],
    },
    {
      id: 'collaborators',
      number: '09',
      shortLabel: 'Team & Guests',
      title: 'Editors, Designers & Podcast Guests',
      category: 'System Backend',
      summary:
        'Coordinate freelance editors, thumbnail designers, sponsor reps, and podcast guests in one directory.',
      whatItContains: [
        'Contractor Rates & Turnaround — Keep editor rates, time zones, and delivery SLAs visible.',
        'Guest Booking Pipeline — Track outreach, recording date, and episode promo assets.',
        'Linked Deliverables — See which open videos each contractor owns this week.',
      ],
      includedViews: [
        {
          name: 'Active Contractors',
          layout: 'Table',
          description: 'Rates, open assignments, and invoice status.',
        },
        {
          name: 'Guest Pipeline Board',
          layout: 'Board',
          description: 'Outreach, Booked, Recorded, and Published.',
        },
      ],
      keyFormulasAndProperties: [
        'Open assignments count per contractor',
        'Per-video production cost rollup',
      ],
      connectedDatabases: ['Collaborators', 'Content Pipeline', 'Repurposed Clips'],
      includedSubTemplates: ['Editor Brief Sheet'],
    },
    {
      id: 'weekly-cadence',
      number: '10',
      shortLabel: 'Weekly Cadence',
      title: 'Weekly Publish Ritual & Archive',
      category: 'System Backend',
      summary:
        'A 20-minute Friday studio reset to lock next week’s scripts, chase unpaid sponsors, and clear your inbox.',
      whatItContains: [
        'Friday Studio Reset — Clear captured hooks, lock next Tuesday’s shoot, review cash.',
        'Quarterly Audit Log — Prune low-ROI channels and raise sponsor rates on schedule.',
        'Evergreen Archive — Store retired series and past launch notes safely out of sight.',
      ],
      includedViews: [
        {
          name: 'Weekly Reset Log',
          layout: 'List',
          description: 'Repeatable Friday publishing checklist.',
        },
        {
          name: 'Quarterly Reviews',
          layout: 'Table',
          description: 'Compare revenue and hours across quarters.',
        },
      ],
      keyFormulasAndProperties: [
        'Weekly shipping streak counter',
        'Quarterly revenue per hour estimate',
      ],
      connectedDatabases: ['Tasks', 'Revenue Ledger', 'Channel Analytics'],
      includedSubTemplates: ['Friday Studio Reset'],
    },
  ],
  databaseCountLabel: '12 Connected Databases',
  databases: [
    { id: 'cr-db-1', name: 'Content Pipeline', category: 'Content & Publishing', purpose: 'Flagship videos, newsletters, podcasts & status.', keyProperties: ['Channel', 'Stage', 'Publish Date', 'Sponsor', 'Clips Count'], relations: ['Repurposed Clips', 'Sponsor Deals'], viewsIncluded: ['Production Board', 'Drop Calendar', 'Channel Table'] },
    { id: 'cr-db-2', name: 'Repurposed Clips', category: 'Content & Publishing', purpose: 'Shorts, Reels, carousels & threads tied to pillars.', keyProperties: ['Parent Pillar', 'Format', 'Editor', 'Status', 'Live URL'], relations: ['Content Pipeline', 'Collaborators'], viewsIncluded: ['By Pillar', 'Short-Form Queue'] },
    { id: 'cr-db-3', name: 'Idea & Hook Vault', category: 'Audience & Growth', purpose: 'Saved titles, hooks, thumbnail concepts & reader questions.', keyProperties: ['Hook Type', 'Retention Score', 'Topic', 'Promoted'], relations: ['Content Pipeline'], viewsIncluded: ['Hook Gallery', 'Reader Questions'] },
    { id: 'cr-db-4', name: 'Sponsor Deals', category: 'Sponsors & Revenue', purpose: 'Brand sponsorships from pitch to paid invoice.', keyProperties: ['Brand', 'Deliverable', 'Rate $', 'Stage', 'Due Date', 'Overdue'], relations: ['Content Pipeline', 'Brand Contacts', 'Revenue Ledger'], viewsIncluded: ['Deals Board', 'Overdue Invoices'] },
    { id: 'cr-db-5', name: 'Brand Contacts', category: 'Sponsors & Revenue', purpose: 'Marketing managers, agencies & past sponsor reps.', keyProperties: ['Company', 'Contact', 'Email', 'Last Pitch', 'Warmth'], relations: ['Sponsor Deals'], viewsIncluded: ['Sponsor Directory', 'Warm Re-Pitches'] },
    { id: 'cr-db-6', name: 'Digital Products', category: 'Sponsors & Revenue', purpose: 'Templates, courses, cohorts & launch promos.', keyProperties: ['Type', 'Price', 'Conversion %', 'Monthly Sales', 'URL'], relations: ['Revenue Ledger'], viewsIncluded: ['Product Catalog', 'Launch Timeline'] },
    { id: 'cr-db-7', name: 'Affiliate Links', category: 'Sponsors & Revenue', purpose: 'Partner referral links, codes & recurring payouts.', keyProperties: ['Partner', 'Ref URL', 'Commission %', 'Monthly Payout'], relations: ['Revenue Ledger'], viewsIncluded: ['Active Partners', 'Top Earners'] },
    { id: 'cr-db-8', name: 'Revenue Ledger', category: 'Sponsors & Revenue', purpose: 'Monthly income rollup across sponsors, products & affiliates.', keyProperties: ['Month', 'Source', 'Gross $', 'Fees', 'Net $', 'Paid'], relations: ['Sponsor Deals', 'Digital Products', 'Affiliate Links'], viewsIncluded: ['Monthly Revenue Table', 'By Stream'] },
    { id: 'cr-db-9', name: 'Channel Analytics', category: 'Audience & Growth', purpose: 'Monthly audience growth, CTR & open-rate snapshots.', keyProperties: ['Month', 'Platform', 'Subscribers', 'Avg Views', 'Open Rate'], relations: ['Content Pipeline'], viewsIncluded: ['Growth Ledger', 'Top 10 Winners'] },
    { id: 'cr-db-10', name: 'Collaborators', category: 'System Backend', purpose: 'Editors, designers & podcast guests.', keyProperties: ['Role', 'Rate', 'Turnaround', 'Active Items', 'Contact'], relations: ['Content Pipeline', 'Repurposed Clips'], viewsIncluded: ['Active Contractors', 'Guest Board'] },
    { id: 'cr-db-11', name: 'Gear & Subscriptions', category: 'System Backend', purpose: 'Camera presets, studio gear & monthly software spend.', keyProperties: ['Category', 'Monthly Cost', 'Renewal Date', 'Settings'], relations: ['Revenue Ledger'], viewsIncluded: ['Software Spend', 'Brand Kit Cards'] },
    { id: 'cr-db-12', name: 'Tasks', category: 'System Backend', purpose: 'Daily filming, editing, and sponsor follow-up actions.', keyProperties: ['Due Date', 'Priority', 'Linked Content', 'Done'], relations: ['Content Pipeline', 'Sponsor Deals'], viewsIncluded: ['Today Queue', 'This Week'] },
  ],
  readyTemplates: [
    { id: 'cr-t1', title: 'YouTube Pillar Script', triggerContext: 'Content Pipeline', contains: 'Hook (0–30s), promise, 3 story beats, B-roll cues, sponsor read & CTA.' },
    { id: 'cr-t2', title: 'Weekly Newsletter Issue', triggerContext: 'Content Pipeline', contains: 'Subject line variants, opening story, core takeaway, sponsor slot & PS link.' },
    { id: 'cr-t3', title: 'Sponsor Integration Brief', triggerContext: 'Sponsor Deals', contains: 'Key talking points, UTM link, approval deadline, ad-read script & invoice terms.' },
    { id: 'cr-t4', title: 'Clip Extraction Checklist', triggerContext: 'Repurposed Clips', contains: 'Timestamp cuts, caption style, hook text overlay & cross-post dates.' },
    { id: 'cr-t5', title: 'Product Launch Runbook', triggerContext: 'Digital Products', contains: 'Waitlist warm-up, 4-email launch arc, FAQ block & cart-close checklist.' },
    { id: 'cr-t6', title: 'Rate Card & Media Kit', triggerContext: 'Sponsor Deals', contains: 'Live audience stats, package tiers, bundle pricing & turnaround policy.' },
    { id: 'cr-t7', title: 'Monthly Metrics Review', triggerContext: 'Channel Analytics', contains: 'Top 3 winners, worst performer teardown, list growth & next month bet.' },
    { id: 'cr-t8', title: 'Friday Studio Reset', triggerContext: 'Weekly Cadence', contains: '20-minute checklist to triage hooks, confirm shoots & chase late invoices.' },
  ],
  weeklyRhythm: [
    { day: 'Monday · 15 min', focus: 'Lock Pillar', checklist: 'Pick one pillar script and confirm any linked sponsor talking points.' },
    { day: 'Tue–Wed · Deep Work', focus: 'Shoot & Split', checklist: 'Film or draft the flagship piece, then assign 4–6 child clips.' },
    { day: 'Thursday · Publish', focus: 'Ship & Verify', checklist: 'Run the publish checklist, verify UTM links, and log sponsor delivery.' },
    { day: 'Friday · 20 min', focus: 'Cash & Reset', checklist: 'Chase unpaid net-30 invoices, triage raw hooks, and log weekly metrics.' },
  ],
};
