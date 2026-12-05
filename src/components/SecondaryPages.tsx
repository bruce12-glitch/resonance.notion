import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  RotateCcw,
} from 'lucide-react';
import {
  ALL_ACCESS_PRICE,
  APPS,
  BLOG_POSTS,
  TEMPLATES,
  UPDATES_LIST,
} from '../data/catalog';
import {
  formatPrice,
  getProTemplatesTotalValue,
  validateAuthForm,
} from '../utils/storeLogic';
import { CheckoutTarget } from './CheckoutModal';
import { AppCard, FaqAccordion, PromoBanner, TemplateCard } from './Chrome';
import {
  AppIconGlyph,
  BlushAssetImage,
} from './CoversAndIllustrations';

import { TemplateShowcasePage } from './TemplateShowcasePage';

export const TemplateDetailPage: React.FC<{
  slug: string;
  onNavigate: (path: string) => void;
  onOpenCheckout: (target: CheckoutTarget) => void;
  purchasedSlugs: Set<string>;
}> = ({ slug, onNavigate, onOpenCheckout, purchasedSlugs }) => {
  return (
    <TemplateShowcasePage
      key={slug}
      slug={slug}
      onNavigate={onNavigate}
      onOpenCheckout={onOpenCheckout}
      purchasedSlugs={purchasedSlugs}
    />
  );
};

export const FlagshipProductPage: React.FC<{
  kind: 'second-brain' | 'finance-tracker';
  onNavigate: (path: string) => void;
  onOpenCheckout: (target: CheckoutTarget) => void;
  purchasedSlugs: Set<string>;
}> = ({ kind, onNavigate, onOpenCheckout, purchasedSlugs }) => {
  return (
    <TemplateShowcasePage
      key={kind}
      slug={kind}
      onNavigate={onNavigate}
      onOpenCheckout={onOpenCheckout}
      purchasedSlugs={purchasedSlugs}
    />
  );
};

