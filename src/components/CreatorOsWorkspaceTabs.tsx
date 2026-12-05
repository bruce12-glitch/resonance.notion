import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Database,
  DollarSign,
  Film,
  Home,
  Lightbulb,
  Repeat,
  ShoppingBag,
} from 'lucide-react';
import {
  advanceContentStage,
  computeCreatorKpis,
  CREATOR_OS_SPEC,
  CreatorContentItem,
  CreatorContentStage,
  CreatorSponsorDeal,
  INITIAL_CREATOR_CONTENT,
  INITIAL_CREATOR_PRODUCTS,
  INITIAL_CREATOR_SPONSORS,
} from '../data/creatorOsSpec';

export type CreatorTabId =
  | 'hub'
  | 'pipeline'
  | 'repurpose'
  | 'sponsors'
  | 'products'
  | 'ideas'
  | 'analytics'
  | 'system';

interface CreatorTabMeta {
  id: CreatorTabId;
  shortLabel: string;
  pageTitle: string;
  calloutTitle: string;
  calloutBody: string;
  icon: React.ReactNode;
}

export const CREATOR_OS_TABS: CreatorTabMeta[] = [
  {
    id: 'hub',
    shortLabel: 'Creator Hub',
    pageTitle: 'Creator OS',
    calloutTitle: 'Creator Studio Hub',
    calloutBody:
      'Capture → Script → Film → Repurpose → Sponsor → Payout. Run your entire solo media desk from one clean page.',
    icon: <Home className="w-3.5 h-3.5" />,
  },
  {
    id: 'pipeline',
    shortLabel: 'Content Pipeline',
    pageTitle: 'Multi-Channel Content Pipeline',
    calloutTitle: 'Production Pipeline',
    calloutBody:
      'Click any stage badge below to move a piece from Idea to Published and watch live hub counts update.',
    icon: <Film className="w-3.5 h-3.5" />,
  },
  {
    id: 'repurpose',
    shortLabel: 'Repurposing',
    pageTitle: 'Pillar-to-Clip Repurposing Matrix',
    calloutTitle: '1 Pillar → 6 Linked Drops',
    calloutBody:
      'Check off child cuts for YouTube Shorts, Reels, Newsletter, and X Threads without starting from scratch.',
    icon: <Repeat className="w-3.5 h-3.5" />,
  },
  {
    id: 'sponsors',
    shortLabel: 'Sponsor CRM',
    pageTitle: 'Sponsor & Brand Deals CRM',
    calloutTitle: 'Brand Deals & Net-30 Invoices',
    calloutBody:
      'Track rates, deliverables, and overdue sponsor payouts. Mark delivered reads as Paid to update live cash.',
    icon: <DollarSign className="w-3.5 h-3.5" />,
  },
  {
    id: 'products',
    shortLabel: 'Products & Affiliates',
    pageTitle: 'Digital Products & Affiliate Hub',
    calloutTitle: 'Owned Revenue Streams',
    calloutBody:
      'Compare template packs, live cohorts, and recurring affiliate payouts beside monthly conversion rates.',
    icon: <ShoppingBag className="w-3.5 h-3.5" />,
  },
  {
    id: 'ideas',
    shortLabel: 'Hook Vault',
    pageTitle: 'Hook, Title & Swipe Vault',
    calloutTitle: 'High-Retention Hook Bank',
    calloutBody:
      'Save contrarian openings, real reader questions, and thumbnail angles before they vanish.',
    icon: <Lightbulb className="w-3.5 h-3.5" />,
  },
  {
    id: 'analytics',
    shortLabel: 'Channel Scorecard',
    pageTitle: 'Channel Growth & Media Kit Stats',
    calloutTitle: 'Monthly Channel Snapshot',
    calloutBody:
      'Review subscriber delta, CTR, and newsletter open rates once a month instead of refreshing live counts.',
    icon: <BarChart3 className="w-3.5 h-3.5" />,
  },
  {
    id: 'system',
    shortLabel: 'System · 12 DBs',
    pageTitle: 'System Backend & 12 Databases',
    calloutTitle: '12 Linked Creator Databases',
    calloutBody:
      'Every script, clip, brand deal, product, and collaborator linked together with zero manual copying.',
    icon: <Database className="w-3.5 h-3.5" />,
  },
];

