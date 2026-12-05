import { buildWhatsInsideSummary } from './osSpecTypes';
import { RESEARCHER_OS_SPEC } from './researcherOsSpec';
import { STUDENT_OS_SPEC } from './studentOsSpec';
import { NEXUS_OS_SPEC } from './nexusOsSpec';
import { BOOK_TRACKER_OS_SPEC } from './bookTrackerOsSpec';
import { CREATOR_OS_SPEC } from './creatorOsSpec';
import { STARTUP_OS_SPEC } from './startupOsSpec';
import { getTemplateHook } from './templateHooks';

export type Category =
  | 'All'
  | 'Health & Fitness'
  | 'Personal Productivity'
  | 'Business'
  | 'School'
  | 'Finance'
  | 'Travel';

export type TemplateCategory = Exclude<Category, 'All'>;

export interface Template {
  id: number;
  name: string;
  slug: string;
  price: number;
  compareAt?: number;
  pro: boolean;
  category: TemplateCategory;
  summary: string;
  quickWin: string;
  description: [string, string];
  whatsInside: string[];
  databaseCount: number;
  viewsCount: number;
  version: string;
  illustrationUrl: string;
  cardTint: string;
}

export interface AppItem {
  name: string;
  slug: string;
  tagline: string;
  icon: 'grid' | 'book' | 'flask' | 'check-circle';
  description: string;
  features: { title: string; body: string }[];
  platform: string;
  priceLabel: string;
  illustrationUrl: string;
  cardTint: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  title: string;
  slug: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  paragraphs: string[];
  takeaways: string[];
}

export interface UpdateEntry {
  version: string;
  date: string;
  title: string;
  changes: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  outcomeMetric: string;
  author: string;
  role: string;
  organization: string;
  avatarUrl: string;
  templateUsed: string;
  templateSlug: string;
  surfaceTint: string;
  accentInk: string;
  illustrationUrl: string;
}

export const ALL_ACCESS_PRICE = 99;

export const CATEGORIES: Category[] = [
  'All',
  'Health & Fitness',
  'Personal Productivity',
  'Business',
  'School',
  'Finance',
  'Travel',
];

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const RAW_TEMPLATES: Array<{
  name: string;
  price: number;
  compareAt?: number;
  category: TemplateCategory;
}> = [
  { name: 'Task Tracker', price: 0, category: 'Personal Productivity' },
  { name: 'Dopamine Menu', price: 0, category: 'Personal Productivity' },
  { name: 'Travel Planner', price: 0, category: 'Travel' },
  { name: 'Travel Dashboard', price: 9, category: 'Travel' },
  { name: 'Project Tracker', price: 0, category: 'Personal Productivity' },
  { name: '12 Week Year Planner', price: 9, category: 'Personal Productivity' },
  { name: 'Savings Tracker', price: 5, category: 'Finance' },
  { name: 'Payday Budget', price: 5, category: 'Finance' },
  { name: 'Prompts Library', price: 0, category: 'Personal Productivity' },
  { name: 'Knowledge Base', price: 9, category: 'Personal Productivity' },
  { name: 'Second Brain', price: 39, compareAt: 79, category: 'Personal Productivity' },
  { name: 'Habit Tracker', price: 0, category: 'Health & Fitness' },
  { name: 'Wheel of Life Template', price: 0, category: 'Personal Productivity' },
  { name: 'Habit Journal', price: 9, category: 'Health & Fitness' },
  { name: 'Symptom Tracker', price: 0, category: 'Health & Fitness' },
  { name: 'Freelance OS', price: 79, category: 'Business' },
  { name: 'Book Tracker', price: 0, category: 'School' },
  { name: 'OKRs Tracker', price: 9, category: 'Business' },
  { name: 'GTD Dashboard', price: 39, category: 'Personal Productivity' },
  { name: 'Grocery List', price: 0, category: 'Health & Fitness' },
  { name: 'All-In-One Meal Planner', price: 9, category: 'Health & Fitness' },
  { name: 'Expense Tracker', price: 0, category: 'Finance' },
  { name: 'Budget Tracker', price: 5, category: 'Finance' },
  { name: 'CRM Template', price: 9, category: 'Business' },
  { name: 'Goal Tracker', price: 9, category: 'Personal Productivity' },
  { name: 'Content Calendar', price: 0, category: 'Business' },
  { name: 'Journal', price: 0, category: 'Personal Productivity' },
  { name: 'Gift Tracker', price: 0, category: 'Personal Productivity' },
  { name: 'Vocabulary Builder', price: 0, category: 'School' },
  { name: 'Content OS', price: 79, category: 'Business' },
  { name: 'PARA Dashboard', price: 0, category: 'Personal Productivity' },
  { name: 'Finance Tracker', price: 39, category: 'Finance' },
  { name: 'Running Tracker', price: 0, category: 'Health & Fitness' },
  { name: 'Workout Tracker Pro', price: 9, category: 'Health & Fitness' },
  { name: 'Workout Tracker', price: 0, category: 'Health & Fitness' },
  { name: 'Subscription Tracker', price: 0, category: 'Finance' },
  { name: 'Recipe Manager', price: 0, category: 'Health & Fitness' },
  { name: 'Student Dashboard', price: 0, category: 'School' },
  { name: 'Notes Dashboard', price: 0, category: 'School' },
  { name: 'Student OS', price: 39, category: 'School' },
  { name: 'Researcher OS', price: 49, category: 'School' },
  { name: 'Nexus OS', price: 59, category: 'Personal Productivity' },
  { name: 'Book Tracker OS', price: 29, category: 'School' },
  { name: 'Creator OS', price: 49, category: 'Business' },
  { name: 'Startup OS', price: 69, category: 'Business' },
];

