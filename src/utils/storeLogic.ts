import {
  ALL_ACCESS_PRICE,
  CATEGORIES,
  Category,
  Template,
  TEMPLATES,
} from '../data/catalog';

export type PaymentProvider = 'stripe' | 'lemonsqueezy';

export interface CheckoutInput {
  email: string;
  fullName?: string;
  provider: PaymentProvider;
  cardNumber?: string;
  expiry?: string;
  cvc?: string;
  promoCode?: string;
  price: number;
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: {
    email?: string;
    fullName?: string;
    cardNumber?: string;
    expiry?: string;
    cvc?: string;
    promoCode?: string;
  };
}

export interface DigitalDeliveryPackage {
  orderId: string;
  licenseKey: string;
  itemName: string;
  itemSlug: string;
  provider: PaymentProvider;
  amountPaid: number;
  customerEmail: string;
  purchasedAt: string;
  notionDuplicateUrl: string;
  circleCommunityInviteUrl?: string;
  blueprintMarkdown: string;
}

export function formatPrice(price: number): string {
  return `$${price}`;
}

export function isProTemplate(price: number): boolean {
  return price > 0;
}

export type PriceFilter = 'all' | 'free' | 'pro';
export type TemplateSortOrder = 'featured' | 'price-asc' | 'price-desc' | 'most-dbs';

export interface QuickJumpItem {
  id: string;
  label: string;
  subtitle: string;
  path: string;
  group: 'Template' | 'App' | 'Page';
  meta: string;
}

const CORE_QUICK_JUMP_PAGES: QuickJumpItem[] = [
  { id: 'page-home', label: 'Home', subtitle: 'Resonance Notion storefront', path: '/', group: 'Page', meta: 'Overview' },
  {
    id: 'page-templates',
    label: 'All Templates',
    subtitle: `Browse all ${TEMPLATES.length} Notion workspaces`,
    path: '/templates',
    group: 'Page',
    meta: `${TEMPLATES.length} items`,
  },
  { id: 'page-second-brain', label: 'Second Brain', subtitle: 'Flagship PARA system — half off', path: '/second-brain', group: 'Page', meta: '$39' },
  { id: 'page-finance', label: 'Finance Tracker', subtitle: 'Subscriptions, budgets & net worth', path: '/finance-tracker', group: 'Page', meta: '$39' },
  { id: 'page-all-access', label: 'All Access Bundle', subtitle: 'Every Pro Notion template forever', path: '/all-access', group: 'Page', meta: '$99' },
  { id: 'page-custom', label: 'Custom Notion Builds', subtitle: 'Request a tailored workspace', path: '/#custom-notion-builds', group: 'Page', meta: 'Studio' },
  { id: 'page-apps', label: 'Apps by Resonance', subtitle: 'Small companion tools for Notion', path: '/apps', group: 'Page', meta: '4 apps' },
  { id: 'page-blog', label: 'Blog & Guides', subtitle: 'Essays on digital minimalism', path: '/blog', group: 'Page', meta: 'Reading' },
  { id: 'page-about', label: 'About', subtitle: 'Our studio philosophy', path: '/about', group: 'Page', meta: 'Company' },
  { id: 'page-updates', label: 'Updates & Changelog', subtitle: 'Recent template releases', path: '/updates', group: 'Page', meta: 'Changelog' },
];

export function filterTemplates(
  templates: Template[],
  category: Category,
  searchQuery = '',
  priceFilter: PriceFilter = 'all'
): Template[] {
  const normalizedSearch = searchQuery.trim().toLowerCase();
  return templates.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesPrice =
      priceFilter === 'all' ||
      (priceFilter === 'free' && !item.pro) ||
      (priceFilter === 'pro' && item.pro);
    const matchesSearch =
      normalizedSearch === '' ||
      item.name.toLowerCase().includes(normalizedSearch) ||
      item.category.toLowerCase().includes(normalizedSearch) ||
      item.summary.toLowerCase().includes(normalizedSearch);
    return matchesCategory && matchesPrice && matchesSearch;
  });
}

