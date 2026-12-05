import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Database,
  Flame,
  Home,
  Layers,
  MessageSquare,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  computeFundraisingRollup,
  computeOkrAverage,
  computeStartupRunway,
  INITIAL_STARTUP_INVESTORS,
  INITIAL_STARTUP_OKRS,
  INITIAL_STARTUP_ROADMAP,
  INVESTOR_STAGE_ORDER,
  INVESTOR_STAGE_PROBABILITIES,
  STARTUP_OS_SPEC,
  StartupInvestor,
  StartupOkrItem,
  StartupRoadmapItem,
  StartupSprintStatus,
} from '../data/startupOsSpec';

export type StartupTabId =
  | 'hub'
  | 'okrs'
  | 'roadmap'
  | 'fundraising'
  | 'runway'
  | 'customers'
  | 'hiring'
  | 'system';

interface StartupTabMeta {
  id: StartupTabId;
  shortLabel: string;
  pageTitle: string;
  calloutTitle: string;
  calloutBody: string;
  icon: React.ReactNode;
}

export const STARTUP_OS_TABS: StartupTabMeta[] = [
  {
    id: 'hub',
    shortLabel: 'Founder HQ',
    pageTitle: 'Startup OS',
    calloutTitle: 'Founder HQ & Company Pulse',
    calloutBody:
      'OKRs → Roadmap → Sprints → Fundraising → Runway. Every core number a seed or Series A founder needs on Monday morning.',
    icon: <Home className="w-3.5 h-3.5" />,
  },
  {
    id: 'okrs',
    shortLabel: 'OKRs & KPIs',
    pageTitle: 'Quarterly OKRs & North Star KPIs',
    calloutTitle: 'Live Objective Rollups',
    calloutBody:
      'Tap + or - on any Key Result below to watch quarterly Objective progress recalculate automatically.',
    icon: <Target className="w-3.5 h-3.5" />,
  },
  {
    id: 'roadmap',
    shortLabel: 'Product & Sprints',
    pageTitle: 'Product Roadmap & Active Sprint',
    calloutTitle: '2-Week Sprint Board',
    calloutBody:
      'Click any sprint status badge to cycle tickets through Planned, Shipping, In QA, and Blocked.',
    icon: <Layers className="w-3.5 h-3.5" />,
  },
  {
    id: 'fundraising',
    shortLabel: 'Investor CRM',
    pageTitle: 'Fundraising & Investor Pipeline CRM',
    calloutTitle: '$1.5M Seed Extension Tracker',
    calloutBody:
      'Advance any fund’s stage to watch Committed Cash and Weighted Pipeline recalculate live.',
    icon: <TrendingUp className="w-3.5 h-3.5" />,
  },
  {
    id: 'runway',
    shortLabel: 'Runway & Burn',
    pageTitle: 'Live Cash Runway & Burn Ledger',
    calloutTitle: 'Interactive Runway Simulator',
    calloutBody:
      'Toggle a new hire or adjust Monthly MRR to test how hiring and revenue shift your months of cash left.',
    icon: <Flame className="w-3.5 h-3.5" />,
  },
  {
    id: 'customers',
    shortLabel: 'Customer Insights',
    pageTitle: 'Customer Discovery & Pain Vault',
    calloutTitle: 'Evidence-Backed Roadmap',
    calloutBody:
      'Verbatim user quotes linked directly to roadmap tickets and account MRR at risk.',
    icon: <MessageSquare className="w-3.5 h-3.5" />,
  },
  {
    id: 'hiring',
    shortLabel: 'Hiring & Ops',
    pageTitle: 'Hiring Pipeline & Team SOPs',
    calloutTitle: 'First-15 Hiring & Board Prep',
    calloutBody:
      'Scorecards, work-trial stages, and monthly investor update checklists in one clean table.',
    icon: <Briefcase className="w-3.5 h-3.5" />,
  },
  {
    id: 'system',
    shortLabel: 'System · 13 DBs',
    pageTitle: 'System Backend & 13 Databases',
    calloutTitle: '13 Linked Startup Databases',
    calloutBody:
      'Strategy, sprints, fundraising, cash burn, customer interviews, and legal docs wired together.',
    icon: <Database className="w-3.5 h-3.5" />,
  },
];