function buildWhatsInside(
  name: string,
  slug: string,
  _category: TemplateCategory,
  pro: boolean
): string[] {
  if (name === 'Student OS') {
    return buildWhatsInsideSummary(STUDENT_OS_SPEC);
  }

  if (name === 'Researcher OS') {
    return buildWhatsInsideSummary(RESEARCHER_OS_SPEC);
  }

  if (name === 'Nexus OS') {
    return buildWhatsInsideSummary(NEXUS_OS_SPEC);
  }

  if (name === 'Book Tracker OS') {
    return buildWhatsInsideSummary(BOOK_TRACKER_OS_SPEC);
  }

  if (name === 'Creator OS') {
    return buildWhatsInsideSummary(CREATOR_OS_SPEC);
  }

  if (name === 'Startup OS') {
    return buildWhatsInsideSummary(STARTUP_OS_SPEC);
  }

  const hook = getTemplateHook(slug);
  const items = hook.insideItems.map((entry) => `${entry.name} — ${entry.whatItDoes}`);
  if (pro) {
    items.push('Lifetime updates + Private Circle community access');
  } else {
    items.push('1-click duplicate into any free Notion workspace');
  }
  return items;
}

export const BLUSH_ASSETS = {
  // 30 Copyright-Free Ultra-HD Storyset Vector Illustrations (880x800 Enhanced)
  expenseReceiptAlert: '/assets/aistudio/image_994c9eea.png',
  mobilePiggyPortfolio: '/assets/aistudio/image_6f469fd4.png',
  savingsJarsCalendar: '/assets/aistudio/image_1073bb8b.png',
  executiveSofaStrategy: '/assets/aistudio/image_73df9636.png',
  vrIdeaLab: '/assets/aistudio/image_1e71dd22.png',
  dualDeskStudio: '/assets/aistudio/image_39833869.png',
  boardroomPieChart: '/assets/aistudio/image_6abd788b.png',
  isometricCompanyOS: '/assets/aistudio/image_6e478f9f.png',
  teamGrowthClimb: '/assets/aistudio/image_e5de7079.png',
  secondBrainMazeBulb: '/assets/aistudio/image_325e535e.png',
  strategicMazeThinker: '/assets/aistudio/image_4e538395.png',
  clockCalendarPlanner: '/assets/aistudio/image_ce36d90f.png',
  mindfulMeditationClock: '/assets/aistudio/image_7307a332.png',
  yellowClockTasks: '/assets/aistudio/image_84cbd4da.png',
  mobileProfileLauncher: '/assets/aistudio/image_1d1aa18f.png',
  laptopFinanceLedger: '/assets/aistudio/image_f55a3ea4.png',
  secondBrainPuzzleHead: '/assets/aistudio/image_81de8a00.png',
  mentalGardenWatering: '/assets/aistudio/image_b42bb9d2.png',
  bloomingMindGarden: '/assets/aistudio/image_3349b033.png',
  clientDealHandshake: '/assets/aistudio/image_cc88b829.png',
  developerCodeDesk: '/assets/aistudio/image_75c19751.png',
  onlineCourseLecture: '/assets/aistudio/image_7ae70ebe.png',
  bookStackReader: '/assets/aistudio/image_5471920d.png',
  relaxedFloorReader: '/assets/aistudio/image_42c746a3.png',
  zettelkastenBookLotus: '/assets/aistudio/image_cf1244e8.png',
  mathStudyChecklist: '/assets/aistudio/image_f05ad58a.png',
  globalCommunityNetwork: '/assets/aistudio/image_2ce78738.png',
  creativeDesignerCoffee: '/assets/aistudio/image_f70909f2.png',
  videoStudioCreator: '/assets/aistudio/image_1cad396b.png',
  socialMegaphoneCreator: '/assets/aistudio/image_496ea7b7.png',
} as const;