const CREATOR_QUICK_NAV: Array<{
  id: CreatorTabId;
  label: string;
  accent: string;
  icon: React.ReactNode;
}> = [
  { id: 'hub', label: 'Creator Hub', accent: 'text-[#6940A5]', icon: <Home className="w-3.5 h-3.5" /> },
  { id: 'pipeline', label: 'Content Pipeline', accent: 'text-[#2383E2]', icon: <Film className="w-3.5 h-3.5" /> },
  { id: 'repurpose', label: 'Repurposing', accent: 'text-[#0F7B6C]', icon: <Repeat className="w-3.5 h-3.5" /> },
  { id: 'sponsors', label: 'Sponsor CRM', accent: 'text-[#CA8A04]', icon: <DollarSign className="w-3.5 h-3.5" /> },
  { id: 'products', label: 'Products & Rev', accent: 'text-[#16A34A]', icon: <ShoppingBag className="w-3.5 h-3.5" /> },
  { id: 'ideas', label: 'Hook Vault', accent: 'text-[#DC2626]', icon: <Lightbulb className="w-3.5 h-3.5" /> },
  { id: 'analytics', label: 'Scorecard', accent: 'text-[#2563EB]', icon: <BarChart3 className="w-3.5 h-3.5" /> },
  { id: 'system', label: '12 Databases', accent: 'text-[#37352F]', icon: <Database className="w-3.5 h-3.5" /> },
];

const STAGE_STYLE: Record<CreatorContentStage, string> = {
  Idea: 'bg-[#F1F1EF] text-[#52504A]',
  Scripting: 'bg-[#F3EFFB] text-[#6940A5]',
  Filming: 'bg-[#FBF5E2] text-[#B45309]',
  Editing: 'bg-[#EBF3FC] text-[#2383E2]',
  Scheduled: 'bg-[#EDF5EE] text-[#15803D]',
  Published: 'bg-[#37352F] text-white',
};

const KpiTile: React.FC<{
  bg: string;
  icon: React.ReactNode;
  label: string;
  value: string;
}> = ({ bg, icon, label, value }) => (
  <div
    style={{ backgroundColor: bg }}
    className="rounded-[10px] px-4 py-3.5 space-y-1.5 border border-black/[0.04]"
  >
    <div className="flex items-center gap-2 text-[13px] font-semibold text-[#37352F]">
      <span className="shrink-0">{icon}</span>
      <span className="truncate">{label}</span>
    </div>
    <p className="text-[14px] font-medium text-[#37352F] tabular-nums pl-5.5">
      {value}
    </p>
  </div>
);

function formatCurrency(val: number): string {
  return `$${val.toLocaleString('en-US')}`;
}

