import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  Copy,
  FileText,
  Gift,
  Kanban,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Phone,
  Plus,
  RotateCcw,
  Search,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  ActivityType,
  ClientHealth,
  ContractStatus,
  CRM_REFERENCE_DATE,
  CrmActivity,
  CrmContact,
  CrmDeal,
  CrmMeetingNote,
  CrmReferral,
  CrmTabId,
  CrmTask,
  DEAL_STAGES,
  DealStage,
  EMAIL_MESSAGE_TEMPLATES,
  INITIAL_ACTIVITIES,
  INITIAL_COMPANIES,
  INITIAL_CONTACTS,
  INITIAL_CRM_TASKS,
  INITIAL_DEALS,
  INITIAL_MEETING_NOTES,
  INITIAL_REFERRALS,
  InvoiceStatus,
  LEAD_SOURCES,
  LeadSource,
  STAGE_PROBABILITIES,
  TaskPriority,
  computeCrmTelemetry,
  computeWeightedDealValue,
} from '../data/crmTemplateSpec';

export type { CrmTabId };

interface CrmTemplateShowcaseProps {
  activeTab?: CrmTabId;
  onTabChange?: (tab: CrmTabId) => void;
  isOwned?: boolean;
  onOpenBuy?: () => void;
  priceLabel?: string;
}

const NEXT_STAGE_MAP: Partial<Record<DealStage, DealStage>> = {
  Lead: 'Contacted',
  Contacted: 'Proposal',
  Proposal: 'Negotiation',
  Negotiation: 'Won',
};

const CONTRACT_CYCLE: ContractStatus[] = ['Draft', 'Sent', 'Signed'];
const INVOICE_CYCLE: InvoiceStatus[] = ['Not Issued', 'Sent', 'Paid', 'Overdue'];
const REWARD_CYCLE: Array<CrmReferral['rewardStatus']> = [
  'Reward Owed',
  'Thank-You Sent',
  'Paid',
];

