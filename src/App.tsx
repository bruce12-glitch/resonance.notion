/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  X,
} from 'lucide-react';
import {
  APPS,
  BLOG_POSTS,
  BLUSH_ASSETS,
  CATEGORIES,
  Category,
  TEMPLATES,
} from './data/catalog';
import {
  DigitalDeliveryPackage,
  filterAndSortTemplates,
  getCategoryCounts,
  parseStoredDeliveries,
  PriceFilter,
  serializeSafeJsonLd,
  TemplateSortOrder,
} from './utils/storeLogic';
import { stripBasePath, toHistoryUrl } from './utils/assetPath';
import {
  AppCard,
  FaqAccordion,
  Footer,
  Header,
  LibraryModal,
  MenuOverlay,
  PromoBanner,
  TemplateCard,
  TestimonialsSection,
} from './components/Chrome';
import { CheckoutModal, CheckoutTarget } from './components/CheckoutModal';
import {
  BlushAssetImage,
  FeatureMedia,
  UltraHdSvgFilter,
} from './components/CoversAndIllustrations';
import {
  AllAccessPage,
  AppsPage,
  AuthPage,
  BlogPage,
  FlagshipProductPage,
  StaticInfoPage,
  TemplateDetailPage,
} from './components/SecondaryPages';
import { CustomTemplateSection } from './components/CustomTemplateSection';

const STORAGE_KEY = 'lumina_purchased_deliveries_v1';
const HERO_ENTRANCE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_PATHWAY_CARDS: Array<{
  id: 'life' | 'work' | 'idea';
  title: string;
  subtitle: string;
  href: string;
}> = [
  {
    id: 'life',
    title: 'For your life',
    subtitle: 'Calm daily rhythms that stick.',
    href: '/second-brain',
  },
  {
    id: 'work',
    title: 'For your work',
    subtitle: 'Clients, projects & cash flow.',
    href: '/templates?category=Business',
  },
  {
    id: 'idea',
    title: 'For your next idea',
    subtitle: 'Turn sparks into shipped work.',
    href: '/apps',
  },
];

const HOME_FEATURE_SPLITS: Array<{
  kind: 'second-brain' | 'finance' | 'minimalism';
  eyebrow: string;
  eyebrowTint: string;
  eyebrowInk: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  href: string;
  mediaFirst?: boolean;
}> = [
  {
    kind: 'second-brain',
    eyebrow: 'Most Popular · Half Off ($39 vs $79)',
    eyebrowTint: '#EBF3FC',
    eyebrowInk: '#2383E2',
    title: 'Your head is for thinking clearly, not holding fifty open loops.',
    description:
      'Get ideas out of your head in five seconds and start Monday knowing exactly what matters.',
    bullets: [
      'One capture inbox feeding Projects, Areas, Resources, and Archive',
      'A 10-minute Sunday reset so Monday morning never feels scattered',
    ],
    ctaLabel: 'See Inside Second Brain',
    href: '/second-brain',
  },
  {
    kind: 'finance',
    eyebrow: 'Pays For Itself In One Afternoon',
    eyebrowTint: '#E7F4F0',
    eyebrowInk: '#0F7B6C',
    title: 'Expose the silent leaks draining your bank account every month.',
    description:
      'Put forgotten auto-renewals, true net worth, and your real savings rate on one private page.',
    bullets: [
      'Flags stealth annual renewals before they ambush your credit card',
      'Live savings rate, hard category caps, and multi-account totals',
    ],
    ctaLabel: 'See Inside Finance Tracker',
    href: '/finance-tracker',
    mediaFirst: true,
  },
  {
    kind: 'minimalism',
    eyebrow: 'Start Free · 22 Free Workspaces',
    eyebrowTint: '#F1F1EF',
    eyebrowInk: '#37352F',
    title: 'Try the free ones before you spend a dollar.',
    description:
      'Duplicate any of our 22 free Notion workspaces in a minute. No paywalls and no subscriptions.',
    bullets: [
      'Habits, groceries, reading lists, budgets, and class desks included',
      'Runs smoothly on Notion’s free plan across desktop and phone',
    ],
    ctaLabel: 'Browse Free Templates',
    href: '/templates',
  },
];

function parseLocationState(): { pathname: string; category: Category } {
  const pathname = stripBasePath(window.location.pathname || '/');
  const params = new URLSearchParams(window.location.search);
  const rawCat = params.get('category');
  const validCat = CATEGORIES.find((c) => c === rawCat) || 'All';
  return { pathname, category: validCat };
}