export function sortTemplates(
  templates: Template[],
  sortOrder: TemplateSortOrder = 'featured'
): Template[] {
  if (sortOrder === 'featured') return [...templates];

  const sorted = [...templates];
  if (sortOrder === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price || b.databaseCount - a.databaseCount);
  } else if (sortOrder === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price || b.databaseCount - a.databaseCount);
  } else if (sortOrder === 'most-dbs') {
    sorted.sort((a, b) => b.databaseCount - a.databaseCount || b.viewsCount - a.viewsCount);
  }
  return sorted;
}

export function filterAndSortTemplates(
  templates: Template[],
  options: {
    category: Category;
    searchQuery?: string;
    priceFilter?: PriceFilter;
    sortOrder?: TemplateSortOrder;
  }
): Template[] {
  const filtered = filterTemplates(
    templates,
    options.category,
    options.searchQuery ?? '',
    options.priceFilter ?? 'all'
  );
  return sortTemplates(filtered, options.sortOrder ?? 'featured');
}

export function searchCatalogQuickJump(
  query: string,
  templates: Template[] = TEMPLATES,
  apps: Array<{ slug: string; name: string; tagline: string; priceLabel: string }> = [],
  limit = 8
): QuickJumpItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const templateMatches: Array<{ score: number; item: QuickJumpItem }> = [];
  for (const t of templates) {
    const nameLower = t.name.toLowerCase();
    const catLower = t.category.toLowerCase();
    const sumLower = t.summary.toLowerCase();
    let score = 0;
    if (nameLower === q) score = 100;
    else if (nameLower.startsWith(q)) score = 80;
    else if (nameLower.includes(q)) score = 60;
    else if (catLower.includes(q)) score = 35;
    else if (sumLower.includes(q)) score = 20;

    if (score > 0) {
      templateMatches.push({
        score,
        item: {
          id: `tpl-${t.slug}`,
          label: t.name,
          subtitle: `${t.category} · ${t.databaseCount} DBs`,
          path: `/templates/${t.slug}`,
          group: 'Template',
          meta: t.pro ? formatPrice(t.price) : 'Free',
        },
      });
    }
  }

  for (const app of apps) {
    const hay = `${app.name} ${app.tagline}`.toLowerCase();
    if (hay.includes(q)) {
      templateMatches.push({
        score: app.name.toLowerCase().startsWith(q) ? 75 : 45,
        item: {
          id: `app-${app.slug}`,
          label: app.name,
          subtitle: app.tagline,
          path: `/apps/${app.slug}`,
          group: 'App',
          meta: app.priceLabel,
        },
      });
    }
  }

  for (const page of CORE_QUICK_JUMP_PAGES) {
    const hay = `${page.label} ${page.subtitle}`.toLowerCase();
    if (hay.includes(q)) {
      templateMatches.push({
        score: page.label.toLowerCase().startsWith(q) ? 70 : 40,
        item: page,
      });
    }
  }

  return templateMatches
    .sort((a, b) => b.score - a.score || a.item.label.localeCompare(b.item.label))
    .slice(0, limit)
    .map((entry) => entry.item);
}

export function formatCardNumberInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function getCategoryCounts(templates: Template[] = TEMPLATES): Record<Category, number> {
  const counts: Record<Category, number> = {
    All: templates.length,
    'Health & Fitness': 0,
    'Personal Productivity': 0,
    Business: 0,
    School: 0,
    Finance: 0,
    Travel: 0,
  };

  for (const t of templates) {
    counts[t.category] += 1;
  }

  return counts;
}