export const AllAccessPage: React.FC<{
  onNavigate: (path: string) => void;
  onOpenCheckout: (target: CheckoutTarget) => void;
  purchasedSlugs: Set<string>;
}> = ({ onNavigate, onOpenCheckout, purchasedSlugs }) => {
  const proTemplates = TEMPLATES.filter((t) => t.pro);
  const stats = getProTemplatesTotalValue(TEMPLATES);

  return (
    <div className="pb-20">
      <section className="py-16 sm:py-22 max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[740px] space-y-5">
          <p className="text-[13.5px] font-semibold text-[#2383E2]">
            Every paid workspace · One payment
          </p>
          <h1 className="font-display text-[clamp(36px,4.8vw,54px)] font-semibold tracking-[-0.028em] leading-[1.06] text-[#37352F] text-balance">
            All Access{' '}
            <span className="font-editorial italic font-medium text-[#2383E2]">
              Bundle
            </span>
          </h1>
          <p className="text-[17.5px] sm:text-[18.5px] text-[#52504A] leading-[1.6]">
            Get all {stats.proCount} paid Notion workspaces (${stats.individualTotal} bought separately) plus every future release we ship, for one {formatPrice(ALL_ACCESS_PRICE)} payment.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.975 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              onClick={() =>
                onOpenCheckout({
                  name: `All Access Bundle (All ${stats.proCount} PRO Templates)`,
                  slug: 'all-access',
                  price: ALL_ACCESS_PRICE,
                  compareAt: stats.individualTotal,
                  pro: true,
                  whatsInside: [
                    `All ${stats.proCount} PRO Notion templates including Creator OS, Startup OS, Nexus OS, Second Brain, Finance Tracker, Freelance OS, Student OS, Researcher OS, and Book Tracker OS`,
                    'Instant access to all future PRO releases at no extra cost',
                    'Private Circle community membership & priority support',
                  ],
                })
              }
              className="btn-motion-primary h-12 px-6 rounded-[10px] bg-[#37352F] hover:bg-[#2F2D28] text-white text-[15px] font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Get All Access — {formatPrice(ALL_ACCESS_PRICE)}</span>
              <ArrowRight className="w-4 h-4 btn-arrow-slide" />
            </motion.button>
            <span className="text-[14px] font-medium text-[#0F7B6C] tabular-nums">
              Save ${stats.savings} vs buying separately · Works on Notion Free
            </span>
          </div>
        </div>

        {/* Architectural Bundle Value Summary Row */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 rounded-[14px] border border-[#E9E9E7] bg-[#FAF9F6] divide-y sm:divide-y-0 sm:divide-x divide-[#E9E9E7]">
          <div className="px-6 py-4 space-y-0.5">
            <p className="text-[12px] font-mono uppercase tracking-[0.06em] text-[#6E6D68]">
              Included Workspaces
            </p>
            <p className="text-[20px] font-bold text-[#37352F] tabular-nums">
              {stats.proCount} PRO Templates
            </p>
          </div>
          <div className="px-6 py-4 space-y-0.5">
            <p className="text-[12px] font-mono uppercase tracking-[0.06em] text-[#6E6D68]">
              Total Individual Value
            </p>
            <p className="text-[20px] font-bold text-[#37352F] tabular-nums">
              ${stats.individualTotal} USD
            </p>
          </div>
          <div className="px-6 py-4 space-y-0.5">
            <p className="text-[12px] font-mono uppercase tracking-[0.06em] text-[#6E6D68]">
              Updates &amp; Licensing
            </p>
            <p className="text-[20px] font-bold text-[#37352F]">
              Lifetime · All Future Releases
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {proTemplates.map((item) => (
            <TemplateCard
              key={item.slug}
              template={item}
              onNavigate={onNavigate}
              isPurchased={purchasedSlugs.has(item.slug)}
            />
          ))}
        </div>
      </section>
      <PromoBanner onNavigate={onNavigate} />
    </div>
  );
};

const DEFAULT_DEMO_ITEMS = [
  'Review morning Second Brain dashboard',
  'Complete 60-minute deep work block',
  'Log daily workout & hydration streak',
];

export const AppsPage: React.FC<{
  slug?: string;
  onNavigate: (path: string) => void;
}> = ({ slug, onNavigate }) => {
  const [demoInput, setDemoInput] = useState('');
  const [demoItems, setDemoItems] = useState<string[]>(DEFAULT_DEMO_ITEMS);
  const [completedCount, setCompletedCount] = useState(0);

  if (slug) {
    const app = APPS.find((a) => a.slug === slug) || APPS[0];
    return (
      <div className="py-16 sm:py-24 max-w-[1200px] mx-auto px-4 sm:px-6 space-y-16">
        <button
          type="button"
          onClick={() => onNavigate('/apps')}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#6E6D68] hover:text-[#37352F] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Apps by Resonance</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <AppIconGlyph icon={app.icon} />
              <span className="text-[12.5px] font-mono text-[#6E6D68]">
                {app.platform} · {app.priceLabel}
              </span>
            </div>
            <div className="space-y-2">
              <h1 className="font-display text-[clamp(34px,4.5vw,48px)] font-semibold tracking-[-0.028em] leading-[1.08] text-[#37352F]">
                {app.name}
              </h1>
              <p className="text-[19px] text-[#52504A]">{app.tagline}</p>
            </div>
            <p className="text-[16px] text-[#52504A] leading-[1.6]">
              {app.description}
            </p>
            <div
              style={{ backgroundColor: app.cardTint }}
              className="rounded-[14px] border border-[#E9E9E7] p-5 h-48 max-w-[380px] flex items-center justify-center"
            >
              <BlushAssetImage
                src={app.illustrationUrl}
                alt={`${app.name} workspace illustration`}
                disableFloat
                className="w-full h-full"
              />
            </div>
            <div className="pt-2 flex items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.975 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                onClick={() => {
                  const previewInput = document.getElementById('app-preview-input');
                  previewInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  previewInput?.focus();
                }}
                className="btn-motion-primary h-11 px-5 rounded-[10px] bg-[#37352F] hover:bg-[#2F2D28] text-white text-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Try {app.name} Preview</span>
                <ArrowUpRight className="w-4 h-4 btn-arrow-diagonal" />
              </motion.button>
            </div>
          </div>

          {/* Interactive Mini App Sandbox */}
          <div className="lg:col-span-6 rounded-[16px] border border-[#E9E9E7] bg-[#F7F6F3] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E9E9E7] pb-3">
              <span className="text-[13px] font-semibold text-[#37352F]">
                {app.name} — Interactive Preview
              </span>
              <span className="text-[12px] font-mono text-[#6E6D68] tabular-nums">
                {demoItems.length} open · {completedCount} done
              </span>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!demoInput.trim()) return;
                setDemoItems([demoInput.trim(), ...demoItems]);
                setDemoInput('');
              }}
              className="flex gap-2"
            >
              <input
                id="app-preview-input"
                type="text"
                value={demoInput}
                onChange={(e) => setDemoInput(e.target.value)}
                placeholder={`Add entry to ${app.name}...`}
                aria-label={`Add entry to ${app.name}`}
                className="flex-1 h-10 px-3 rounded-[8px] bg-white border border-[#D3D1CB] text-[14px] text-[#37352F] placeholder:text-[#9B9A97] focus:outline-none focus:border-[#37352F]"
              />
              <button
                type="submit"
                className="h-10 px-4 rounded-[8px] bg-[#37352F] hover:bg-[#2F2D28] text-white text-[13px] font-semibold cursor-pointer"
              >
                Add
              </button>
            </form>

            {demoItems.length === 0 ? (
              <div className="p-6 rounded-[10px] bg-white border border-dashed border-[#D3D1CB] text-center space-y-2.5">
                <p className="text-[14px] font-semibold text-[#37352F]">
                  All clear — inbox zero.
                </p>
                <p className="text-[13px] text-[#6E6D68]">
                  Add a new entry above or restore the sample items to keep testing.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDemoItems(DEFAULT_DEMO_ITEMS);
                    setCompletedCount(0);
                  }}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#2383E2] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore sample items</span>
                </button>
              </div>
            ) : (
              <ul className="space-y-2">
                {demoItems.map((entry, idx) => (
                  <li
                    key={`${entry}-${idx}`}
                    className="p-3 rounded-[8px] bg-white border border-[#E9E9E7] flex items-center justify-between gap-3 text-[14px] text-[#37352F]"
                  >
                    <span className="min-w-0 break-words">{entry}</span>
                    <button
                      type="button"
                      aria-label={`Mark "${entry}" done`}
                      onClick={() => {
                        setDemoItems(demoItems.filter((_, i) => i !== idx));
                        setCompletedCount((c) => c + 1);
                      }}
                      className="text-[12px] font-medium text-[#0F7B6C] hover:text-[#37352F] shrink-0 cursor-pointer"
                    >
                      Done
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[#E9E9E7]">
          {app.features.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-[16px] border border-[#E9E9E7] bg-white space-y-2"
            >
              <h2 className="text-[16px] font-semibold text-[#37352F]">{f.title}</h2>
              <p className="text-[14px] text-[#52504A] leading-[1.6]">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 sm:py-24 max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
      <div className="space-y-3 max-w-[640px]">
        <p className="text-[13.5px] font-semibold text-[#2383E2]">
          Companion tools · Built to pair with Notion
        </p>
        <h1 className="font-display text-[clamp(34px,4.5vw,48px)] font-semibold tracking-[-0.028em] leading-[1.08] text-[#37352F]">
          Apps by{' '}
          <span className="font-editorial italic font-medium text-[#2383E2]">
            Resonance
          </span>
        </h1>
        <p className="text-[17.5px] text-[#52504A] leading-[1.58]">
          Small, single-purpose companion tools that stay out of your way and sync cleanly to your Notion pages.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {APPS.map((app, idx) => (
          <AppCard
            key={app.slug}
            app={app}
            index={idx}
            onNavigate={onNavigate}
            showPrice
          />
        ))}
      </div>
    </div>
  );
};

export const BlogPage: React.FC<{
  slug?: string;
  onNavigate: (path: string) => void;
}> = ({ slug, onNavigate }) => {
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (!slug) return;
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  if (slug) {
    const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];
    return (
      <>
        <div
          aria-hidden="true"
          className="fixed top-16 left-0 right-0 h-[3px] bg-[#EFEFED] z-40"
        >
          <div
            style={{ width: `${readProgress}%` }}
            className="h-full bg-[#2383E2] transition-[width] duration-75"
          />
        </div>
        <article className="py-16 sm:py-24 max-w-[720px] mx-auto px-4 sm:px-6 space-y-8">
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#6E6D68] hover:text-[#37352F] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </button>

          <header className="space-y-3 border-b border-[#E9E9E7] pb-8">
            <div className="flex items-center gap-2 text-[13px] font-mono text-[#6E6D68]">
              <span>{post.category}</span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="font-display text-[clamp(30px,4vw,44px)] font-semibold tracking-[-0.028em] leading-[1.1] text-[#37352F]">
              {post.title}
            </h1>
          </header>

          <div className="space-y-6 text-[17.5px] text-[#52504A] leading-[1.72]">
            {post.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="p-6 rounded-[16px] bg-[#F7F6F3] border border-[#E9E9E7] space-y-3">
            <h2 className="font-display text-[19px] font-semibold text-[#37352F]">
              Key Takeaways
            </h2>
            <ul className="space-y-2 text-[15px] text-[#52504A]">
              {post.takeaways.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0F7B6C] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </>
    );
  }

  return (
    <div className="py-16 sm:py-24 max-w-[760px] mx-auto px-4 sm:px-6 space-y-12">
      <div className="space-y-3">
        <p className="text-[13.5px] font-semibold text-[#2383E2]">
          Field notes &amp; practical guides
        </p>
        <h1 className="font-display text-[clamp(34px,4.5vw,48px)] font-semibold tracking-[-0.028em] leading-[1.08] text-[#37352F]">
          Blog &amp; Digital{' '}
          <span className="font-editorial italic font-medium text-[#2383E2]">
            Minimalism
          </span>
        </h1>
        <p className="text-[17.5px] text-[#52504A] leading-[1.58]">
          Essays and practical guides on Notion systems, intentional workflows, and minimalist tools.
        </p>
      </div>

      <div className="divide-y divide-[#E9E9E7] border-y border-[#E9E9E7]">
        {BLOG_POSTS.map((post) => (
          <a
            key={post.slug}
            href={`/blog/${post.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/blog/${post.slug}`);
            }}
            className="block py-8 group space-y-2.5 transition-colors"
          >
            <div className="flex items-center justify-between gap-2 text-[12.5px] font-mono text-[#6E6D68]">
              <div className="flex items-center gap-2">
                <span>{post.category}</span>
                <span>·</span>
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#9B9A97] group-hover:text-[#2383E2] transition-all duration-180 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </div>
            <h2 className="font-display text-[23px] sm:text-[25px] font-semibold tracking-[-0.022em] leading-[1.2] text-[#37352F] group-hover:text-[#2383E2] transition-colors">
              {post.title}
            </h2>
            <p className="text-[15.5px] text-[#52504A] leading-[1.62]">{post.excerpt}</p>
          </a>
        ))}
      </div>
    </div>
  );
};

export const StaticInfoPage: React.FC<{
  page: 'about' | 'updates' | 'privacy';
}> = ({ page }) => {
  if (page === 'about') {
    return (
      <div className="py-16 sm:py-24 max-w-[720px] mx-auto px-4 sm:px-6 space-y-6">
        <h1 className="font-display text-[clamp(34px,4.5vw,46px)] font-semibold tracking-[-0.028em] leading-[1.08] text-[#37352F]">
          About Resonance
        </h1>
        <div className="space-y-5 text-[16px] text-[#52504A] leading-[1.7]">
          <p>
            Resonance is an independent digital product studio focused on minimalist Notion templates and single-purpose productivity web apps designed to bring clarity to daily workflows.
          </p>
          <p>
            We believe software should stay out of your way. Every template in our catalog is built on a clean monochrome design language: zero visual clutter, intuitive database relations, and immediate utility on Notion’s free plan.
          </p>
          <p>
            Have a question about a template, partnership, or educational discount? Reach out directly at{' '}
            <a href="mailto:support@resonance.co" className="text-[#37352F] underline">
              support@resonance.co
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  if (page === 'updates') {
    return (
      <div className="py-16 sm:py-24 max-w-[720px] mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-2">
          <h1 className="font-display text-[clamp(34px,4.5vw,46px)] font-semibold tracking-[-0.028em] leading-[1.08] text-[#37352F]">
            Updates &amp; Changelog
          </h1>
          <p className="text-[16px] text-[#52504A]">
            All template improvements and new releases shipped in 2026.
          </p>
        </div>

        <div className="divide-y divide-[#E9E9E7] border-y border-[#E9E9E7]">
          {UPDATES_LIST.map((u) => (
            <div key={u.version} className="py-8 space-y-3">
              <div className="flex items-center gap-2 text-[13px] font-mono text-[#6E6D68] tabular-nums">
                <span className="font-semibold text-[#37352F]">v{u.version}</span>
                <span>·</span>
                <span>{u.date}</span>
              </div>
              <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#37352F]">
                {u.title}
              </h2>
              <ul className="space-y-2 text-[15px] text-[#52504A] list-disc pl-5">
                {u.changes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 sm:py-24 max-w-[720px] mx-auto px-4 sm:px-6 space-y-8">
      <h1 className="font-display text-[clamp(34px,4.5vw,46px)] font-semibold tracking-[-0.028em] leading-[1.08] text-[#37352F]">
        Privacy Policy
      </h1>
      <div className="space-y-6 text-[15px] text-[#52504A] leading-[1.7]">
        <section className="space-y-2">
          <h2 className="font-display text-[20px] font-semibold text-[#37352F]">1. Data Collected</h2>
          <p>
            We collect only the email address and billing details necessary to deliver your Notion template duplication links, generate license receipts, and provide access to your customer library.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-display text-[20px] font-semibold text-[#37352F]">2. Payments &amp; Security</h2>
          <p>
            All payments are processed securely by Stripe and Lemon Squeezy. Resonance never stores raw payment card numbers on our servers.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-display text-[20px] font-semibold text-[#37352F]">3. Contact</h2>
          <p>
            For data export or deletion requests, email{' '}
            <a href="mailto:privacy@resonance.co" className="text-[#37352F] underline">
              privacy@resonance.co
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
};

export const AuthPage: React.FC<{
  mode: 'sign-in' | 'sign-up';
  onNavigate: (path: string) => void;
}> = ({ mode, onNavigate }) => {
  const isSignUp = mode === 'sign-up';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const authTimerRef = React.useRef<number | null>(null);

  useEffect(() => {
    setErrors({});
    setSubmitted(false);
    setPassword('');
    return () => {
      if (authTimerRef.current !== null) {
        window.clearTimeout(authTimerRef.current);
      }
    };
  }, [mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const res = validateAuthForm(email, password, isSignUp);
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setLoading(true);
    setPassword('');
    authTimerRef.current = window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      authTimerRef.current = null;
    }, 800);
  };

  return (
    <div className="py-20 sm:py-28 px-4 flex items-center justify-center">
      <div className="w-full max-w-[400px] rounded-[16px] border border-[#E9E9E7] bg-white p-6 sm:p-8 space-y-6">
        {submitted ? (
          <div className="text-center space-y-4 py-4">
            <div className="w-10 h-10 rounded-full bg-[#0F7B6C] text-white flex items-center justify-center mx-auto">
              <Check className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h1 className="font-display text-[22px] font-semibold text-[#37352F]">
              Check your inbox to continue.
            </h1>
            <p className="text-[14px] text-[#52504A]">
              We sent a magic verification link to{' '}
              <span className="font-medium text-[#37352F]">{email}</span>.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/templates')}
              className="w-full h-10 rounded-[10px] bg-[#37352F] hover:bg-[#2F2D28] text-white text-[14px] font-semibold cursor-pointer"
            >
              Browse Templates
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-1.5">
              <h1 className="font-display text-[26px] font-semibold tracking-[-0.025em] text-[#37352F]">
                {isSignUp ? 'Create a free account' : 'Sign In'}
              </h1>
              <p className="text-[14px] text-[#52504A]">
                {isSignUp
                  ? 'Access your Notion templates, updates, and apps in one place.'
                  : 'Welcome back. Enter your credentials to access your templates.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="auth-email"
                  className="block text-[13px] font-medium text-[#37352F]"
                >
                  Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full h-10 px-3 rounded-[8px] bg-[#F7F6F3] border text-[14px] text-[#37352F] placeholder:text-[#9B9A97] focus:outline-none focus:bg-white focus:border-[#37352F] ${
                    errors.email ? 'border-[#C43B3B]' : 'border-[#D3D1CB]'
                  }`}
                />
                {errors.email && (
                  <p role="alert" className="text-[13px] text-[#C43B3B]">{errors.email}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="auth-password"
                  className="block text-[13px] font-medium text-[#37352F]"
                >
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  aria-invalid={Boolean(errors.password)}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full h-10 px-3 rounded-[8px] bg-[#F7F6F3] border text-[14px] text-[#37352F] placeholder:text-[#9B9A97] focus:outline-none focus:bg-white focus:border-[#37352F] ${
                    errors.password ? 'border-[#C43B3B]' : 'border-[#D3D1CB]'
                  }`}
                />
                {errors.password && (
                  <p role="alert" className="text-[13px] text-[#C43B3B]">{errors.password}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ y: -1.5, scale: 1.01 }}
                whileTap={{ scale: 0.975 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="btn-motion-primary w-full h-10 rounded-[10px] bg-[#37352F] hover:bg-[#2F2D28] disabled:opacity-40 text-white text-[14px] font-semibold inline-flex items-center justify-center cursor-pointer"
              >
                {loading
                  ? 'Authenticating...'
                  : isSignUp
                  ? 'Create a free account'
                  : 'Sign In'}
              </motion.button>
            </form>

            <p className="text-[13px] text-[#6E6D68] text-center pt-2 border-t border-[#E9E9E7]">
              {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
              <a
                href={isSignUp ? '/sign-in' : '/sign-up'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(isSignUp ? '/sign-in' : '/sign-up');
                }}
                className="text-[#37352F] font-medium underline underline-offset-4"
              >
                {isSignUp ? 'Sign In' : 'Create a free account'}
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  );
};