export const CATEGORY_BLUSH_ASSET: Record<TemplateCategory, string> = {
  'Personal Productivity': BLUSH_ASSETS.zettelkastenBookLotus,
  'Health & Fitness': BLUSH_ASSETS.bloomingMindGarden,
  Business: BLUSH_ASSETS.isometricCompanyOS,
  School: BLUSH_ASSETS.onlineCourseLecture,
  Finance: BLUSH_ASSETS.laptopFinanceLedger,
  Travel: BLUSH_ASSETS.globalCommunityNetwork,
};

const ALL_30_TEMPLATE_ILLUSTRATIONS: string[] = [
  BLUSH_ASSETS.yellowClockTasks, // 0: Task Tracker
  BLUSH_ASSETS.laptopFinanceLedger, // 1: Dopamine Menu & 31: Finance Tracker
  BLUSH_ASSETS.globalCommunityNetwork, // 2: Travel Planner
  BLUSH_ASSETS.mobileProfileLauncher, // 3: Travel Dashboard
  BLUSH_ASSETS.developerCodeDesk, // 4: Project Tracker
  BLUSH_ASSETS.clockCalendarPlanner, // 5: 12 Week Year Planner
  BLUSH_ASSETS.savingsJarsCalendar, // 6: Savings Tracker
  BLUSH_ASSETS.mobilePiggyPortfolio, // 7: Payday Budget
  BLUSH_ASSETS.vrIdeaLab, // 8: Prompts Library
  BLUSH_ASSETS.secondBrainPuzzleHead, // 9: Knowledge Base
  BLUSH_ASSETS.zettelkastenBookLotus, // 10: Second Brain
  BLUSH_ASSETS.bloomingMindGarden, // 11: Habit Tracker
  BLUSH_ASSETS.mindfulMeditationClock, // 12: Wheel of Life Template
  BLUSH_ASSETS.mentalGardenWatering, // 13: Habit Journal
  BLUSH_ASSETS.relaxedFloorReader, // 14: Symptom Tracker
  BLUSH_ASSETS.isometricCompanyOS, // 15: Freelance OS
  BLUSH_ASSETS.bookStackReader, // 16: Book Tracker
  BLUSH_ASSETS.teamGrowthClimb, // 17: OKRs Tracker
  BLUSH_ASSETS.strategicMazeThinker, // 18: GTD Dashboard
  BLUSH_ASSETS.mathStudyChecklist, // 19: Grocery List
  BLUSH_ASSETS.creativeDesignerCoffee, // 20: All-In-One Meal Planner
  BLUSH_ASSETS.expenseReceiptAlert, // 21: Expense Tracker
  BLUSH_ASSETS.boardroomPieChart, // 22: Budget Tracker
  BLUSH_ASSETS.clientDealHandshake, // 23: CRM Template
  BLUSH_ASSETS.secondBrainMazeBulb, // 24: Goal Tracker
  BLUSH_ASSETS.socialMegaphoneCreator, // 25: Content Calendar
  BLUSH_ASSETS.dualDeskStudio, // 26: Journal
  BLUSH_ASSETS.executiveSofaStrategy, // 27: Gift Tracker
  BLUSH_ASSETS.onlineCourseLecture, // 28: Vocabulary Builder
  BLUSH_ASSETS.videoStudioCreator, // 29: Content OS
];

const ALL_CARD_TINTS: string[] = [
  '#F7F6F3',
  '#EFF5FB',
  '#EFF7F3',
  '#F5F3FA',
];