export function calculateDiscountedPrice(
  basePrice: number,
  promoCode = ''
): {
  finalPrice: number;
  discountAmount: number;
  appliedCode: string | null;
} {
  if (basePrice <= 0) {
    return { finalPrice: 0, discountAmount: 0, appliedCode: null };
  }

  const code = promoCode.trim().toUpperCase();
  if (code === 'ORGANIZE2026' || code === 'RESONANCE50' || code === 'LUMINA50' || code === 'LUMEN50' || code === 'EASLO50') {
    const discountAmount = Math.round(basePrice * 0.5 * 100) / 100;
    return {
      finalPrice: Math.max(0, Number((basePrice - discountAmount).toFixed(2))),
      discountAmount,
      appliedCode: code,
    };
  }

  if (code === 'STUDENT25' || code === 'EDU25') {
    const discountAmount = Math.round(basePrice * 0.25 * 100) / 100;
    return {
      finalPrice: Math.max(0, Number((basePrice - discountAmount).toFixed(2))),
      discountAmount,
      appliedCode: code,
    };
  }

  return { finalPrice: basePrice, discountAmount: 0, appliedCode: null };
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateAuthForm(
  email: string,
  password: string,
  isSignUp = false
): { valid: boolean; errors: { email?: string; password?: string } } {
  const errors: { email?: string; password?: string } = {};

  if (!email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!validateEmail(email)) {
    errors.email = 'Please enter a valid email address (e.g., name@domain.com).';
  }

  if (!password) {
    errors.password = 'Please enter your password.';
  } else if (isSignUp && password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  } else if (!isSignUp && password.length < 6) {
    errors.password = 'Password must be at least 6 characters long.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCheckoutInput(input: CheckoutInput): CheckoutValidationResult {
  const errors: CheckoutValidationResult['errors'] = {};

  if (!input.email.trim()) {
    errors.email = 'Email address is required for instant template delivery.';
  } else if (!validateEmail(input.email)) {
    errors.email = 'Enter a valid email address to receive your Notion template link.';
  }

  const { finalPrice, appliedCode } = calculateDiscountedPrice(input.price, input.promoCode);

  if (input.promoCode && input.promoCode.trim() !== '' && !appliedCode && input.price > 0) {
    errors.promoCode = 'Unrecognized discount code. Try ORGANIZE2026 or STUDENT25.';
  }

  if (finalPrice > 0) {
    const digits = (input.cardNumber || '').replace(/\s+/g, '');
    if (!digits || digits.length < 12 || !/^\d+$/.test(digits)) {
      errors.cardNumber = 'Enter a valid card number (minimum 12 digits).';
    }

    const exp = (input.expiry || '').trim();
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp)) {
      errors.expiry = 'Use MM/YY format.';
    }

    const cvc = (input.cvc || '').trim();
    if (!/^\d{3,4}$/.test(cvc)) {
      errors.cvc = '3-4 digit CVC required.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash >>> 0);
}

export function serializeSafeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function isSafeHttpsUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 2048 || /[\u0000-\u001F\u007F]/.test(trimmed)) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

export function sanitizeSlugForFilename(slug: string): string {
  const cleaned = slug
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 64);
  return cleaned || 'workspace';
}

export function parseStoredDeliveries(raw: string | null): DigitalDeliveryPackage[] {
  if (!raw || raw.length > 250_000) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const safePackages: DigitalDeliveryPackage[] = [];

    for (const entry of parsed.slice(0, 100)) {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      const rec = entry as Record<string, unknown>;
      const orderId = typeof rec.orderId === 'string' ? rec.orderId.trim().slice(0, 40) : '';
      const licenseKey = typeof rec.licenseKey === 'string' ? rec.licenseKey.trim().slice(0, 80) : '';
      const itemName = typeof rec.itemName === 'string' ? rec.itemName.trim().slice(0, 120) : '';
      const rawSlug = typeof rec.itemSlug === 'string' ? rec.itemSlug : '';
      const itemSlug = sanitizeSlugForFilename(rawSlug);
      const provider: PaymentProvider =
        rec.provider === 'lemonsqueezy' ? 'lemonsqueezy' : 'stripe';
      const amountPaid =
        typeof rec.amountPaid === 'number' && Number.isFinite(rec.amountPaid) && rec.amountPaid >= 0
          ? rec.amountPaid
          : 0;
      const customerEmail =
        typeof rec.customerEmail === 'string' ? rec.customerEmail.trim().slice(0, 254) : '';
      const purchasedAt =
        typeof rec.purchasedAt === 'string' ? rec.purchasedAt.trim().slice(0, 32) : '';
      const notionDuplicateUrl = isSafeHttpsUrl(rec.notionDuplicateUrl)
        ? rec.notionDuplicateUrl
        : '';
      const circleCommunityInviteUrl = isSafeHttpsUrl(rec.circleCommunityInviteUrl)
        ? rec.circleCommunityInviteUrl
        : undefined;
      const blueprintMarkdown =
        typeof rec.blueprintMarkdown === 'string'
          ? rec.blueprintMarkdown.slice(0, 20_000)
          : '';

      if (!orderId || !licenseKey || !itemName || !rawSlug.trim() || !notionDuplicateUrl) {
        continue;
      }

      safePackages.push({
        orderId,
        licenseKey,
        itemName,
        itemSlug,
        provider,
        amountPaid,
        customerEmail,
        purchasedAt,
        notionDuplicateUrl,
        circleCommunityInviteUrl,
        blueprintMarkdown,
      });
    }

    return safePackages;
  } catch {
    return [];
  }
}