export default function App() {
  const [routeState, setRouteState] = useState(parseLocationState);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortOrder, setSortOrder] = useState<TemplateSortOrder>('featured');
  const [checkoutTarget, setCheckoutTarget] = useState<CheckoutTarget | null>(
    null
  );
  const [activeDelivery, setActiveDelivery] =
    useState<DigitalDeliveryPackage | null>(null);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [purchases, setPurchases] = useState<DigitalDeliveryPackage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return parseStoredDeliveries(saved);
    } catch {
      return [];
    }
  });

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const prefersReducedMotion = useReducedMotion();

  const purchasedSlugs = useMemo(
    () => new Set(purchases.map((p) => p.itemSlug)),
    [purchases]
  );

  const navigate = useCallback((targetUrl: string) => {
    const [rawPath, hash] = targetUrl.split('#');
    if (hash) {
      const currentPath = stripBasePath(window.location.pathname || '/');
      const canStayHere =
        hash === 'custom-notion-builds' &&
        (currentPath === '/' || currentPath === '/templates');
      const nextAppUrl = canStayHere ? `${currentPath}#${hash}` : targetUrl;
      window.history.pushState({}, '', toHistoryUrl(nextAppUrl));
      if (!canStayHere) {
        setRouteState(parseLocationState());
      }
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return;
    }

    window.history.pushState({}, '', toHistoryUrl(rawPath || '/'));
    setRouteState(parseLocationState());
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const selectCategory = useCallback((cat: Category) => {
    const nextUrl =
      cat === 'All'
        ? '/templates'
        : `/templates?category=${encodeURIComponent(cat)}`;
    window.history.pushState({}, '', toHistoryUrl(nextUrl));
    setRouteState({ pathname: '/templates', category: cat });
  }, []);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRouteState(parseLocationState());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global Ctrl+K / Cmd+K & Ctrl+M shortcut for Quick Jump overlay, plus '/' to focus catalog search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const lowerKey = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && (lowerKey === 'k' || lowerKey === 'm')) {
        e.preventDefault();
        setMenuOpen((prev) => !prev);
        return;
      }
      if (
        e.key === '/' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        routeState.pathname === '/templates'
      ) {
        const tag = (document.activeElement?.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') {
          e.preventDefault();
          searchInputRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [routeState.pathname]);

  // Dynamic Document Title across all routes
  useEffect(() => {
    const { pathname } = routeState;
    if (pathname === '/templates') {
      document.title = 'Notion Templates | Resonance';
    } else if (pathname === '/') {
      document.title = 'Resonance';
    } else if (pathname === '/second-brain') {
      document.title = 'Second Brain | Resonance';
    } else if (pathname === '/finance-tracker') {
      document.title = 'Finance Tracker | Resonance';
    } else if (pathname === '/all-access') {
      document.title = 'All Access Bundle | Resonance';
    } else if (pathname === '/apps') {
      document.title = 'Apps | Resonance';
    } else if (pathname.startsWith('/apps/')) {
      const slug = pathname.replace('/apps/', '');
      const found = APPS.find((a) => a.slug === slug);
      document.title = found ? `${found.name} | Resonance` : 'Apps | Resonance';
    } else if (pathname === '/blog') {
      document.title = 'Blog | Resonance';
    } else if (pathname.startsWith('/blog/')) {
      const slug = pathname.replace('/blog/', '');
      const found = BLOG_POSTS.find((p) => p.slug === slug);
      document.title = found ? `${found.title} | Resonance` : 'Blog | Resonance';
    } else if (pathname === '/about') {
      document.title = 'About | Resonance';
    } else if (pathname === '/updates') {
      document.title = 'Updates | Resonance';
    } else if (pathname === '/privacy') {
      document.title = 'Privacy Policy | Resonance';
    } else if (pathname === '/sign-in') {
      document.title = 'Sign In | Resonance';
    } else if (pathname === '/sign-up') {
      document.title = 'Create Account | Resonance';
    } else if (pathname.startsWith('/templates/')) {
      const slug = pathname.replace('/templates/', '');
      const found = TEMPLATES.find((t) => t.slug === slug);
      document.title = found ? `${found.name} | Resonance` : 'Resonance';
    } else {
      document.title = 'Resonance';
    }
  }, [routeState]);

  const handleCompletePurchase = useCallback((pkg: DigitalDeliveryPackage) => {
    setPurchases((prev) => {
      const filtered = prev.filter((item) => item.itemSlug !== pkg.itemSlug);
      const next = [pkg, ...filtered];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const openCheckoutOrDelivery = useCallback(
    (target: CheckoutTarget) => {
      const existing = purchases.find((p) => p.itemSlug === target.slug);
      if (existing) {
        setActiveDelivery(existing);
      } else {
        setCheckoutTarget(target);
      }
    },
    [purchases]
  );

  const handleOpenTemplateOrCheckout = useCallback(
    (slug: string) => {
      const found = TEMPLATES.find((t) => t.slug === slug);
      if (!found) return;
      openCheckoutOrDelivery({
        name: found.name,
        slug: found.slug,
        price: found.price,
        compareAt: found.compareAt,
        pro: found.pro,
        whatsInside: found.whatsInside,
      });
    },
    [openCheckoutOrDelivery]
  );

  // Featured templates on the homepage (All 6 marquee operating systems)
  const featuredTemplates = useMemo(() => {
    const slugs = [
      'creator-os',
      'startup-os',
      'nexus-os',
      'freelance-os',
      'student-os',
      'researcher-os',
    ];
    return slugs
      .map((s) => TEMPLATES.find((t) => t.slug === s))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, []);

  // Interactive browser preview spotlight templates (rendered with identical clean TemplateCard design)
  const livePreviewTemplates = useMemo(() => {
    const slugs = [
      'project-tracker',
      'crm-template',
      'dopamine-menu',
      'travel-planner',
    ];
    return slugs
      .map((s) => TEMPLATES.find((t) => t.slug === s))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, []);

  const categoryCounts = useMemo(() => getCategoryCounts(TEMPLATES), []);
  const filteredCatalog = useMemo(
    () =>
      filterAndSortTemplates(TEMPLATES, {
        category: routeState.category,
        searchQuery,
        priceFilter,
        sortOrder,
      }),
    [routeState.category, searchQuery, priceFilter, sortOrder]
  );

  const hasActiveFilters =
    routeState.category !== 'All' ||
    searchQuery.trim() !== '' ||
    priceFilter !== 'all' ||
    sortOrder !== 'featured';

  // Escaped JSON-LD ItemList of all catalog products for /templates SEO
  const templatesJsonLd = useMemo(() => {
    return serializeSafeJsonLd({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: TEMPLATES.length,
      itemListElement: TEMPLATES.map((t, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: t.name,
          category: t.category,
          offers: {
            '@type': 'Offer',
            price: t.price,
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
        },
      })),
    });
  }, []);

  const isKnownRoute =
    routeState.pathname === '/' ||
    routeState.pathname === '/templates' ||
    routeState.pathname.startsWith('/templates/') ||
    routeState.pathname === '/second-brain' ||
    routeState.pathname === '/finance-tracker' ||
    routeState.pathname === '/all-access' ||
    routeState.pathname === '/apps' ||
    routeState.pathname.startsWith('/apps/') ||
    routeState.pathname === '/blog' ||
    routeState.pathname.startsWith('/blog/') ||
    routeState.pathname === '/about' ||
    routeState.pathname === '/updates' ||
    routeState.pathname === '/privacy' ||
    routeState.pathname === '/sign-in' ||
    routeState.pathname === '/sign-up';

  const { pathname, category } = routeState;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#37352F]">
      <UltraHdSvgFilter />
      <Header
        currentPath={pathname}
        onNavigate={navigate}
        onOpenMenu={() => setMenuOpen(true)}
        purchasesCount={purchases.length}
        onOpenLibrary={() => setLibraryOpen(true)}
      />

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigate}
      />

      <main id="main-content" className="flex-1">
        {pathname === '/' && (
          <div>
            {/* 1. CLEAN EDITORIAL HERO SECTION WITH WARM NOTION PAPER WASH */}
            <section className="relative bg-gradient-to-b from-[#FAF9F6] via-[#FDFCFB] to-[#FFFFFF] border-b border-[#E9E9E7]">
              <div className="pt-10 pb-14 sm:pt-14 sm:pb-20 max-w-[1200px] mx-auto px-4 sm:px-6">
                <div className="max-w-[780px] mx-auto text-center space-y-7">
                  {/* Unboxed Notion Editorial Kicker */}
                  <div className="flex justify-center">
                    <motion.div
                      data-testid="hero-notion-pill"
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.42,
                        delay: prefersReducedMotion ? 0 : 0.04,
                        ease: HERO_ENTRANCE_EASE,
                      }}
                      className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#52504A]"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="shrink-0 text-[#37352F]"
                      >
                        <path
                          d="M4.5 5.2L15.8 4.2L19.5 6.8V18.8L8.2 19.8L4.5 17.2V5.2Z"
                          fill="#FFFFFF"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M4.5 5.2L8.2 7.8L19.5 6.8M8.2 7.8V19.8"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M11 16.2V10.6L15.6 15.8V10.2"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Built for minds that outgrew sticky notes.</span>
                    </motion.div>
                  </div>

                  {/* 3-Card Illustration Triptych (Accessible Native Buttons, Single-Surface Stages) */}
                  <div className="flex items-center justify-center gap-3 sm:gap-5 pb-1">
                    {/* Left Card: Focus */}
                    <motion.button
                      type="button"
                      initial={{ opacity: 1, rotate: -3.5 }}
                      whileHover={{ y: -4, rotate: -1.5, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => navigate('/templates/habit-tracker')}
                      aria-label="Inspect Habit Tracker template"
                      className="w-[116px] sm:w-[158px] rounded-[14px] border border-[#DCE8E1] bg-[#EFF7F3] p-3 sm:p-3.5 shadow-[0_10px_24px_-12px_rgba(55,53,47,0.12)] cursor-pointer text-left"
                    >
                      <div className="text-[9.5px] sm:text-[10.5px] font-mono uppercase tracking-[0.06em] text-[#52504A] mb-2 whitespace-nowrap">
                        01 · Focus
                      </div>
                      <div className="h-20 sm:h-28 flex items-center justify-center">
                        <BlushAssetImage
                          src={BLUSH_ASSETS.mindfulMeditationClock}
                          alt="Minimalist daily habits illustration"
                          disableFloat
                          className="w-full h-full"
                        />
                      </div>
                    </motion.button>

                    {/* Center Card: System (PARA) */}
                    <motion.button
                      type="button"
                      whileHover={{ y: -5, scale: 1.025 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => navigate('/templates/second-brain')}
                      aria-label="Inspect Second Brain PARA system template"
                      className="w-[144px] sm:w-[192px] rounded-[16px] border border-[#D3D1CB] bg-white p-3.5 sm:p-4 shadow-[0_16px_36px_-14px_rgba(55,53,47,0.14)] z-10 cursor-pointer text-left"
                    >
                      <div className="flex items-center justify-between gap-1 text-[9px] sm:text-[10.5px] font-mono uppercase tracking-[0.05em] text-[#37352F] font-semibold mb-2 whitespace-nowrap">
                        <span>02 · System</span>
                        <span className="text-[#0F7B6C] shrink-0">PARA</span>
                      </div>
                      <div className="h-24 sm:h-32 flex items-center justify-center">
                        <BlushAssetImage
                          src={BLUSH_ASSETS.secondBrainMazeBulb}
                          alt="Second Brain PARA system illustration"
                          disableFloat
                          className="w-full h-full"
                        />
                      </div>
                    </motion.button>

                    {/* Right Card: Calm / Finance */}
                    <motion.button
                      type="button"
                      initial={{ opacity: 1, rotate: 3.5 }}
                      whileHover={{ y: -4, rotate: 1.5, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => navigate('/templates/finance-tracker')}
                      aria-label="Inspect Finance Tracker template"
                      className="w-[116px] sm:w-[158px] rounded-[14px] border border-[#DAE6F3] bg-[#EFF5FB] p-3 sm:p-3.5 shadow-[0_10px_24px_-12px_rgba(55,53,47,0.12)] cursor-pointer text-left"
                    >
                      <div className="text-[9.5px] sm:text-[10.5px] font-mono uppercase tracking-[0.06em] text-[#52504A] mb-2 whitespace-nowrap">
                        03 · Clarity
                      </div>
                      <div className="h-20 sm:h-28 flex items-center justify-center">
                        <BlushAssetImage
                          src={BLUSH_ASSETS.mobilePiggyPortfolio}
                          alt="Finance Tracker illustration"
                          disableFloat
                          className="w-full h-full"
                        />
                      </div>
                    </motion.button>
                  </div>

                  {/* Headline & Subtitle */}
                  <div className="space-y-5">
                    <h1
                      data-testid="hero-headline"
                      className="font-display text-[clamp(44px,6vw,72px)] font-semibold tracking-[-0.03em] leading-[1.03] text-[#2F2D28] inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2 pb-1"
                    >
                      {/* Authentic Notion Cube Logo Emblem + Wordmark */}
                      <span className="inline-flex items-center gap-2.5 sm:gap-3.5">
                        <motion.span
                          data-testid="hero-notion-logo"
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, y: 14, rotate: -7, scale: 0.92 }
                          }
                          animate={{ opacity: 1, y: 0, rotate: -3, scale: 1 }}
                          whileHover={
                            prefersReducedMotion
                              ? undefined
                              : { rotate: 0, scale: 1.05, y: -2 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.48,
                            delay: prefersReducedMotion ? 0 : 0.12,
                            ease: HERO_ENTRANCE_EASE,
                          }}
                          className="inline-flex items-center justify-center w-[42px] h-[42px] sm:w-[58px] sm:h-[58px] rounded-[13px] sm:rounded-[16px] bg-white border border-[#D8D6CF] shadow-[0_10px_24px_-8px_rgba(47,45,40,0.18),0_2px_6px_-1px_rgba(47,45,40,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] shrink-0 select-none"
                          aria-hidden="true"
                        >
                          <svg
                            viewBox="0 0 100 100"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-[27px] h-[27px] sm:w-[37px] sm:h-[37px]"
                          >
                            {/* Isometric Notion Cube */}
                            <path
                              d="M16.5 22.8C19.8 25.4 21.1 25.2 27.3 24.8L78.4 21.7C79.5 21.7 78.6 20.6 78.2 20.4L69.7 14.3C67.4 12.6 64.4 10.6 58.6 11L13.1 14.3C11.4 14.5 11.1 15.5 11.8 16.2L16.5 22.8Z"
                              fill="#FFFFFF"
                              stroke="#2F2D28"
                              strokeWidth="3.6"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M23.5 31.8V82.5C23.5 85.4 24.9 86.5 28.2 86.3L83.4 83.1C86.7 82.9 87.1 80.9 87.1 78.5V28.3C87.1 25.9 86.1 24.7 83.9 24.9L26.9 28.2C24.5 28.4 23.5 29.5 23.5 31.8Z"
                              fill="#FFFFFF"
                              stroke="#2F2D28"
                              strokeWidth="3.6"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M11.6 15.6V73.2C11.6 75.8 12.7 77.6 14.7 79.3L24.5 86.2C23.8 85.2 23.5 84 23.5 82.5V31.8C23.5 29.5 24.5 28.4 26.9 28.2L23.5 25L16.5 22.8L11.6 15.6Z"
                              fill="#2F2D28"
                              stroke="#2F2D28"
                              strokeWidth="3.2"
                              strokeLinejoin="round"
                            />
                            {/* Iconic Serif N Inside Cube */}
                            <path
                              d="M40.6 43.2L40.6 71.5M40.6 43.2L68.2 70.6M68.2 41.2V70.6"
                              stroke="#2F2D28"
                              strokeWidth="6.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M35.5 43.4H45.8M63.1 41.2H73.2M35.5 71.6H46.2"
                              stroke="#2F2D28"
                              strokeWidth="4.2"
                              strokeLinecap="round"
                            />
                          </svg>
                        </motion.span>

                        <motion.span
                          initial={
                            prefersReducedMotion ? false : { opacity: 0, y: 14 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.48,
                            delay: prefersReducedMotion ? 0 : 0.18,
                            ease: HERO_ENTRANCE_EASE,
                          }}
                          className="inline-block"
                        >
                          Notion
                        </motion.span>
                      </span>

                      {/* Sculpted Instrument Serif Accent Word + Refined Architectural Underline */}
                      <motion.span
                        data-testid="hero-templates-accent"
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 14 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.52,
                          delay: prefersReducedMotion ? 0 : 0.25,
                          ease: HERO_ENTRANCE_EASE,
                        }}
                        className="relative inline-block font-hero-accent italic font-medium text-[1.04em] tracking-[-0.02em] text-[#2383E2] leading-none pr-1"
                      >
                        <span className="relative z-10">Templates</span>
                        <svg
                          viewBox="0 0 240 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                          preserveAspectRatio="none"
                          className="absolute -bottom-3 sm:-bottom-3.5 left-0 w-full h-[9px] sm:h-[11px] pointer-events-none"
                        >
                          <motion.path
                            d="M4 11.5C64 4.2 152 3.2 236 9.8"
                            stroke="#2383E2"
                            strokeOpacity="0.34"
                            strokeWidth="4.2"
                            strokeLinecap="round"
                            initial={
                              prefersReducedMotion
                                ? { pathLength: 1 }
                                : { pathLength: 0 }
                            }
                            animate={{ pathLength: 1 }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.55,
                              delay: prefersReducedMotion ? 0 : 0.42,
                              ease: HERO_ENTRANCE_EASE,
                            }}
                          />
                        </svg>
                      </motion.span>
                    </h1>
                    <motion.p
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.46,
                        delay: prefersReducedMotion ? 0 : 0.3,
                        ease: HERO_ENTRANCE_EASE,
                      }}
                      className="text-[17.5px] sm:text-[19px] font-normal leading-[1.58] tracking-[-0.008em] text-[#52504A] max-w-[560px] mx-auto text-balance"
                    >
                      Spend Sunday resting instead of rebuilding your dashboard. Duplicate a finished Notion workspace in a minute and start Monday clear.
                    </motion.p>
                  </div>

                  {/* Primary & Secondary CTAs + Risk-Reversal Microcopy */}
                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.44,
                      delay: prefersReducedMotion ? 0 : 0.38,
                      ease: HERO_ENTRANCE_EASE,
                    }}
                    className="pt-1 space-y-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-center gap-3.5">
                      <motion.a
                        href="/templates"
                        whileHover={{ y: -2, scale: 1.015 }}
                        whileTap={{ y: 0.5, scale: 0.975 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate('/templates');
                        }}
                        className="btn-motion-primary h-12 px-7 rounded-[10px] bg-[#37352F] hover:bg-[#2F2D28] text-white text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                      >
                        <span>Find Your System</span>
                        <ArrowRight className="w-4 h-4 btn-arrow-slide" />
                      </motion.a>

                      <motion.button
                        type="button"
                        whileHover={{ y: -2, scale: 1.015 }}
                        whileTap={{ y: 0.5, scale: 0.975 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                        onClick={() => handleOpenTemplateOrCheckout('second-brain')}
                        className="btn-motion-secondary h-12 px-6 rounded-[10px] border border-[#D3D1CB] bg-white hover:bg-[#F7F6F3] text-[#37352F] text-[14.5px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Claim Second Brain — $39</span>
                      </motion.button>
                    </div>

                    <p className="text-[13.5px] font-medium text-[#6E6D68]">
                      Pay once, keep forever · Works on Notion’s free plan · 22 free templates included
                    </p>
                  </motion.div>
                </div>

                {/* 3-Column Hero Pathway Cards */}
                <div
                  data-testid="hero-pathway-cards"
                  className="mt-12 sm:mt-14 max-w-[1060px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
                >
                  {HERO_PATHWAY_CARDS.map((card) => {
                    const iconTone =
                      card.id === 'life'
                        ? 'bg-[#E6F4EC] text-[#0F7B6C]'
                        : card.id === 'work'
                        ? 'bg-[#EBF3FC] text-[#2383E2]'
                        : 'bg-[#FDF4E7] text-[#B45309]';
                    return (
                      <a
                        key={card.id}
                        href={card.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(card.href);
                        }}
                        className="group card-editorial-surface rounded-[14px] bg-white border border-[#E9E9E7] px-5 py-4.5 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-[10px] ${iconTone} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
                          >
                            {card.id === 'life' && (
                              <svg
                                width="19"
                                height="19"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
                                <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
                                <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
                              </svg>
                            )}
                            {card.id === 'work' && (
                              <svg
                                width="19"
                                height="19"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <rect x="3" y="7" width="18" height="13" rx="2.5" />
                                <path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7" />
                                <path d="M3 12.5c3 1.8 6 2.5 9 2.5s6-.7 9-2.5" />
                                <line x1="12" y1="12" x2="12.01" y2="12" />
                              </svg>
                            )}
                            {card.id === 'idea' && (
                              <svg
                                width="19"
                                height="19"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M2 4.5C2 3.67 2.67 3 3.5 3H8c2.2 0 4 1.8 4 4v13.5c0-1.66-1.34-3-3-3H3.5A1.5 1.5 0 0 1 2 16V4.5Z" />
                                <path d="M22 4.5C22 3.67 21.33 3 20.5 3H16c-2.2 0-4 1.8-4 4v13.5c0-1.66 1.34-3 3-3h5.5a1.5 1.5 0 0 0 1.5-1.5V4.5Z" />
                              </svg>
                            )}
                          </div>
                          <div className="min-w-0 text-left space-y-0.5">
                            <h2 className="text-[16.5px] font-semibold tracking-[-0.015em] text-[#37352F] leading-snug">
                              {card.title}
                            </h2>
                            <p className="text-[13.5px] text-[#6E6D68] leading-snug truncate">
                              {card.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#6E6D68] group-hover:text-[#2383E2] shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Curated Featured Templates Grid */}
            <section className="py-16 sm:py-20 max-w-[1200px] mx-auto px-4 sm:px-6">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-9">
                  <div className="space-y-1.5">
                    <h2 className="font-display text-[clamp(26px,3vw,34px)] font-semibold tracking-[-0.025em] leading-[1.14] text-[#37352F] text-balance">
                      Start with the part of your week that feels heaviest.
                    </h2>
                    <p className="text-[16px] text-[#52504A] leading-[1.55]">
                      Six complete workspaces. Open any card to click through the live pages inside.
                    </p>
                  </div>
                  <a
                    href="/templates"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/templates');
                    }}
                    className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2383E2] hover:text-[#1B6EC2] hover:underline underline-offset-4"
                  >
                    <span>View all {TEMPLATES.length} templates</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                  {featuredTemplates.map((template) => (
                    <TemplateCard
                      key={template.slug}
                      template={template}
                      onNavigate={navigate}
                      isPurchased={purchasedSlugs.has(template.slug)}
                    />
                  ))}
                </div>

                {/* Interactive Live Previews: Project Tracker, CRM Template, Dopamine Menu & Travel Planner */}
                <div
                  data-testid="home-interactive-free-spotlight"
                  className="mt-14 pt-12 border-t border-[#EFEFED] space-y-8"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div className="space-y-1.5">
                      <p className="text-[13.5px] font-semibold text-[#0F7B6C]">
                        Try them right in your browser
                      </p>
                      <h3 className="font-display text-[clamp(24px,2.6vw,30px)] font-semibold tracking-[-0.024em] leading-[1.16] text-[#37352F] text-balance">
                        Click through four live workspaces before you duplicate.
                      </h3>
                    </div>
                    <p className="text-[14px] text-[#6E6D68] sm:whitespace-nowrap">
                      Live totals, timelines, and linked tables
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                    {livePreviewTemplates.map((template) => (
                      <TemplateCard
                        key={template.slug}
                        template={template}
                        onNavigate={navigate}
                        isPurchased={purchasedSlugs.has(template.slug)}
                        ctaLabel="Live preview"
                        coverHeightClass="h-[220px] sm:h-[235px]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 2–4. CORE PRODUCT FEATURE SPLITS */}
            {HOME_FEATURE_SPLITS.map((split) => (
              <section
                key={split.kind}
                className="py-16 sm:py-24 max-w-[1200px] mx-auto px-4 sm:px-6 border-t border-[#EFEFED]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      split.mediaFirst ? 'lg:order-2' : 'order-2 lg:order-1'
                    }`}
                  >
                    <p
                      style={{ color: split.eyebrowInk }}
                      className="text-[13.5px] font-semibold"
                    >
                      {split.eyebrow}
                    </p>
                    <h2 className="font-display text-[clamp(30px,3.5vw,42px)] font-semibold tracking-[-0.025em] leading-[1.1] text-[#37352F] text-balance">
                      {split.title}
                    </h2>
                    <p className="text-[16.5px] text-[#52504A] leading-[1.64]">
                      {split.description}
                    </p>
                    <ul className="space-y-2.5 text-[14.5px] text-[#52504A] pt-1">
                      {split.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-2.5">
                          <Check className="w-4 h-4 text-[#2383E2] shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <motion.a
                        href={split.href}
                        whileHover={{ y: -2, scale: 1.015 }}
                        whileTap={{ scale: 0.975 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(split.href);
                        }}
                        className="btn-motion-primary h-11 px-5 rounded-[9px] bg-[#37352F] hover:bg-[#2F2D28] text-white text-[14px] font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                      >
                        <span>{split.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4 btn-arrow-slide" />
                      </motion.a>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      split.mediaFirst ? 'lg:order-1' : 'order-1 lg:order-2'
                    }`}
                  >
                    <FeatureMedia kind={split.kind} />
                  </div>
                </div>
              </section>
            ))}

            {/* 5. TESTIMONIALS SECTION BENEATH FEATURE SPLITS */}
            <TestimonialsSection onNavigate={navigate} />

            {/* 5B. CUSTOMIZED NOTION TEMPLATES SECTION */}
            <CustomTemplateSection id="custom-notion-builds" />

            {/* 6. APPS BY RESONANCE */}
            <section className="py-16 sm:py-24 bg-[#F7F6F3] border-t border-[#E9E9E7]">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-2">
                    <h2 className="font-display text-[clamp(28px,3.2vw,38px)] font-semibold tracking-[-0.025em] leading-[1.12] text-[#37352F]">
                      Small tools built for focus.
                    </h2>
                    <p className="text-[16px] text-[#52504A] leading-[1.58]">
                      Fast companion apps synced directly to your Notion databases.
                    </p>
                  </div>

                  <a
                    href="/apps"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/apps');
                    }}
                    className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#37352F] hover:underline underline-offset-4 shrink-0"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-180 group-hover:translate-x-[3px]" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {APPS.map((app, idx) => (
                    <AppCard
                      key={app.slug}
                      app={app}
                      index={idx}
                      onNavigate={navigate}
                    />
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {pathname === '/templates' && (
          <div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: templatesJsonLd }}
            />

            {/* 1. Page Head */}
            <section className="pt-12 pb-8 sm:pt-16 sm:pb-12 max-w-[1200px] mx-auto px-4 sm:px-6">
              <div className="max-w-[700px] space-y-3.5">
                <p className="text-[13.5px] font-semibold text-[#2383E2]">
                  {TEMPLATES.length} Notion workspaces ·{' '}
                  {TEMPLATES.filter((t) => !t.pro).length} free,{' '}
                  {TEMPLATES.filter((t) => t.pro).length} pro
                </p>
                <h1 className="font-display text-[clamp(36px,4.8vw,54px)] font-semibold tracking-[-0.028em] leading-[1.06] text-[#37352F]">
                  Notion{' '}
                  <span className="font-editorial italic font-medium text-[#2383E2]">
                    Templates
                  </span>
                </h1>
                <p className="text-[17px] sm:text-[18px] text-[#52504A] leading-[1.58]">
                  Pick the part of your week that feels heaviest. Open any template to try the real pages inside before you duplicate it.
                </p>
              </div>
            </section>

            {/* 2. Catalog Filter Toolbar (Desktop-sticky to keep mobile viewport airy) */}
            <div className="md:sticky md:top-16 z-40 bg-white/95 backdrop-blur-md border-y border-[#E9E9E7]">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 space-y-2.5">
                {/* Row 1: Single-line Horizontal Category Tabs + Live Search */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                  <div
                    role="tablist"
                    aria-label="Template categories"
                    className="flex flex-nowrap items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5 -mx-1 px-1"
                  >
                    {CATEGORIES.map((cat, idx) => {
                      const active = category === cat;
                      return (
                        <motion.button
                          key={cat}
                          ref={(el) => {
                            tabRefs.current[idx] = el;
                          }}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          tabIndex={active ? 0 : -1}
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                          onClick={() => selectCategory(cat)}
                          onKeyDown={(e) => {
                            if (e.key === 'ArrowRight') {
                              e.preventDefault();
                              const nextIdx = (idx + 1) % CATEGORIES.length;
                              selectCategory(CATEGORIES[nextIdx]);
                              tabRefs.current[nextIdx]?.focus();
                            } else if (e.key === 'ArrowLeft') {
                              e.preventDefault();
                              const prevIdx =
                                (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
                              selectCategory(CATEGORIES[prevIdx]);
                              tabRefs.current[prevIdx]?.focus();
                            }
                          }}
                          className={`px-3 py-1.5 sm:px-[14px] sm:py-[7px] rounded-[8px] text-[12.5px] sm:text-[13.5px] font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#37352F] text-white border-[#37352F] shadow-[0_4px_12px_rgba(55,53,47,0.18)]'
                              : 'bg-white text-[#52504A] border-[#E9E9E7] hover:bg-[#F7F6F3] hover:text-[#37352F]'
                          }`}
                        >
                          {cat}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Search Input with Quick-Clear */}
                  <div className="relative w-full md:w-64 shrink-0">
                    <Search className="w-4 h-4 text-[#6E6D68] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search templates..."
                      aria-label="Search templates"
                      className="w-full h-9 pl-9 pr-9 rounded-[8px] bg-[#F7F6F3] border border-[#E9E9E7] text-[13.5px] text-[#37352F] placeholder:text-[#9B9A97] focus:outline-none focus:border-[#37352F] focus:bg-white transition-colors"
                    />
                    {searchQuery ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          searchInputRef.current?.focus();
                        }}
                        aria-label="Clear search query"
                        className="w-7 h-7 rounded-[6px] inline-flex items-center justify-center text-[#6E6D68] hover:text-[#37352F] hover:bg-[#E9E9E7] absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <kbd
                        aria-hidden="true"
                        className="hidden md:inline-flex items-center justify-center w-5 h-5 text-[11px] font-mono text-[#6E6D68] bg-white border border-[#D3D1CB] rounded-[4px] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
                      >
                        /
                      </kbd>
                    )}
                  </div>
                </div>

                {/* Row 2: Pricing Tier Toggle, Sort Selector & Live Count */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[#F1F1EF]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div
                      role="group"
                      aria-label="Filter by pricing"
                      className="inline-flex items-center rounded-[8px] border border-[#E9E9E7] bg-[#FAF9F6] p-0.5"
                    >
                      {(
                        [
                          { id: 'all', label: 'All' },
                          {
                            id: 'free',
                            label: `Free (${TEMPLATES.filter((t) => !t.pro).length})`,
                          },
                          {
                            id: 'pro',
                            label: `Pro (${TEMPLATES.filter((t) => t.pro).length})`,
                          },
                        ] as const
                      ).map((opt) => {
                        const active = priceFilter === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setPriceFilter(opt.id)}
                            className={`px-2.5 py-1 rounded-[6px] text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-white text-[#37352F] shadow-[0_1px_3px_rgba(55,53,47,0.1)]'
                                : 'text-[#6E6D68] hover:text-[#37352F]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setPriceFilter('all');
                          setSortOrder('featured');
                          selectCategory('All');
                        }}
                        className="text-[12.5px] font-medium text-[#2383E2] hover:underline underline-offset-4 cursor-pointer"
                      >
                        Reset filters
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto sm:ml-auto">
                    <label className="inline-flex items-center gap-1.5 text-[12.5px] text-[#6E6D68]">
                      <span>Sort:</span>
                      <select
                        aria-label="Sort templates"
                        value={sortOrder}
                        onChange={(e) =>
                          setSortOrder(e.target.value as TemplateSortOrder)
                        }
                        className="h-8 pl-2.5 pr-7 rounded-[7px] bg-[#F7F6F3] border border-[#E9E9E7] text-[12.5px] font-medium text-[#37352F] focus:outline-none focus:border-[#37352F] cursor-pointer"
                      >
                        <option value="featured">Featured</option>
                        <option value="most-dbs">Most databases</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                      </select>
                    </label>
                    <span
                      data-testid="catalog-count"
                      className="text-[12.5px] font-mono text-[#6E6D68] tabular-nums whitespace-nowrap"
                    >
                      {filteredCatalog.length}{' '}
                      {filteredCatalog.length === 1 ? 'template' : 'templates'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Grid of Cards (+ Empty State) */}
            <section
              aria-label={`${category} Notion templates (${categoryCounts[category]})`}
              className="py-12 sm:py-16 max-w-[1200px] mx-auto px-4 sm:px-6"
            >
              {filteredCatalog.length === 0 ? (
                <div className="rounded-[16px] border border-[#E9E9E7] bg-[#FAF9F6] py-16 px-6 text-center space-y-4">
                  <p className="font-display text-[22px] font-semibold text-[#37352F]">
                    {searchQuery.trim()
                      ? `No templates match “${searchQuery.trim()}”`
                      : 'No templates match the current filters'}
                  </p>
                  <p className="text-[14.5px] text-[#6E6D68] max-w-[440px] mx-auto">
                    Try another keyword or reset the category and pricing filters to browse all {TEMPLATES.length} templates.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setPriceFilter('all');
                      setSortOrder('featured');
                      selectCategory('All');
                    }}
                    className="h-10 px-5 rounded-[10px] bg-[#37352F] hover:bg-[#2F2D28] text-white text-[13.5px] font-semibold cursor-pointer"
                  >
                    Reset search &amp; filters
                  </button>
                </div>
              ) : (
                <div
                  data-testid="template-grid"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
                >
                  {filteredCatalog.map((template) => (
                    <TemplateCard
                      key={template.slug}
                      template={template}
                      onNavigate={navigate}
                      isPurchased={purchasedSlugs.has(template.slug)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* 3B. CUSTOMIZED NOTION TEMPLATES SECTION */}
            <CustomTemplateSection id="custom-notion-builds" />

            {/* 4. FAQ Accordion */}
            <FaqAccordion />

            {/* 5. Inverse Promo Banner */}
            <PromoBanner onNavigate={navigate} />
          </div>
        )}

        {pathname.startsWith('/templates/') && (
          <TemplateDetailPage
            slug={pathname.replace('/templates/', '')}
            onNavigate={navigate}
            onOpenCheckout={openCheckoutOrDelivery}
            purchasedSlugs={purchasedSlugs}
          />
        )}

        {pathname === '/second-brain' && (
          <FlagshipProductPage
            kind="second-brain"
            onNavigate={navigate}
            onOpenCheckout={openCheckoutOrDelivery}
            purchasedSlugs={purchasedSlugs}
          />
        )}

        {pathname === '/finance-tracker' && (
          <FlagshipProductPage
            kind="finance-tracker"
            onNavigate={navigate}
            onOpenCheckout={openCheckoutOrDelivery}
            purchasedSlugs={purchasedSlugs}
          />
        )}

        {pathname === '/all-access' && (
          <AllAccessPage
            onNavigate={navigate}
            onOpenCheckout={openCheckoutOrDelivery}
            purchasedSlugs={purchasedSlugs}
          />
        )}

        {pathname === '/apps' && <AppsPage onNavigate={navigate} />}

        {pathname.startsWith('/apps/') && (
          <AppsPage
            slug={pathname.replace('/apps/', '')}
            onNavigate={navigate}
          />
        )}

        {pathname === '/blog' && <BlogPage onNavigate={navigate} />}

        {pathname.startsWith('/blog/') && (
          <BlogPage
            slug={pathname.replace('/blog/', '')}
            onNavigate={navigate}
          />
        )}

        {pathname === '/about' && <StaticInfoPage page="about" />}
        {pathname === '/updates' && <StaticInfoPage page="updates" />}
        {pathname === '/privacy' && <StaticInfoPage page="privacy" />}

        {pathname === '/sign-in' && (
          <AuthPage mode="sign-in" onNavigate={navigate} />
        )}
        {pathname === '/sign-up' && (
          <AuthPage mode="sign-up" onNavigate={navigate} />
        )}

        {!isKnownRoute && (
          <section className="py-24 sm:py-32 max-w-[600px] mx-auto px-4 sm:px-6 text-center space-y-6">
            <p className="text-[13px] font-mono font-semibold text-[#6E6D68]">
              404 · Page not found
            </p>
            <h1 className="font-display text-[clamp(32px,4.5vw,46px)] font-semibold tracking-[-0.028em] leading-[1.08] text-[#37352F]">
              That workspace doesn&apos;t live here.
            </h1>
            <p className="text-[16px] text-[#52504A] leading-[1.6]">
              The link may have moved or been mistyped. Jump back to the storefront or browse all {TEMPLATES.length} Notion templates.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/templates"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/templates');
                }}
                className="btn-motion-primary h-11 px-6 rounded-[10px] bg-[#37352F] hover:bg-[#2F2D28] text-white text-[14px] font-semibold inline-flex items-center gap-2"
              >
                <span>Browse All Templates</span>
                <ArrowRight className="w-4 h-4 btn-arrow-slide" />
              </a>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="btn-motion-secondary h-11 px-5 rounded-[10px] border border-[#D3D1CB] bg-white hover:bg-[#F7F6F3] text-[#37352F] text-[14px] font-semibold inline-flex items-center"
              >
                <span>Return Home</span>
              </a>
            </div>
          </section>
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <CheckoutModal
        target={checkoutTarget}
        activeDelivery={activeDelivery}
        onClose={() => {
          setCheckoutTarget(null);
          setActiveDelivery(null);
        }}
        onCompletePurchase={handleCompletePurchase}
      />

      <LibraryModal
        open={libraryOpen}
        onClose={() => setLibraryOpen(false)}
        purchases={purchases}
        onSelectDelivery={(pkg) => setActiveDelivery(pkg)}
      />
    </div>
  );
}