function resolveTemplateAsset(_slug: string, _category: TemplateCategory, idx: number): string {
  return ALL_30_TEMPLATE_ILLUSTRATIONS[idx % ALL_30_TEMPLATE_ILLUSTRATIONS.length];
}

function resolveTemplateTint(slug: string, _category: TemplateCategory, idx: number): string {
  if (slug === 'second-brain') return '#F7F6F3';
  if (slug === 'finance-tracker') return '#EFF5FB';
  if (slug === 'habit-tracker') return '#EFF7F3';
  if (slug === 'freelance-os') return '#F5F3FA';
  if (slug === 'student-os') return '#EFF5FB';
  if (slug === 'researcher-os') return '#F5F3FA';
  if (slug === 'nexus-os') return '#EFF5FB';
  if (slug === 'book-tracker-os') return '#EFF7F3';
  if (slug === 'creator-os') return '#F5F3FA';
  if (slug === 'startup-os') return '#EFF7F3';
  if (slug === 'dopamine-menu') return '#F5F3FA';
  if (slug === 'travel-planner') return '#EFF7F3';
  if (slug === 'crm-template') return '#EFF5FB';
  if (slug === 'project-tracker') return '#EFF7F3';
  if (slug === 'content-os') return '#EFF5FB';
  return ALL_CARD_TINTS[idx % ALL_CARD_TINTS.length];
}

export const TEMPLATES: Template[] = RAW_TEMPLATES.map((item, idx) => {
  const pro = item.price > 0;
  const slug = toSlug(item.name);
  const hook = getTemplateHook(slug);
  return {
    id: idx + 1,
    name: item.name,
    slug,
    price: item.price,
    compareAt: item.compareAt,
    pro,
    category: item.category,
    summary: hook.cardHook,
    quickWin: hook.quickWin,
    description: [
      hook.heroLead,
      pro
        ? `${hook.buyerSignal} · Pay once, keep forever, works on Notion Free.`
        : `${hook.buyerSignal} · Duplicate in 60 seconds on Notion Free.`,
    ],
    whatsInside: buildWhatsInside(item.name, slug, item.category, pro),
    databaseCount:
      item.name === 'Student OS'
        ? 12
        : item.name === 'Researcher OS'
        ? 14
        : item.name === 'Nexus OS'
        ? 15
        : item.name === 'Book Tracker OS'
        ? 8
        : item.name === 'Creator OS'
        ? 12
        : item.name === 'Startup OS'
        ? 13
        : item.name === 'Dopamine Menu'
        ? 3
        : item.name === 'Travel Planner'
        ? 6
        : item.name === 'CRM Template'
        ? 10
        : item.name === 'Project Tracker'
        ? 7
        : pro
        ? item.price >= 39
          ? 8
          : 4
        : 2,
    viewsCount:
      item.name === 'Student OS'
        ? 24
        : item.name === 'Researcher OS'
        ? 28
        : item.name === 'Nexus OS'
        ? 32
        : item.name === 'Book Tracker OS'
        ? 22
        : item.name === 'Creator OS'
        ? 26
        : item.name === 'Startup OS'
        ? 28
        : item.name === 'Dopamine Menu'
        ? 10
        : item.name === 'Travel Planner'
        ? 12
        : item.name === 'CRM Template'
        ? 18
        : item.name === 'Project Tracker'
        ? 16
        : pro
        ? item.price >= 39
          ? 18
          : 9
        : 4,
    version: pro ? 'v4.2' : 'v2.4',
    illustrationUrl: resolveTemplateAsset(slug, item.category, idx),
    cardTint: resolveTemplateTint(slug, item.category, idx),
  };
});