const STARTUP_QUICK_NAV: Array<{
  id: StartupTabId;
  label: string;
  accent: string;
  icon: React.ReactNode;
}> = [
  { id: 'hub', label: 'Founder HQ', accent: 'text-[#0F7B6C]', icon: <Home className="w-3.5 h-3.5" /> },
  { id: 'okrs', label: 'OKRs & KPIs', accent: 'text-[#2383E2]', icon: <Target className="w-3.5 h-3.5" /> },
  { id: 'roadmap', label: 'Product & Sprints', accent: 'text-[#6940A5]', icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'fundraising', label: 'Investor CRM', accent: 'text-[#16A34A]', icon: <TrendingUp className="w-3.5 h-3.5" /> },
  { id: 'runway', label: 'Runway & Burn', accent: 'text-[#DC2626]', icon: <Flame className="w-3.5 h-3.5" /> },
  { id: 'customers', label: 'Customers', accent: 'text-[#CA8A04]', icon: <MessageSquare className="w-3.5 h-3.5" /> },
  { id: 'hiring', label: 'Hiring & Ops', accent: 'text-[#2563EB]', icon: <Briefcase className="w-3.5 h-3.5" /> },
  { id: 'system', label: '13 Databases', accent: 'text-[#37352F]', icon: <Database className="w-3.5 h-3.5" /> },
];

const SPRINT_STATUS_ORDER: StartupSprintStatus[] = [
  'Planned',
  'Shipping',
  'In QA',
  'Blocked',
];

