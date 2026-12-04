export interface TemplateInsideItem {
  name: string;
  whatItDoes: string;
}

export interface TemplateHookProfile {
  cardHook: string;
  heroHeadline: string;
  heroLead: string;
  painPoint: string;
  payoff: string;
  setupTime: string;
  buyerSignal: string;
  insideItems: TemplateInsideItem[];
  samplePreviewRows: Array<{
    title: string;
    meta: string;
    status: string;
    done?: boolean;
  }>;
}

export interface ResolvedTemplateHookProfile extends TemplateHookProfile {
  quickWin: string;
}

export const TEMPLATE_HOOKS: Record<string, TemplateHookProfile> = {
  'task-tracker': {
    cardHook: 'A 40-item to-do list is procrastination wearing a productivity costume.',
    heroHeadline: 'Hide 37 fake priorities so you finish the 3 that actually pay.',
    heroLead:
      'Your brain chases cheap checkmarks first—that is why you answer trivia while real work sits untouched till 5 PM. Lock today to three non-negotiables and put the rest behind a curtain.',
    painPoint: 'Crossing off twelve easy errands and ending the day mad at yourself.',
    payoff: 'Today-only blinders plus a fast dump inbox so your real work stops hiding.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Works on Notion Free · Built to beat fake busyness',
    insideItems: [
      { name: 'Today Blinders View', whatItDoes: 'Shows only today’s top three commitments so the backlog stops baiting you.' },
      { name: '5-Second Brain Dump', whatItDoes: 'Park stray thoughts before they hijack your focus tab.' },
      { name: 'Impact vs. Noise Sort', whatItDoes: 'Separates work that moves money or skill from busywork disguised as urgency.' },
      { name: 'Auto-Clear Archive', whatItDoes: 'Sweeps finished items out of sight so tomorrow opens clean.' },
    ],
    samplePreviewRows: [
      { title: 'Send revised homepage copy to client', meta: 'P1 · Today', status: 'In Progress' },
      { title: 'Book dentist follow-up', meta: 'P2 · Today', status: 'Next Up' },
      { title: 'Sort 14 stray inbox notes', meta: 'Routine · 10 min', status: 'Done', done: true },
    ],
  },
  'dopamine-menu': {
    cardHook: 'Your thumb opens Instagram before your brain even knows you are tired.',
    heroHeadline: 'Outsmart your 4 PM slump before a "2-minute scroll" steals an hour.',
    heroLead:
      'Willpower is already dead by late afternoon. Pre-load real 3-to-60 minute resets by mood so your fried brain grabs an actual recharge instead of algorithmic junk.',
    painPoint: 'Promising "just two minutes" on your feed and snapping out of it 55 minutes later.',
    payoff: 'Mood-matched resets, craving swaps, and Pick Scores proving what actually lifts you.',
    setupTime: '2-min setup',
    buyerSignal: '10 Notion views · Mood log & Pick Scores included',
    insideItems: [
      { name: "Today's Plate & Reset Now", whatItDoes: 'Appetizer, Entrée, Side, and Dessert picks plus 3-to-10 minute emergency resets.' },
      { name: 'Top Picks Formula Table', whatItDoes: 'Ranks activities by Pick Score, Keeper verdicts, and real post-reset mood lift.' },
      { name: 'Mood Match Kanban', whatItDoes: 'Pull the exact reset for Anxious, Bored, Fried, Lonely, or Overstimulated states.' },
      { name: 'Craving Swaps Board', whatItDoes: 'Pre-decided detours for Doomscrolling, Binge Watching, and Impulse Ordering.' },
      { name: 'Weekly Mood Insights', whatItDoes: 'See 7-day orders, win rate, craving swaps, and 30-day spend in one look.' },
    ],
    samplePreviewRows: [
      { title: 'One song, eyes closed (3 min · Restores)', meta: 'Appetizer · Keeper', status: 'Pick Score 6' },
      { title: 'Cold shower + 10 pushups (5 min · Restores)', meta: 'Reset Now · Keeper', status: 'Pick Score 8' },
      { title: 'Gym session (60 min · Restores)', meta: 'Entrée · Avg Lift +3.00', status: 'Logged', done: true },
    ],
  },
  'travel-planner': {
    cardHook: 'Midnight visa panic is optional. So is forgetting your charger.',
    heroHeadline: 'Board the flight while everyone else digs through 19 emails at the gate.',
    heroLead:
      'Half of travel overspending happens at airports when missing plans force expensive fixes. Lock visas, packing percentages, daily routes, and live ₹ spend on one page before takeoff.',
    painPoint: 'Hunting booking codes in bad airport Wi-Fi while realizing you overspent by day three.',
    payoff: 'Readiness bars, live spend splits, day-by-day plans, and an offline-ready doc vault.',
    setupTime: '2-min setup',
    buyerSignal: 'Trips · Itinerary · Places · Packing · Vault · Wallet',
    insideItems: [
      { name: 'Control Tower & Trip Cards', whatItDoes: 'Watch trip countdowns, pack readiness, budget caps, and visa approvals together.' },
      { name: 'Wallet & Spend Charts', whatItDoes: 'Compare Travel, Stay, and Food costs alongside every payment method.' },
      { name: 'Monthly Trip Timeline', whatItDoes: 'Visual trip schedule with a live Today line and completion bars.' },
      { name: 'Packing & Document Vault', whatItDoes: 'Reusable bag checklists plus passports, visas, and tickets in one lockbox.' },
      { name: 'Day Plans & Saved Places', whatItDoes: 'Daily stops wired straight to your saved cafes, sights, and neighborhood pins.' },
    ],
    samplePreviewRows: [
      { title: 'Goa · November — North Goa (Today)', meta: 'Control Tower · Visa Approved', status: '58% Ready' },
      { title: 'Manali · March — Manali + Solang', meta: 'Control Tower · Visa To Do', status: 'Planning' },
      { title: 'Spend by Category (₹16,150 / ₹65,000)', meta: 'Wallet · On Track', status: 'Tracked', done: true },
    ],
  },
  'travel-dashboard': {
    cardHook: 'Stop planning a five-city trip across 24 browser tabs and three group chats.',
    heroHeadline: 'Land in a new city with every train, cafe, and currency cap already solved.',
    heroLead:
      'Split-second street decisions waste hours and burn cash when pins sit in Maps and budgets sit in Excel. Keep multi-city routes, FX limits, and saved spots one thumb-tap away.',
    painPoint: 'Standing on a strange corner scrolling five apps to remember the restaurant name.',
    payoff: 'Every train leg, neighborhood pin, packing preset, and foreign-currency spend unified.',
    setupTime: '3-min setup',
    buyerSignal: 'Reusable for every future trip · Works on Free',
    insideItems: [
      { name: 'Multi-Trip Directory', whatItDoes: 'Hold upcoming routes, future city ideas, and past itineraries together.' },
      { name: 'City Spots & Cafes', whatItDoes: 'Filter neighborhood food and sight pins the second you step off the train.' },
      { name: 'Expense & FX Ledger', whatItDoes: 'Track actual spend against planned caps across foreign currencies.' },
      { name: 'Transit & Doc Locker', whatItDoes: 'Store rail passes, visa rules, and emergency numbers offline-ready.' },
    ],
    samplePreviewRows: [
      { title: 'London → Paris Eurostar 09:31', meta: 'Transit · Seat 42', status: 'Confirmed', done: true },
      { title: 'Marais Coffee & Bookshop Loop', meta: 'Paris · 8 Pins', status: 'Saved' },
      { title: '10-Day Europe Budget ($2,480 / $3,000)', meta: 'FX Tracker · 82%', status: 'On Track' },
    ],
  },
  'project-tracker': {
    cardHook: 'Your client smells a late project two weeks before you admit it.',
    heroHeadline: 'Catch the leak before the client asks where the budget went.',
    heroLead:
      'Fixed-fee work dies by six "quick favors" nobody billed and one risk nobody opened for three weeks. Watch ₹ burn cross 80%, late tasks pile up, and margin bleed in real time.',
    painPoint: 'Saying "sure, tiny tweak" all month—then realizing you worked two weeks for free.',
    payoff: 'Live ₹ burn alarms at 80%, Gantt deadlines, 5×5 risk scores, and paid scope add-ons.',
    setupTime: '2-min setup',
    buyerSignal: '7 linked DBs · 16 Notion views · Works on Free',
    insideItems: [
      {
        name: 'Portfolio, RACI & 7-Day Reviews',
        whatItDoes: 'See status, client, tier, sprint phase, RACI owners, and reviews due within 7 days.',
      },
      {
        name: 'Gantt Timeline & Schedule',
        whatItDoes: 'Start-to-deadline bars with a live Today line, days left, and time burned.',
      },
      {
        name: 'Sprint Tasks, Milestones & Time',
        whatItDoes: 'Catch overdue tasks early, lock client sign-offs, and compare logged hours to cap.',
      },
      {
        name: 'Risks Register & 5×5 Heatmap',
        whatItDoes: 'Score likelihood × impact, attach fallbacks, and flag risks ignored for 14+ days.',
      },
      {
        name: 'Change Requests, Invoices & Retros',
        whatItDoes: 'Bill extra scope cleanly, track paid vs. late invoices, log CSAT, and store retros.',
      },
      {
        name: 'Budget Burn & Projected Margin',
        whatItDoes: 'Trigger an alarm past 80% spent and pit projected margin directly against target.',
      },
    ],
    samplePreviewRows: [
      { title: 'Checkout & UPI Upgrade · 84% burn (>80% alert)', meta: 'Tier 1 · ₹5,46,000 / ₹6,50,000', status: 'At risk' },
      { title: 'Signup & Trial Flow Fix · 61% burn · 4.9 CSAT', meta: 'QA & Sign-Off · Review in 4d', status: 'Active' },
      { title: 'Newsroom Archive Migration · +4% margin vs target', meta: 'Shipped · Invoice Paid', status: 'Shipped', done: true },
    ],
  },
  '12-week-year-planner': {
    cardHook: 'A 12-month deadline is a psychological trap—it gives you 9 months to stall.',
    heroHeadline: 'Compress your year into 90 days so procrastination runs out of room.',
    heroLead:
      'December always feels safely far away until October hits and nothing shipped. Cut the clock to 12 weeks and let every Friday scorecard expose whether you moved or hid.',
    painPoint: 'Writing bold January promises and pretending "there is still time" until fall.',
    payoff: 'Weekly tactic scorecards where hitting 85% makes the outcome almost automatic.',
    setupTime: '5-min setup',
    buyerSignal: 'Built around unforgiving Friday execution scores',
    insideItems: [
      { name: '12-Week Vision & Goals', whatItDoes: 'Force yourself down to one to three bets that actually earn this quarter.' },
      { name: 'Weekly Tactic Scorecard', whatItDoes: 'Grades your exact execution percentage every Friday—no hiding behind effort.' },
      { name: 'Lead vs. Lag Tracker', whatItDoes: 'Measures daily actions you control instead of praying for results.' },
      { name: 'Week 13 Reset Buffer', whatItDoes: 'Audit what shipped, cut what stalled, and reload the next 90-day sprint.' },
    ],
    samplePreviewRows: [
      { title: 'Week 07 Execution Score · 89%', meta: '8 / 9 tactics hit', status: 'On Track', done: true },
      { title: 'Publish 3 long-form essays (2/3 done)', meta: 'Goal 1 · Lead Tactic', status: 'In Progress' },
      { title: 'Complete 4 strength sessions (3/4 done)', meta: 'Goal 2 · Lead Tactic', status: 'In Progress' },
    ],
  },
  'savings-tracker': {
    cardHook: 'Unlabeled savings feel like free spending money the second a sale hits.',
    heroHeadline: 'Name every dollar so your future self stops getting robbed by impulse buys.',
    heroLead:
      'One giant savings pile invites mental accounting tricks—you borrow "just once" and never put it back. Split cash into named targets with visual bars you will refuse to break.',
    painPoint: 'Dipping into one vague savings lump because it feels painless in the moment.',
    payoff: 'Named sinking funds with live progress bars and exact monthly deposit math.',
    setupTime: '2-min setup',
    buyerSignal: 'Works on Notion Free forever',
    insideItems: [
      { name: 'Savings Buckets Grid', whatItDoes: 'Visual bars for Emergency, Travel, and Big Buys that protect each target.' },
      { name: 'Deposit Ledger', whatItDoes: 'Log transfers in ten seconds and watch every bucket climb live.' },
      { name: 'Monthly Target Math', whatItDoes: 'Tells you the exact monthly transfer required to beat your deadline.' },
      { name: 'Milestone Checkpoints', whatItDoes: 'Marks 25%, 50%, 75%, and 100% funded so saving beats spending.' },
    ],
    samplePreviewRows: [
      { title: '6-Month Emergency Reserve', meta: '$13,500 / $18,000 · 75%', status: 'On Track' },
      { title: 'Autumn Japan Trip Fund', meta: '$3,200 / $3,500 · 91%', status: 'Almost There' },
      { title: 'New Work Laptop Fund', meta: '$2,400 / $2,400 · 100%', status: 'Funded', done: true },
    ],
  },
  'payday-budget': {
    cardHook: 'Your bank balance on the 1st is an optical illusion. Rent hasn’t cleared yet.',
    heroHeadline: 'Stop feeling rich on payday and broke by the 14th.',
    heroLead:
      'Checking your account balance tricks you into spending money that already belongs to bills. Assign every dollar the hour your paycheck lands and see your real guilt-free leftover.',
    painPoint: 'Swiping freely during week one and sweating through week three when auto-pays hit.',
    payoff: 'A 5-minute payday split showing the exact cash you can spend without regret.',
    setupTime: '3-min setup',
    buyerSignal: 'Works for bi-weekly and monthly paydays',
    insideItems: [
      { name: 'Paycheck Allocation Sheet', whatItDoes: 'Splits every paycheck into Bills, Needs, Wants, and Savings on day one.' },
      { name: 'Bill Due-Date Checklist', whatItDoes: 'Check off rent, utilities, and auto-pays per pay cycle so zero bills ambush you.' },
      { name: 'Safe-to-Spend Counter', whatItDoes: 'Shows your real guilt-free spending number after obligations are locked.' },
      { name: 'Payday History Rollup', whatItDoes: 'Compare how much you kept across every paycheck this year.' },
    ],
    samplePreviewRows: [
      { title: 'Nov 15 Paycheck · $3,400 Allocated', meta: 'Savings 24% · Bills Paid', status: 'Balanced', done: true },
      { title: 'Rent & Internet Auto-Pay', meta: '$1,520 · Fixed', status: 'Cleared', done: true },
      { title: 'Remaining Safe-to-Spend', meta: '$410 left for 9 days', status: 'Healthy' },
    ],
  },
  'prompts-library': {
    cardHook: 'Rewriting a winning prompt from memory costs ten minutes and half the quality.',
    heroHeadline: 'Keep the prompts that actually printed gold—stop hunting old chat logs.',
    heroLead:
      'Your sharpest workflows are buried 40 threads deep under "New Chat." Tag proven prompts with swappable variables and copy them in three seconds flat.',
    painPoint: 'Scrolling dead chat threads trying to remember the exact wording that worked Tuesday.',
    payoff: 'Searchable prompt cards grouped by job, fill-in slots, and output score.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Works with any chat tool · Free forever',
    insideItems: [
      { name: 'Copy-Ready Prompt Cards', whatItDoes: 'Highlight swap slots like [Audience] and [Tone] so reuse takes seconds.' },
      { name: 'Role & Workflow Tags', whatItDoes: 'Filter Writing, Code Review, Strategy, or Study in one click.' },
      { name: 'Output Score Log', whatItDoes: 'Keep five-star winners at the top and kill prompts that waste tokens.' },
      { name: 'Multi-Step Sequences', whatItDoes: 'Store chained prompts for deep research, synthesis, and line editing.' },
    ],
    samplePreviewRows: [
      { title: 'Line-Editor (Cut Fluff & Clichés)', meta: 'Writing · 5★ Tested', status: 'Favorite', done: true },
      { title: 'PR Security & Edge-Case Auditor', meta: 'Coding · 5★ Tested', status: 'Favorite', done: true },
      { title: 'Customer Interview Synthesis Matrix', meta: 'Research · v2', status: 'Active' },
    ],
  },
  'knowledge-base': {
    cardHook: 'Saving 300 bookmarks feels smart until you google the exact same answer twice.',
    heroHeadline: 'Turn hoarding links into a weapon you actually open mid-project.',
    heroLead:
      'Bookmarking triggers the reward of learning without the retention. Strip clips down to one sharp idea per card and tie them to active projects so answers show up on cue.',
    painPoint: 'Hundreds of saved threads and screenshots collecting dust the moment you need them.',
    payoff: 'A topic-indexed library where saved insights resurface inside real work.',
    setupTime: '2-min setup',
    buyerSignal: 'Replaces graveyard bookmark folders',
    insideItems: [
      { name: 'Topic & Resource Index', whatItDoes: 'Group insights by subject instead of burying them under old timestamps.' },
      { name: 'Reading & Clipping Inbox', whatItDoes: 'Drop links fast and promote only what earns permanent shelf space.' },
      { name: 'Evergreen Idea Cards', whatItDoes: 'One concrete framework per card ready to drop straight into deliverables.' },
      { name: 'Pinned Playbooks', whatItDoes: 'Keep high-leverage checklists and SOPs anchored at the top.' },
    ],
    samplePreviewRows: [
      { title: 'Pricing Anchor & Tiering Playbook', meta: 'Strategy · Evergreen', status: 'Pinned', done: true },
      { title: 'PostgreSQL Indexing Cheatsheet', meta: 'Engineering · Reference', status: 'Evergreen' },
      { title: 'Landing Page Teardown Notes (12 examples)', meta: 'Design · To Distill', status: 'Inbox' },
    ],
  },
  'second-brain': {
    cardHook: 'Your brain wakes you at 2 AM because it does not trust your notes.',
    heroHeadline: 'Stop renting headspace to 50 half-finished promises.',
    heroLead:
      'Open loops drain more mental fuel than real work—that is the Zeigarnik effect chewing on you all day. Dump everything in five seconds into a PARA workspace your mind finally trusts.',
    painPoint: 'Tasks in one app, notes in another, files in Drive, and a constant itch you forgot something.',
    payoff: 'One 5-second capture inbox wired straight to active projects, notes, and a 10-minute Sunday sweep.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Most popular workspace · Half off ($39 vs $79)',
    insideItems: [
      { name: 'Unified 5-Second Inbox', whatItDoes: 'Unload tasks, sparks, and links from phone or desktop before they vanish.' },
      { name: 'Projects & Tasks System', whatItDoes: 'Today view paired with project progress bars wired directly to goals.' },
      { name: 'Full PARA Architecture', whatItDoes: 'Projects, Areas, Resources, and Archive connected with zero folder mazes.' },
      { name: '10-Minute Sunday Sweep', whatItDoes: 'A short weekly reset that kills loose ends before Monday hits.' },
      { name: 'Notes & Book Vault', whatItDoes: 'Keep highlights and frameworks one search away from active work.' },
      { name: 'Goals & Milestone Tracker', whatItDoes: 'Tie daily actions straight to outcomes you will care about in December.' },
    ],
    samplePreviewRows: [
      { title: 'Q4 Product Launch Plan', meta: 'Project · 8 / 10 tasks', status: 'Active' },
      { title: 'Sunday Weekly Reset (Inbox Zero)', meta: 'Routine · 10 min', status: 'Ready' },
      { title: 'Design Systems & Copy Vault', meta: 'Area · 24 evergreen notes', status: 'Synced', done: true },
    ],
  },
  'habit-tracker': {
    cardHook: 'Missing once is life. Missing twice is the start of a brand-new bad habit.',
    heroHeadline: 'Put your streak in plain sight—humans hate breaking a visible chain.',
    heroLead:
      'Hidden habits vanish the first busy week. One morning tap on phone or desktop turns daily discipline into a visual chain your brain refuses to snap.',
    painPoint: 'Skipping two hectic days and forgetting the ritual existed until next month.',
    payoff: 'One-tap daily checkboxes with automatic 7-day consistency scores.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Includes a 1-tap phone check-in view',
    insideItems: [
      { name: 'Daily Check-In Grid', whatItDoes: 'One tap per habit—zero popups, streak guilt-trips, or cartoon owls.' },
      { name: 'Weekly % Score Formula', whatItDoes: 'Shows your real consistency percentage across every seven-day stretch.' },
      { name: 'Drop-Off Pattern Log', whatItDoes: 'Exposes which weekday breaks your streak so you fix the real bottleneck.' },
      { name: 'Mobile Quick-Button', whatItDoes: 'Spawns today’s check-in card with a single tap every morning.' },
    ],
    samplePreviewRows: [
      { title: 'Morning 20m Walk + Sunlight', meta: '6 / 7 days · 86%', status: 'Streak 14d', done: true },
      { title: 'Read 20 Pages Before Bed', meta: '7 / 7 days · 100%', status: 'Streak 21d', done: true },
      { title: 'No Phone First 45 Minutes', meta: '5 / 7 days · 71%', status: 'Active' },
    ],
  },
  'wheel-of-life-template': {
    cardHook: 'Winning at work while sleep and friendships hit 3/10 is not winning.',
    heroHeadline: 'Expose which part of your life is paying the bill for your ambition.',
    heroLead:
      'Tunnel vision feels productive until your health or closest relationships snap without warning. Score eight core areas in five minutes and pick one 30-day fix for your weakest link.',
    painPoint: 'Crushing career targets for six months while energy, health, and fun collapse unnoticed.',
    payoff: 'A 5-minute monthly scorecard that turns your lowest rating into one concrete repair.',
    setupTime: '2-min setup',
    buyerSignal: 'Built for monthly and quarterly resets',
    insideItems: [
      { name: '8-Area Life Audit', whatItDoes: 'Rate Health, Career, Money, Love, Friends, Growth, Fun, and Home.' },
      { name: 'Quarter-over-Quarter Log', whatItDoes: 'Compare past scores so you cannot lie to yourself about progress.' },
      { name: 'Lowest-Score Fix Prompt', whatItDoes: 'Converts your worst rating into one realistic 30-day promise.' },
      { name: 'Monthly Reality Check', whatItDoes: 'Three sharp closing prompts to course-correct before burnout hits.' },
    ],
    samplePreviewRows: [
      { title: 'Career & Craft · 8.5 / 10', meta: 'Up +1.0 vs Q3', status: 'Strong', done: true },
      { title: 'Health & Energy · 7.5 / 10', meta: '4x training weekly', status: 'Healthy', done: true },
      { title: 'Rest & Play · 5.0 / 10', meta: 'Priority fix: book 1 weekend off', status: 'Focus Next' },
    ],
  },
  'habit-journal': {
    cardHook: 'Checkboxes show what you did. Energy scores expose what actually drained you.',
    heroHeadline: 'Find out why Tuesday feels unstoppable and Thursday feels like mud.',
    heroLead:
      'Blindly checking habits never tells you which ones are secretly sabotaging your mood. Pair daily checkboxes with a 1–5 energy rating and three evening lines to decode your own wiring.',
    painPoint: 'Going through motions every day without knowing what actually fuels peak focus.',
    payoff: 'Daily habits plus a 3-line debrief that reveals your real energy triggers.',
    setupTime: '2-min setup',
    buyerSignal: 'Takes under three minutes before bed',
    insideItems: [
      { name: 'Habit + Energy Entry', whatItDoes: 'Pair core rituals beside a blunt 1–5 energy rating every day.' },
      { name: '3-Line Evening Debrief', whatItDoes: 'Capture one win, one drag, and tomorrow’s single non-negotiable.' },
      { name: 'Monthly Pattern Gallery', whatItDoes: 'Spot your best weeks fast and clone what actually drove them.' },
      { name: '1-Click New Day Button', whatItDoes: 'Opens a clean daily card every morning with zero formatting work.' },
    ],
    samplePreviewRows: [
      { title: 'Nov 21 · Deep focus morning, 5/5 energy', meta: 'Habits 6/6 · 8h sleep', status: 'Logged', done: true },
      { title: 'Nov 20 · Late espresso wrecked sleep score', meta: 'Habits 4/6 · 6.5h sleep', status: 'Insight' },
      { title: 'Pattern Found: 8h sleep = 2x output', meta: 'Monthly Review', status: 'Pinned', done: true },
    ],
  },
  'symptom-tracker': {
    cardHook: 'Walk into a 15-minute doctor visit with receipts, not vague guesses.',
    heroHeadline: 'Stop blanking out the second the doctor asks "when did this start?"',
    heroLead:
      'Memory rewrites pain after 48 hours, which is why half of short appointments end in shrugs. Log flare-ups, food, sleep, and relief in 20 seconds so the evidence speaks for you.',
    painPoint: 'Trying to reconstruct three weeks of symptoms from memory inside a rushed clinic room.',
    payoff: 'A private timeline linking triggers to severity with a clean 30-day doctor summary.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Stays 100% private in your own Notion',
    insideItems: [
      { name: '20-Second Flare Log', whatItDoes: 'Capture date, severity (1–5), duration, and likely triggers immediately.' },
      { name: 'Trigger & Meal Tags', whatItDoes: 'Expose repeat links across sleep loss, stress spikes, meds, or food.' },
      { name: 'Medication & Relief Log', whatItDoes: 'Remember what actually brought relief and how fast it kicked in.' },
      { name: 'Doctor Visit Summary', whatItDoes: 'A crisp 30-day printout ready to hand over or show on your phone.' },
    ],
    samplePreviewRows: [
      { title: 'Tension Headache · Severity 2/5', meta: 'Trigger: 6h sleep + screen', status: 'Resolved', done: true },
      { title: 'Afternoon Energy Crash · Severity 3/5', meta: 'Trigger: Skipped lunch', status: 'Noted' },
      { title: '30-Day Doctor Summary View', meta: '4 entries · Ready to export', status: 'Updated', done: true },
    ],
  },
  'freelance-os': {
    cardHook: 'One 30-day overdue invoice is an interest-free loan you never approved.',
    heroHeadline: 'See which client actually pays well—and who is draining your week.',
    heroLead:
      'Feeling slammed does not mean you are profitable. Put aging invoices, effective hourly rates, retainers, contracts, and client sprints on one desk so bad-margin accounts cannot hide.',
    painPoint: 'Chasing three client deadlines while a 20-day late invoice sits forgotten in Gmail.',
    payoff: '11 studio views and 18 linked databases putting unpaid cash and true hourly profit first.',
    setupTime: '60-sec duplicate',
    buyerSignal: '18 linked databases · Works on Notion Free',
    insideItems: [
      { name: 'Main Studio Desk', whatItDoes: 'Puts unpaid invoices, overdue aging, and today’s client nudges right on top.' },
      { name: 'Clients & Pipeline CRM', whatItDoes: 'Track warm inquiries, sent proposals, retainers, and decision-makers.' },
      { name: '3-Mode Project Boards', whatItDoes: 'Scale cleanly across Simple, Complete, and Advanced sprint views.' },
      { name: 'Invoices & Overdue Aging', whatItDoes: 'Flags late payers automatically beside monthly net profit totals.' },
      { name: 'Time & Effective Rate Log', whatItDoes: 'Log 15-minute blocks to expose what each client really pays per hour.' },
      { name: 'Contracts, Ideas & Goals', whatItDoes: 'Watch MSA/SOW renewals, ICE-scored offers, and annual revenue targets.' },
    ],
    samplePreviewRows: [
      { title: 'PaySettle · Sprint 4 Invoice (₹70,800)', meta: 'Due Today · Auto-aging', status: 'Action' },
      { title: 'Kirana Cloud · Portal Redesign Handoff', meta: 'Retainer · 85% complete', status: 'Active' },
      { title: 'Effective Studio Rate · ₹3,850/hr', meta: '28.5 billable hrs logged', status: 'Healthy', done: true },
    ],
  },
  'book-tracker': {
    cardHook: 'If you cannot quote one idea from the book you loved, did you keep it?',
    heroHeadline: 'Stop forgetting 95% of every great book two weeks after closing it.',
    heroLead:
      'Reading feels productive until a friend asks what stood out and your mind goes completely blank. Lock active reads, ratings, and three sharp takeaways per book onto one shelf.',
    painPoint: 'Finishing twenty books a year and blanking out on every single one in conversation.',
    payoff: 'A visual shelf binding favorite quotes and three takeaways directly to each title.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Free forever · Instant Notion duplicate',
    insideItems: [
      { name: 'Currently Reading Shelf', whatItDoes: 'Track active page progress without cluttering your screen.' },
      { name: 'Clean TBR Queue', whatItDoes: 'Catch book recommendations before you forget who vouched for them.' },
      { name: 'Ratings & 3-Takeaway Log', whatItDoes: 'Force three memorable takeaways per finished title so ideas actually stick.' },
      { name: 'Yearly Reading Counter', whatItDoes: 'Watch your completed list stack up across all twelve months.' },
    ],
    samplePreviewRows: [
      { title: 'Deep Work · Cal Newport', meta: 'Finished · 5★ · 4 takeaways', status: 'Finished', done: true },
      { title: 'The Creative Act · Rick Rubin', meta: 'Page 142 / 406 · 35%', status: 'Reading' },
      { title: 'A Wizard of Earthsea · Ursula Le Guin', meta: 'Fantasy · Owned', status: 'Up Next' },
    ],
  },
  'okrs-tracker': {
    cardHook: 'Slide-deck goals die by week three. Live scorecards force Monday accountability.',
    heroHeadline: 'Stop writing quarterly goals nobody checks until the quarter is over.',
    heroLead:
      'Vague ambitions feel inspiring in kickoff meetings and evaporate by February. Wire 3 to 5 quarterly Objectives straight to weekly Key Results so slipping targets scream early.',
    painPoint: 'Opening last quarter’s slide deck in March and realizing half the numbers never moved.',
    payoff: 'Live Objective percentages calculated directly from weekly Key Result check-ins.',
    setupTime: '3-min setup',
    buyerSignal: 'Built for founders and lean teams',
    insideItems: [
      { name: 'Quarterly OKR Scorecard', whatItDoes: 'Rolls weekly Key Result check-ins straight into Objective health.' },
      { name: 'At-Risk Warning View', whatItDoes: 'Surfaces red targets early while you can still rescue the quarter.' },
      { name: 'Linked Projects View', whatItDoes: 'Exposes busywork projects that do not serve any real quarterly goal.' },
      { name: 'End-of-Quarter Grading', whatItDoes: 'Blunt 0.0–1.0 scoring review to separate excuses from real wins.' },
    ],
    samplePreviewRows: [
      { title: 'O1: Grow Recurring Revenue to $30k/mo', meta: '3 KRs · 74% avg', status: 'On Track' },
      { title: 'KR: Publish 12 Case Studies (8 / 12)', meta: '67% · Owner: Rohan', status: 'In Progress' },
      { title: 'KR: Cut Onboarding Time Under 48h', meta: '100% · Shipped', status: 'Achieved', done: true },
    ],
  },
  'gtd-dashboard': {
    cardHook: 'Your mind keeps nagging you because it knows your sticky notes are a lie.',
    heroHeadline: 'Run real GTD—dump every promise, sort by @Context, track Waiting-For.',
    heroLead:
      'Anxiety spikes whenever delegated asks and half-decided tasks float uncaptured. Run David Allen’s true inbox, context-filtered Next Actions, and Waiting-For views so nothing slips.',
    painPoint: 'Remembering at 11 PM that nobody ever replied to the client email you sent last week.',
    payoff: 'Instant inbox dump, @Context action filters, and an ironclad Waiting-For tracker.',
    setupTime: '3-min setup',
    buyerSignal: 'True David Allen GTD · 8 linked databases',
    insideItems: [
      { name: 'Fast Capture Inbox', whatItDoes: 'Unload every open promise in seconds and clarify once a day.' },
      { name: 'Context Next-Action Views', whatItDoes: 'Slice tasks by @DeepWork, @Calls, @Quick5Min, or @Errands.' },
      { name: 'Waiting-For Tracker', whatItDoes: 'Hold every delegated deliverable and overdue reply in plain sight.' },
      { name: 'Someday / Maybe Vault', whatItDoes: 'Park tempting future ideas before they wreck this week’s focus.' },
      { name: 'Friday Weekly Review', whatItDoes: 'Step-by-step reset that restores total trust in your lists.' },
    ],
    samplePreviewRows: [
      { title: 'Draft Q4 proposal outline', meta: '@DeepWork · 45 min', status: 'Next Action' },
      { title: 'Waiting on signed SOW from Neha', meta: 'Waiting For · 4 days', status: 'Follow Up' },
      { title: 'Inbox Clarified · 0 items left', meta: 'Daily Capture', status: 'Clear', done: true },
    ],
  },
  'grocery-list': {
    cardHook: 'Backtracking across six aisles is why quick store runs take 45 minutes.',
    heroHeadline: 'Finish the supermarket in one straight pass without forgetting olive oil.',
    heroLead:
      'Randomly ordered lists force you to zig-zag from dairy back to produce and still walk out missing dinner’s main ingredient. Tap weekly staples onto an aisle-sorted phone list.',
    painPoint: 'Unpacking groceries at home and realizing you forgot the one thing you drove there for.',
    payoff: 'Aisle-grouped mobile shopping with 1-tap weekly staple restock.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Built for one-handed phone use in the store',
    insideItems: [
      { name: 'Aisle-Sorted Shopping View', whatItDoes: 'Groups Produce, Protein, Dairy, Pantry, and Home in store order.' },
      { name: '1-Tap Staple Restock', whatItDoes: 'Reload weekly regulars in seconds without retyping every Sunday.' },
      { name: 'Pantry Low-Stock Toggle', whatItDoes: 'Tap "Running Low" once and it jumps straight onto your next run.' },
      { name: 'Quick Basket Estimate', whatItDoes: 'Spot total spend before the checkout belt shocks you.' },
    ],
    samplePreviewRows: [
      { title: 'Avocados, Baby Spinach, Lemons', meta: 'Produce · 3 items', status: 'In Cart', done: true },
      { title: 'Greek Yogurt & Oat Milk', meta: 'Dairy · 2 items', status: 'To Grab' },
      { title: 'Extra Virgin Olive Oil', meta: 'Pantry · Running Low', status: 'To Grab' },
    ],
  },
  'all-in-one-meal-planner': {
    cardHook: 'You don’t order $45 takeout because you love it. You order because it’s 6:30 PM.',
    heroHeadline: 'Kill the 6 PM "what are we eating?" tax for good.',
    heroLead:
      'Decision fatigue at dinner turns an empty counter into $300/mo of soggy delivery apps. Pick seven real recipes in five minutes and let the grocery checklist build itself.',
    painPoint: 'Throwing out wilted greens on Friday while ordering delivery three nights in a row.',
    payoff: 'A weekly meal board wired directly to your recipes and auto-built grocery list.',
    setupTime: '3-min setup',
    buyerSignal: 'Pays for itself the first delivery night you skip',
    insideItems: [
      { name: 'Weekly Meal Calendar', whatItDoes: 'Slot breakfast, lunch, and dinner across Monday through Sunday in minutes.' },
      { name: 'Personal Recipe Vault', whatItDoes: 'Filter 15-minute dinners, high-protein staples, or batch cooks fast.' },
      { name: 'Linked Grocery Generator', whatItDoes: 'Pulls ingredients straight from the meals you picked for the week.' },
      { name: 'Sunday 45-Min Prep List', whatItDoes: 'Front-load chopping and marinating so weeknights take ten minutes.' },
    ],
    samplePreviewRows: [
      { title: 'Mon Dinner · Lemon Herb Salmon & Quinoa', meta: '20 min · 42g protein', status: 'Prepped', done: true },
      { title: 'Tue Lunch · High-Protein Chickpea Bowl', meta: '10 min · Batch cook', status: 'Planned' },
      { title: 'Sunday Grocery List · 14 ingredients', meta: 'Auto-linked to week', status: 'Ready' },
    ],
  },
  'expense-tracker': {
    cardHook: 'Big buys don’t wreck your month. Forgotten $14 card taps do.',
    heroHeadline: 'Expose where $600 disappears every month before your statement lands.',
    heroLead:
      'Small card taps bypass your brain’s pain-of-paying alarm. Log purchases from your phone in ten seconds and watch sneaky daily leaks add up in real time.',
    painPoint: 'Staring at your monthly card bill swearing you "barely bought anything" all month.',
    payoff: 'Instant category totals from one 10-second mobile capture button.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Zero spreadsheet formulas to babysit',
    insideItems: [
      { name: '10-Second Phone Log', whatItDoes: 'Drop amount, category, and date right at the counter before you forget.' },
      { name: 'Monthly Category Totals', whatItDoes: 'Rolls Dining, Groceries, Transport, and Shopping automatically.' },
      { name: 'Month-over-Month Diff', whatItDoes: 'Catch lifestyle creep early before it becomes your new baseline.' },
      { name: 'Tax-Deductible Flag', whatItDoes: 'Tag work receipts all year so tax season takes five minutes.' },
    ],
    samplePreviewRows: [
      { title: 'Weekly Produce & Staples', meta: 'Groceries · $94.20', status: 'Logged', done: true },
      { title: 'Coffee & Bakery Catch-Up', meta: 'Dining · $16.50', status: 'Logged', done: true },
      { title: 'November Total · $1,420 across 6 buckets', meta: '12% below Oct', status: 'On Track' },
    ],
  },
  'budget-tracker': {
    cardHook: 'Your card balance lies. Your remaining category cap tells the truth.',
    heroHeadline: 'Know if you are stealing from next week before you tap your card.',
    heroLead:
      'Guilt-free spending comes from hard walls, not willpower. Set monthly category limits once and watch your remaining allowance shrink live before overspending happens.',
    painPoint: 'Realizing you blew your dining cap two weeks ago when the credit bill arrives.',
    payoff: 'Live remaining-cash bars per category with 85% danger warnings.',
    setupTime: '3-min setup',
    buyerSignal: 'Includes a ready 50/30/20 starter split',
    insideItems: [
      { name: 'Category Cap Bars', whatItDoes: 'See exact cash left in Dining, Fun, Travel, and Bills before buying.' },
      { name: 'Income vs. Spend Rollup', whatItDoes: 'Shows monthly net leftover and true savings percentage automatically.' },
      { name: '85% Over-Budget Alarm', whatItDoes: 'Flags hot categories early while you can still pull back.' },
      { name: '12-Month Trend Ledger', whatItDoes: 'Track financial surplus month by month across the entire year.' },
    ],
    samplePreviewRows: [
      { title: 'Dining Out · $210 / $350 (60%)', meta: '$140 remaining', status: 'Healthy' },
      { title: 'Groceries · $390 / $450 (87%)', meta: '$60 remaining', status: 'Watch' },
      { title: 'Monthly Savings Rate · 31%', meta: '$1,480 saved so far', status: 'On Target', done: true },
    ],
  },
  'crm-template': {
    cardHook: 'They did not say no. You just forgot to follow up on Thursday.',
    heroHeadline: 'Stop losing warm money to your own short memory.',
    heroLead:
      'A hot prospect cools off in 72 hours while you are buried delivering old work. Rank who is closest to signing, flag overdue nudges, and trust probability-weighted revenue—not wishful pipeline math.',
    painPoint: 'Assuming a lead is "still thinking about it" three weeks after they hired someone faster.',
    payoff: 'Weighted revenue forecasts, 0–100 lead scores, overdue alerts, and copy-paste follow-ups.',
    setupTime: '2-min setup',
    buyerSignal: '10 linked DBs · Replaces $50/mo CRM subscriptions',
    insideItems: [
      {
        name: 'Dashboard & Overdue Alarms',
        whatItDoes: 'Open deals, pipeline totals, tasks due today, late follow-ups, and renewals.',
      },
      {
        name: 'Deals Kanban & Weighted Forecast',
        whatItDoes: '6-stage board from Lead to Won/Lost multiplied by real stage close odds.',
      },
      {
        name: 'Contacts, Accounts & Lead Score',
        whatItDoes: 'Linked companies, 0–100 Lead Score, client health status, and referral rewards.',
      },
      {
        name: 'Activity Log & Meeting Notes',
        whatItDoes: 'Calls, emails, and meeting notes whose action items fire straight into Tasks.',
      },
      {
        name: 'Message Scripts & Invoices Link',
        whatItDoes: 'Proven outreach, follow-up, and proposal scripts wired to contracts and billing.',
      },
      {
        name: 'Monthly Review & Win/Loss Audit',
        whatItDoes: 'Compare channel close rates, won cash, and exact reasons deals died.',
      },
    ],
    samplePreviewRows: [
      { title: 'Chai Craft Co. · Design Ops Retainer ($9,600 · 75%)', meta: 'Negotiation · Weighted $7,200', status: 'Score 92' },
      { title: 'LedgerBox · Signup & Docs Audit ($6,400 · 50%)', meta: 'Proposal · Weighted $3,200', status: 'Follow Up' },
      { title: 'Deccan Wire · Newsroom Hub ($7,500)', meta: 'Referral · Invoice Paid', status: 'Won', done: true },
    ],
  },
  'goal-tracker': {
    cardHook: 'A goal without a monthly checkpoint is just a daydream with a deadline.',
    heroHeadline: 'Turn vague yearly wishes into checkpoints you can hit this month.',
    heroLead:
      'Oversized ambitions trigger freeze mode on a random Wednesday afternoon. Slice each big bet into four concrete milestones so progress becomes undeniable.',
    painPoint: 'Writing bold resolutions in a notebook and never opening that page after February.',
    payoff: 'Milestone progress bars filtered down to what actually demands action this quarter.',
    setupTime: '2-min setup',
    buyerSignal: 'Includes quarterly reality-check prompts',
    insideItems: [
      { name: 'Goal Progress Cards', whatItDoes: 'Visual bars grouped by career, health, money, and craft.' },
      { name: 'Milestone Slicer', whatItDoes: 'Breaks intimidating yearly bets into concrete monthly finish lines.' },
      { name: 'This-Quarter Blinders', whatItDoes: 'Hides later-year goals so you stop spreading focus thin.' },
      { name: 'Monthly Audit Log', whatItDoes: 'Call out blockers early and adjust deadlines before quitting.' },
    ],
    samplePreviewRows: [
      { title: 'Run Half-Marathon Under 1h 50m', meta: 'Health · 3 / 4 milestones (75%)', status: 'On Track' },
      { title: 'Save $15,000 Investment Reserve', meta: 'Finance · 80% complete', status: 'On Track' },
      { title: 'Ship First Paid Digital Product', meta: 'Career · 100% complete', status: 'Achieved', done: true },
    ],
  },
  'content-calendar': {
    cardHook: 'Ghosting your audience for three weeks starts with one blinking blank screen.',
    heroHeadline: 'Never stare at an empty cursor an hour before publish time.',
    heroLead:
      'Great angles die in random voice memos while deadlines creep up fast. Move posts from raw spark to scheduled across YouTube, newsletters, and social on one board.',
    painPoint: 'Vanishing for weeks because drafting keeps getting pushed to Sunday night.',
    payoff: 'One visual publishing calendar backed by proven hooks and repeatable outlines.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Multi-channel views ready out of the box',
    insideItems: [
      { name: 'Monthly Publish Calendar', whatItDoes: 'See every scheduled drop across all channels without collisions.' },
      { name: '4-Stage Production Board', whatItDoes: 'Push drafts smoothly from Spark to Scripted, Ready, and Live.' },
      { name: 'Hook & Angle Vault', whatItDoes: 'Trap sharp titles and openers the second they hit you.' },
      { name: 'Channel Filter Tabs', whatItDoes: 'Isolate Newsletter, YouTube, or Social queues while drafting.' },
    ],
    samplePreviewRows: [
      { title: 'Why Simple Systems Beat Bloated Apps', meta: 'Newsletter · Thu 9 AM', status: 'Scheduled', done: true },
      { title: '5-Minute Notion Workspace Tour', meta: 'YouTube · Script 80%', status: 'Drafting' },
      { title: '3 Hooks That Doubled Conversion', meta: 'X / LinkedIn · Outline', status: 'Idea' },
    ],
  },
  journal: {
    cardHook: 'A blank white screen at 10 PM is the fastest way to quit journaling.',
    heroHeadline: 'Unload the day in three minutes—no blank-page dread.',
    heroLead:
      'You skip reflection because staring at an empty doc feels like homework after a long day. Tap once to trigger three sharp prompts that clear your head before sleep.',
    painPoint: 'Opening a blank journal at night, feeling drained, and closing it two seconds later.',
    payoff: 'Three targeted daily prompts that make clearing mental static automatic.',
    setupTime: '60-sec duplicate',
    buyerSignal: '100% private inside your Notion account',
    insideItems: [
      { name: '1-Tap Daily Entry', whatItDoes: 'Spawns today’s date with sharp morning and night prompts ready.' },
      { name: 'Mood & Energy Tags', whatItDoes: 'Expose emotional patterns across stressful sprints and slow weeks.' },
      { name: 'On This Day Archive', whatItDoes: 'Revisit past entries so hard weeks cannot erase your progress.' },
      { name: 'Wins & Proof Bank', whatItDoes: 'Keep real victories pinned for days when imposter syndrome hits.' },
    ],
    samplePreviewRows: [
      { title: 'Nov 22 · Finished deep work before noon', meta: 'Mood: Sharp · 3 min', status: 'Complete', done: true },
      { title: 'Nov 21 · Long walk cracked project bottleneck', meta: 'Mood: Energized · 4 min', status: 'Complete', done: true },
      { title: 'Weekly Highlight Reel · 5 moments saved', meta: 'Archive · Pinned', status: 'Saved' },
    ],
  },
  'gift-tracker': {
    cardHook: 'People tell you exactly what they want in April—then you panic-buy in November.',
    heroHeadline: 'Be the person who gives scary-good gifts without last-minute panic.',
    heroLead:
      'Every generic gift card is proof you forgot the hint they dropped six months ago. Catch offhand clues on your phone in five seconds and track budgets from idea to wrapped.',
    painPoint: 'Scrambling for overnight shipping two days before someone’s birthday.',
    payoff: 'A year-round hint vault paired with birthday countdowns and holiday spend caps.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Tracks birthdays, holidays, and spend',
    insideItems: [
      { name: 'People & Occasion Dates', whatItDoes: 'Every birthday and anniversary sorted so zero dates ambush you.' },
      { name: '5-Second Hint Capture', whatItDoes: 'Trap offhand wish-list clues the exact moment someone drops them.' },
      { name: 'Idea-to-Wrapped Pipeline', whatItDoes: 'Track gifts cleanly from Clue to Bought, Wrapped, and Delivered.' },
      { name: 'Holiday Budget Rollup', whatItDoes: 'See total seasonal spend before December blows past your cap.' },
    ],
    samplePreviewRows: [
      { title: 'Mom · Ceramic Pour-Over Set ($68)', meta: 'Dec 12 · Ordered', status: 'In Transit' },
      { title: 'Sam · Hardcover Dune Collector Edition ($45)', meta: 'Holiday · Wrapped', status: 'Ready', done: true },
      { title: 'Riya · Local Pottery Workshop Voucher', meta: 'Jan 8 · Hint Saved', status: 'Idea' },
    ],
  },
  'vocabulary-builder': {
    cardHook: 'Looking up a sharp word feels smart for ten seconds—then it vanishes.',
    heroHeadline: 'Actually own the words you look up instead of searching them three times.',
    heroLead:
      'Passive definitions evaporate overnight because your brain never had to retrieve them. Save every word beside the real sentence where you met it and drill hidden-answer toggles.',
    painPoint: 'Looking up the exact same word three times in a month and still blanking on it.',
    payoff: 'Hidden-answer active recall cards grouped by book, exam, and mastery level.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Works for writing, GRE/IELTS, and new languages',
    insideItems: [
      { name: 'Word + Context Card', whatItDoes: 'Keep meaning, pronunciation, and the exact book line where it hit.' },
      { name: 'Hidden-Answer Recall', whatItDoes: 'Forces retrieval before revealing the definition so memory locks in.' },
      { name: 'Mastery Stages', whatItDoes: 'Promote words from New to Drilling to Active Vocabulary.' },
      { name: 'Book & Exam Tags', whatItDoes: 'Sort terms by novel, GRE/IELTS prep, or target language.' },
    ],
    samplePreviewRows: [
      { title: 'Perspicacious · keen insight', meta: 'From: Essays · 4 reviews', status: 'Mastered', done: true },
      { title: 'Equanimity · composure under pressure', meta: 'From: Meditations', status: 'Review Due' },
      { title: 'Laconic · using very few words', meta: 'GRE / Writing', status: 'Learning' },
    ],
  },
  'content-os': {
    cardHook: 'Feeding five platforms from scratch every week is a fast track to burnout.',
    heroHeadline: 'Milk one sharp weekly idea into 15 posts—and never drop a sponsor check.',
    heroLead:
      'Solo creators burn out treating every platform like a separate job. Build one flagship script a week, fracture it into linked clips, and track every brand payout in one workspace.',
    painPoint: 'Waking up frantic for a post idea while a $1,800 sponsor deliverable slips in Gmail.',
    payoff: 'One pillar script feeding YouTube, newsletter, and social queues beside a sponsor CRM.',
    setupTime: '5-min setup',
    buyerSignal: 'Full creator studio · 8 linked databases',
    insideItems: [
      { name: 'Pillar-to-Clip Multiplier', whatItDoes: 'Splits one flagship piece into ten linked short-form angles fast.' },
      { name: 'Multi-Channel Calendar', whatItDoes: 'Align YouTube, Newsletter, X, LinkedIn, and Podcast drops together.' },
      { name: 'Sponsor & Brand Deal CRM', whatItDoes: 'Track rates, live dates, briefs, and unpaid sponsor invoices.' },
      { name: 'Winning Hook Bank', whatItDoes: 'Archive top-performing titles, thumbnails, and opening lines.' },
      { name: 'Production SOP Checklists', whatItDoes: 'Lock filming, editing, and publishing steps so nothing goes out sloppy.' },
    ],
    samplePreviewRows: [
      { title: 'Flagship Video: Minimal Notion Setup 2026', meta: '6 repurposed clips linked', status: 'Editing' },
      { title: 'Sponsor Slot · Readwise ($1,800)', meta: 'Brief approved · Dec 4', status: 'Confirmed', done: true },
      { title: 'Newsletter Issue #48 · 51% Open Rate', meta: 'Published · Top performer', status: 'Shipped', done: true },
    ],
  },
  'para-dashboard': {
    cardHook: 'Deep nested folders are where good notes go to die.',
    heroHeadline: 'Find any active doc in two clicks—stop digging seven folders deep.',
    heroLead:
      'Filing by topic forces your future self to play guessing games six months later. Tiago Forte’s four spaces—Projects, Areas, Resources, Archive—put active work dead center.',
    painPoint: 'Clicking through seven nested folders and still failing to find yesterday’s spec.',
    payoff: 'Action-first filing with 1-click cold archiving the second a project ships.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Lightweight free PARA starter in Notion',
    insideItems: [
      { name: 'Active Projects Desk', whatItDoes: 'Keep short-term bets with hard deadlines right in front of you.' },
      { name: 'Areas of Responsibility', whatItDoes: 'Ongoing standards like Health, Money, Work, and Home.' },
      { name: 'Resources Library', whatItDoes: 'Reference playbooks and topics you actually pull from.' },
      { name: '1-Click Cold Archive', whatItDoes: 'Clear finished clutter out of view without deleting a single byte.' },
    ],
    samplePreviewRows: [
      { title: 'Projects · 4 Active Sprints', meta: 'Deadlines this month', status: 'Focus' },
      { title: 'Areas · Health, Money, Work, Family', meta: '4 ongoing standards', status: 'Active', done: true },
      { title: 'Resources · Design, Writing, Investing', meta: '19 linked references', status: 'Indexed' },
    ],
  },
  'finance-tracker': {
    cardHook: 'Checking four bank apps never tells you if you are actually getting richer.',
    heroHeadline: 'See your true net worth, real savings rate, and silent renewals in one glance.',
    heroLead:
      'Fragmented accounts create financial fog—and fog makes it dangerously easy to tread water for years. Pull cash, cards, investments, budgets, and renewals onto one private sheet.',
    painPoint: 'Hopping across four banking apps and still guessing your real monthly surplus.',
    payoff: 'Live net-worth totals and renewal warnings that usually pay for the template on day one.',
    setupTime: '5-min setup',
    buyerSignal: 'Private in Notion · Zero bank logins needed',
    insideItems: [
      { name: 'Multi-Account Net Worth', whatItDoes: 'Combine checking, savings, brokerage, and card balances live.' },
      { name: 'Subscription Renewal Watch', whatItDoes: 'Catch stealth monthly and annual bills before they hit your card.' },
      { name: 'Cash-Flow & Savings Rate', whatItDoes: 'Computes income, total burn, and real % kept automatically.' },
      { name: 'Category Budget Caps', whatItDoes: 'Visual bars exposing exact cash left in every spending bucket.' },
      { name: 'Sinking Funds & Goals', whatItDoes: 'Dedicated progress bars for emergency cash and big future buys.' },
      { name: 'Annual Tax & Export View', whatItDoes: 'Twelve-month clean ledger ready when tax prep starts.' },
    ],
    samplePreviewRows: [
      { title: 'Net Worth · $64,280 (+19% YoY)', meta: '4 accounts synced', status: 'Growing', done: true },
      { title: 'Subscription Audit · Saved $64/mo', meta: '3 renewals flagged early', status: 'Protected', done: true },
      { title: 'Monthly Savings Rate · 38%', meta: '$2,140 net surplus', status: 'On Track' },
    ],
  },
  'running-tracker': {
    cardHook: 'Runner’s knee does not come out of nowhere. It comes from unlogged miles.',
    heroHeadline: 'Push weekly mileage and drop your pace without blowing out your knees.',
    heroLead:
      'Overuse injuries sneak up when weekly volume spikes 25% or dead foam hides in your shoes. Log easy miles, tempos, race PRs, and midsole wear in ten seconds flat.',
    painPoint: 'Spiking volume too fast or pounding pavement in 700 km shoes until pain sidelines you.',
    payoff: '10%-rule mileage checks, pace splits, and automatic shoe retirement alerts.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Built for 5K, 10K, and Half-Marathon blocks',
    insideItems: [
      { name: 'Run Log & Pace Math', whatItDoes: 'Capture distance, splits, effort, and Zone 2 vs. Tempo work.' },
      { name: 'Weekly Volume Guard', whatItDoes: 'Spot dangerous weekly jumps before tendons start screaming.' },
      { name: 'Shoe Mileage Counter', whatItDoes: 'Tracks exact km per pair so you swap shoes before foam dies.' },
      { name: 'Race PR & Split Vault', whatItDoes: 'Store personal bests across 5K, 10K, and 21.1K side by side.' },
    ],
    samplePreviewRows: [
      { title: 'Zone 2 Base Run · 8.2 km @ 5:42/km', meta: 'RPE 4/10 · Morning', status: 'Logged', done: true },
      { title: 'Tempo Intervals · 6.0 km @ 4:48/km', meta: 'Weekly Total: 26.4 km', status: 'PR Split', done: true },
      { title: 'Daily Trainers · 412 / 550 km', meta: '138 km left', status: 'Healthy' },
    ],
  },
  'workout-tracker-pro': {
    cardHook: 'Guessing what you lifted last Tuesday is why your numbers haven’t moved in six months.',
    heroHeadline: 'Beat last week’s exact weight and reps—without paying $15/mo to log sets.',
    heroLead:
      'Your brain cannot remember whether you pressed 65 or 70 for 8 reps last week, so you default to comfortable weight. Put previous numbers right beside today’s working sets.',
    painPoint: 'Standing by the rack guessing last session’s weight and spinning your wheels for months.',
    payoff: 'Side-by-side overload tracking, automatic volume math, and instant PR flags.',
    setupTime: '2-min setup',
    buyerSignal: 'Replaces $12–$15/mo gym tracker subscriptions',
    insideItems: [
      { name: 'Split & Program Builder', whatItDoes: 'Fits Push/Pull/Legs, Upper/Lower, or Full Body blocks cleanly.' },
      { name: 'Progressive Overload Log', whatItDoes: 'Shows last week’s exact weight and reps next to today’s sets.' },
      { name: 'Auto Volume & PR Flags', whatItDoes: 'Calculates total tonnage and calls out every new personal record.' },
      { name: 'Bodyweight & Deload Log', whatItDoes: 'Spot fatigue early and schedule deloads before joints complain.' },
    ],
    samplePreviewRows: [
      { title: 'Incline DB Press · 3×8 @ 70 lbs', meta: '+5 lbs vs last week', status: 'New PR', done: true },
      { title: 'Romanian Deadlift · 3×10 @ 185 lbs', meta: 'Volume: 5,550 lbs', status: 'Complete', done: true },
      { title: 'Week 6 Consistency · 4 / 4 Sessions', meta: 'Upper / Lower Split', status: 'On Track' },
    ],
  },
  'workout-tracker': {
    cardHook: 'Logging a set should not take more taps than lifting the weight.',
    heroHeadline: 'A stripped-down gym log that gets out of your way between sets.',
    heroLead:
      'Bloated fitness apps ambush you with social feeds and upsells while your rest timer runs out. Open today’s split on your phone, punch in sets, and keep lifting.',
    painPoint: 'Fighting sluggish fitness apps while your rest clock expires between heavy sets.',
    payoff: 'Fast mobile lift cards paired with a no-nonsense monthly session count.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Free forever · Built for sweaty gym thumbs',
    insideItems: [
      { name: '1-Tap Workout Cards', whatItDoes: 'Open today’s routine and log sets in seconds between rests.' },
      { name: 'Exercise Cue Library', whatItDoes: 'Keep form reminders and target muscles clean and scannable.' },
      { name: 'Monthly Session Counter', whatItDoes: 'Watch completed training days stack up every week.' },
      { name: 'Quick PR Notes', whatItDoes: 'Pin your top working weights so next week edges past them.' },
    ],
    samplePreviewRows: [
      { title: 'Monday · Upper Body Strength (48 min)', meta: '6 exercises logged', status: 'Done', done: true },
      { title: 'Wednesday · Lower Body & Core', meta: '5 exercises ready', status: 'Up Next' },
      { title: 'Monthly Sessions · 14 completed', meta: 'Avg 3.5x / week', status: 'Active' },
    ],
  },
  'subscription-tracker': {
    cardHook: 'Companies bet $180/yr that you will forget to cancel before Tuesday.',
    heroHeadline: 'Kill the silent auto-renewals taxing your forgetfulness.',
    heroLead:
      'Monthly pricing is engineered to feel invisible—that is how apps keep billing you six months after you stopped logging in. Convert every plan into true yearly burn and cut the leaks.',
    painPoint: 'Waking up to a surprise $149 annual charge for a tool you swore you’d cancel.',
    payoff: 'True annual cost math sorted by next billing date so you cancel first.',
    setupTime: '2-min setup',
    buyerSignal: 'Takes two minutes to expose every leak',
    insideItems: [
      { name: 'True Yearly Cost Math', whatItDoes: 'Converts sneaky monthly fees into the blunt annual price tag.' },
      { name: 'Next-Charge Countdown', whatItDoes: 'Sorts upcoming bills so zero renewals ambush your card.' },
      { name: 'Keep / Cut Audit Flag', whatItDoes: 'Tag zombie subscriptions to cancel before billing day hits.' },
      { name: 'Category Burn Split', whatItDoes: 'See SaaS, streaming, cloud, and fitness totals side by side.' },
    ],
    samplePreviewRows: [
      { title: 'Unused Design Tool · $180/yr', meta: 'Renews in 6 days', status: 'Cancel Now' },
      { title: 'Cloud Storage 2TB · $9.99/mo', meta: '$119.88/yr · Essential', status: 'Keep', done: true },
      { title: 'Total Active Burn · $78/mo ($936/yr)', meta: 'Cut $42/mo this quarter', status: 'Audited', done: true },
    ],
  },
  'recipe-manager': {
    cardHook: 'Nobody wants a 2,000-word childhood memoir when you have flour on your hands.',
    heroHeadline: 'Pull up dinner steps in two seconds—zero popups, zero life stories.',
    heroLead:
      'Food blogs bury four ingredients under fifteen ads and a jumping video player. Keep only the weeknight meals you actually cook, sorted by time and protein.',
    painPoint: 'Swiping past ten banner ads with messy hands just to check the oven temp.',
    payoff: 'Ad-free kitchen cards filtered by 15-minute speed, protein, and favorites.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Clean phone layout built for the kitchen counter',
    insideItems: [
      { name: 'Ad-Free Recipe Cards', whatItDoes: 'Ingredients and numbered steps—nothing else on the screen.' },
      { name: 'Time & Diet Filters', whatItDoes: 'Filter 15-minute weeknight saves in one thumb tap.' },
      { name: 'Favorites & Star Tags', whatItDoes: 'Pin your real repeat winners right at the top.' },
      { name: 'Fridge Check Toggles', whatItDoes: 'Tick off what you already own before heading to the store.' },
    ],
    samplePreviewRows: [
      { title: 'Crispy Garlic Chili Noodles', meta: '15 min · Weeknight', status: '5★ Staple', done: true },
      { title: 'Sheet-Pan Miso Glazed Salmon', meta: '25 min · High Protein', status: '5★ Staple', done: true },
      { title: 'Sunday Sourdough Focaccia', meta: 'Weekend · Crowd Favorite', status: 'Saved' },
    ],
  },
  'student-dashboard': {
    cardHook: 'Missing a 10% quiz buried on page four of a syllabus hurts worse than a hard exam.',
    heroHeadline: 'Check one page instead of five portals to see what is due Friday.',
    heroLead:
      'Sunday dread comes from wondering which Canvas tab is hiding a midnight deadline. Put every class, assignment due date, and lecture note onto one scannable desk.',
    painPoint: 'Discovering a graded lab at 10 PM because it lived inside an unread PDF.',
    payoff: 'One semester page surfacing classes and urgent deadlines before they ambush you.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Free starter · Works on Notion Free',
    insideItems: [
      { name: 'Enrolled Courses Grid', whatItDoes: 'One hub per class with prof email, grading splits, and syllabus.' },
      { name: 'Deadline Countdown List', whatItDoes: 'Sorted by due date so zero assignments ambush you the night before.' },
      { name: 'Linked Lecture Notes', whatItDoes: 'Tie class notes directly to upcoming midterms and papers.' },
      { name: 'Weekly Class Timetable', whatItDoes: 'Rooms, labs, and office hours visible in one glance.' },
    ],
    samplePreviewRows: [
      { title: 'CS 201 · Problem Set 4', meta: 'Due Tomorrow · 11:59 PM', status: 'In Progress' },
      { title: 'HIST 112 · Lecture 09 Notes', meta: 'Linked to Midterm', status: 'Reviewed', done: true },
      { title: 'ECON 104 · Reading Ch. 6', meta: 'Due Friday', status: 'Next Up' },
    ],
  },
  'notes-dashboard': {
    cardHook: 'Two hundred "Untitled" drafts is not a notebook. It is a junk drawer.',
    heroHeadline: 'Capture mid-call fast—and actually find the note again next Tuesday.',
    heroLead:
      'Note apps collapse when rough scratchpads mix with important docs until search returns garbage. Split messy quick captures from clean, pinned reference notes.',
    painPoint: 'Scrolling past 200 untitled snippets hunting one line you wrote last week.',
    payoff: 'Fast scratchpad intake paired with a pinned bar for your five vital docs.',
    setupTime: '60-sec duplicate',
    buyerSignal: 'Fast on mobile · Free forever',
    insideItems: [
      { name: 'Mid-Call Scratchpad', whatItDoes: 'Type fast without stopping to invent folder names.' },
      { name: 'Notebooks & Topic Tags', whatItDoes: 'Keep work, study, and personal reference strictly separated.' },
      { name: 'Pinned Favorites Bar', whatItDoes: 'Lock your five highest-value docs one click from the top.' },
      { name: '2-Minute Cleanup Filter', whatItDoes: 'Sweep stale drafts out monthly so search stays razor sharp.' },
    ],
    samplePreviewRows: [
      { title: 'Product Launch Messaging Angles', meta: 'Work · Pinned', status: 'Favorite', done: true },
      { title: '1-on-1 Meeting Notes · Nov 21', meta: 'Meetings · 3 action items', status: 'Active' },
      { title: 'Book Highlights: Good Strategy Bad Strategy', meta: 'Reading · Distilled', status: 'Archived', done: true },
    ],
  },
  'student-os': {
    cardHook: 'All-nighters are not a badge of honor. They are a scheduling failure.',
    heroHeadline: 'Protect your 4.0 GPA without sacrificing your sleep to exam cramming.',
    heroLead:
      'You forget 70% of a lecture within 48 hours unless you actively test yourself. Wire courses, 7-day deadlines, spaced-recall cards, internships, and live weighted GPA into one desk.',
    painPoint: 'Juggling Canvas, syllabus PDFs, Quizlet, and a broken GPA sheet every exam week.',
    payoff: '10 academic workspaces and 12 linked databases engineered to protect grades and sleep.',
    setupTime: '60-sec duplicate',
    buyerSignal: '12 linked databases · Works on Notion Free',
    insideItems: [
      { name: '7-Day Deadline Queue', whatItDoes: 'Pulls every quiz, lab, and essay due this week to the top automatically.' },
      { name: 'Live Weighted 4.0 GPA', whatItDoes: 'Enter grades once and watch credit-weighted term and cumulative GPA shift live.' },
      { name: 'Cornell Notes & Recall', whatItDoes: 'Built-in 1 · 3 · 7 · 21 day spaced-repetition review queue.' },
      { name: 'Courses & Syllabi Hubs', whatItDoes: 'Grading weights, office hours, and readings locked per class.' },
      { name: 'Internship & Career Board', whatItDoes: 'Push applications cleanly from Applied to OA, Interview, and Offer.' },
      { name: 'Student Budget & Sleep Log', whatItDoes: 'Monthly spending caps, scholarships, and exam-week rest tracking.' },
    ],
    samplePreviewRows: [
      { title: 'CS 201 · Binary Tree Lab Report (15%)', meta: 'Due Tomorrow', status: 'Urgent' },
      { title: 'Term GPA · 3.92 across 16 credits', meta: 'Auto-weighted formula', status: 'Dean’s List', done: true },
      { title: 'Due for Recall: 12 Flashcards Today', meta: '1/3/7/21d schedule', status: 'Ready' },
    ],
  },
  'researcher-os': {
    cardHook: 'Re-reading the same 30-page PDF for one baseline number is academic quicksand.',
    heroHeadline: 'Stop drowning in PDFs and ship the manuscript before the CFP closes.',
    heroLead:
      'Strong research stalls inside messy folders named "Final_v7_refs." Wire literature matrices, atomic claims, ablation runs, manuscript word budgets, and Reviewer #2 rebuttals together.',
    painPoint: 'Hunting one citation across 40 PDFs while a conference deadline ticks under 72 hours.',
    payoff: '12 research workspaces and 14 linked databases putting every claim one click from your draft.',
    setupTime: '60-sec duplicate',
    buyerSignal: '14 linked databases · Built for PhD & R&D teams',
    insideItems: [
      { name: 'Literature Synthesis Matrix', whatItDoes: 'Compare baselines, datasets, methods, DOIs, and gaps side by side.' },
      { name: 'Zettelkasten Claim Vault', whatItDoes: 'Citable claims wired directly to the manuscript sections that need them.' },
      { name: 'IMRaD Manuscript Pacer', whatItDoes: 'Track section word caps, Overleaf links, and submission readiness.' },
      { name: 'Reproducible Lab Ledger', whatItDoes: 'Record hypotheses, protocols, dataset hashes, and Git commits cleanly.' },
      { name: 'Peer-Review Rebuttal Board', whatItDoes: 'Map every reviewer critique straight to control runs and paper edits.' },
      { name: 'CFPs, Grants & Co-Authors', whatItDoes: 'Conference countdowns, grant deadlines, and your ORCID directory.' },
    ],
    samplePreviewRows: [
      { title: 'ACL 2027 Draft · 6,420 / 8,000 words', meta: '42 days to CFP', status: 'Writing' },
      { title: 'Reviewer #2 · Ablation Control Run', meta: 'Severity: Major · Linked', status: 'In Lab' },
      { title: 'Literature Matrix · 38 Papers Synthesized', meta: 'DOIs & BibTeX synced', status: 'Indexed', done: true },
    ],
  },
  'nexus-os': {
    cardHook: 'Five productivity apps did not organize you. They hired you as a clerk.',
    heroHeadline: 'Fire five disconnected apps and run your whole week from one screen.',
    heroLead:
      'Every app switch burns 23 minutes of focus before you write a single line. Pull P1 sprints, active projects, PARA notes, monthly burn, and contacts into one tight command deck.',
    painPoint: 'Paying five subscriptions that never talk while real priorities fall through the gaps.',
    payoff: '10 connected modules across 15 databases unifying sprints, knowledge, and cash burn.',
    setupTime: '60-sec duplicate',
    buyerSignal: '15 linked databases · Works on Notion Free',
    insideItems: [
      { name: 'Home Desk & Quick Capture', whatItDoes: 'Four live summary counters plus 1-click capture for tasks, notes, projects, and contacts.' },
      { name: '7-View Sprint Queue', whatItDoes: 'Today, Focus, Upcoming, Waiting, and Inbox triage ranked P1 to P3.' },
      { name: 'Master Projects & Progress', whatItDoes: 'Grouped project timeline paired beside live portfolio progress bars.' },
      { name: 'PARA & Knowledge Vault', whatItDoes: '24 life domains and evergreen notes with zero orphaned pages.' },
      { name: 'Monthly Burn & Renewals', whatItDoes: 'Watch monthly cash outflow alongside upcoming subscription alerts.' },
      { name: 'People CRM & Sunday Reset', whatItDoes: 'Warm follow-up nudges paired with a 15-minute weekly sweep.' },
    ],
    samplePreviewRows: [
      { title: 'Launch Nexus OS Flagship Template', meta: 'Career · 82% complete', status: 'Active' },
      { title: 'Monthly Burn · ₹1.24L (3 renewals due)', meta: 'Capital Watch', status: 'Review' },
      { title: 'Sunday PARA Weekly Reset', meta: '0 orphaned pages', status: 'Complete', done: true },
    ],
  },
  'book-tracker-os': {
    cardHook: 'Buying books and finishing them are two completely different hobbies.',
    heroHeadline: 'Stop hoarding half-read books you cannot quote a month later.',
    heroLead:
      'Your nightstand guilt pile keeps growing because nothing picks tonight’s read for you. Let Σ Queue Score rank what comes next, flag stalled books at 14 days, and fill six live charts.',
    painPoint: 'Five half-finished books gathering dust while you still click "Buy Now" on another.',
    payoff: 'Formula-ranked Next Up queue, 14-day stall alarms, chapter notes, and annual Wrapped.',
    setupTime: '60-sec duplicate',
    buyerSignal: '6 live Notion charts · 8 linked databases',
    insideItems: [
      { name: '4 Live Reading Totals', whatItDoes: 'Books Finished, Pages Read, Hours Invested, and Notes Due live.' },
      { name: '6 Native Notion Charts', whatItDoes: 'Monthly bars, 12-genre donut, star ratings, and audio vs. print splits.' },
      { name: 'Σ Queue Score Formula', whatItDoes: 'Scores your backlog by Priority, Next Up, and books you already own.' },
      { name: '14-Day Stall Alarm', whatItDoes: 'Flags untouched reads with realistic days-to-finish math so you finish or drop them.' },
      { name: '5-Stage Board & Gallery', whatItDoes: 'Move titles cleanly from Want to Read to Next Up, Reading, On Hold, and Finished.' },
      { name: 'Timeline & Reading Wrapped', whatItDoes: 'Monthly reading Gantt plus an auto-built year-end Hall of Fame.' },
    ],
    samplePreviewRows: [
      { title: 'A Wizard of Earthsea · Σ Queue Score 65', meta: 'Next Up · High · Owned', status: '#1 Pick' },
      { title: 'Meditations · 25d untouched (35%)', meta: 'Needs Attention', status: 'Stale' },
      { title: '2026 Reading Wrapped · 6 books / 2,379 pp', meta: '21.3 hrs · 5 notes due', status: 'Live', done: true },
    ],
  },
  'creator-os': {
    cardHook: 'One viral post won’t pay rent if your sponsor deals live in lost DMs.',
    heroHeadline: 'Turn one weekly idea into a real media business—without dropping a sponsor check.',
    heroLead:
      'Solo creators burn out juggling five platforms in random docs while paid brand briefs rot in Gmail. Plan one pillar shoot, split it into linked clips, chase late sponsor payouts, and track digital product revenue in one workspace.',
    painPoint: 'Scrambling for a Tuesday upload while a $2,400 brand integration sits uninvoiced in your inbox.',
    payoff: 'A 12-database creator studio linking scripts, publish calendar, sponsor pipeline, and monthly revenue.',
    setupTime: '5-min setup',
    buyerSignal: '12 linked databases · 8 creator page templates',
    insideItems: [
      { name: 'Creator Studio Hub', whatItDoes: 'Active shoots, overdue sponsor alerts, and monthly booked revenue on one desk.' },
      { name: 'Multi-Channel Pipeline', whatItDoes: 'Move YouTube, newsletter, podcast, and social drafts from Idea to Published.' },
      { name: 'Pillar-to-Clip Matrix', whatItDoes: 'Break one weekly script into 6+ linked Shorts, Reels, threads, and emails.' },
      { name: 'Sponsor & Brand CRM', whatItDoes: 'Track rates, ad-read briefs, net-30 due dates, and unpaid brand checks.' },
      { name: 'Digital Products & Affiliates', whatItDoes: 'Monitor courses, templates, cohorts, and partner payouts side by side.' },
      { name: 'Hook Vault & Scorecard', whatItDoes: 'Save winning opening lines beside monthly subscriber growth and CTR.' },
    ],
    samplePreviewRows: [
      { title: 'YouTube Pillar · $14k/mo Solo Media Desk', meta: 'Editing · Linear Sponsor · 6 clips', status: 'Thu Drop' },
      { title: 'Readwise Newsletter Slot ($1,850)', meta: 'Delivered · Net-30 Past Due', status: 'Overdue' },
      { title: 'Creator Cohort + Script Vault', meta: '128 buyers · $7,580/mo', status: 'Active', done: true },
    ],
  },
  'startup-os': {
    cardHook: 'Startups don’t die from bad code. They die from burning runway blind.',
    heroHeadline: 'Run product, fundraising, and cash runway without living in twelve tabs.',
    heroLead:
      'Early teams stall when the roadmap sits in one tool, investor updates live in email drafts, and nobody knows exact months of cash left. Connect OKRs, sprints, customer interviews, investor pipeline, and burn rate inside one Notion workspace.',
    painPoint: 'Spending six hours every Sunday stitching together investor metrics from four stale spreadsheets.',
    payoff: 'Live runway math, weighted fundraising pipeline, quarterly OKRs, and shipping sprints under one roof.',
    setupTime: '5-min setup',
    buyerSignal: '13 linked databases · Built for seed to Series A teams',
    insideItems: [
      { name: 'Founder HQ & Decision Log', whatItDoes: 'Live cash runway, net burn, MRR, and dated founder calls on one screen.' },
      { name: 'Quarterly OKRs & KPIs', whatItDoes: 'Update Key Results once a week and watch Objective % recalculate live.' },
      { name: 'Product Roadmap & Sprints', whatItDoes: 'Customer-voted backlog wired into 2-week sprints and 1-page PRDs.' },
      { name: 'Fundraising & Investor CRM', whatItDoes: 'Track partner meetings, check sizes, and probability-weighted round cash.' },
      { name: 'Runway & Burn Simulator', whatItDoes: 'Model gross burn minus MRR before approving a single new hire.' },
      { name: 'Customer Discovery & Hiring', whatItDoes: 'Link user interview quotes to roadmap tickets alongside role scorecards.' },
    ],
    samplePreviewRows: [
      { title: 'Live Runway · 21.3 Months ($680k Cash)', meta: 'Gross Burn $58k · MRR $26k', status: 'Healthy', done: true },
      { title: 'Seed Extension · $500k Committed / $1.5M', meta: '4 active funds · Weighted $1.13M', status: 'Raising' },
      { title: 'Sprint 14 · Self-Serve Billing (29 votes)', meta: 'Owner: Nikhil R. · P0 Critical', status: 'Shipping' },
    ],
  },
};