export function generateDeliveryPackage(params: {
  itemName: string;
  itemSlug: string;
  price: number;
  provider: PaymentProvider;
  customerEmail: string;
  whatsInside?: string[];
}): DigitalDeliveryPackage {
  const safeSlug = sanitizeSlugForFilename(params.itemSlug);
  const safeEmail = params.customerEmail.trim().slice(0, 254);
  const seed = hashSeed(`${safeSlug}:${safeEmail}`);
  const blockA = seed.toString(36).toUpperCase().padStart(4, '0').slice(0, 4);
  const blockB = ((seed * 31) >>> 0).toString(36).toUpperCase().padStart(4, '0').slice(0, 4);
  const orderNum = (100000 + (seed % 900000)).toString();

  const licenseKey = `RESONANCE-${params.price > 0 ? 'PRO' : 'FREE'}-${blockA}-${blockB}`;
  const orderId = `ORD-${orderNum}`;
  const notionDuplicateUrl = `https://www.notion.so/resonance/${safeSlug}-${blockA.toLowerCase()}?duplicate=true`;

  const insideList = (
    params.whatsInside || [
      `Master ${params.itemName} Notion Database`,
      'Quick-capture inbox and automated rollup views',
      'Minimalist monochrome icon pack',
    ]
  )
    .map((line) => `- [x] ${line}`)
    .join('\n');

  const blueprintMarkdown = `# ${params.itemName} — Resonance Notion Setup Guide
Order ID: ${orderId}
License Key: ${licenseKey}
Licensed To: ${safeEmail}
Amount Paid: $${params.price} USD

## 1. One-Click Notion Duplication
Open the link below and click **Duplicate** in the top-right corner of your Notion workspace:
${notionDuplicateUrl}

## 2. Included Databases & Views
${insideList}

## 3. Quick Setup Guide
1. Open the duplication link above while signed into your Notion account.
2. Pin "${params.itemName}" to your Notion sidebar Favorites for quick daily access.
3. Use Ctrl/Cmd + K inside Notion to jump directly to this page anytime.
${
  params.price > 0
    ? '\n## 4. Private Circle Community\nInvite URL: https://community.resonance.co/invite/' + blockB.toLowerCase()
    : ''
}
`;

  return {
    orderId,
    licenseKey,
    itemName: params.itemName,
    itemSlug: safeSlug,
    provider: params.provider,
    amountPaid: params.price,
    customerEmail: safeEmail,
    purchasedAt: new Date().toISOString().slice(0, 10),
    notionDuplicateUrl,
    circleCommunityInviteUrl:
      params.price > 0 ? `https://community.resonance.co/invite/${blockB.toLowerCase()}` : undefined,
    blueprintMarkdown,
  };
}

export function getProTemplatesTotalValue(templates: Template[] = TEMPLATES): {
  individualTotal: number;
  allAccessPrice: number;
  savings: number;
  proCount: number;
} {
  const proItems = templates.filter((t) => t.pro);
  const individualTotal = proItems.reduce((sum, item) => sum + item.price, 0);
  return {
    individualTotal,
    allAccessPrice: ALL_ACCESS_PRICE,
    savings: Math.max(0, individualTotal - ALL_ACCESS_PRICE),
    proCount: proItems.length,
  };
}

export interface CustomBriefInput {
  email: string;
  purpose: string;
  audience: string;
  designStyle: string;
}

export function validateCustomBrief(input: CustomBriefInput): {
  valid: boolean;
  error?: string;
} {
  if (!input.purpose || input.purpose.trim().length < 12) {
    return {
      valid: false,
      error: 'Tell us briefly what this workspace should help you do (at least 12 characters).',
    };
  }
  if (!input.email || !validateEmail(input.email)) {
    return {
      valid: false,
      error: 'Enter a valid email address so we can send your custom scope plan.',
    };
  }
  return { valid: true };
}

export { CATEGORIES };