export const CreatorOsWorkspaceTabs: React.FC<{
  initialTab?: CreatorTabId;
  onOpenBuy?: () => void;
  priceLabel?: string;
}> = ({ initialTab = 'pipeline', onOpenBuy, priceLabel = 'Duplicate to Notion' }) => {
  const [activeTab, setActiveTab] = useState<CreatorTabId>(initialTab);
  const [contentItems, setContentItems] = useState<CreatorContentItem[]>(
    INITIAL_CREATOR_CONTENT
  );
  const [sponsors, setSponsors] = useState<CreatorSponsorDeal[]>(
    INITIAL_CREATOR_SPONSORS
  );
  const [channelFilter, setChannelFilter] = useState<string>('All');
  const [repurposeChecked, setRepurposeChecked] = useState<Record<string, boolean>>({
    'cut-1': true,
    'cut-2': true,
    'cut-3': false,
    'cut-4': false,
    'cut-5': true,
    'cut-6': false,
  });

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const kpis = computeCreatorKpis(
    contentItems,
    sponsors,
    INITIAL_CREATOR_PRODUCTS
  );

  const currentMeta =
    CREATOR_OS_TABS.find((t) => t.id === activeTab) || CREATOR_OS_TABS[0];

  const handleCycleStage = (id: string) => {
    setContentItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, stage: advanceContentStage(item.stage) } : item
      )
    );
  };

  const handleToggleSponsorPaid = (id: string) => {
    setSponsors((prev) =>
      prev.map((deal) => {
        if (deal.id !== id) return deal;
        if (deal.stage === 'Paid') {
          return { ...deal, stage: 'Delivered', overdue: true };
        }
        return { ...deal, stage: 'Paid', overdue: false };
      })
    );
  };

  const visibleContent =
    channelFilter === 'All'
      ? contentItems
      : contentItems.filter((c) => c.channel === channelFilter);

  const clipsCompleted = Object.values(repurposeChecked).filter(Boolean).length;

  return (
    <div data-testid="creator-os-tabs-explorer" className="space-y-5">
      {/* Outer 8-Module Tab Strip */}
      <div
        role="tablist"
        aria-label="Creator OS Interactive Sections"
        className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0"
      >
        {CREATOR_OS_TABS.map((tab, idx) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={`cos-module-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 rounded-[10px] text-[12.5px] font-semibold border inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#37352F] text-white border-[#37352F] shadow-[0_6px_16px_-6px_rgba(55,53,47,0.35)]'
                  : 'bg-white text-[#52504A] border-[#E9E9E7] hover:bg-[#F7F6F3] hover:text-[#37352F]'
              }`}
            >
              <span className="opacity-70 text-[11px] font-mono">
                {String(idx + 1).padStart(2, '0')}
              </span>
              {tab.icon}
              <span>{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Notion Workspace Window */}
      <div
        data-testid={`cos-tabpanel-${activeTab}`}
        role="tabpanel"
        aria-label={currentMeta.pageTitle}
        className="rounded-[24px] bg-white border border-[#E9E9E7] shadow-[0_16px_44px_-18px_rgba(55,53,47,0.10)] overflow-hidden"
      >
        {/* Subtle Notion Top Chrome */}
        <div className="px-5 py-3 border-b border-[#F1F1EF] bg-[#FBFBFA] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#6E6D68]">
          <div className="flex items-center gap-2 font-medium text-[#37352F]">
            <span className="inline-flex items-center gap-1 text-[#6E6D68]">
              <span>Creator OS</span>
              <span>/</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#37352F]">
              {currentMeta.icon}
              <span>{currentMeta.pageTitle}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[11.5px] font-medium text-[#6E6D68]">
              Interactive Preview · Click stages &amp; invoices
            </span>
            {onOpenBuy && (
              <button
                type="button"
                data-testid="cos-workspace-buy-btn"
                onClick={onOpenBuy}
                className="px-3 py-1 rounded-[7px] bg-[#2383E2] hover:bg-[#1B6EC2] text-white text-[11.5px] font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{priceLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Main Notion Canvas Interior */}
        <div className="p-5 sm:p-8 lg:p-10 space-y-6 bg-white">
          <h3 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] text-[#2F2D28] leading-tight">
            {currentMeta.pageTitle}
          </h3>

          {/* 2-Row Quick Switch Navigation Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {CREATOR_QUICK_NAV.map((nav) => {
              const selected = activeTab === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => setActiveTab(nav.id)}
                  className={`px-2.5 sm:px-3.5 py-2.5 rounded-[8px] border text-left text-[12px] sm:text-[13px] font-medium inline-flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#F4F3F1] border-[#D8D6D0] text-[#37352F] font-semibold'
                      : 'bg-white border-[#EAEAEA] text-[#52504A] hover:bg-[#FAF9F7]'
                  }`}
                >
                  <span className={`${nav.accent} shrink-0`}>{nav.icon}</span>
                  <span
                    className={`truncate ${
                      selected
                        ? ''
                        : 'underline decoration-[#D4D4D8] underline-offset-4'
                    }`}
                  >
                    {nav.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Notion Callout Banner */}
          <div className="rounded-[10px] bg-[#F6F5F3] border border-[#EAE8E3] px-4 py-3.5 flex items-start gap-3 text-[13.5px] leading-[1.5] text-[#37352F]">
            <span className="mt-0.5 text-[#6940A5] shrink-0">
              {currentMeta.icon}
            </span>
            <p>
              <span className="font-bold">{currentMeta.calloutTitle}</span> —{' '}
              <span className="text-[#52504A]">{currentMeta.calloutBody}</span>
            </p>
          </div>

          {/* TAB 01: CREATOR HUB */}
          {activeTab === 'hub' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <KpiTile
                  bg="#F3EFFB"
                  icon={<Film className="w-4 h-4 text-[#6940A5]" />}
                  label="In production"
                  value={`${kpis.activeDrafts} drafts · ${kpis.scheduledCount} queued`}
                />
                <KpiTile
                  bg="#EDF5EE"
                  icon={<DollarSign className="w-4 h-4 text-[#16A34A]" />}
                  label="Booked revenue"
                  value={`${formatCurrency(kpis.totalBookedRevenue)} / mo`}
                />
                <KpiTile
                  bg={kpis.overdueSponsorAmount > 0 ? '#FCECEC' : '#EDF5EE'}
                  icon={
                    <DollarSign
                      className={`w-4 h-4 ${
                        kpis.overdueSponsorAmount > 0
                          ? 'text-[#DC2626]'
                          : 'text-[#16A34A]'
                      }`}
                    />
                  }
                  label="Unpaid overdue"
                  value={
                    kpis.overdueSponsorAmount > 0
                      ? `${formatCurrency(kpis.overdueSponsorAmount)} late`
                      : '$0 overdue'
                  }
                />
                <KpiTile
                  bg="#EBF3FC"
                  icon={<ShoppingBag className="w-4 h-4 text-[#2383E2]" />}
                  label="Products & affiliates"
                  value={`${formatCurrency(kpis.monthlyProductRevenue)} / mo`}
                />
              </div>

              <div className="border-t border-[#EAEAEA] pt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-5 rounded-[12px] border border-[#EAEAEA] p-4 space-y-3 bg-[#FBFBFA]">
                  <h4 className="text-[15px] font-bold text-[#2F2D28]">
                    Weekly Studio Cadence
                  </h4>
                  <ul className="space-y-2 text-[13px] text-[#52504A]">
                    {CREATOR_OS_SPEC.weeklyRhythm.map((row) => (
                      <li key={row.day} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#6940A5] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-[#2F2D28]">{row.day}:</strong>{' '}
                          {row.checklist}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-7 rounded-[12px] border border-[#EAEAEA] overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-[#EAEAEA] bg-[#FAF9F7] flex items-center justify-between text-[13px] font-bold text-[#2F2D28]">
                    <span>Next Publishing Drops</span>
                    <span className="text-[11px] font-medium text-[#6E6D68]">
                      Synced from Pipeline
                    </span>
                  </div>
                  <div className="divide-y divide-[#F1F1EF] text-[13px]">
                    {contentItems.slice(0, 4).map((item) => (
                      <div
                        key={item.id}
                        className="px-4 py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-[#2F2D28] truncate">
                            {item.title}
                          </p>
                          <p className="text-[11.5px] text-[#6E6D68]">
                            {item.channel} · {item.publishDate}
                            {item.sponsorTag ? ` · Sponsor: ${item.sponsorTag}` : ''}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-medium shrink-0 ${STAGE_STYLE[item.stage]}`}
                        >
                          {item.stage}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 02: MULTI-CHANNEL CONTENT PIPELINE */}
          {activeTab === 'pipeline' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {['All', 'YouTube', 'Newsletter', 'X / LinkedIn', 'Podcast'].map(
                    (ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setChannelFilter(ch)}
                        className={`px-2.5 py-1 rounded-[7px] text-[12px] font-semibold border cursor-pointer transition-colors ${
                          channelFilter === ch
                            ? 'bg-[#37352F] text-white border-[#37352F]'
                            : 'bg-[#FAF9F7] text-[#52504A] border-[#EAEAEA] hover:bg-[#F1F1EF]'
                        }`}
                      >
                        {ch}
                      </button>
                    )
                  )}
                </div>
                <span className="text-[12px] font-mono text-[#6E6D68] tabular-nums">
                  {kpis.activeDrafts} in progress · {kpis.scheduledCount} scheduled
                </span>
              </div>

              <div className="rounded-[12px] border border-[#EAEAEA] overflow-x-auto">
                <table className="w-full text-left text-[13px] min-w-[600px]">
                  <thead className="bg-[#FAF9F7] border-b border-[#EAEAEA] text-[#6E6D68] text-[12px]">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Title</th>
                      <th className="py-2.5 px-4 font-medium">Channel</th>
                      <th className="py-2.5 px-4 font-medium">Stage (Click)</th>
                      <th className="py-2.5 px-4 font-medium">Sponsor</th>
                      <th className="py-2.5 px-4 font-medium text-right">Drop Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F1EF]">
                    {visibleContent.map((row) => (
                      <tr key={row.id} className="hover:bg-[#FAF9F7]/60">
                        <td className="py-2.5 px-4 font-semibold text-[#2F2D28]">
                          {row.title}
                        </td>
                        <td className="py-2.5 px-4 text-[#52504A]">{row.channel}</td>
                        <td className="py-2.5 px-4">
                          <button
                            type="button"
                            onClick={() => handleCycleStage(row.id)}
                            title="Click to advance stage"
                            className={`px-2.5 py-0.5 rounded text-[11px] font-semibold cursor-pointer transition-opacity hover:opacity-85 ${STAGE_STYLE[row.stage]}`}
                          >
                            {row.stage} →
                          </button>
                        </td>
                        <td className="py-2.5 px-4 text-[#52504A]">
                          {row.sponsorTag ? (
                            <span className="px-2 py-0.5 rounded bg-[#FBF5E2] text-[#B45309] text-[11px] font-medium">
                              {row.sponsorTag}
                            </span>
                          ) : (
                            <span className="text-[#9B9A97]">Open slot</span>
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-right text-[#6E6D68] tabular-nums">
                          {row.publishDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 03: PILLAR-TO-CLIP REPURPOSING MATRIX */}
          {activeTab === 'repurpose' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                <span className="font-semibold text-[#2F2D28]">
                  Flagship Pillar: How I Built a $14k/mo Solo Media Desk in Notion
                </span>
                <span className="font-mono text-[12px] text-[#0F7B6C] font-semibold tabular-nums">
                  {clipsCompleted} / 6 cuts ready
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  { id: 'cut-1', format: 'YouTube Short #1', hook: 'The $1,850 sponsor check I almost forgot to bill', owner: 'Editor' },
                  { id: 'cut-2', format: 'Newsletter Breakdown', hook: 'Full 12-DB studio teardown + revenue split', owner: 'Creator' },
                  { id: 'cut-3', format: 'X Thread (7 Posts)', hook: 'Why posting daily kills small creators (and what replaced it)', owner: 'Creator' },
                  { id: 'cut-4', format: 'LinkedIn Carousel', hook: 'My Monday-to-Friday publishing cadence on one slide', owner: 'Designer' },
                  { id: 'cut-5', format: 'Instagram Reel', hook: '60-second desk tour: pillar script to 6 clips', owner: 'Editor' },
                  { id: 'cut-6', format: 'Community Post', hook: 'Vote on next Thursday’s teardown topic', owner: 'Creator' },
                ].map((cut) => {
                  const done = !!repurposeChecked[cut.id];
                  return (
                    <button
                      key={cut.id}
                      type="button"
                      onClick={() =>
                        setRepurposeChecked((prev) => ({
                          ...prev,
                          [cut.id]: !prev[cut.id],
                        }))
                      }
                      className={`text-left rounded-[12px] border p-3.5 space-y-2 transition-colors cursor-pointer ${
                        done
                          ? 'bg-[#EDF5EE]/70 border-[#B7DFC3]'
                          : 'bg-[#FAF9F7] border-[#EAEAEA] hover:border-[#D3D1CB]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#6940A5]">
                          {cut.format}
                        </span>
                        <span
                          className={`w-4.5 h-4.5 rounded flex items-center justify-center border text-[11px] ${
                            done
                              ? 'bg-[#16A34A] border-[#16A34A] text-white'
                              : 'bg-white border-[#C7C5BE]'
                          }`}
                        >
                          {done && <Check className="w-3 h-3" />}
                        </span>
                      </div>
                      <p
                        className={`text-[13px] font-semibold leading-snug ${
                          done ? 'text-[#52504A] line-through' : 'text-[#2F2D28]'
                        }`}
                      >
                        {cut.hook}
                      </p>
                      <p className="text-[11.5px] text-[#6E6D68]">Owner: {cut.owner}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 04: SPONSOR CRM */}
          {activeTab === 'sponsors' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <KpiTile
                  bg="#EDF5EE"
                  icon={<DollarSign className="w-4 h-4 text-[#16A34A]" />}
                  label="Signed + delivered"
                  value={formatCurrency(kpis.signedSponsorTotal)}
                />
                <KpiTile
                  bg="#EBF3FC"
                  icon={<Check className="w-4 h-4 text-[#2383E2]" />}
                  label="Cash collected"
                  value={formatCurrency(kpis.paidSponsorTotal)}
                />
                <KpiTile
                  bg={kpis.overdueSponsorAmount > 0 ? '#FCECEC' : '#EDF5EE'}
                  icon={
                    <DollarSign
                      className={`w-4 h-4 ${
                        kpis.overdueSponsorAmount > 0
                          ? 'text-[#DC2626]'
                          : 'text-[#16A34A]'
                      }`}
                    />
                  }
                  label="Overdue invoices"
                  value={formatCurrency(kpis.overdueSponsorAmount)}
                />
              </div>

              <div className="rounded-[12px] border border-[#EAEAEA] overflow-x-auto">
                <table className="w-full text-left text-[13px] min-w-[580px]">
                  <thead className="bg-[#FAF9F7] border-b border-[#EAEAEA] text-[#6E6D68] text-[12px]">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Brand</th>
                      <th className="py-2.5 px-4 font-medium">Deliverable</th>
                      <th className="py-2.5 px-4 font-medium">Rate</th>
                      <th className="py-2.5 px-4 font-medium">Due</th>
                      <th className="py-2.5 px-4 font-medium text-right">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F1EF]">
                    {sponsors.map((deal) => (
                      <tr key={deal.id}>
                        <td className="py-2.5 px-4 font-semibold text-[#2F2D28]">
                          {deal.brand}
                        </td>
                        <td className="py-2.5 px-4 text-[#52504A]">
                          {deal.deliverable}
                        </td>
                        <td className="py-2.5 px-4 font-semibold tabular-nums text-[#2F2D28]">
                          {formatCurrency(deal.amount)}
                        </td>
                        <td className="py-2.5 px-4 text-[#6E6D68] tabular-nums">
                          {deal.dueDate}
                          {deal.overdue && deal.stage !== 'Paid' && (
                            <span className="ml-1.5 text-[11px] font-semibold text-[#DC2626]">
                              Overdue
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleToggleSponsorPaid(deal.id)}
                            className={`px-2.5 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                              deal.stage === 'Paid'
                                ? 'bg-[#EDF5EE] text-[#15803D]'
                                : deal.overdue
                                ? 'bg-[#FCECEC] text-[#DC2626]'
                                : 'bg-[#EBF3FC] text-[#2383E2]'
                            }`}
                          >
                            {deal.stage === 'Paid'
                              ? 'Paid ✓'
                              : `${deal.stage} · Mark Paid`}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 05: DIGITAL PRODUCTS & AFFILIATES */}
          {activeTab === 'products' && (
            <div className="rounded-[12px] border border-[#EAEAEA] overflow-x-auto">
              <table className="w-full text-left text-[13px] min-w-[540px]">
                <thead className="bg-[#FAF9F7] border-b border-[#EAEAEA] text-[#6E6D68] text-[12px]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">Revenue Line</th>
                    <th className="py-2.5 px-4 font-medium">Type</th>
                    <th className="py-2.5 px-4 font-medium">Buyers</th>
                    <th className="py-2.5 px-4 font-medium">Conv. Rate</th>
                    <th className="py-2.5 px-4 font-medium text-right">Monthly Rev</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F1EF]">
                  {INITIAL_CREATOR_PRODUCTS.map((prod) => (
                    <tr key={prod.id}>
                      <td className="py-2.5 px-4 font-semibold text-[#2F2D28]">
                        {prod.name}
                      </td>
                      <td className="py-2.5 px-4">
                        <span className="px-2 py-0.5 rounded bg-[#F3EFFB] text-[#6940A5] text-[11px] font-medium">
                          {prod.kind}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 tabular-nums text-[#52504A]">
                        {prod.customers}
                      </td>
                      <td className="py-2.5 px-4 tabular-nums text-[#52504A]">
                        {prod.conversionRate}
                      </td>
                      <td className="py-2.5 px-4 text-right font-semibold tabular-nums text-[#15803D]">
                        {formatCurrency(prod.monthlyRevenue)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 06: HOOK & IDEA VAULT */}
          {activeTab === 'ideas' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {[
                {
                  title: '“I audited 14 creator media kits—11 undercharged by 40%.”',
                  tag: 'Case Study',
                  score: '5 / 5 Retention',
                  tone: 'bg-[#EBF3FC] text-[#2383E2]',
                },
                {
                  title: '“Stop buying new cameras until your first 10 seconds hold 70%.”',
                  tag: 'Contrarian',
                  score: '5 / 5 Retention',
                  tone: 'bg-[#FCECEC] text-[#DC2626]',
                },
                {
                  title: '“How 1 weekly newsletter pays for my editor and studio rent.”',
                  tag: 'Revenue Breakdown',
                  score: '4 / 5 Retention',
                  tone: 'bg-[#EDF5EE] text-[#15803D]',
                },
              ].map((hook) => (
                <div
                  key={hook.title}
                  className="rounded-[12px] border border-[#EAEAEA] bg-[#FAF9F7] p-4 space-y-2.5"
                >
                  <p className="text-[13.5px] font-semibold text-[#2F2D28] leading-snug">
                    {hook.title}
                  </p>
                  <div className="flex items-center justify-between text-[11px] font-medium">
                    <span className={`px-2 py-0.5 rounded ${hook.tone}`}>
                      {hook.tag}
                    </span>
                    <span className="font-mono text-[#52504A]">{hook.score}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 07: CHANNEL SCORECARD */}
          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  channel: 'YouTube',
                  stat: '68,400 subs',
                  delta: '+4,120 this mo · 7.8% avg CTR',
                  cpm: 'Sponsor Rate: $3,200 / slot',
                },
                {
                  channel: 'Newsletter',
                  stat: '24,900 readers',
                  delta: '51.4% open rate · 6.2% click rate',
                  cpm: 'Sponsor Rate: $1,850 / issue',
                },
                {
                  channel: 'X / LinkedIn',
                  stat: '41,200 followers',
                  delta: '1.9M monthly impressions',
                  cpm: 'Top Lead Source for Products',
                },
              ].map((ch) => (
                <div
                  key={ch.channel}
                  className="rounded-[12px] border border-[#EAEAEA] bg-[#FAF9F7] p-4 space-y-1.5"
                >
                  <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#6940A5]">
                    {ch.channel}
                  </p>
                  <p className="font-display text-[22px] font-bold text-[#2F2D28] tabular-nums">
                    {ch.stat}
                  </p>
                  <p className="text-[12.5px] text-[#52504A]">{ch.delta}</p>
                  <p className="text-[12px] font-medium text-[#2383E2] pt-1">
                    {ch.cpm}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* TAB 08: SYSTEM VAULT (12 DATABASES) */}
          {activeTab === 'system' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {CREATOR_OS_SPEC.databases.map((db, index) => (
                <div
                  key={db.id}
                  className="rounded-[10px] border border-[#EAEAEA] bg-[#FAF9F7] p-3.5 flex items-start gap-2.5"
                >
                  <Check className="w-4 h-4 text-[#6940A5] shrink-0 mt-0.5" />
                  <div className="text-[13px]">
                    <p className="font-semibold text-[#2F2D28]">
                      {String(index + 1).padStart(2, '0')} · {db.name}
                    </p>
                    <p className="text-[#6E6D68]">{db.purpose}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