export const TEMPLATE_QUICK_WINS: Record<string, string> = {
  'task-tracker': 'Hide 37 backlog distractions and lock today to 3 non-negotiables.',
  'dopamine-menu': 'Swap a 4 PM doomscroll for a 3-min mood reset proven to lift energy.',
  'travel-planner': 'Catch missing visas, pack-list gaps, and live ₹ spend before takeoff.',
  'travel-dashboard': 'Keep multi-city trains, FX limits, and street pins one thumb-tap away.',
  'project-tracker': 'Spot 80% ₹ burn, unbilled scope favors, and 14-day stale risks instantly.',
  '12-week-year-planner': 'Grade your weekly execution % every Friday so 90-day bets ship.',
  'savings-tracker': 'Lock savings into named buckets so impulse buys stop raiding them.',
  'payday-budget': 'See your real guilt-free cash the exact hour your paycheck lands.',
  'prompts-library': 'Copy your proven prompts in 3 seconds instead of hunting 40 old chats.',
  'knowledge-base': 'Turn dead bookmarks into topic cards that resurface inside real work.',
  'second-brain': 'Close 50 mental loops in 5 seconds and finish Sunday sweep in 10 min.',
  'habit-tracker': 'Protect your streak in one tap with live 7-day consistency scores.',
  'wheel-of-life-template': 'Score 8 life areas in 5 minutes and fix the weakest link before it snaps.',
  'habit-journal': 'Pair habits with 1–5 energy ratings to expose what actually drains you.',
  'symptom-tracker': 'Walk into doctor visits with a clean 30-day trigger and flare timeline.',
  'freelance-os': 'Expose late invoices, client deadlines, and your real hourly rate first.',
  'book-tracker': 'Bind ratings, favorite quotes, and 3 takeaways directly to every book.',
  'okrs-tracker': 'Watch quarterly Objective % update live from Monday Key Result checks.',
  'gtd-dashboard': 'Filter Next Actions by @Context and track every overdue Waiting-For.',
  'grocery-list': 'Clear the store in one straight pass with aisle-sorted 1-tap staples.',
  'all-in-one-meal-planner': 'Pick 7 dinners in 5 minutes and auto-build the week’s grocery list.',
  'expense-tracker': 'Catch stealth daily card taps in 10 seconds with live monthly totals.',
  'budget-tracker': 'See exact cash left per category before you tap your card.',
  'crm-template': 'Flag silent leads, score who buys first, and see real weighted revenue.',
  'goal-tracker': 'Slice oversized yearly goals into concrete monthly checkpoints.',
  'content-calendar': 'Push drafts from raw spark to scheduled across every channel.',
  'journal': 'Clear mental static in 3 minutes using ready morning and night prompts.',
  'gift-tracker': 'Trap offhand gift clues year-round beside upcoming birthday dates.',
  'vocabulary-builder': 'Lock in new words using hidden-answer active recall flashcards.',
  'content-os': 'Split 1 pillar script into 10+ clips while tracking sponsor payouts.',
  'para-dashboard': 'Pull any active doc in 2 clicks and archive finished projects in 1.',
  'finance-tracker': 'Expose stealth renewals and see true net worth across every account.',
  'running-tracker': 'Guard weekly mileage jumps, log pace PRs, and retire worn-out shoes.',
  'workout-tracker-pro': 'See last week’s exact weight & reps right beside today’s working sets.',
  'workout-tracker': 'Punch in sets and reps between rests on a zero-bloat mobile card.',
  'subscription-tracker': 'Convert sneaky monthly plans into yearly burn and cancel before billing.',
  'recipe-manager': 'Open ingredients and steps in 2 seconds with zero food-blog fluff.',
  'student-dashboard': 'See every class and Friday deadline on one desk instead of 5 portals.',
  'notes-dashboard': 'Capture mid-call scratchpads fast and keep top 5 reference docs pinned.',
  'student-os': 'Log grades once for live 4.0 GPA plus spaced-recall flashcard queues.',
  'researcher-os': 'Wire every PDF claim, lab run, and reviewer rebuttal straight to drafts.',
  'nexus-os': 'Replace 5 disconnected apps with one deck for sprints, PARA, and burn.',
  'book-tracker-os': 'Let Σ Queue Score pick tonight’s book and flag reads stalled 14+ days.',
  'creator-os': 'Run scripts, clips, sponsor invoices, and product sales from one desk.',
  'startup-os': 'Watch live runway, investor terms, sprint blockers, and OKRs on one board.',
};

export function getTemplateHook(slug: string): ResolvedTemplateHookProfile {
  const match = TEMPLATE_HOOKS[slug] ?? TEMPLATE_HOOKS['second-brain'];
  const quickWin = TEMPLATE_QUICK_WINS[slug] ?? match.payoff;
  return {
    ...match,
    quickWin,
  };
}