function formatMoney(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export const CrmTemplateShowcase: React.FC<CrmTemplateShowcaseProps> = ({
  activeTab: controlledTab,
  onTabChange,
  isOwned = false,
  onOpenBuy,
  priceLabel = 'Get CRM Template — $9',
}) => {
  const [internalTab, setInternalTab] = useState<CrmTabId>('dashboard');
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = (tab: CrmTabId) => {
    setInternalTab(tab);
    onTabChange?.(tab);
  };

  const [contacts, setContacts] = useState<CrmContact[]>(INITIAL_CONTACTS);
  const [deals, setDeals] = useState<CrmDeal[]>(INITIAL_DEALS);
  const [activities, setActivities] = useState<CrmActivity[]>(INITIAL_ACTIVITIES);
  const [tasks, setTasks] = useState<CrmTask[]>(INITIAL_CRM_TASKS);
  const [meetingNotes, setMeetingNotes] =
    useState<CrmMeetingNote[]>(INITIAL_MEETING_NOTES);
  const [referrals, setReferrals] = useState<CrmReferral[]>(INITIAL_REFERRALS);

  // Filters & UI state
  const [contactSearch, setContactSearch] = useState('');
  const [healthFilter, setHealthFilter] = useState<'All' | ClientHealth>('All');
  const [sourceFilter, setSourceFilter] = useState<'All' | LeadSource>('All');
  const [templateCategory, setTemplateCategory] = useState<
    'All' | 'Outreach' | 'Follow-Up' | 'Proposal' | 'Thank-You'
  >('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Add Task form
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>('P1 High');
  const [newTaskOwner, setNewTaskOwner] = useState('Inba');
  const [taskError, setTaskError] = useState<string | null>(null);

  // Add Deal form
  const [newDealTitle, setNewDealTitle] = useState('');
  const [newDealCompanyId, setNewDealCompanyId] = useState(INITIAL_COMPANIES[0].id);
  const [newDealValue, setNewDealValue] = useState('');
  const [newDealStage, setNewDealStage] = useState<DealStage>('Lead');
  const [newDealSource, setNewDealSource] = useState<LeadSource>('Referral');
  const [dealError, setDealError] = useState<string | null>(null);

  // Add Activity form
  const [newActType, setNewActType] = useState<ActivityType>('Call');
  const [newActContactId, setNewActContactId] = useState(INITIAL_CONTACTS[4].id);
  const [newActSummary, setNewActSummary] = useState('');
  const [actError, setActError] = useState<string | null>(null);

  const telemetry = useMemo(
    () =>
      computeCrmTelemetry(
        INITIAL_COMPANIES,
        contacts,
        deals,
        activities,
        tasks,
        referrals,
        CRM_REFERENCE_DATE
      ),
    [contacts, deals, activities, tasks, referrals]
  );

  const companyMap = useMemo(
    () => new Map(INITIAL_COMPANIES.map((c) => [c.id, c])),
    []
  );
  const contactMap = useMemo(
    () => new Map(contacts.map((c) => [c.id, c])),
    [contacts]
  );

  const hasChanges =
    deals !== INITIAL_DEALS ||
    activities !== INITIAL_ACTIVITIES ||
    tasks !== INITIAL_CRM_TASKS ||
    contacts !== INITIAL_CONTACTS ||
    referrals !== INITIAL_REFERRALS ||
    meetingNotes !== INITIAL_MEETING_NOTES;

  const handleResetDemo = () => {
    setContacts(INITIAL_CONTACTS);
    setDeals(INITIAL_DEALS);
    setActivities(INITIAL_ACTIVITIES);
    setTasks(INITIAL_CRM_TASKS);
    setMeetingNotes(INITIAL_MEETING_NOTES);
    setReferrals(INITIAL_REFERRALS);
    setTaskError(null);
    setDealError(null);
    setActError(null);
    setContactSearch('');
    setHealthFilter('All');
    setSourceFilter('All');
  };

  const handleLogQuickTouch = (contactId: string) => {
    const contact = contactMap.get(contactId);
    if (!contact) return;
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'Call',
        contactId,
        summary: `Follow-up touch logged with ${contact.name}; next check-in scheduled.`,
        date: CRM_REFERENCE_DATE,
        owner: 'Inba',
      },
      ...prev,
    ]);
    setContacts((prev) =>
      prev.map((c) =>
        c.id === contactId
          ? {
              ...c,
              lastContactedDate: CRM_REFERENCE_DATE,
              nextFollowUpDate: '2026-12-09',
            }
          : c
      )
    );
  };

  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t))
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskTitle.trim();
    if (trimmed.length < 3) {
      setTaskError('Enter a task description (at least 3 characters).');
      return;
    }
    setTaskError(null);
    setTasks((prev) => [
      {
        id: `tsk-${Date.now()}`,
        title: trimmed,
        dueDate: CRM_REFERENCE_DATE,
        owner: newTaskOwner,
        priority: newTaskPriority,
        done: false,
      },
      ...prev,
    ]);
    setNewTaskTitle('');
  };

  const handleMoveDealStage = (dealId: string, nextStage: DealStage) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== dealId) return d;
        return {
          ...d,
          stage: nextStage,
          contractStatus:
            nextStage === 'Won' ? 'Signed' : d.contractStatus,
          invoiceStatus:
            nextStage === 'Won' && d.invoiceStatus === 'Not Issued'
              ? 'Sent'
              : d.invoiceStatus,
          reasonLost:
            nextStage === 'Lost' ? d.reasonLost ?? 'Budget / Timing' : undefined,
        };
      })
    );
  };

  const handleAddDeal = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newDealTitle.trim();
    const parsedValue = Number(newDealValue);
    if (trimmed.length < 3) {
      setDealError('Enter a deal name (at least 3 characters).');
      return;
    }
    if (!Number.isFinite(parsedValue) || parsedValue <= 0) {
      setDealError('Enter a positive USD deal value.');
      return;
    }
    setDealError(null);
    const matchingContact =
      contacts.find((c) => c.companyId === newDealCompanyId) ?? contacts[0];
    setDeals((prev) => [
      {
        id: `dl-${Date.now()}`,
        title: trimmed,
        companyId: newDealCompanyId,
        contactId: matchingContact.id,
        stage: newDealStage,
        value: Math.round(parsedValue),
        expectedCloseDate: '2026-12-29',
        source: newDealSource,
        proposalRef: `PROP-2026-${120 + prev.length}`,
        contractStatus: newDealStage === 'Won' ? 'Signed' : 'Draft',
        invoiceStatus: newDealStage === 'Won' ? 'Sent' : 'Not Issued',
        createdThisMonth: true,
      },
      ...prev,
    ]);
    setNewDealTitle('');
    setNewDealValue('');
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newActSummary.trim();
    if (trimmed.length < 4) {
      setActError('Add a brief summary of the call, email, or meeting.');
      return;
    }
    setActError(null);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: newActType,
        contactId: newActContactId,
        summary: trimmed,
        date: CRM_REFERENCE_DATE,
        owner: 'Inba',
      },
      ...prev,
    ]);
    setContacts((prev) =>
      prev.map((c) =>
        c.id === newActContactId
          ? {
              ...c,
              lastContactedDate: CRM_REFERENCE_DATE,
              nextFollowUpDate: '2026-12-09',
            }
          : c
      )
    );
    setNewActSummary('');
  };

  const handleSendActionItemToTasks = (noteId: string, itemId: string) => {
    const note = meetingNotes.find((n) => n.id === noteId);
    const item = note?.actionItems.find((a) => a.id === itemId);
    if (!note || !item || item.sentToTasks) return;

    setTasks((prev) => [
      {
        id: `tsk-mn-${Date.now()}`,
        title: item.text,
        dueDate: item.dueDate,
        owner: item.owner,
        priority: 'P1 High',
        done: false,
        contactId: note.contactId,
      },
      ...prev,
    ]);
    setMeetingNotes((prev) =>
      prev.map((n) =>
        n.id === noteId
          ? {
              ...n,
              actionItems: n.actionItems.map((a) =>
                a.id === itemId ? { ...a, sentToTasks: true } : a
              ),
            }
          : n
      )
    );
  };

  const handleCycleReferralStatus = (referralId: string) => {
    setReferrals((prev) =>
      prev.map((r) => {
        if (r.id !== referralId) return r;
        const idx = REWARD_CYCLE.indexOf(r.rewardStatus);
        return {
          ...r,
          rewardStatus: REWARD_CYCLE[(idx + 1) % REWARD_CYCLE.length],
        };
      })
    );
  };

  const handleCycleContractStatus = (dealId: string) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== dealId) return d;
        const idx = CONTRACT_CYCLE.indexOf(d.contractStatus);
        return {
          ...d,
          contractStatus: CONTRACT_CYCLE[(idx + 1) % CONTRACT_CYCLE.length],
        };
      })
    );
  };

  const handleCycleInvoiceStatus = (dealId: string) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== dealId) return d;
        const idx = INVOICE_CYCLE.indexOf(d.invoiceStatus);
        return {
          ...d,
          invoiceStatus: INVOICE_CYCLE[(idx + 1) % INVOICE_CYCLE.length],
        };
      })
    );
  };

  const handleCopyTemplate = (id: string, subject: string, body: string) => {
    const payload = `Subject: ${subject}\n\n${body}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(payload).catch(() => {
        // Ignore clipboard denial in restricted iframe
      });
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === id ? null : curr));
    }, 1800);
  };

  const filteredContacts = useMemo(() => {
    const q = contactSearch.trim().toLowerCase();
    return telemetry.enrichedContacts.filter((ct) => {
      if (healthFilter !== 'All' && ct.health !== healthFilter) return false;
      if (sourceFilter !== 'All' && ct.source !== sourceFilter) return false;
      if (!q) return true;
      return (
        ct.name.toLowerCase().includes(q) ||
        ct.companyName.toLowerCase().includes(q) ||
        ct.role.toLowerCase().includes(q) ||
        ct.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [telemetry.enrichedContacts, contactSearch, healthFilter, sourceFilter]);

  const filteredTemplates = useMemo(() => {
    if (templateCategory === 'All') return EMAIL_MESSAGE_TEMPLATES;
    return EMAIL_MESSAGE_TEMPLATES.filter((t) => t.category === templateCategory);
  }, [templateCategory]);

  const TABS: Array<{
    id: CrmTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'dashboard', label: 'Dashboard & Tasks', icon: LayoutDashboard },
    { id: 'pipeline', label: 'Deals Pipeline', icon: Kanban },
    { id: 'contacts', label: 'Contacts & Accounts', icon: Users },
    { id: 'activity', label: 'Activity & Meeting Notes', icon: MessageSquare },
    { id: 'templates', label: 'Templates & Proposals', icon: FileText },
    { id: 'review', label: 'Monthly Review', icon: TrendingUp },
  ];

  const healthColor = (health: ClientHealth) => {
    if (health === 'Active') return 'text-[#0F7B6C]';
    if (health === 'At risk') return 'text-[#B86E00]';
    return 'text-[#C93B2B]';
  };

  return (
    <div
      data-testid="crm-template-showcase"
      className="rounded-[18px] border border-[#E9E9E7] bg-white overflow-hidden shadow-[0_14px_40px_-24px_rgba(15,23,42,0.12)]"
    >
      {/* Notion Workspace Page Chrome */}
      <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#EFEFED] bg-[#FAF9F6]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[12px] text-[#6E6D68] font-medium">
              ← Return to Resonance Studio Operating System · Dec 2, 2026
            </p>
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-2.5">
              <h3 className="font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] text-[#37352F]">
                CRM Template
              </h3>
              <span className="text-[12px] font-mono text-[#6E6D68] tabular-nums">
                10 Linked DBs · 18 Views
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasChanges && (
              <button
                type="button"
                onClick={handleResetDemo}
                className="h-9 px-3 rounded-[8px] border border-[#D3D1CB] bg-white hover:bg-[#F7F6F3] text-[12.5px] font-semibold text-[#52504A] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset demo</span>
              </button>
            )}
            {onOpenBuy && (
              <button
                type="button"
                onClick={onOpenBuy}
                className="h-9 px-3.5 rounded-[8px] bg-[#2383E2] hover:bg-[#1B6EC2] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                <span>{isOwned ? 'Open CRM Template' : priceLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 5 Live Notion Formula KPI Rollups */}
        <div
          data-testid="crm-kpi-strip"
          className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
        >
          <div className="rounded-[10px] bg-white border border-[#E9E9E7] px-3.5 py-3">
            <p className="text-[11px] font-medium text-[#6E6D68]">Open Deals</p>
            <p
              data-testid="crm-kpi-open-deals"
              className="mt-1 font-display text-[24px] font-bold text-[#37352F] tabular-nums leading-none"
            >
              {telemetry.openDealsCount}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6D68] tabular-nums">
              {telemetry.wonDealsCount} won · {telemetry.winRatePct}% win rate
            </p>
          </div>

          <div className="rounded-[10px] bg-white border border-[#E9E9E7] px-3.5 py-3">
            <p className="text-[11px] font-medium text-[#6E6D68]">Pipeline Value</p>
            <p
              data-testid="crm-kpi-pipeline"
              className="mt-1 font-display text-[24px] font-bold text-[#37352F] tabular-nums leading-none"
            >
              {formatMoney(telemetry.openPipelineValue)}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6D68]">Unweighted open</p>
          </div>

          <div className="rounded-[10px] bg-white border border-[#E9E9E7] px-3.5 py-3">
            <p className="text-[11px] font-medium text-[#2383E2]">
              Weighted Forecast
            </p>
            <p
              data-testid="crm-kpi-weighted"
              className="mt-1 font-display text-[24px] font-bold text-[#2383E2] tabular-nums leading-none"
            >
              {formatMoney(telemetry.weightedForecastValue)}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6D68]">Value × stage %</p>
          </div>

          <div className="rounded-[10px] bg-white border border-[#E9E9E7] px-3.5 py-3">
            <p className="text-[11px] font-medium text-[#6E6D68]">
              Tasks Due Today
            </p>
            <p
              data-testid="crm-kpi-tasks-today"
              className="mt-1 font-display text-[24px] font-bold text-[#37352F] tabular-nums leading-none"
            >
              {telemetry.tasksDueTodayCount}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6D68] tabular-nums">
              {tasks.filter((t) => !t.done).length} open total
            </p>
          </div>

          <div className="rounded-[10px] bg-white border border-[#E9E9E7] px-3.5 py-3 col-span-2 sm:col-span-1">
            <p className="text-[11px] font-medium text-[#C93B2B]">
              Overdue Follow-Ups
            </p>
            <p
              data-testid="crm-kpi-overdue"
              className={`mt-1 font-display text-[24px] font-bold tabular-nums leading-none ${
                telemetry.overdueFollowUpsCount > 0
                  ? 'text-[#C93B2B]'
                  : 'text-[#0F7B6C]'
              }`}
            >
              {telemetry.overdueFollowUpsCount}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6D68]">
              Auto-flagged by date
            </p>
          </div>
        </div>
      </div>

      {/* Notion Database View Tabs */}
      <div
        role="tablist"
        aria-label="CRM Template Notion views"
        className="px-4 sm:px-6 pt-3 pb-0 border-b border-[#E9E9E7] flex items-center gap-1 overflow-x-auto bg-white"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={`crm-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2.5 text-[13px] font-semibold inline-flex items-center gap-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'border-[#37352F] text-[#37352F]'
                  : 'border-transparent text-[#6E6D68] hover:text-[#37352F]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active View Body */}
      <div className="p-5 sm:p-6 bg-white">
        {/* ================================================================
            TAB 1: DASHBOARD, OVERDUE FOLLOW-UPS, TASKS & REMINDERS
           ================================================================ */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Follow-Up Automation Queue */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[15px] font-semibold text-[#37352F]">
                      Follow-Up Automation Queue
                    </h4>
                    <p className="text-[12.5px] text-[#6E6D68]">
                      Ranked by Lead Score · Flags overdue contacts &amp; Days Since Last Contact
                    </p>
                  </div>
                </div>

                <div className="rounded-[12px] border border-[#E9E9E7] divide-y divide-[#F1F1EF]">
                  {telemetry.enrichedContacts.map((ct) => (
                    <div
                      key={ct.id}
                      data-testid={`crm-followup-row-${ct.id}`}
                      className="px-3.5 py-3 flex items-center justify-between gap-3 hover:bg-[#FAF9F6] transition-colors"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13.5px]">
                          <span className="font-semibold text-[#37352F]">
                            {ct.name}
                          </span>
                          <span className="text-[#6E6D68] text-[12px]">
                            {ct.companyName}
                          </span>
                          <span className="text-[#9B9A97]">·</span>
                          <span className="font-mono text-[11.5px] font-semibold text-[#2383E2] tabular-nums">
                            Score {ct.leadScore} ({ct.leadTier})
                          </span>
                        </div>
                        <p className="text-[12px] text-[#6E6D68] tabular-nums">
                          {ct.daysSinceLastContact}d since last contact ·{' '}
                          <span className={`font-semibold ${healthColor(ct.health)}`}>
                            {ct.health}
                          </span>{' '}
                          · Next: {ct.nextFollowUpDate}
                          {ct.isOverdue && (
                            <span className="ml-1.5 font-semibold text-[#C93B2B]">
                              (Overdue)
                            </span>
                          )}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleLogQuickTouch(ct.id)}
                        className="h-8 px-2.5 rounded-[7px] border border-[#D3D1CB] bg-white hover:bg-[#37352F] hover:text-white hover:border-[#37352F] text-[12px] font-semibold text-[#37352F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Log touch
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tasks & Follow-Ups Database */}
              <div className="lg:col-span-6 space-y-3">
                <div>
                  <h4 className="text-[15px] font-semibold text-[#37352F]">
                    Tasks &amp; Follow-Ups
                  </h4>
                  <p className="text-[12.5px] text-[#6E6D68]">
                    Due dates, owners, and priorities — fed automatically by Meeting Notes
                  </p>
                </div>

                <form
                  onSubmit={handleAddTask}
                  className="flex flex-wrap items-center gap-2"
                >
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Add a follow-up task..."
                    aria-label="New CRM task title"
                    className="flex-1 min-w-[180px] h-9 px-3 rounded-[8px] border border-[#D3D1CB] text-[13px] text-[#37352F] placeholder:text-[#9B9A97] focus:outline-none focus:border-[#2383E2]"
                  />
                  <select
                    value={newTaskPriority}
                    onChange={(e) =>
                      setNewTaskPriority(e.target.value as TaskPriority)
                    }
                    aria-label="Task priority"
                    className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                  >
                    <option value="P1 High">P1 High</option>
                    <option value="P2 Medium">P2 Medium</option>
                    <option value="P3 Low">P3 Low</option>
                  </select>
                  <select
                    value={newTaskOwner}
                    onChange={(e) => setNewTaskOwner(e.target.value)}
                    aria-label="Task owner"
                    className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                  >
                    <option value="Inba">Inba</option>
                    <option value="Neha">Neha</option>
                  </select>
                  <button
                    type="submit"
                    className="h-9 px-3 rounded-[8px] bg-[#37352F] hover:bg-[#1F1E1B] text-white text-[12.5px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add task</span>
                  </button>
                </form>
                {taskError && (
                  <p className="text-[12px] text-[#C93B2B] font-medium">{taskError}</p>
                )}

                <div
                  data-testid="crm-task-list"
                  className="rounded-[12px] border border-[#E9E9E7] divide-y divide-[#F1F1EF]"
                >
                  {tasks.map((task) => {
                    const linkedContact = task.contactId
                      ? contactMap.get(task.contactId)
                      : undefined;
                    return (
                      <label
                        key={task.id}
                        className="px-3.5 py-2.5 flex items-start gap-3 hover:bg-[#FAF9F6] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={task.done}
                          onChange={() => handleToggleTask(task.id)}
                          className="mt-1 w-4 h-4 accent-[#2383E2] cursor-pointer"
                        />
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p
                            className={`text-[13px] font-medium leading-snug ${
                              task.done
                                ? 'line-through text-[#9B9A97]'
                                : 'text-[#37352F]'
                            }`}
                          >
                            {task.title}
                          </p>
                          <p className="text-[11.5px] text-[#6E6D68] tabular-nums">
                            Due {task.dueDate} · {task.owner} ·{' '}
                            <span
                              className={
                                task.priority === 'P1 High'
                                  ? 'font-semibold text-[#C93B2B]'
                                  : 'text-[#52504A]'
                              }
                            >
                              {task.priority}
                            </span>
                            {linkedContact ? ` · ${linkedContact.name}` : ''}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Renewal & Birthday Reminders */}
            <div className="pt-4 border-t border-[#EFEFED] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-[#0F7B6C]" />
                  <h4 className="text-[14.5px] font-semibold text-[#37352F]">
                    Upcoming Renewal &amp; Birthday Reminders
                  </h4>
                </div>
                <span className="text-[12px] text-[#6E6D68]">
                  Retention &amp; repeat-business triggers
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {telemetry.upcomingReminders.map((rem) => (
                  <div
                    key={`${rem.contactId}-${rem.type}`}
                    className="rounded-[10px] border border-[#E9E9E7] bg-[#FAF9F6] px-3.5 py-2.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                      <span
                        className={`font-semibold ${
                          rem.type === 'Renewal'
                            ? 'text-[#2383E2]'
                            : 'text-[#6940A5]'
                        }`}
                      >
                        {rem.type}
                      </span>
                      <span className="text-[#52504A]">In {rem.daysUntil}d</span>
                    </div>
                    <p className="text-[13px] font-semibold text-[#37352F] truncate">
                      {rem.contactName}
                    </p>
                    <p className="text-[11.5px] text-[#6E6D68] truncate">
                      {rem.companyName} · {rem.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 2: DEALS PIPELINE KANBAN + WEIGHTED FORECAST + NEW DEAL
           ================================================================ */}
        {activeTab === 'pipeline' && (
          <div className="space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-[#EFEFED]">
              <div>
                <h4 className="text-[15.5px] font-semibold text-[#37352F]">
                  Deals Pipeline · Weighted Forecast Board
                </h4>
                <p className="text-[12.5px] text-[#6E6D68]">
                  Every stage multiplies deal value by close probability (Proposal = 50%, Negotiation = 75%). Move any card to recalculate revenue live.
                </p>
              </div>

              <form
                onSubmit={handleAddDeal}
                className="flex flex-wrap items-center gap-2"
              >
                <input
                  type="text"
                  value={newDealTitle}
                  onChange={(e) => setNewDealTitle(e.target.value)}
                  placeholder="New deal title..."
                  aria-label="New deal title"
                  className="h-9 px-3 rounded-[8px] border border-[#D3D1CB] text-[12.5px] text-[#37352F] w-[170px]"
                />
                <select
                  value={newDealCompanyId}
                  onChange={(e) => setNewDealCompanyId(e.target.value)}
                  aria-label="Deal company"
                  className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                >
                  {INITIAL_COMPANIES.map((co) => (
                    <option key={co.id} value={co.id}>
                      {co.name}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={100}
                  step={100}
                  value={newDealValue}
                  onChange={(e) => setNewDealValue(e.target.value)}
                  placeholder="USD value"
                  aria-label="Deal value in USD"
                  className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] text-[12.5px] text-[#37352F] w-[105px] tabular-nums"
                />
                <select
                  value={newDealStage}
                  onChange={(e) => setNewDealStage(e.target.value as DealStage)}
                  aria-label="Initial deal stage"
                  className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                >
                  {DEAL_STAGES.filter((s) => s !== 'Lost').map((stage) => (
                    <option key={stage} value={stage}>
                      {stage} ({Math.round(STAGE_PROBABILITIES[stage] * 100)}%)
                    </option>
                  ))}
                </select>
                <select
                  value={newDealSource}
                  onChange={(e) => setNewDealSource(e.target.value as LeadSource)}
                  aria-label="Deal lead source"
                  className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                >
                  {LEAD_SOURCES.map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="h-9 px-3 rounded-[8px] bg-[#37352F] hover:bg-[#1F1E1B] text-white text-[12.5px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add deal</span>
                </button>
              </form>
            </div>
            {dealError && (
              <p className="text-[12px] text-[#C93B2B] font-medium">{dealError}</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-3">
              {DEAL_STAGES.map((stage) => {
                const stageDeals = deals.filter((d) => d.stage === stage);
                const rawTotal = stageDeals.reduce((s, d) => s + d.value, 0);
                const weightedTotal = stageDeals.reduce(
                  (s, d) => s + computeWeightedDealValue(d),
                  0
                );
                const probPct = Math.round(STAGE_PROBABILITIES[stage] * 100);

                return (
                  <div
                    key={stage}
                    data-testid={`crm-stage-col-${stage.toLowerCase()}`}
                    className="rounded-[12px] border border-[#E9E9E7] bg-[#FAF9F6] p-3 flex flex-col gap-2.5"
                  >
                    <div className="pb-2 border-b border-[#E9E9E7] space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[12.5px] font-bold text-[#37352F] whitespace-nowrap">
                          {stage}
                        </span>
                        <span className="font-mono text-[11px] text-[#6E6D68] tabular-nums whitespace-nowrap">
                          {probPct}% · {stageDeals.length}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-1 font-mono text-[11px] text-[#52504A] tabular-nums">
                        <span className="whitespace-nowrap">
                          {formatMoney(rawTotal)}
                        </span>
                        <span className="font-semibold text-[#2383E2] whitespace-nowrap">
                          {formatMoney(weightedTotal)} wtd
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5 flex-1">
                      {stageDeals.length === 0 ? (
                        <p className="text-[12px] text-[#9B9A97] py-4 text-center">
                          No deals in {stage}
                        </p>
                      ) : (
                        stageDeals.map((deal) => {
                          const co = companyMap.get(deal.companyId);
                          const nextStage = NEXT_STAGE_MAP[deal.stage];
                          return (
                            <div
                              key={deal.id}
                              data-testid={`crm-deal-card-${deal.id}`}
                              className="rounded-[9px] bg-white border border-[#E9E9E7] p-3 space-y-2"
                            >
                              <div className="space-y-0.5">
                                <p className="text-[13px] font-semibold text-[#37352F] leading-snug">
                                  {deal.title}
                                </p>
                                <p className="text-[11.5px] text-[#6E6D68]">
                                  {co?.name} · {deal.source}
                                </p>
                              </div>

                              <div className="text-[12px] font-mono tabular-nums space-y-0.5">
                                <p className="font-bold text-[#37352F]">
                                  {formatMoney(deal.value)}
                                  {deal.stage !== 'Won' && deal.stage !== 'Lost' && (
                                    <span className="font-normal text-[#2383E2] ml-1.5">
                                      ({formatMoney(computeWeightedDealValue(deal))})
                                    </span>
                                  )}
                                </p>
                                <p className="text-[11px] text-[#6E6D68]">
                                  Close {deal.expectedCloseDate} · {deal.proposalRef}
                                </p>
                              </div>

                              {deal.stage === 'Lost' && deal.reasonLost && (
                                <p className="text-[11px] font-medium text-[#C93B2B]">
                                  Reason lost: {deal.reasonLost}
                                </p>
                              )}

                              {deal.stage !== 'Won' && deal.stage !== 'Lost' && (
                                <div className="pt-1.5 border-t border-[#F1F1EF] flex items-center justify-between gap-1.5">
                                  {nextStage && (
                                    <button
                                      type="button"
                                      aria-label={`Move ${deal.title} to ${nextStage}`}
                                      onClick={() =>
                                        handleMoveDealStage(deal.id, nextStage)
                                      }
                                      className="text-[11.5px] font-semibold text-[#2383E2] hover:text-[#1B6EC2] cursor-pointer whitespace-nowrap shrink-0"
                                    >
                                      → {nextStage}
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    aria-label={`Mark ${deal.title} as Lost`}
                                    onClick={() =>
                                      handleMoveDealStage(deal.id, 'Lost')
                                    }
                                    className="text-[11px] text-[#6E6D68] hover:text-[#C93B2B] cursor-pointer whitespace-nowrap shrink-0"
                                  >
                                    Lost
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 3: CONTACTS, COMPANIES/ACCOUNTS & REFERRAL TRACKER
           ================================================================ */}
        {activeTab === 'contacts' && (
          <div className="space-y-6">
            {/* Contacts Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-[15.5px] font-semibold text-[#37352F]">
                  Contacts Database · Lead Score &amp; Health
                </h4>
                <p className="text-[12.5px] text-[#6E6D68]">
                  Sorted by Lead Score (deal size + channel quality + engagement) with live Client Health
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#9B9A97] absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={contactSearch}
                    onChange={(e) => setContactSearch(e.target.value)}
                    placeholder="Search contact or tag..."
                    aria-label="Search contacts"
                    className="h-9 pl-8 pr-3 rounded-[8px] border border-[#D3D1CB] text-[12.5px] text-[#37352F] w-[180px]"
                  />
                </div>
                <select
                  value={healthFilter}
                  onChange={(e) =>
                    setHealthFilter(e.target.value as 'All' | ClientHealth)
                  }
                  aria-label="Filter by client health"
                  className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                >
                  <option value="All">All Health</option>
                  <option value="Active">Active (≤14d)</option>
                  <option value="At risk">At risk (15–30d)</option>
                  <option value="Dormant">Dormant (&gt;30d)</option>
                </select>
                <select
                  value={sourceFilter}
                  onChange={(e) =>
                    setSourceFilter(e.target.value as 'All' | LeadSource)
                  }
                  aria-label="Filter by lead source"
                  className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                >
                  <option value="All">All Channels</option>
                  {LEAD_SOURCES.map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto rounded-[12px] border border-[#E9E9E7]">
              <table className="w-full text-left border-collapse text-[12.5px]">
                <thead>
                  <tr className="bg-[#FAF9F6] border-b border-[#E9E9E7] text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6E6D68]">
                    <th className="py-2.5 px-3">Contact &amp; Role</th>
                    <th className="py-2.5 px-3">Company</th>
                    <th className="py-2.5 px-3">Email &amp; Phone</th>
                    <th className="py-2.5 px-3">Source &amp; Tags</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Σ Lead Score</th>
                    <th className="py-2.5 px-3 text-right">Σ Days Quiet</th>
                    <th className="py-2.5 px-3">Health</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F1EF]">
                  {filteredContacts.map((ct) => (
                    <tr
                      key={ct.id}
                      className="hover:bg-[#FAF9F6] transition-colors"
                    >
                      <td className="py-2.5 px-3">
                        <p className="font-semibold text-[#37352F]">{ct.name}</p>
                        <p className="text-[11.5px] text-[#6E6D68]">{ct.role}</p>
                      </td>
                      <td className="py-2.5 px-3 font-medium text-[#37352F]">
                        {ct.companyName}
                      </td>
                      <td className="py-2.5 px-3 text-[#52504A]">
                        <p>{ct.email}</p>
                        <p className="text-[11.5px] text-[#6E6D68] tabular-nums">
                          {ct.phone}
                        </p>
                      </td>
                      <td className="py-2.5 px-3 text-[#52504A]">
                        <span className="font-medium text-[#37352F]">
                          {ct.source}
                        </span>
                        <span className="text-[#6E6D68] block text-[11.5px]">
                          {ct.tags.join(' · ')}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-[#52504A]">
                        {ct.relationshipStatus}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold text-[#2383E2] tabular-nums">
                        {ct.leadScore}{' '}
                        <span className="text-[11px] font-normal text-[#6E6D68]">
                          ({ct.leadTier})
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#37352F]">
                        {ct.daysSinceLastContact}d
                      </td>
                      <td className="py-2.5 px-3">
                        <span className={`font-semibold ${healthColor(ct.health)}`}>
                          {ct.health}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Linked Companies / Accounts + Referral Tracker */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#52504A]" />
                  <h4 className="text-[14.5px] font-semibold text-[#37352F]">
                    Companies / Accounts (Linked)
                  </h4>
                </div>
                <div className="rounded-[12px] border border-[#E9E9E7] overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[12.5px]">
                    <thead>
                      <tr className="bg-[#FAF9F6] border-b border-[#E9E9E7] text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6E6D68]">
                        <th className="py-2 px-3">Account</th>
                        <th className="py-2 px-3">Industry</th>
                        <th className="py-2 px-3">Size</th>
                        <th className="py-2 px-3 text-right">Contacts</th>
                        <th className="py-2 px-3 text-right">Account Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F1EF]">
                      {INITIAL_COMPANIES.map((co) => {
                        const coContacts = contacts.filter(
                          (c) => c.companyId === co.id
                        );
                        const coDealVal = deals
                          .filter(
                            (d) => d.companyId === co.id && d.stage !== 'Lost'
                          )
                          .reduce((s, d) => s + d.value, 0);
                        return (
                          <tr key={co.id}>
                            <td className="py-2.5 px-3">
                              <p className="font-semibold text-[#37352F]">
                                {co.name}
                              </p>
                              <p className="text-[11.5px] text-[#6E6D68]">
                                {co.website}
                              </p>
                            </td>
                            <td className="py-2.5 px-3 text-[#52504A]">
                              {co.industry}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-[12px] text-[#52504A] tabular-nums">
                              {co.size}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#37352F]">
                              {coContacts.length}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums text-[#37352F]">
                              {formatMoney(coDealVal)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[14.5px] font-semibold text-[#37352F]">
                    Referral Tracker
                  </h4>
                  <span className="text-[12px] font-mono text-[#6E6D68] tabular-nums">
                    {telemetry.rewardsOwedCount} reward owed
                  </span>
                </div>
                <div className="rounded-[12px] border border-[#E9E9E7] divide-y divide-[#F1F1EF]">
                  {referrals.map((ref) => (
                    <div
                      key={ref.id}
                      className="p-3 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <p className="text-[13px] font-semibold text-[#37352F]">
                          {ref.referrerName} → {ref.referredContactName}
                        </p>
                        <p className="text-[12px] text-[#6E6D68] tabular-nums">
                          {ref.companyName} · {formatMoney(ref.dealValue)} ·{' '}
                          {ref.rewardLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCycleReferralStatus(ref.id)}
                        className={`text-[11.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:underline ${
                          ref.rewardStatus === 'Reward Owed'
                            ? 'text-[#C93B2B]'
                            : ref.rewardStatus === 'Paid'
                            ? 'text-[#0F7B6C]'
                            : 'text-[#2383E2]'
                        }`}
                      >
                        {ref.rewardStatus}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 4: ACTIVITY LOG & MEETING NOTES -> TASKS
           ================================================================ */}
        {activeTab === 'activity' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Activity Log */}
            <div className="lg:col-span-6 space-y-3.5">
              <div>
                <h4 className="text-[15.5px] font-semibold text-[#37352F]">
                  Activity Log (Calls, Emails &amp; Meetings)
                </h4>
                <p className="text-[12.5px] text-[#6E6D68]">
                  Logging a touchpoint resets Days Since Contact to 0 and restores Client Health to Active.
                </p>
              </div>

              <form
                onSubmit={handleAddActivity}
                className="rounded-[12px] border border-[#E9E9E7] bg-[#FAF9F6] p-3.5 space-y-2.5"
              >
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newActType}
                    onChange={(e) =>
                      setNewActType(e.target.value as ActivityType)
                    }
                    aria-label="Activity type"
                    className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                  >
                    <option value="Call">Call</option>
                    <option value="Email">Email</option>
                    <option value="Meeting">Meeting</option>
                  </select>
                  <select
                    value={newActContactId}
                    onChange={(e) => setNewActContactId(e.target.value)}
                    aria-label="Activity contact"
                    className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                  >
                    {contacts.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({companyMap.get(c.companyId)?.name})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newActSummary}
                    onChange={(e) => setNewActSummary(e.target.value)}
                    placeholder="Notes from call, email, or meeting..."
                    aria-label="Activity summary"
                    className="flex-1 h-9 px-3 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                  />
                  <button
                    type="submit"
                    data-testid="crm-log-activity-btn"
                    className="h-9 px-3 rounded-[8px] bg-[#37352F] hover:bg-[#1F1E1B] text-white text-[12.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Log activity
                  </button>
                </div>
                {actError && (
                  <p className="text-[12px] text-[#C93B2B] font-medium">
                    {actError}
                  </p>
                )}
              </form>

              <div className="rounded-[12px] border border-[#E9E9E7] divide-y divide-[#F1F1EF]">
                {activities.map((act) => {
                  const ct = contactMap.get(act.contactId);
                  return (
                    <div key={act.id} className="px-3.5 py-3 flex items-start gap-3">
                      <span className="mt-0.5 text-[#52504A] shrink-0">
                        {act.type === 'Call' ? (
                          <Phone className="w-3.5 h-3.5" />
                        ) : act.type === 'Email' ? (
                          <Mail className="w-3.5 h-3.5" />
                        ) : (
                          <Calendar className="w-3.5 h-3.5" />
                        )}
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-[13px] font-semibold text-[#37352F]">
                          {act.type} · {ct?.name ?? 'Contact'}
                          <span className="ml-2 font-mono text-[11.5px] font-normal text-[#6E6D68] tabular-nums">
                            {act.date} · {act.owner}
                          </span>
                        </p>
                        <p className="text-[12.5px] text-[#52504A] leading-relaxed">
                          {act.summary}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Meeting Notes Database */}
            <div className="lg:col-span-6 space-y-3.5">
              <div>
                <h4 className="text-[15.5px] font-semibold text-[#37352F]">
                  Meeting Notes Database
                </h4>
                <p className="text-[12.5px] text-[#6E6D68]">
                  Linked to contacts — push any action item straight into Tasks &amp; Follow-Ups in one click.
                </p>
              </div>

              <div className="space-y-3">
                {meetingNotes.map((note) => {
                  const ct = contactMap.get(note.contactId);
                  return (
                    <div
                      key={note.id}
                      className="rounded-[12px] border border-[#E9E9E7] p-4 space-y-3"
                    >
                      <div className="space-y-0.5">
                        <p className="text-[11.5px] font-mono text-[#6E6D68] tabular-nums">
                          {note.date} · {ct?.name} ·{' '}
                          {ct ? companyMap.get(ct.companyId)?.name : ''}
                        </p>
                        <h5 className="text-[14px] font-semibold text-[#37352F]">
                          {note.title}
                        </h5>
                        <p className="text-[12.5px] text-[#52504A] leading-relaxed">
                          {note.summary}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#F1F1EF] space-y-2">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#6E6D68]">
                          Action Items
                        </p>
                        {note.actionItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-3 text-[12.5px]"
                          >
                            <span className="text-[#37352F]">
                              • {item.text}{' '}
                              <span className="text-[#6E6D68] font-mono text-[11px]">
                                ({item.owner} · {item.dueDate})
                              </span>
                            </span>
                            <button
                              type="button"
                              data-testid={`crm-send-task-${item.id}`}
                              disabled={item.sentToTasks}
                              onClick={() =>
                                handleSendActionItemToTasks(note.id, item.id)
                              }
                              className={`h-7 px-2.5 rounded-[6px] text-[11.5px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                                item.sentToTasks
                                  ? 'bg-[#EFF7F3] text-[#0F7B6C] cursor-default'
                                  : 'border border-[#D3D1CB] bg-white hover:bg-[#2383E2] hover:text-white hover:border-[#2383E2] text-[#37352F] cursor-pointer'
                              }`}
                            >
                              {item.sentToTasks ? 'In Tasks ✓' : '+ Send to Tasks'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 5: EMAIL TEMPLATES & PROPOSALS / INVOICES LINK
           ================================================================ */}
        {activeTab === 'templates' && (
          <div className="space-y-6">
            {/* Message & Email Templates */}
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-[15.5px] font-semibold text-[#37352F]">
                    Email &amp; Message Templates
                  </h4>
                  <p className="text-[12.5px] text-[#6E6D68]">
                    Ready-made outreach, follow-up, proposal, and referral thank-you scripts
                  </p>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-[9px] bg-[#FAF9F6] border border-[#E9E9E7]">
                  {(['All', 'Outreach', 'Follow-Up', 'Proposal', 'Thank-You'] as const).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setTemplateCategory(cat)}
                        className={`px-2.5 py-1 rounded-[6px] text-[12px] font-semibold cursor-pointer transition-colors ${
                          templateCategory === cat
                            ? 'bg-white text-[#37352F] shadow-xs'
                            : 'text-[#6E6D68] hover:text-[#37352F]'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTemplates.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="rounded-[12px] border border-[#E9E9E7] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-[#2383E2]">
                          {tpl.category}
                        </span>
                        <span className="text-[11.5px] text-[#6E6D68]">
                          {tpl.whenToUse}
                        </span>
                      </div>
                      <h5 className="text-[14px] font-semibold text-[#37352F]">
                        {tpl.title}
                      </h5>
                      <p className="text-[12px] font-medium text-[#52504A]">
                        Subject: {tpl.subject}
                      </p>
                      <pre className="whitespace-pre-wrap font-sans text-[12px] leading-relaxed text-[#52504A] bg-[#FAF9F6] rounded-[8px] p-3 border border-[#EFEFED]">
                        {tpl.body}
                      </pre>
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyTemplate(tpl.id, tpl.subject, tpl.body)
                        }
                        className="h-8 px-3 rounded-[7px] border border-[#D3D1CB] bg-white hover:bg-[#37352F] hover:text-white hover:border-[#37352F] text-[12px] font-semibold text-[#37352F] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        {copiedId === tpl.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#0F7B6C]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy script</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Proposals, Contracts & Invoices Ledger */}
            <div className="pt-4 border-t border-[#EFEFED] space-y-3">
              <div>
                <h4 className="text-[15px] font-semibold text-[#37352F]">
                  Proposals, Contracts &amp; Invoices Link
                </h4>
                <p className="text-[12.5px] text-[#6E6D68]">
                  Click any Contract or Invoice status to cycle it live across linked deals
                </p>
              </div>
              <div className="overflow-x-auto rounded-[12px] border border-[#E9E9E7]">
                <table className="w-full text-left border-collapse text-[12.5px]">
                  <thead>
                    <tr className="bg-[#FAF9F6] border-b border-[#E9E9E7] text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6E6D68]">
                      <th className="py-2.5 px-3">Deal &amp; Company</th>
                      <th className="py-2.5 px-3">Proposal Ref</th>
                      <th className="py-2.5 px-3">Stage</th>
                      <th className="py-2.5 px-3 text-right">Value</th>
                      <th className="py-2.5 px-3">Contract</th>
                      <th className="py-2.5 px-3">Payment / Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F1EF]">
                    {deals.map((deal) => (
                      <tr key={deal.id} className="hover:bg-[#FAF9F6]">
                        <td className="py-2.5 px-3">
                          <p className="font-semibold text-[#37352F]">
                            {deal.title}
                          </p>
                          <p className="text-[11.5px] text-[#6E6D68]">
                            {companyMap.get(deal.companyId)?.name}
                          </p>
                        </td>
                        <td className="py-2.5 px-3 font-mono text-[12px] text-[#52504A]">
                          {deal.proposalRef}
                        </td>
                        <td className="py-2.5 px-3 text-[#52504A]">
                          {deal.stage}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-semibold text-[#37352F] tabular-nums">
                          {formatMoney(deal.value)}
                        </td>
                        <td className="py-2.5 px-3">
                          <button
                            type="button"
                            onClick={() => handleCycleContractStatus(deal.id)}
                            className={`font-semibold cursor-pointer hover:underline ${
                              deal.contractStatus === 'Signed'
                                ? 'text-[#0F7B6C]'
                                : deal.contractStatus === 'Sent'
                                ? 'text-[#2383E2]'
                                : 'text-[#6E6D68]'
                            }`}
                          >
                            {deal.contractStatus}
                          </button>
                        </td>
                        <td className="py-2.5 px-3">
                          <button
                            type="button"
                            onClick={() => handleCycleInvoiceStatus(deal.id)}
                            className={`font-semibold cursor-pointer hover:underline ${
                              deal.invoiceStatus === 'Paid'
                                ? 'text-[#0F7B6C]'
                                : deal.invoiceStatus === 'Overdue'
                                ? 'text-[#C93B2B]'
                                : deal.invoiceStatus === 'Sent'
                                ? 'text-[#2383E2]'
                                : 'text-[#6E6D68]'
                            }`}
                          >
                            {deal.invoiceStatus}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 6: MONTHLY REVIEW, LEAD SOURCE TRACKING & WIN/LOSS ANALYSIS
           ================================================================ */}
        {activeTab === 'review' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-[15.5px] font-semibold text-[#37352F]">
                Monthly Review Summary · December 2026
              </h4>
              <p className="text-[12.5px] text-[#6E6D68]">
                Auto-rolled up from Deals, Lead Sources, and Win/Loss Reasons
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="rounded-[12px] border border-[#E9E9E7] bg-[#FAF9F6] p-4">
                <p className="text-[11.5px] font-medium text-[#6E6D68]">
                  New Leads (Month)
                </p>
                <p className="mt-1 font-display text-[26px] font-bold text-[#37352F] tabular-nums">
                  {telemetry.newLeadsThisMonthCount}
                </p>
              </div>
              <div className="rounded-[12px] border border-[#E9E9E7] bg-[#FAF9F6] p-4">
                <p className="text-[11.5px] font-medium text-[#6E6D68]">
                  Deals Won
                </p>
                <p
                  data-testid="crm-review-won-count"
                  className="mt-1 font-display text-[26px] font-bold text-[#0F7B6C] tabular-nums"
                >
                  {telemetry.wonDealsCount}
                </p>
              </div>
              <div className="rounded-[12px] border border-[#E9E9E7] bg-[#FAF9F6] p-4">
                <p className="text-[11.5px] font-medium text-[#6E6D68]">
                  Revenue Closed
                </p>
                <p
                  data-testid="crm-review-won-revenue"
                  className="mt-1 font-display text-[26px] font-bold text-[#37352F] tabular-nums"
                >
                  {formatMoney(telemetry.wonRevenueValue)}
                </p>
              </div>
              <div className="rounded-[12px] border border-[#E9E9E7] bg-[#FAF9F6] p-4">
                <p className="text-[11.5px] font-medium text-[#6E6D68]">
                  Win Rate (Won / Closed)
                </p>
                <p className="mt-1 font-display text-[26px] font-bold text-[#2383E2] tabular-nums">
                  {telemetry.winRatePct}%
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Lead Source Tracking */}
              <div className="lg:col-span-7 space-y-3">
                <h5 className="text-[14.5px] font-semibold text-[#37352F]">
                  Lead Source Tracking · Channel Conversion
                </h5>
                <div className="rounded-[12px] border border-[#E9E9E7] p-4 space-y-3.5">
                  {telemetry.channelMetrics.map((ch) => (
                    <div key={ch.source} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[13px]">
                        <span className="font-semibold text-[#37352F]">
                          {ch.source}
                        </span>
                        <span className="font-mono text-[12px] text-[#52504A] tabular-nums">
                          {ch.wonDeals}/{ch.totalDeals} won ({ch.conversionRatePct}%) ·{' '}
                          <strong className="text-[#37352F]">
                            {formatMoney(ch.wonRevenue)}
                          </strong>{' '}
                          closed
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#F1F1EF] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#2383E2] transition-all duration-200"
                          style={{ width: `${Math.max(4, ch.conversionRatePct)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Win/Loss Analysis */}
              <div className="lg:col-span-5 space-y-3">
                <h5 className="text-[14.5px] font-semibold text-[#37352F]">
                  Win / Loss Analysis · Reasons Lost
                </h5>
                <div className="rounded-[12px] border border-[#E9E9E7] divide-y divide-[#F1F1EF]">
                  {telemetry.lossReasons.length === 0 ? (
                    <p className="p-4 text-[12.5px] text-[#6E6D68]">
                      No lost deals recorded.
                    </p>
                  ) : (
                    telemetry.lossReasons.map((lr) => (
                      <div
                        key={lr.reason}
                        className="px-4 py-3 flex items-center justify-between gap-2 text-[13px]"
                      >
                        <span className="font-medium text-[#37352F]">
                          {lr.reason}
                        </span>
                        <span className="font-mono text-[12px] text-[#C93B2B] tabular-nums">
                          {lr.count} deal{lr.count > 1 ? 's' : ''} ·{' '}
                          {formatMoney(lr.lostValue)}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                {/* Stage Funnel */}
                <div className="rounded-[12px] border border-[#E9E9E7] p-3.5 space-y-2">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.05em] text-[#6E6D68]">
                    Pipeline By Stage
                  </p>
                  {telemetry.stageFunnel.map((row) => (
                    <div
                      key={row.stage}
                      className="flex items-center justify-between text-[12.5px] tabular-nums"
                    >
                      <span className="text-[#37352F] font-medium">
                        {row.stage}{' '}
                        <span className="text-[#6E6D68] font-mono text-[11px]">
                          ({row.probabilityPct}%)
                        </span>
                      </span>
                      <span className="font-mono text-[12px] text-[#52504A]">
                        {row.count} · {formatMoney(row.rawValue)} →{' '}
                        <strong className="text-[#37352F]">
                          {formatMoney(row.weightedValue)}
                        </strong>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