const SPRINT_STATUS_TONE: Record<StartupSprintStatus, string> = {
  Planned: 'bg-[#F1F1EF] text-[#52504A]',
  Shipping: 'bg-[#EBF3FC] text-[#2383E2]',
  'In QA': 'bg-[#EDF5EE] text-[#15803D]',
  Blocked: 'bg-[#FCECEC] text-[#DC2626]',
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

function formatCompactMoney(amount: number): string {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(2)}M`;
  }
  if (amount >= 1000) {
    return `$${Math.round(amount / 1000)}k`;
  }
  return `$${amount}`;
}

export const StartupOsWorkspaceTabs: React.FC<{
  initialTab?: StartupTabId;
  onOpenBuy?: () => void;
  priceLabel?: string;
}> = ({ initialTab = 'runway', onOpenBuy, priceLabel = 'Duplicate to Notion' }) => {
  const [activeTab, setActiveTab] = useState<StartupTabId>(initialTab);
  const [okrs, setOkrs] = useState<StartupOkrItem[]>(INITIAL_STARTUP_OKRS);
  const [roadmap, setRoadmap] = useState<StartupRoadmapItem[]>(
    INITIAL_STARTUP_ROADMAP
  );
  const [investors, setInvestors] = useState<StartupInvestor[]>(
    INITIAL_STARTUP_INVESTORS
  );
  const [cashBalance] = useState<number>(680000);
  const [monthlyMrr, setMonthlyMrr] = useState<number>(26000);
  const [addSeniorEng, setAddSeniorEng] = useState<boolean>(false);
  const [addGrowthLead, setAddGrowthLead] = useState<boolean>(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const baseGrossBurn = 58000;
  const monthlyGrossBurn =
    baseGrossBurn + (addSeniorEng ? 14000 : 0) + (addGrowthLead ? 10500 : 0);

  const runway = computeStartupRunway({
    cashBalance,
    monthlyGrossBurn,
    monthlyMrr,
  });

  const fundraising = computeFundraisingRollup(investors, 1500000);
  const avgOkrPct = computeOkrAverage(okrs);

  const currentMeta =
    STARTUP_OS_TABS.find((t) => t.id === activeTab) || STARTUP_OS_TABS[0];

  const handleAdjustOkr = (id: string, delta: number) => {
    setOkrs((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const step = item.target <= 10 ? 1 : 2;
        const nextVal = Math.max(0, Math.min(item.target, item.current + delta * step));
        return { ...item, current: nextVal };
      })
    );
  };

  const handleCycleSprintStatus = (id: string) => {
    setRoadmap((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const idx = SPRINT_STATUS_ORDER.indexOf(item.status);
        const nextStatus =
          SPRINT_STATUS_ORDER[(idx + 1) % SPRINT_STATUS_ORDER.length];
        return { ...item, status: nextStatus };
      })
    );
  };

  const handleAdvanceInvestorStage = (id: string) => {
    setInvestors((prev) =>
      prev.map((inv) => {
        if (inv.id !== id) return inv;
        const idx = INVESTOR_STAGE_ORDER.indexOf(inv.stage);
        const nextStage =
          INVESTOR_STAGE_ORDER[(idx + 1) % INVESTOR_STAGE_ORDER.length];
        return {
          ...inv,
          stage: nextStage,
          probability: INVESTOR_STAGE_PROBABILITIES[nextStage],
        };
      })
    );
  };

  return (
    <div data-testid="startup-os-tabs-explorer" className="space-y-5">
      {/* Outer 8-Module Tab Strip */}
      <div
        role="tablist"
        aria-label="Startup OS Interactive Sections"
        className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0"
      >
        {STARTUP_OS_TABS.map((tab, idx) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={`sos-module-tab-${tab.id}`}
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
        data-testid={`sos-tabpanel-${activeTab}`}
        role="tabpanel"
        aria-label={currentMeta.pageTitle}
        className="rounded-[24px] bg-white border border-[#E9E9E7] shadow-[0_16px_44px_-18px_rgba(55,53,47,0.10)] overflow-hidden"
      >
        {/* Subtle Notion Top Chrome */}
        <div className="px-5 py-3 border-b border-[#F1F1EF] bg-[#FBFBFA] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#6E6D68]">
          <div className="flex items-center gap-2 font-medium text-[#37352F]">
            <span className="inline-flex items-center gap-1 text-[#6E6D68]">
              <span>Startup OS</span>
              <span>/</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#37352F]">
              {currentMeta.icon}
              <span>{currentMeta.pageTitle}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[11.5px] font-medium text-[#6E6D68]">
              Interactive Preview · Test runway, OKRs &amp; investors
            </span>
            {onOpenBuy && (
              <button
                type="button"
                data-testid="sos-workspace-buy-btn"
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
            {STARTUP_QUICK_NAV.map((nav) => {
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
            <span className="mt-0.5 text-[#0F7B6C] shrink-0">
              {currentMeta.icon}
            </span>
            <p>
              <span className="font-bold">{currentMeta.calloutTitle}</span> —{' '}
              <span className="text-[#52504A]">{currentMeta.calloutBody}</span>
            </p>
          </div>

          {/* TAB 01: FOUNDER HQ */}
          {activeTab === 'hub' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <KpiTile
                  bg="#EDF5EE"
                  icon={<Flame className="w-4 h-4 text-[#0F7B6C]" />}
                  label="Live runway"
                  value={
                    runway.runwayMonths === Infinity
                      ? 'Profitable'
                      : `${runway.runwayMonths} mo (${runway.status})`
                  }
                />
                <KpiTile
                  bg="#EBF3FC"
                  icon={<TrendingUp className="w-4 h-4 text-[#2383E2]" />}
                  label="Seed committed"
                  value={`${formatCompactMoney(fundraising.committedTotal)} / $1.5M`}
                />
                <KpiTile
                  bg="#F3EFFB"
                  icon={<Target className="w-4 h-4 text-[#6940A5]" />}
                  label="Quarter OKRs"
                  value={`${avgOkrPct}% average hit`}
                />
                <KpiTile
                  bg="#FBF5E2"
                  icon={<Layers className="w-4 h-4 text-[#CA8A04]" />}
                  label="Net monthly burn"
                  value={`${formatCompactMoney(runway.netMonthlyBurn)} / mo`}
                />
              </div>

              <div className="border-t border-[#EAEAEA] pt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-5 rounded-[12px] border border-[#EAEAEA] p-4 space-y-3 bg-[#FBFBFA]">
                  <h4 className="text-[15px] font-bold text-[#2F2D28]">
                    Operating Cadence
                  </h4>
                  <ul className="space-y-2 text-[13px] text-[#52504A]">
                    {STARTUP_OS_SPEC.weeklyRhythm.map((row) => (
                      <li key={row.day} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#0F7B6C] shrink-0 mt-0.5" />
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
                    <span>Recent Founder Decisions</span>
                    <span className="text-[11px] font-medium text-[#6E6D68]">
                      Decisions Log DB
                    </span>
                  </div>
                  <div className="divide-y divide-[#F1F1EF] text-[13px]">
                    {[
                      { call: 'Hold Senior Eng hire until MRR crosses $30k', owner: 'Founders', tag: 'Cash Discipline' },
                      { call: 'Require annual prepay on Enterprise SSO tier', owner: 'CEO', tag: 'Pricing' },
                      { call: 'Cut free trial from 30 days to 14 days with onboarding call', owner: 'Product', tag: 'Activation' },
                    ].map((d) => (
                      <div
                        key={d.call}
                        className="px-4 py-2.5 flex items-center justify-between gap-3"
                      >
                        <span className="font-medium text-[#2F2D28]">{d.call}</span>
                        <span className="px-2 py-0.5 rounded bg-[#EDF5EE] text-[#0F7B6C] text-[11px] font-medium shrink-0">
                          {d.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 02: QUARTERLY OKRS */}
          {activeTab === 'okrs' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-semibold text-[#2F2D28]">
                  Q4 Company Objectives
                </span>
                <span className="font-mono font-semibold text-[#0F7B6C] tabular-nums">
                  Overall Progress: {avgOkrPct}%
                </span>
              </div>
              <div className="space-y-3">
                {okrs.map((okr) => {
                  const pct = Math.min(
                    100,
                    Math.round((okr.current / okr.target) * 100)
                  );
                  return (
                    <div
                      key={okr.id}
                      className="rounded-[12px] border border-[#EAEAEA] bg-[#FAF9F7] p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-[11.5px] font-bold uppercase tracking-[0.05em] text-[#2383E2]">
                            {okr.objective}
                          </p>
                          <p className="text-[14px] font-semibold text-[#2F2D28]">
                            {okr.keyResult}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleAdjustOkr(okr.id, -1)}
                            aria-label={`Decrease ${okr.keyResult}`}
                            className="w-7 h-7 rounded-[6px] border border-[#D3D1CB] bg-white hover:bg-[#F1F1EF] text-[#37352F] font-bold cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-[13px] font-mono font-semibold text-[#2F2D28] tabular-nums min-w-[92px] text-center">
                            {okr.current} / {okr.target} {okr.unit}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleAdjustOkr(okr.id, 1)}
                            aria-label={`Increase ${okr.keyResult}`}
                            className="w-7 h-7 rounded-[6px] border border-[#D3D1CB] bg-white hover:bg-[#F1F1EF] text-[#37352F] font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#E9E9E7] overflow-hidden">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-[#0F7B6C] transition-all duration-200"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 03: PRODUCT ROADMAP & SPRINTS */}
          {activeTab === 'roadmap' && (
            <div className="rounded-[12px] border border-[#EAEAEA] overflow-x-auto">
              <table className="w-full text-left text-[13px] min-w-[600px]">
                <thead className="bg-[#FAF9F7] border-b border-[#EAEAEA] text-[#6E6D68] text-[12px]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium">Initiative</th>
                    <th className="py-2.5 px-4 font-medium">Owner</th>
                    <th className="py-2.5 px-4 font-medium">Sprint</th>
                    <th className="py-2.5 px-4 font-medium">Votes</th>
                    <th className="py-2.5 px-4 font-medium text-right">
                      Status (Click)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F1EF]">
                  {roadmap.map((item) => (
                    <tr key={item.id}>
                      <td className="py-2.5 px-4 font-semibold text-[#2F2D28]">
                        {item.feature}
                      </td>
                      <td className="py-2.5 px-4 text-[#52504A]">{item.owner}</td>
                      <td className="py-2.5 px-4 text-[#6E6D68]">{item.sprint}</td>
                      <td className="py-2.5 px-4 font-mono text-[#2F2D28] tabular-nums">
                        {item.customerVotes} reqs
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleCycleSprintStatus(item.id)}
                          className={`px-2.5 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${SPRINT_STATUS_TONE[item.status]}`}
                        >
                          {item.status} →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 04: INVESTOR CRM */}
          {activeTab === 'fundraising' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <KpiTile
                  bg="#EDF5EE"
                  icon={<Check className="w-4 h-4 text-[#16A34A]" />}
                  label="Committed cash"
                  value={`${formatCompactMoney(fundraising.committedTotal)} (${fundraising.targetProgressPct}%)`}
                />
                <KpiTile
                  bg="#EBF3FC"
                  icon={<TrendingUp className="w-4 h-4 text-[#2383E2]" />}
                  label="Weighted pipeline"
                  value={formatCompactMoney(fundraising.weightedPipeline)}
                />
                <KpiTile
                  bg="#F3EFFB"
                  icon={<Briefcase className="w-4 h-4 text-[#6940A5]" />}
                  label="Active funds"
                  value={`${fundraising.activeConversations} in round`}
                />
              </div>

              <div className="rounded-[12px] border border-[#EAEAEA] overflow-x-auto">
                <table className="w-full text-left text-[13px] min-w-[600px]">
                  <thead className="bg-[#FAF9F7] border-b border-[#EAEAEA] text-[#6E6D68] text-[12px]">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Fund / Partner</th>
                      <th className="py-2.5 px-4 font-medium">Target Check</th>
                      <th className="py-2.5 px-4 font-medium">Stage (Click)</th>
                      <th className="py-2.5 px-4 font-medium">Weighted</th>
                      <th className="py-2.5 px-4 font-medium text-right">Next Step</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F1EF]">
                    {investors.map((inv) => (
                      <tr key={inv.id}>
                        <td className="py-2.5 px-4">
                          <p className="font-semibold text-[#2F2D28]">{inv.firm}</p>
                          <p className="text-[11.5px] text-[#6E6D68]">{inv.partner}</p>
                        </td>
                        <td className="py-2.5 px-4 font-semibold tabular-nums text-[#2F2D28]">
                          {formatCompactMoney(inv.checkSize)}
                        </td>
                        <td className="py-2.5 px-4">
                          <button
                            type="button"
                            onClick={() => handleAdvanceInvestorStage(inv.id)}
                            className={`px-2.5 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                              inv.stage === 'Committed'
                                ? 'bg-[#EDF5EE] text-[#15803D]'
                                : inv.stage === 'Term Sheet'
                                ? 'bg-[#EBF3FC] text-[#2383E2]'
                                : 'bg-[#FBF5E2] text-[#B45309]'
                            }`}
                          >
                            {inv.stage} ({inv.probability}%) →
                          </button>
                        </td>
                        <td className="py-2.5 px-4 tabular-nums text-[#52504A]">
                          {formatCompactMoney(
                            Math.round(inv.checkSize * (inv.probability / 100))
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-right text-[#6E6D68]">
                          {inv.nextStep}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 05: LIVE RUNWAY & BURN SIMULATOR */}
          {activeTab === 'runway' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <KpiTile
                  bg="#EBF3FC"
                  icon={<TrendingUp className="w-4 h-4 text-[#2383E2]" />}
                  label="Cash in bank"
                  value={formatCompactMoney(cashBalance)}
                />
                <KpiTile
                  bg="#FBF5E2"
                  icon={<Flame className="w-4 h-4 text-[#CA8A04]" />}
                  label="Gross monthly burn"
                  value={`${formatCompactMoney(monthlyGrossBurn)} / mo`}
                />
                <KpiTile
                  bg="#EDF5EE"
                  icon={<Check className="w-4 h-4 text-[#16A34A]" />}
                  label="Monthly MRR"
                  value={`${formatCompactMoney(monthlyMrr)} / mo`}
                />
                <KpiTile
                  bg={
                    runway.status === 'Healthy' || runway.status === 'Profitable'
                      ? '#EDF5EE'
                      : runway.status === 'Watch'
                      ? '#FBF5E2'
                      : '#FCECEC'
                  }
                  icon={<Flame className="w-4 h-4 text-[#0F7B6C]" />}
                  label="Live runway"
                  value={
                    runway.runwayMonths === Infinity
                      ? 'Cash-Flow Positive'
                      : `${runway.runwayMonths} months · ${runway.status}`
                  }
                />
              </div>

              <div className="rounded-[12px] border border-[#EAEAEA] bg-[#FAF9F7] p-4 sm:p-5 space-y-4">
                <p className="text-[13.5px] font-bold text-[#2F2D28]">
                  Test Hiring &amp; Revenue Scenarios (Updates Runway Live)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  <button
                    type="button"
                    data-testid="sos-toggle-eng-hire"
                    onClick={() => setAddSeniorEng((v) => !v)}
                    className={`rounded-[10px] border p-3.5 text-left transition-colors cursor-pointer ${
                      addSeniorEng
                        ? 'bg-[#FCECEC] border-[#DC2626]/40 text-[#2F2D28]'
                        : 'bg-white border-[#EAEAEA] text-[#52504A] hover:border-[#D3D1CB]'
                    }`}
                  >
                    <p className="text-[13px] font-semibold text-[#2F2D28]">
                      {addSeniorEng ? '✓ ' : '+ '}Hire Senior Engineer
                    </p>
                    <p className="text-[12px] text-[#6E6D68]">
                      Adds +$14,000 / mo payroll
                    </p>
                  </button>

                  <button
                    type="button"
                    data-testid="sos-toggle-growth-hire"
                    onClick={() => setAddGrowthLead((v) => !v)}
                    className={`rounded-[10px] border p-3.5 text-left transition-colors cursor-pointer ${
                      addGrowthLead
                        ? 'bg-[#FCECEC] border-[#DC2626]/40 text-[#2F2D28]'
                        : 'bg-white border-[#EAEAEA] text-[#52504A] hover:border-[#D3D1CB]'
                    }`}
                  >
                    <p className="text-[13px] font-semibold text-[#2F2D28]">
                      {addGrowthLead ? '✓ ' : '+ '}Hire Growth Lead
                    </p>
                    <p className="text-[12px] text-[#6E6D68]">
                      Adds +$10,500 / mo payroll
                    </p>
                  </button>

                  <div className="rounded-[10px] border border-[#EAEAEA] bg-white p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between text-[12.5px] font-semibold text-[#2F2D28]">
                      <span>Adjust Monthly MRR</span>
                      <span className="font-mono text-[#0F7B6C] tabular-nums">
                        {formatCompactMoney(monthlyMrr)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10000}
                      max={65000}
                      step={2000}
                      value={monthlyMrr}
                      onChange={(e) => setMonthlyMrr(Number(e.target.value))}
                      aria-label="Adjust Monthly MRR"
                      className="w-full accent-[#0F7B6C] cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 06: CUSTOMER DISCOVERY */}
          {activeTab === 'customers' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {[
                {
                  account: 'ParcelGrid ($1,200/mo)',
                  quote: '“We will upgrade 18 seats the day self-serve billing and SAML go live.”',
                  linked: 'Linked → Self-Serve Billing',
                },
                {
                  account: 'Trellis Ops ($850/mo)',
                  quote: '“Silent webhook failures cost us two hours of manual reconciliation last Friday.”',
                  linked: 'Linked → Webhook Retry Queue',
                },
                {
                  account: 'Kiteway Logistics ($600/mo)',
                  quote: '“Importing our 4,000 legacy rows took three tries because of column names.”',
                  linked: 'Linked → CSV Auto Mapper',
                },
              ].map((entry) => (
                <div
                  key={entry.account}
                  className="rounded-[12px] border border-[#EAEAEA] bg-[#FAF9F7] p-4 space-y-2.5"
                >
                  <p className="text-[12px] font-bold text-[#0F7B6C]">
                    {entry.account}
                  </p>
                  <p className="text-[13px] text-[#2F2D28] leading-snug">
                    {entry.quote}
                  </p>
                  <p className="text-[11.5px] font-mono text-[#6E6D68]">
                    {entry.linked}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* TAB 07: HIRING & BOARD OPS */}
          {activeTab === 'hiring' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-[12px] border border-[#EAEAEA] p-4 space-y-2 bg-[#FAF9F7]">
                <p className="text-[14px] font-bold text-[#2F2D28]">
                  Active Hiring Pipeline
                </p>
                <p className="text-[13px] text-[#52504A]">
                  • Founding Full-Stack Engineer — 2 in Paid Work Trial
                </p>
                <p className="text-[13px] text-[#52504A]">
                  • Product Designer (Contract-to-Hire) — Final Panel Thu
                </p>
              </div>
              <div className="rounded-[12px] border border-[#EAEAEA] p-4 space-y-2 bg-[#FAF9F7]">
                <p className="text-[14px] font-bold text-[#2F2D28]">
                  Monthly Investor Update Readiness
                </p>
                <p className="text-[13px] text-[#52504A]">
                  • Cash &amp; Burn Reconciled · 18-month streak unbroken
                </p>
                <p className="text-[13px] text-[#52504A]">
                  • 2 Warm Intro Asks queued for Redwood &amp; Foundry
                </p>
              </div>
            </div>
          )}

          {/* TAB 08: SYSTEM VAULT (13 DATABASES) */}
          {activeTab === 'system' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {STARTUP_OS_SPEC.databases.map((db, index) => (
                <div
                  key={db.id}
                  className="rounded-[10px] border border-[#EAEAEA] bg-[#FAF9F7] p-3.5 flex items-start gap-2.5"
                >
                  <Check className="w-4 h-4 text-[#0F7B6C] shrink-0 mt-0.5" />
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