export const APPS: AppItem[] = [
  {
    name: 'Menu',
    slug: 'menu',
    tagline: 'Your menu for everything.',
    icon: 'grid',
    description:
      'A fast command bar and personal launcher that keeps your daily links, routines, and quick notes one keystroke away.',
    platform: 'Web · macOS · iOS',
    priceLabel: 'Free / $4 mo',
    illustrationUrl: BLUSH_ASSETS.mobileProfileLauncher,
    cardTint: '#F2F7F4',
    features: [
      {
        title: 'Keyboard-First Launcher',
        body: 'Summon your most-used workflows, Notion pages, and snippets in under 50 milliseconds.',
      },
      {
        title: 'Daily Context Menus',
        body: 'Group actions by time of day: Morning Routine, Deep Work, or Wind Down, without extra clutter.',
      },
      {
        title: 'Instant Sync',
        body: 'Changes propagate across desktop and mobile automatically with offline-first local storage.',
      },
    ],
  },
  {
    name: 'Journal',
    slug: 'journal',
    tagline: 'Simple, intuitive journaling.',
    icon: 'book',
    description:
      'A distraction-free daily writing space with guided evening reflections, streak tracking, and plain-text export.',
    platform: 'Web · iOS · Android',
    priceLabel: 'Free / $3 mo',
    illustrationUrl: BLUSH_ASSETS.relaxedFloorReader,
    cardTint: '#F2F6FB',
    features: [
      {
        title: 'One-Page Daily Canvas',
        body: 'Open the app and start typing immediately. No nested folders or formatting toolbars in your way.',
      },
      {
        title: 'Mindful Prompts',
        body: 'Rotate through short morning clarity and evening review questions built for three-minute reflection.',
      },
      {
        title: 'Private & Exportable',
        body: 'Private, encrypted entries with one-click export to Markdown or Notion.',
      },
    ],
  },
  {
    name: 'Experiments',
    slug: 'experiments',
    tagline: 'Live life as an experiment.',
    icon: 'flask',
    description:
      'Design 7-day, 14-day, and 30-day personal habits as structured hypotheses, track daily adherence, and review clear outcomes.',
    platform: 'Web · iOS',
    priceLabel: 'Free / $5 mo',
    illustrationUrl: BLUSH_ASSETS.vrIdeaLab,
    cardTint: '#F5F4F8',
    features: [
      {
        title: 'Hypothesis-Driven Habits',
        body: 'Frame routines as testable experiments with a clear duration, daily check-in, and measurable result.',
      },
      {
        title: 'Visual Adherence Grid',
        body: 'Spot patterns at a glance with a monochrome contribution matrix and completion rate metrics.',
      },
      {
        title: 'Post-Experiment Retrospectives',
        body: 'Decide what to keep, adjust, or discard at the end of each cycle.',
      },
    ],
  },
  {
    name: 'SyncTasks',
    slug: 'sync-tasks',
    tagline: 'A minimalist to-do app.',
    icon: 'check-circle',
    description:
      'Fast, plain-text task management with two-way Notion database synchronization and natural-language due dates.',
    platform: 'Web · macOS · iOS',
    priceLabel: 'Free / $5 mo',
    illustrationUrl: BLUSH_ASSETS.yellowClockTasks,
    cardTint: '#F7F6F3',
    features: [
      {
        title: 'Two-Way Notion Sync',
        body: 'Check off a task in SyncTasks and watch your Notion Second Brain or Task Tracker update in real time.',
      },
      {
        title: 'Today & Someday Views',
        body: 'Keep your daily list intentionally short while holding backlog items safely out of sight.',
      },
      {
        title: 'Offline Speed',
        body: 'Instant startup and zero loading spinners whether you are on a flight or at your desk.',
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is a Notion template?',
    answer:
      'A Notion template is a ready-made workspace you can copy into your own Notion account in one click. Instead of spending a weekend wiring databases and views from scratch, you start with a working setup and adapt it to how you actually work.',
  },
  {
    question: 'Why pay for Notion templates?',
    answer:
      'Paid workspaces save you dozens of hours of trial and error. You pay once for lifetime access, free future updates, and a layout refined through years of real daily use.',
  },
  {
    question: 'Can I use this with a free Notion account?',
    answer:
      "Yes. Every template works on Notion's free Personal plan. No paid Notion subscription is required to duplicate or use any template in the shop.",
  },
  {
    question: 'How can I access the private Circle community?',
    answer:
      "Every paid template includes access to the private Circle community. You'll find your invite link in your purchase receipt and in your account dashboard after signing in.",
  },
  {
    question: 'Do you offer educational or nonprofit discounts?',
    answer:
      "Yes. Students, educators, and registered nonprofits can request a discount. Get in touch from your institutional email address with proof of status, and we'll send you a discount code.",
  },
  {
    question: 'What is your refund policy?',
    answer:
      'Because templates are digital products delivered instantly, all sales are final. If a template arrives broken or not as described, contact support within 14 days of purchase and we will make it right.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'How I organize my life in Notion',
    slug: 'how-i-organize-my-life-in-notion',
    date: 'October 28, 2026',
    readTime: '5 min read',
    category: 'Systems',
    excerpt:
      'A look inside the four interconnected databases — Projects, Areas, Resources, and Archive — that run my entire personal and creative workflow.',
    paragraphs: [
      'Most Notion workspaces fail for one simple reason: they prioritize decoration over retrieval. When you spend more time maintaining cover banners and widgets than capturing real work, the system becomes a chore rather than a tool.',
      'Over the past four years, I have stripped my personal workspace down to four core databases modeled on Tiago Forte’s PARA method: Projects, Areas, Resources, and Archive — paired with a single unified Task & Note inbox.',
      'Every morning starts on a single Today dashboard. It surfaces only tasks due today, active projects in progress, and a quick-capture scratchpad. Everything else stays tucked away until my weekly review on Sunday evening.',
      'When building your own system, resist adding a new database until an existing one breaks. Monochrome formatting, consistent property naming, and one-click filters will outlast complex formulas every single time.',
    ],
    takeaways: [
      'Capture everything into one unified Inbox before sorting by project or area.',
      'Limit your daily dashboard to Today’s tasks and active projects.',
      'Schedule a 15-minute Sunday review to clear your inbox and archive completed work.',
    ],
  },
  {
    title: 'The 12 Week Year, explained',
    slug: 'the-12-week-year-explained',
    date: 'September 19, 2026',
    readTime: '4 min read',
    category: 'Productivity',
    excerpt:
      'Why annual goals create a false sense of time — and how compressing your execution horizon to 12 weeks transforms focus.',
    paragraphs: [
      'Annual planning has a structural flaw: in January, December feels infinitely far away. That distance breeds procrastination until the final quarter of the year.',
      'In The 12 Week Year, Brian Moran proposes replacing annual goals with 12-week execution sprints. In this model, a week is no longer 1/52nd of a year — a week is an entire month of your 12-week cycle.',
      'To put this into practice in Notion, pick no more than two primary goals for the next 12 weeks. Break each goal down into recurring weekly lead indicators (actions you control directly) rather than lag indicators (results you hope for).',
      'At the end of week 12, take a 7-day buffer week to review your execution score, celebrate progress, and reset your workspace for the next sprint.',
    ],
    takeaways: [
      'Choose 1 to 2 high-impact goals per 12-week cycle.',
      'Track weekly lead actions (e.g., "Write 3 drafts/week") alongside outcomes.',
      'Score your weekly execution percentage every Friday afternoon.',
    ],
  },
  {
    title: 'Digital minimalism for your phone',
    slug: 'digital-minimalism-for-your-phone',
    date: 'August 11, 2026',
    readTime: '3 min read',
    category: 'Minimalism',
    excerpt:
      'Practical steps to turn your smartphone from an attention slot machine back into a calm, intentional tool.',
    paragraphs: [
      'Your phone screen is the most contested real estate in your life. Every red badge, algorithmic feed, and colorful app icon is engineered to trigger an impulsive check.',
      'Reclaiming your attention does not require throwing away your smartphone. Start by removing every social and news app from your home screen, leaving only utilities: Calendar, Notes, Maps, and your task manager.',
      'Switch your wallpaper to a solid monochrome background and enable a grayscale color filter via your phone’s accessibility shortcut. Without candy-colored triggers, screen time drops naturally within 48 hours.',
      'Pair a stripped-back home screen with fixed check-in windows — and let your phone serve your schedule instead of dictating it.',
    ],
    takeaways: [
      'Keep your primary home screen limited to 4–6 essential utility apps.',
      'Disable non-human notifications (keep only direct messages and calendar alerts).',
      'Use a clean monochrome wallpaper and accessibility grayscale shortcut.',
    ],
  },
];

export const UPDATES_LIST: UpdateEntry[] = [
  {
    version: '2026.12',
    date: 'December 2026',
    title: 'Creator OS, Startup OS & Full 45-Template Catalog',
    changes: [
      'Shipped Creator OS (12 databases, 26 views) for content pipelines, sponsor deals, and digital product revenue.',
      'Shipped Startup OS (13 databases, 28 views) with live burn-rate runway, fundraising pipeline, and quarterly OKRs.',
      'Unified all 45 templates (22 free, 23 PRO) with interactive live browser previews and matching editorial mascots.',
    ],
  },
  {
    version: '2026.11',
    date: 'November 2026',
    title: 'Second Brain 5.0 & Instant Automated Delivery',
    changes: [
      'Introduced one-click Notion Workspace Duplicator and instant license provisioning across the catalog.',
      'Added native Stripe & Lemon Squeezy multi-currency checkout with instant receipt generation.',
      'Refined Second Brain mobile quick-capture view and automated weekly review formulas.',
    ],
  },
  {
    version: '2026.08',
    date: 'August 2026',
    title: 'Finance Tracker Multi-Account Rollups',
    changes: [
      'Added automated net-worth tracking and recurring subscription renewal alerts.',
      'New grayscale chart views compatible with Notion native charts.',
      'Added Payday Budget and Savings Tracker 2.0 updates for all existing customers.',
    ],
  },
  {
    version: '2026.05',
    date: 'May 2026',
    title: 'SyncTasks & Experiments Web Apps Launch',
    changes: [
      'Launched SyncTasks with real-time two-way Notion database synchronization.',
      'Released Experiments app for tracking 7-day and 30-day habit hypotheses.',
      'Added global Ctrl+K / Ctrl+M navigation command overlay across the storefront.',
    ],
  },
  {
    version: '2026.01',
    date: 'January 2026',
    title: '2026 Template Catalog Refresh',
    changes: [
      'Updated all 22 free templates and PRO operating systems for Notion’s latest database layout engine.',
      'Added Dopamine Menu, Prompts Library, and Running Tracker to the free collection.',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    quote:
      'Before switching to Second Brain, our product specs and research lived across four separate apps. Consolidating into Resonance’s PARA workspace cut weekly planning overhead by 4.5 hours for our design team.',
    outcomeMetric: '4.5 hrs saved weekly',
    author: 'Hannah Lin',
    role: 'Product Designer',
    organization: 'Chai Craft Co.',
    avatarUrl: '/assets/avatars/creator_hannah_lin.jpg',
    templateUsed: 'Second Brain',
    templateSlug: 'second-brain',
    surfaceTint: '#F7F6F3',
    accentInk: '#37352F',
    illustrationUrl: BLUSH_ASSETS.creativeDesignerCoffee,
  },
  {
    id: 'rev-2',
    quote:
      'I abandoned complex spreadsheets every spring until I duplicated the Finance Tracker. It took ten minutes to set up, caught $340 in forgotten SaaS subscriptions, and raised my monthly savings rate from 22% to 41%.',
    outcomeMetric: '+19% savings rate in 90 days',
    author: 'David Morales',
    role: 'Indie Software Engineer',
    organization: 'LedgerBox',
    avatarUrl: '/assets/avatars/creator_david_morales.jpg',
    templateUsed: 'Finance Tracker',
    templateSlug: 'finance-tracker',
    surfaceTint: '#F4F7FA',
    accentInk: '#37352F',
    illustrationUrl: BLUSH_ASSETS.teamGrowthClimb,
  },
  {
    id: 'rev-3',
    quote:
      'Running a small studio meant client proposals, invoices, and sprint deliverables were constantly scattered. Freelance OS turned my Notion sidebar into a clear client workspace and helped me close $48k in retainers.',
    outcomeMetric: '12 client pipelines unified',
    author: 'Priya Nair',
    role: 'Creative Director',
    organization: 'Studio Nair',
    avatarUrl: '/assets/avatars/creator_priya_nair.jpg',
    templateUsed: 'Freelance OS',
    templateSlug: 'freelance-os',
    surfaceTint: '#F4F8F5',
    accentInk: '#37352F',
    illustrationUrl: BLUSH_ASSETS.clientDealHandshake,
  },
  {
    id: 'rev-4',
    quote:
      'Breaking annual goals into 12-week sprints changed how I write and ship weekly essays. The Notion layout keeps every distraction out of sight so I can open my workspace at 7 AM and start writing right away.',
    outcomeMetric: '94% weekly task completion',
    author: 'Thomas Lind',
    role: 'Operations Consultant',
    organization: 'Deccan Wire',
    avatarUrl: '/assets/avatars/creator_thomas_lind.jpg',
    templateUsed: '12 Week Year Planner',
    templateSlug: '12-week-year-planner',
    surfaceTint: '#F7F5FA',
    accentInk: '#37352F',
    illustrationUrl: BLUSH_ASSETS.executiveSofaStrategy,
  },
];

