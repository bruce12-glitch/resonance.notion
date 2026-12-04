import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CalendarRange,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  FolderKanban,
  ListTodo,
  Plus,
  RotateCcw,
  ShieldAlert,
  Star,
} from 'lucide-react';
import {
  ChangeRequestRecord,
  ChangeRequestStatus,
  ClientApprovalStatus,
  computeProjectTrackerTelemetry,
  diffDays,
  formatInr,
  INITIAL_CHANGE_REQUESTS,
  INITIAL_INVOICES,
  INITIAL_MILESTONES,
  INITIAL_PROJECT_RISKS,
  INITIAL_PROJECT_TASKS,
  INITIAL_PROJECTS,
  InvoiceStatus,
  isTaskOverdue,
  MilestoneDeliverableRecord,
  PRIORITY_TIERS,
  PriorityTier,
  PROJECT_STATUSES,
  PROJECT_TRACKER_REFERENCE_DATE,
  PROJECT_TYPES,
  ProjectHealth,
  ProjectInvoiceRecord,
  ProjectRecord,
  ProjectRiskRecord,
  ProjectStatus,
  ProjectTaskRecord,
  ProjectType,
  RISK_CATEGORIES,
  RiskCategory,
  RiskSeverity,
  TaskPriority,
} from '../data/projectTrackerSpec';

export type ProjectTrackerTabId =
  | 'portfolio'
  | 'timeline'
  | 'tasks'
  | 'risks'
  | 'billing'
  | 'telemetry';

const CR_CYCLE: ChangeRequestStatus[] = [
  'Proposed',
  'Approved',
  'Billed',
  'Rejected',
];

const APPROVAL_CYCLE: ClientApprovalStatus[] = [
  'Pending',
  'Changes Requested',
  'Approved',
];

const INVOICE_CYCLE: InvoiceStatus[] = ['Pending', 'Paid', 'Overdue'];

function addDaysIso(isoDate: string, days: number): string {
  const ms = Date.parse(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(ms)) return isoDate;
  const next = new Date(ms + days * 24 * 60 * 60 * 1000);
  return next.toISOString().slice(0, 10);
}

export const ProjectTrackerShowcase: React.FC<{
  activeTab?: ProjectTrackerTabId;
  onTabChange?: (tab: ProjectTrackerTabId) => void;
  onNavigateHome?: () => void;
  onOpenBuy?: () => void;
  isOwned?: boolean;
  priceLabel?: string;
}> = ({
  activeTab: controlledTab,
  onTabChange,
  onNavigateHome,
  onOpenBuy,
  isOwned = false,
  priceLabel = 'Duplicate Free',
}) => {
  const [internalTab, setInternalTab] =
    useState<ProjectTrackerTabId>('portfolio');
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = (tab: ProjectTrackerTabId) => {
    setInternalTab(tab);
    onTabChange?.(tab);
  };

  // Core databases state
  const [projects, setProjects] = useState<ProjectRecord[]>(INITIAL_PROJECTS);
  const [tasks, setTasks] = useState<ProjectTaskRecord[]>(INITIAL_PROJECT_TASKS);
  const [risks, setRisks] = useState<ProjectRiskRecord[]>(INITIAL_PROJECT_RISKS);
  const [changeRequests, setChangeRequests] = useState<ChangeRequestRecord[]>(
    INITIAL_CHANGE_REQUESTS
  );
  const [milestones, setMilestones] =
    useState<MilestoneDeliverableRecord[]>(INITIAL_MILESTONES);
  const [invoices, setInvoices] =
    useState<ProjectInvoiceRecord[]>(INITIAL_INVOICES);
  const [hasChanges, setHasChanges] = useState(false);

  // Portfolio filters & expandable details
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | ProjectType>('All');
  const [tierFilter, setTierFilter] = useState<'All' | PriorityTier>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    'prj-01'
  );

  // Add Project inline form
  const [newProjName, setNewProjName] = useState('');
  const [newProjClient, setNewProjClient] = useState('');
  const [newProjType, setNewProjType] = useState<ProjectType>('Client');
  const [newProjTier, setNewProjTier] = useState<PriorityTier>('Tier 1');
  const [newProjBudget, setNewProjBudget] = useState('320000');
  const [projError, setProjError] = useState('');

  // Sprint Tasks filters & add form
  const [taskProjectFilter, setTaskProjectFilter] = useState<string>('All');
  const [onlyOverdueTasks, setOnlyOverdueTasks] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskProjectId, setNewTaskProjectId] = useState('prj-01');
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>('P1');
  const [newTaskDue, setNewTaskDue] = useState('2026-12-04');
  const [taskError, setTaskError] = useState('');

  // Risks filter & add form
  const [onlyStaleRisks, setOnlyStaleRisks] = useState(false);
  const [newRiskTitle, setNewRiskTitle] = useState('');
  const [newRiskProjectId, setNewRiskProjectId] = useState('prj-01');
  const [newRiskCategory, setNewRiskCategory] = useState<RiskCategory>('Scope');
  const [newRiskLikelihood, setNewRiskLikelihood] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [newRiskImpact, setNewRiskImpact] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [riskError, setRiskError] = useState('');

  // Billing & Retrospective state
  const [retroProjectId, setRetroProjectId] = useState<string>('prj-01');
  const [newCrTitle, setNewCrTitle] = useState('');
  const [newCrProjectId, setNewCrProjectId] = useState('prj-01');
  const [newCrCost, setNewCrCost] = useState('45000');
  const [crError, setCrError] = useState('');

  const telemetry = useMemo(
    () =>
      computeProjectTrackerTelemetry(
        projects,
        tasks,
        risks,
        changeRequests,
        invoices
      ),
    [projects, tasks, risks, changeRequests, invoices]
  );

  const projectMap = useMemo(
    () => new Map(projects.map((p) => [p.id, p])),
    [projects]
  );

  const handleResetDemo = () => {
    setProjects(INITIAL_PROJECTS);
    setTasks(INITIAL_PROJECT_TASKS);
    setRisks(INITIAL_PROJECT_RISKS);
    setChangeRequests(INITIAL_CHANGE_REQUESTS);
    setMilestones(INITIAL_MILESTONES);
    setInvoices(INITIAL_INVOICES);
    setHasChanges(false);
    setProjError('');
    setTaskError('');
    setRiskError('');
    setCrError('');
  };

  // Portfolio handlers
  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newProjName.trim();
    const budgetNum = Number(newProjBudget);
    if (name.length < 3) {
      setProjError('Enter a project name (3+ characters).');
      return;
    }
    if (!Number.isFinite(budgetNum) || budgetNum < 10000) {
      setProjError('Enter a valid INR budget (₹10,000+).');
      return;
    }
    const id = `prj-${Date.now().toString().slice(-4)}`;
    const created: ProjectRecord = {
      id,
      name,
      status: 'Active',
      type: newProjType,
      tier: newProjTier,
      phase: 'Discovery',
      owner: 'Inba',
      raci: {
        r: 'Inba',
        a: 'Neha',
        c: 'Tech Lead',
        i: newProjClient.trim() || 'Internal Ops',
      },
      client: newProjClient.trim() || 'Internal Ops',
      milestone: 'Discovery & Architecture Sign-Off',
      deliverableLink: `notion.so/team/${id}-spec`,
      outcome: 'Defined scope, milestones, and measurable client outcome.',
      startDate: PROJECT_TRACKER_REFERENCE_DATE,
      deadline: '2027-01-18',
      nextReviewDate: '2026-12-07',
      budget: budgetNum,
      spent: 0,
      targetMarginPct: 35,
      budgetedHours: Math.max(40, Math.round(budgetNum / 2800)),
      loggedHours: 0,
      retrospective: {
        wentWell: 'Clean kickoff brief and clear RACI ownership.',
        friction: 'None recorded yet.',
        nextTime: 'Review budget burn weekly.',
      },
    };
    setProjects((prev) => [created, ...prev]);
    setNewProjName('');
    setNewProjClient('');
    setProjError('');
    setExpandedProjectId(id);
    setHasChanges(true);
  };

  const handleUpdateProjectStatus = (
    projectId: string,
    nextStatus: ProjectStatus
  ) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, status: nextStatus } : p))
    );
    setHasChanges(true);
  };

  const handleCompleteReview = (projectId: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              nextReviewDate: addDaysIso(PROJECT_TRACKER_REFERENCE_DATE, 10),
            }
          : p
      )
    );
    setHasChanges(true);
  };

  const handleLogHours = (projectId: string, deltaHours: number) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              loggedHours: p.loggedHours + deltaHours,
              spent: p.spent + deltaHours * 2400,
            }
          : p
      )
    );
    setHasChanges(true);
  };

  const handleUpdateRetroField = (
    projectId: string,
    field: 'wentWell' | 'friction' | 'nextTime',
    value: string
  ) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              retrospective: {
                ...p.retrospective,
                [field]: value,
              },
            }
          : p
      )
    );
    setHasChanges(true);
  };

  // Sprint Task handlers
  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t))
    );
    setHasChanges(true);
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTaskTitle.trim();
    if (title.length < 3) {
      setTaskError('Enter a task title (3+ characters).');
      return;
    }
    const created: ProjectTaskRecord = {
      id: `pt-${Date.now().toString().slice(-4)}`,
      projectId: newTaskProjectId,
      title,
      owner: 'Inba',
      sprint: 'Sprint 4',
      priority: newTaskPriority,
      dueDate: newTaskDue || PROJECT_TRACKER_REFERENCE_DATE,
      done: false,
    };
    setTasks((prev) => [created, ...prev]);
    setNewTaskTitle('');
    setTaskError('');
    setHasChanges(true);
  };

  // Milestone handlers
  const handleToggleInternalSignOff = (milestoneId: string) => {
    setMilestones((prev) =>
      prev.map((m) =>
        m.id === milestoneId
          ? { ...m, internalSignOff: !m.internalSignOff }
          : m
      )
    );
    setHasChanges(true);
  };

  const handleCycleClientApproval = (milestoneId: string) => {
    setMilestones((prev) =>
      prev.map((m) => {
        if (m.id !== milestoneId) return m;
        const idx = APPROVAL_CYCLE.indexOf(m.clientApproval);
        return {
          ...m,
          clientApproval: APPROVAL_CYCLE[(idx + 1) % APPROVAL_CYCLE.length],
        };
      })
    );
    setHasChanges(true);
  };

  // Risk handlers
  const handleMarkRiskReviewed = (riskId: string) => {
    setRisks((prev) =>
      prev.map((r) =>
        r.id === riskId
          ? { ...r, lastReviewedDate: PROJECT_TRACKER_REFERENCE_DATE }
          : r
      )
    );
    setHasChanges(true);
  };

  const handleToggleRiskStatus = (riskId: string) => {
    setRisks((prev) =>
      prev.map((r) =>
        r.id === riskId
          ? { ...r, status: r.status === 'Open' ? 'Mitigated' : 'Open' }
          : r
      )
    );
    setHasChanges(true);
  };

  const handleAddRisk = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newRiskTitle.trim();
    if (title.length < 4) {
      setRiskError('Describe the risk (4+ characters).');
      return;
    }
    const score = newRiskLikelihood * newRiskImpact;
    const created: ProjectRiskRecord = {
      id: `rsk-${Date.now().toString().slice(-4)}`,
      projectId: newRiskProjectId,
      title,
      category: newRiskCategory,
      likelihood: newRiskLikelihood,
      impact: newRiskImpact,
      residualScore: Math.max(1, Math.round(score / 2)),
      mitigation: 'Assign owner and weekly checkpoint before sprint freeze.',
      contingency: 'Escalate to project sponsor with scope trade-off options.',
      trigger: 'Warning threshold crossed during weekly review.',
      owner: 'Inba',
      status: 'Open',
      lastReviewedDate: PROJECT_TRACKER_REFERENCE_DATE,
    };
    setRisks((prev) => [created, ...prev]);
    setNewRiskTitle('');
    setRiskError('');
    setHasChanges(true);
  };

  // Billing handlers
  const handleCycleCrStatus = (crId: string) => {
    setChangeRequests((prev) =>
      prev.map((cr) => {
        if (cr.id !== crId) return cr;
        const idx = CR_CYCLE.indexOf(cr.status);
        return { ...cr, status: CR_CYCLE[(idx + 1) % CR_CYCLE.length] };
      })
    );
    setHasChanges(true);
  };

  const handleAddCr = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newCrTitle.trim();
    const costNum = Number(newCrCost);
    if (title.length < 3) {
      setCrError('Enter a change request title (3+ characters).');
      return;
    }
    if (!Number.isFinite(costNum) || costNum <= 0) {
      setCrError('Enter a positive INR cost.');
      return;
    }
    const created: ChangeRequestRecord = {
      id: `cr-${Date.now().toString().slice(-4)}`,
      projectId: newCrProjectId,
      title,
      extraScope: 'Additional client-requested deliverable outside baseline SOW.',
      cost: costNum,
      status: 'Proposed',
      requestedDate: PROJECT_TRACKER_REFERENCE_DATE,
    };
    setChangeRequests((prev) => [created, ...prev]);
    setNewCrTitle('');
    setCrError('');
    setHasChanges(true);
  };

  const handleCycleInvoiceStatus = (invId: string) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invId) return inv;
        const idx = INVOICE_CYCLE.indexOf(inv.status);
        return { ...inv, status: INVOICE_CYCLE[(idx + 1) % INVOICE_CYCLE.length] };
      })
    );
    setHasChanges(true);
  };

  const filteredProjects = useMemo(() => {
    return telemetry.enrichedProjects.filter((p) => {
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;
      if (typeFilter !== 'All' && p.type !== typeFilter) return false;
      if (tierFilter !== 'All' && p.tier !== tierFilter) return false;
      return true;
    });
  }, [telemetry.enrichedProjects, statusFilter, typeFilter, tierFilter]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (taskProjectFilter !== 'All' && t.projectId !== taskProjectFilter) {
        return false;
      }
      if (onlyOverdueTasks && !isTaskOverdue(t)) return false;
      return true;
    });
  }, [tasks, taskProjectFilter, onlyOverdueTasks]);

  const filteredRisks = useMemo(() => {
    if (!onlyStaleRisks) return telemetry.enrichedRisks;
    return telemetry.enrichedRisks.filter((r) => r.isStale14d);
  }, [telemetry.enrichedRisks, onlyStaleRisks]);

  const selectedRetroProject =
    projects.find((p) => p.id === retroProjectId) ?? projects[0];

  // Gantt timeline window: 2026-09-01 to 2027-01-31 (152 days)
  const TIMELINE_START = '2026-09-01';
  const TIMELINE_END = '2027-01-31';
  const TIMELINE_TOTAL_DAYS = diffDays(TIMELINE_START, TIMELINE_END);
  const todayOffsetPct = Math.max(
    0,
    Math.min(
      100,
      (diffDays(TIMELINE_START, PROJECT_TRACKER_REFERENCE_DATE) /
        TIMELINE_TOTAL_DAYS) *
        100
    )
  );

  const healthColor = (health: ProjectHealth) => {
    if (health === 'On Track' || health === 'Shipped') return 'text-[#0F7B6C]';
    if (health === 'Watch') return 'text-[#B86E00]';
    if (health === 'Critical') return 'text-[#C93B2B]';
    return 'text-[#6E6D68]';
  };

  const severityColor = (sev: RiskSeverity) => {
    if (sev === 'Critical') return 'text-[#C93B2B]';
    if (sev === 'High') return 'text-[#C25E00]';
    if (sev === 'Medium') return 'text-[#B86E00]';
    return 'text-[#0F7B6C]';
  };

  const TABS: Array<{
    id: ProjectTrackerTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'portfolio', label: 'Portfolio', icon: FolderKanban },
    { id: 'timeline', label: 'Timeline', icon: CalendarRange },
    { id: 'tasks', label: 'Sprint Tasks', icon: ListTodo },
    { id: 'risks', label: 'Risks', icon: ShieldAlert },
    { id: 'billing', label: 'Client & Billing', icon: FileSpreadsheet },
    { id: 'telemetry', label: 'Telemetry', icon: BarChart3 },
  ];

  return (
    <div
      data-testid="project-tracker-showcase"
      className="rounded-[18px] border border-[#E9E9E7] bg-white overflow-hidden shadow-[0_14px_40px_-24px_rgba(15,23,42,0.12)]"
    >
      {/* Notion Workspace Page Chrome + Back link to Resonance Studio home */}
      <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#EFEFED] bg-[#FAF9F6]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6E6D68] font-medium">
              <button
                type="button"
                data-testid="project-tracker-back-home"
                onClick={() => onNavigateHome?.()}
                className="hover:text-[#37352F] hover:underline underline-offset-2 cursor-pointer transition-colors"
              >
                ← Return to Resonance Studio Home
              </button>
              <span aria-hidden="true">·</span>
              <span>Dec 2, 2026</span>
            </div>
            <div className="flex flex-wrap items-baseline gap-2.5">
              <h3 className="font-display text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] text-[#37352F]">
                Project Tracker
              </h3>
              <span className="text-[12px] font-mono text-[#6E6D68] tabular-nums">
                7 Linked DBs · 16 Views · ₹ INR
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
                <span>{isOwned ? 'Open Project Tracker' : priceLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 5 Live KPI Tiles: Active Projects, Total Budget (₹), Total Spent (₹), Open Risks, Overdue Tasks */}
        <div
          data-testid="pt-kpi-strip"
          className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
        >
          <div className="rounded-[10px] bg-white border border-[#E9E9E7] px-3.5 py-3">
            <p className="text-[11px] font-medium text-[#6E6D68]">
              Active Projects
            </p>
            <p
              data-testid="pt-kpi-active"
              className="mt-1 font-display text-[23px] font-bold text-[#37352F] tabular-nums leading-none"
            >
              {telemetry.activeProjectsCount}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6D68] tabular-nums">
              {projects.length} total · {telemetry.upcomingReviewsCount} reviews in 7d
            </p>
          </div>

          <div className="rounded-[10px] bg-white border border-[#E9E9E7] px-3.5 py-3">
            <p className="text-[11px] font-medium text-[#6E6D68]">
              Total Budget (₹)
            </p>
            <p
              data-testid="pt-kpi-budget"
              className="mt-1 font-display text-[21px] sm:text-[22px] font-bold text-[#37352F] tabular-nums leading-none"
            >
              {formatInr(telemetry.totalBudget)}
            </p>
            <p className="mt-1 text-[11px] text-[#0F7B6C] tabular-nums">
              +{formatInr(telemetry.approvedCrValue)} approved CRs
            </p>
          </div>

          <div className="rounded-[10px] bg-white border border-[#E9E9E7] px-3.5 py-3">
            <p className="text-[11px] font-medium text-[#6E6D68]">
              Total Spent (₹)
            </p>
            <p
              data-testid="pt-kpi-spent"
              className={`mt-1 font-display text-[21px] sm:text-[22px] font-bold tabular-nums leading-none ${
                telemetry.portfolioBurnPct > 80
                  ? 'text-[#C93B2B]'
                  : 'text-[#2383E2]'
              }`}
            >
              {formatInr(telemetry.totalSpent)}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6D68] tabular-nums">
              {telemetry.portfolioBurnPct}% portfolio burn
            </p>
          </div>

          <div className="rounded-[10px] bg-white border border-[#E9E9E7] px-3.5 py-3">
            <p className="text-[11px] font-medium text-[#B86E00]">Open Risks</p>
            <p
              data-testid="pt-kpi-risks"
              className="mt-1 font-display text-[23px] font-bold text-[#37352F] tabular-nums leading-none"
            >
              {telemetry.openRisksCount}
            </p>
            <p className="mt-1 text-[11px] text-[#C93B2B] tabular-nums">
              {telemetry.staleRisksCount} unreviewed &gt;14d
            </p>
          </div>

          <div className="rounded-[10px] bg-white border border-[#E9E9E7] px-3.5 py-3 col-span-2 sm:col-span-1">
            <p className="text-[11px] font-medium text-[#C93B2B]">
              Overdue Tasks
            </p>
            <p
              data-testid="pt-kpi-overdue-tasks"
              className={`mt-1 font-display text-[23px] font-bold tabular-nums leading-none ${
                telemetry.overdueTasksCount > 0
                  ? 'text-[#C93B2B]'
                  : 'text-[#0F7B6C]'
              }`}
            >
              {telemetry.overdueTasksCount}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6D68] tabular-nums">
              {tasks.filter((t) => !t.done).length} open tasks total
            </p>
          </div>
        </div>
      </div>

      {/* Notion Database View Tabs */}
      <div
        role="tablist"
        aria-label="Project Tracker Notion views"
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
              data-testid={`pt-tab-${tab.id}`}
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
            TAB 1: PORTFOLIO DATABASE + UPCOMING REVIEWS (NEXT 7 DAYS)
           ================================================================ */}
        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            {/* Filters + Inline New Project Form */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-[#EFEFED]">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as 'All' | ProjectStatus)
                  }
                  aria-label="Filter projects by status"
                  className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                >
                  <option value="All">Status: All</option>
                  {PROJECT_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <select
                  value={typeFilter}
                  onChange={(e) =>
                    setTypeFilter(e.target.value as 'All' | ProjectType)
                  }
                  aria-label="Filter projects by type"
                  className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                >
                  <option value="All">Type: All</option>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <select
                  value={tierFilter}
                  onChange={(e) =>
                    setTierFilter(e.target.value as 'All' | PriorityTier)
                  }
                  aria-label="Filter projects by priority tier"
                  className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                >
                  <option value="All">Priority: All</option>
                  {PRIORITY_TIERS.map((tier) => (
                    <option key={tier} value={tier}>
                      {tier}
                    </option>
                  ))}
                </select>
              </div>

              <form
                onSubmit={handleAddProject}
                className="flex flex-wrap items-center gap-2"
              >
                <input
                  type="text"
                  value={newProjName}
                  onChange={(e) => setNewProjName(e.target.value)}
                  placeholder="New project name..."
                  aria-label="New project name"
                  className="h-9 px-3 rounded-[8px] border border-[#D3D1CB] text-[12.5px] text-[#37352F] w-[170px]"
                />
                <input
                  type="text"
                  value={newProjClient}
                  onChange={(e) => setNewProjClient(e.target.value)}
                  placeholder="Client..."
                  aria-label="Project client"
                  className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] text-[12.5px] text-[#37352F] w-[115px]"
                />
                <select
                  value={newProjType}
                  onChange={(e) =>
                    setNewProjType(e.target.value as ProjectType)
                  }
                  aria-label="New project type"
                  className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                >
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <select
                  value={newProjTier}
                  onChange={(e) =>
                    setNewProjTier(e.target.value as PriorityTier)
                  }
                  aria-label="New project priority tier"
                  className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                >
                  {PRIORITY_TIERS.map((tier) => (
                    <option key={tier} value={tier}>
                      {tier}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={10000}
                  step={10000}
                  value={newProjBudget}
                  onChange={(e) => setNewProjBudget(e.target.value)}
                  placeholder="Budget ₹"
                  aria-label="Project budget in INR"
                  className="h-9 px-2.5 rounded-[8px] border border-[#D3D1CB] text-[12.5px] text-[#37352F] w-[105px] tabular-nums"
                />
                <button
                  type="submit"
                  className="h-9 px-3 rounded-[8px] bg-[#37352F] hover:bg-[#1F1E1B] text-white text-[12.5px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add project</span>
                </button>
              </form>
            </div>
            {projError && (
              <p className="text-[12px] text-[#C93B2B] font-medium">{projError}</p>
            )}

            {/* Projects Database Table */}
            <div className="overflow-x-auto rounded-[12px] border border-[#E9E9E7]">
              <table className="w-full text-left border-collapse min-w-[980px]">
                <thead>
                  <tr className="bg-[#FAF9F6] border-b border-[#E9E9E7] text-[11px] font-semibold text-[#6E6D68]">
                    <th className="py-2.5 px-3.5">Project · Type · Tier · Phase</th>
                    <th className="py-2.5 px-3">Status &amp; Health</th>
                    <th className="py-2.5 px-3">Schedule &amp; Review</th>
                    <th className="py-2.5 px-3">Budget Burn (₹)</th>
                    <th className="py-2.5 px-3">Margin vs Target</th>
                    <th className="py-2.5 px-3">Tasks &amp; Risks Rollup</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F1EF] text-[12.5px]">
                  {filteredProjects.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-8 text-center text-[#6E6D68]"
                      >
                        No projects match these filters. Clear filters above to view the full portfolio.
                      </td>
                    </tr>
                  ) : (
                    filteredProjects.map((p) => {
                      const isExpanded = expandedProjectId === p.id;
                      return (
                        <React.Fragment key={p.id}>
                          <tr
                            data-testid={`pt-project-row-${p.id}`}
                            className="hover:bg-[#FAF9F6]/80 transition-colors align-top"
                          >
                            <td className="py-3 px-3.5 space-y-1">
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedProjectId(isExpanded ? null : p.id)
                                  }
                                  aria-expanded={isExpanded}
                                  className="font-semibold text-[#37352F] hover:text-[#2383E2] text-left cursor-pointer"
                                >
                                  {p.name}
                                </button>
                              </div>
                              <p className="text-[11.5px] text-[#6E6D68]">
                                {p.type} · {p.tier} · {p.phase} · {p.client}
                              </p>
                              <p className="text-[11px] font-mono text-[#6E6D68]">
                                Owner: {p.owner} · RACI ({p.raci.r}/{p.raci.a}/{p.raci.c}/{p.raci.i})
                              </p>
                            </td>

                            <td className="py-3 px-3 space-y-1.5">
                              <select
                                value={p.status}
                                aria-label={`Status for ${p.name}`}
                                onChange={(e) =>
                                  handleUpdateProjectStatus(
                                    p.id,
                                    e.target.value as ProjectStatus
                                  )
                                }
                                className="h-7 px-2 rounded-[6px] border border-[#D3D1CB] bg-white text-[12px] font-medium text-[#37352F]"
                              >
                                {PROJECT_STATUSES.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                              <p
                                className={`text-[11.5px] font-semibold ${healthColor(
                                  p.health
                                )}`}
                              >
                                Health: {p.health}
                              </p>
                            </td>

                            <td className="py-3 px-3 space-y-1 font-mono text-[11.5px] tabular-nums">
                              <p className="text-[#37352F]">
                                {p.startDate.slice(5)} → {p.deadline.slice(5)}
                              </p>
                              <p className="text-[#6E6D68]">
                                {p.daysLeft >= 0
                                  ? `${p.daysLeft}d left`
                                  : `Past ${Math.abs(p.daysLeft)}d`}{' '}
                                · {p.timeUsedPct}% time used
                              </p>
                              <p
                                className={
                                  p.isReviewInNext7Days
                                    ? 'text-[#2383E2] font-semibold'
                                    : 'text-[#6E6D68]'
                                }
                              >
                                Review: {p.reviewLabel}
                              </p>
                            </td>

                            <td className="py-3 px-3 space-y-1.5 min-w-[190px]">
                              <div className="flex items-center justify-between gap-2 font-mono text-[11.5px] tabular-nums">
                                <span className="font-semibold text-[#37352F]">
                                  {formatInr(p.spent)} / {formatInr(p.budget)}
                                </span>
                                <span
                                  className={`font-semibold ${
                                    p.burnWarning
                                      ? 'text-[#C93B2B]'
                                      : 'text-[#52504A]'
                                  }`}
                                >
                                  {p.burnPct}%
                                </span>
                              </div>
                              <div className="h-2 rounded-full bg-[#EFEFED] overflow-hidden">
                                <div
                                  className={`h-full rounded-full transition-all ${
                                    p.burnWarning ? 'bg-[#C93B2B]' : 'bg-[#2383E2]'
                                  }`}
                                  style={{ width: `${Math.min(100, p.burnPct)}%` }}
                                />
                              </div>
                              <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums text-[#6E6D68]">
                                <span className="whitespace-nowrap">
                                  Left: {formatInr(p.budgetLeft)}
                                </span>
                                {p.burnWarning && (
                                  <span className="font-semibold text-[#C93B2B] whitespace-nowrap">
                                    &gt;80% burn
                                  </span>
                                )}
                              </div>
                            </td>

                            <td className="py-3 px-3 space-y-1 font-mono text-[11.5px] tabular-nums">
                              <p className="font-semibold text-[#37352F]">
                                {p.projectedMarginPct}% proj.
                              </p>
                              <p className="text-[#6E6D68]">
                                Target: {p.targetMarginPct}%
                              </p>
                              <p
                                className={`font-semibold ${
                                  p.marginDeltaPct >= 0
                                    ? 'text-[#0F7B6C]'
                                    : 'text-[#C93B2B]'
                                }`}
                              >
                                {p.marginDeltaPct >= 0
                                  ? `+${p.marginDeltaPct}% vs target`
                                  : `${p.marginDeltaPct}% vs target`}
                              </p>
                            </td>

                            <td className="py-3 px-3 space-y-1.5 min-w-[155px]">
                              <div className="flex items-center justify-between gap-2 font-mono text-[11.5px] tabular-nums">
                                <span className="text-[#37352F] font-semibold">
                                  Tasks {p.tasksDone}/{p.tasksTotal}
                                </span>
                                <span className="text-[#0F7B6C] font-semibold">
                                  {p.progressPct}%
                                </span>
                              </div>
                              <div className="h-1.5 rounded-full bg-[#EFEFED] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#0F7B6C]"
                                  style={{ width: `${p.progressPct}%` }}
                                />
                              </div>
                              <p className="font-mono text-[11px] tabular-nums text-[#6E6D68]">
                                Open risks:{' '}
                                <span
                                  className={
                                    p.openRisksCount > 0
                                      ? 'font-semibold text-[#B86E00]'
                                      : 'text-[#0F7B6C]'
                                  }
                                >
                                  {p.openRisksCount}
                                </span>
                                {p.overdueTasksCount > 0 && (
                                  <span className="ml-1.5 font-semibold text-[#C93B2B]">
                                    · {p.overdueTasksCount} overdue
                                  </span>
                                )}
                              </p>
                            </td>
                          </tr>

                          {isExpanded && (
                            <tr className="bg-[#FAF9F6]/60">
                              <td colSpan={6} className="px-4 py-3 text-[12px]">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  <div>
                                    <p className="font-semibold text-[#37352F]">
                                      Active Milestone &amp; Deliverable
                                    </p>
                                    <p className="text-[#52504A] mt-0.5">
                                      {p.milestone} ·{' '}
                                      <span className="font-mono text-[#2383E2]">
                                        {p.deliverableLink}
                                      </span>
                                    </p>
                                  </div>
                                  <div>
                                    <p className="font-semibold text-[#37352F]">
                                      Target Outcome
                                    </p>
                                    <p className="text-[#52504A] mt-0.5">
                                      {p.outcome}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="font-semibold text-[#37352F]">
                                      Budget Variance &amp; Time Tracked
                                    </p>
                                    <p className="font-mono text-[#52504A] mt-0.5 tabular-nums">
                                      Variance {formatInr(p.budgetVariance)} ·{' '}
                                      {p.loggedHours}h / {p.budgetedHours}h ({p.hoursUtilizationPct}%)
                                    </p>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Upcoming Reviews (Next 7 Days) */}
            <div
              data-testid="pt-upcoming-reviews"
              className="pt-4 border-t border-[#EFEFED] space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-[15px] font-semibold text-[#37352F]">
                    Upcoming Reviews · Next 7 Days
                  </h4>
                  <p className="text-[12.5px] text-[#6E6D68]">
                    Auto-filtered view of every project scheduled for review before Dec 9, 2026
                  </p>
                </div>
                <span className="font-mono text-[12px] font-semibold text-[#2383E2] tabular-nums">
                  {telemetry.upcomingReviewProjects.length} due in 7d
                </span>
              </div>

              {telemetry.upcomingReviewProjects.length === 0 ? (
                <p className="text-[13px] text-[#0F7B6C] font-medium py-3">
                  All reviews within the next 7 days are cleared.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {telemetry.upcomingReviewProjects.map((p) => (
                    <div
                      key={p.id}
                      data-testid={`pt-review-card-${p.id}`}
                      className="rounded-[10px] border border-[#E9E9E7] bg-[#FAF9F6] p-3.5 flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
                          <span className="font-semibold text-[#2383E2]">
                            {p.reviewLabel}
                          </span>
                          <span className={`font-semibold ${healthColor(p.health)}`}>
                            {p.health}
                          </span>
                        </div>
                        <p className="text-[13.5px] font-semibold text-[#37352F] leading-snug">
                          {p.name}
                        </p>
                        <p className="text-[11.5px] text-[#6E6D68]">
                          {p.owner} · {p.nextReviewDate} · Burn {p.burnPct}%
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCompleteReview(p.id)}
                        className="h-8 px-2.5 rounded-[7px] bg-white hover:bg-[#F1F1EF] border border-[#D3D1CB] text-[12px] font-semibold text-[#37352F] inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0F7B6C]" />
                        <span>Mark reviewed</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 2: TIMELINE VIEW (GANTT START → DEADLINE + TODAY MARKER)
           ================================================================ */}
        {activeTab === 'timeline' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3 pb-3 border-b border-[#EFEFED]">
              <div>
                <h4 className="text-[15.5px] font-semibold text-[#37352F]">
                  Project Timeline · Gantt View (Start → Deadline)
                </h4>
                <p className="text-[12.5px] text-[#6E6D68]">
                  Visual schedule across Sep 2026 – Jan 2027 with live Today line (Dec 2), progress fill, and burn alerts
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11.5px] font-mono text-[#6E6D68]">
                <span>Blue = On Track</span>
                <span className="text-[#C93B2B]">Red = &gt;80% Burn / At Risk</span>
                <span className="text-[#0F7B6C]">Green = Shipped</span>
              </div>
            </div>

            <div className="rounded-[12px] border border-[#E9E9E7] overflow-x-auto">
              <div className="min-w-[760px]">
                {/* Month axis */}
                <div className="grid grid-cols-12 bg-[#FAF9F6] border-b border-[#E9E9E7] text-[11px] font-mono text-[#6E6D68]">
                  <div className="col-span-4 py-2.5 px-4 font-semibold text-[#37352F]">
                    Project &amp; Owner
                  </div>
                  <div className="col-span-8 grid grid-cols-5 border-l border-[#E9E9E7]">
                    {['Sep 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026', 'Jan 2027'].map(
                      (m) => (
                        <div
                          key={m}
                          className="py-2.5 px-2 text-center border-r last:border-r-0 border-[#EFEFED]"
                        >
                          {m}
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Gantt rows */}
                <div className="divide-y divide-[#F1F1EF]">
                  {telemetry.enrichedProjects.map((p) => {
                    const startPct = Math.max(
                      0,
                      Math.min(
                        96,
                        (diffDays(TIMELINE_START, p.startDate) /
                          TIMELINE_TOTAL_DAYS) *
                          100
                      )
                    );
                    const endPct = Math.max(
                      startPct + 4,
                      Math.min(
                        100,
                        (diffDays(TIMELINE_START, p.deadline) /
                          TIMELINE_TOTAL_DAYS) *
                          100
                      )
                    );
                    const widthPct = Math.max(6, endPct - startPct);

                    const barFill =
                      p.status === 'Shipped'
                        ? 'bg-[#0F7B6C]/20 border-[#0F7B6C]/40'
                        : p.burnWarning || p.status === 'At risk'
                        ? 'bg-[#C93B2B]/15 border-[#C93B2B]/40'
                        : 'bg-[#2383E2]/15 border-[#2383E2]/40';
                    const progressFill =
                      p.status === 'Shipped'
                        ? 'bg-[#0F7B6C]'
                        : p.burnWarning || p.status === 'At risk'
                        ? 'bg-[#C93B2B]'
                        : 'bg-[#2383E2]';

                    return (
                      <div
                        key={p.id}
                        data-testid={`pt-gantt-row-${p.id}`}
                        className="grid grid-cols-12 items-center hover:bg-[#FAF9F6]/70"
                      >
                        <div className="col-span-4 py-3 px-4 space-y-0.5">
                          <p className="text-[13px] font-semibold text-[#37352F] truncate">
                            {p.name}
                          </p>
                          <p className="text-[11px] font-mono text-[#6E6D68] tabular-nums">
                            {p.owner} · {p.status} ·{' '}
                            {p.daysLeft >= 0
                              ? `${p.daysLeft}d left`
                              : 'Shipped/Ended'}
                          </p>
                        </div>

                        <div className="col-span-8 relative h-14 border-l border-[#E9E9E7] px-2 flex items-center">
                          {/* Vertical Today marker */}
                          <div
                            aria-hidden="true"
                            className="absolute top-0 bottom-0 w-[1.5px] bg-[#C93B2B]/70 z-10 pointer-events-none"
                            style={{ left: `${todayOffsetPct}%` }}
                          />
                          {/* Gantt duration bar */}
                          <div
                            className={`absolute h-7 rounded-[7px] border overflow-hidden flex items-center px-2 ${barFill}`}
                            style={{
                              left: `${startPct}%`,
                              width: `${widthPct}%`,
                            }}
                          >
                            <div
                              className={`absolute left-0 top-0 bottom-0 opacity-25 ${progressFill}`}
                              style={{ width: `${p.progressPct}%` }}
                            />
                            <span className="relative z-10 font-mono text-[11px] font-semibold text-[#37352F] truncate tabular-nums">
                              {p.progressPct}% · Burn {p.burnPct}%
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 3: SPRINT TASKS + MILESTONES & DELIVERABLES + TIME TRACKING
           ================================================================ */}
        {activeTab === 'tasks' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Linked Sprint Tasks */}
              <div className="lg:col-span-7 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[15px] font-semibold text-[#37352F]">
                      Sprint Tasks Database
                    </h4>
                    <p className="text-[12.5px] text-[#6E6D68]">
                      Checking off tasks updates project Progress % and Overdue Tasks KPI live
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={taskProjectFilter}
                      onChange={(e) => setTaskProjectFilter(e.target.value)}
                      aria-label="Filter tasks by project"
                      className="h-8 px-2 rounded-[7px] border border-[#D3D1CB] bg-white text-[12px] text-[#37352F]"
                    >
                      <option value="All">All projects</option>
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setOnlyOverdueTasks((v) => !v)}
                      className={`h-8 px-2.5 rounded-[7px] border text-[12px] font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                        onlyOverdueTasks
                          ? 'bg-[#C93B2B] border-[#C93B2B] text-white'
                          : 'bg-white border-[#D3D1CB] text-[#52504A] hover:bg-[#FAF9F6]'
                      }`}
                    >
                      Overdue only ({telemetry.overdueTasksCount})
                    </button>
                  </div>
                </div>

                {/* Inline Add Task */}
                <form
                  onSubmit={handleAddTask}
                  className="flex flex-wrap items-center gap-2"
                >
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Add sprint task..."
                    aria-label="New sprint task title"
                    className="h-9 px-3 rounded-[8px] border border-[#D3D1CB] text-[12.5px] text-[#37352F] flex-1 min-w-[160px]"
                  />
                  <select
                    value={newTaskProjectId}
                    onChange={(e) => setNewTaskProjectId(e.target.value)}
                    aria-label="Task project"
                    className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] bg-white text-[12px] text-[#37352F] max-w-[160px]"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={newTaskPriority}
                    onChange={(e) =>
                      setNewTaskPriority(e.target.value as TaskPriority)
                    }
                    aria-label="Task priority"
                    className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] bg-white text-[12px] text-[#37352F]"
                  >
                    <option value="P1">P1</option>
                    <option value="P2">P2</option>
                    <option value="P3">P3</option>
                  </select>
                  <input
                    type="date"
                    value={newTaskDue}
                    onChange={(e) => setNewTaskDue(e.target.value)}
                    aria-label="Task due date"
                    className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] text-[12px] text-[#37352F] tabular-nums"
                  />
                  <button
                    type="submit"
                    className="h-9 px-3 rounded-[8px] bg-[#37352F] hover:bg-[#1F1E1B] text-white text-[12.5px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add task</span>
                  </button>
                </form>
                {taskError && (
                  <p className="text-[12px] text-[#C93B2B] font-medium">
                    {taskError}
                  </p>
                )}

                <div className="rounded-[12px] border border-[#E9E9E7] divide-y divide-[#F1F1EF]">
                  {filteredTasks.map((t) => {
                    const overdue = isTaskOverdue(t);
                    const proj = projectMap.get(t.projectId);
                    return (
                      <label
                        key={t.id}
                        data-testid={`pt-task-row-${t.id}`}
                        className="px-3.5 py-2.5 flex items-start gap-3 hover:bg-[#FAF9F6] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={t.done}
                          onChange={() => handleToggleTask(t.id)}
                          className="mt-1 h-4 w-4 rounded border-[#C7C5BE] accent-[#2383E2] cursor-pointer"
                        />
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p
                            className={`text-[13px] font-medium leading-snug ${
                              t.done
                                ? 'line-through text-[#9B9A97]'
                                : 'text-[#37352F]'
                            }`}
                          >
                            {t.title}
                          </p>
                          <p className="text-[11.5px] font-mono text-[#6E6D68] tabular-nums">
                            {proj?.name} · {t.sprint} · {t.priority} · {t.owner} · Due {t.dueDate}
                            {overdue && (
                              <span className="ml-1.5 font-semibold text-[#C93B2B]">
                                (Overdue)
                              </span>
                            )}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Time Tracking: Hours Logged vs Budgeted Hours */}
              <div className="lg:col-span-5 space-y-3.5">
                <div>
                  <h4 className="text-[15px] font-semibold text-[#37352F]">
                    Time Tracking · Hours Logged vs Budgeted
                  </h4>
                  <p className="text-[12.5px] text-[#6E6D68]">
                    Log +2h sessions to watch hours utilization and spent ₹ update together
                  </p>
                </div>

                <div className="rounded-[12px] border border-[#E9E9E7] divide-y divide-[#F1F1EF]">
                  {telemetry.enrichedProjects.map((p) => (
                    <div
                      key={p.id}
                      data-testid={`pt-time-row-${p.id}`}
                      className="px-3.5 py-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-[#37352F] truncate">
                            {p.name}
                          </p>
                          <p className="font-mono text-[11.5px] text-[#6E6D68] tabular-nums">
                            {p.loggedHours}h / {p.budgetedHours}h ({p.hoursUtilizationPct}%)
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Log 2 hours on ${p.name}`}
                          onClick={() => handleLogHours(p.id, 2)}
                          className="h-8 px-2.5 rounded-[7px] border border-[#D3D1CB] bg-white hover:bg-[#F7F6F3] text-[12px] font-semibold text-[#37352F] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Clock className="w-3.5 h-3.5 text-[#2383E2]" />
                          <span>+2h</span>
                        </button>
                      </div>
                      <div className="h-2 rounded-full bg-[#EFEFED] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            p.hoursUtilizationPct > 85
                              ? 'bg-[#C93B2B]'
                              : 'bg-[#2383E2]'
                          }`}
                          style={{
                            width: `${Math.min(100, p.hoursUtilizationPct)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Milestones & Deliverables Database */}
            <div className="pt-4 border-t border-[#EFEFED] space-y-3">
              <div>
                <h4 className="text-[15px] font-semibold text-[#37352F]">
                  Milestones &amp; Deliverables Database
                </h4>
                <p className="text-[12.5px] text-[#6E6D68]">
                  Track due dates, internal sign-off, and client approval status per deliverable
                </p>
              </div>

              <div className="overflow-x-auto rounded-[12px] border border-[#E9E9E7]">
                <table className="w-full text-left border-collapse min-w-[720px]">
                  <thead>
                    <tr className="bg-[#FAF9F6] border-b border-[#E9E9E7] text-[11px] font-semibold text-[#6E6D68]">
                      <th className="py-2.5 px-3.5">Milestone &amp; Artifact</th>
                      <th className="py-2.5 px-3">Project</th>
                      <th className="py-2.5 px-3">Due Date</th>
                      <th className="py-2.5 px-3">Internal Sign-Off</th>
                      <th className="py-2.5 px-3">Client Approval</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F1EF] text-[12.5px]">
                    {milestones.map((m) => (
                      <tr
                        key={m.id}
                        data-testid={`pt-milestone-row-${m.id}`}
                        className="hover:bg-[#FAF9F6]/70"
                      >
                        <td className="py-2.5 px-3.5">
                          <p className="font-semibold text-[#37352F]">
                            {m.title}
                          </p>
                          <p className="font-mono text-[11px] text-[#2383E2]">
                            {m.artifactUrl}
                          </p>
                        </td>
                        <td className="py-2.5 px-3 text-[#52504A]">
                          {projectMap.get(m.projectId)?.name}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-[12px] text-[#52504A] tabular-nums">
                          {m.dueDate}
                        </td>
                        <td className="py-2.5 px-3">
                          <button
                            type="button"
                            onClick={() => handleToggleInternalSignOff(m.id)}
                            className={`text-[12px] font-semibold cursor-pointer whitespace-nowrap ${
                              m.internalSignOff
                                ? 'text-[#0F7B6C]'
                                : 'text-[#6E6D68] hover:text-[#37352F]'
                            }`}
                          >
                            {m.internalSignOff ? 'Signed off' : 'Pending sign-off'}
                          </button>
                        </td>
                        <td className="py-2.5 px-3">
                          <button
                            type="button"
                            onClick={() => handleCycleClientApproval(m.id)}
                            className={`h-7 px-2.5 rounded-[7px] border text-[12px] font-semibold cursor-pointer whitespace-nowrap ${
                              m.clientApproval === 'Approved'
                                ? 'border-[#0F7B6C]/30 bg-[#EFF7F3] text-[#0F7B6C]'
                                : m.clientApproval === 'Changes Requested'
                                ? 'border-[#C93B2B]/30 bg-[#FDF2F2] text-[#C93B2B]'
                                : 'border-[#D3D1CB] bg-white text-[#52504A]'
                            }`}
                          >
                            {m.clientApproval}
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
            TAB 4: RISKS DATABASE + 5x5 HEATMAP + 14-DAY STALE RULE
           ================================================================ */}
        {activeTab === 'risks' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* 5x5 Risk Heatmap: Likelihood vs Impact */}
              <div
                data-testid="pt-risk-heatmap"
                className="lg:col-span-5 rounded-[12px] border border-[#E9E9E7] bg-[#FAF9F6] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[14.5px] font-semibold text-[#37352F]">
                      Risk Heatmap · Likelihood vs Impact
                    </h4>
                    <p className="text-[12px] text-[#6E6D68]">
                      Open risks plotted by Impact (rows 5→1) × Likelihood (cols 1→5)
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="grid grid-cols-6 gap-1 text-[10.5px] font-mono text-[#6E6D68] text-center">
                    <div className="text-left pl-1 whitespace-nowrap">I \ L</div>
                    {[1, 2, 3, 4, 5].map((l) => (
                      <div key={l}>L{l}</div>
                    ))}
                  </div>
                  {[5, 4, 3, 2, 1].map((impact, rowIdx) => (
                    <div
                      key={impact}
                      className="grid grid-cols-6 gap-1 items-center"
                    >
                      <div className="font-mono text-[11px] font-semibold text-[#52504A] pl-1">
                        I{impact}
                      </div>
                      {[1, 2, 3, 4, 5].map((likelihood, colIdx) => {
                        const cellScore = likelihood * impact;
                        const count = telemetry.heatmapMatrix[rowIdx][colIdx];
                        const cellTone =
                          cellScore >= 16
                            ? 'bg-[#FCE8E6] border-[#F4C7C3] text-[#A50E0E]'
                            : cellScore >= 10
                            ? 'bg-[#FEF0E1] border-[#F6D5B0] text-[#B05100]'
                            : cellScore >= 5
                            ? 'bg-[#FEF7E0] border-[#F4E1A1] text-[#8A5A00]'
                            : 'bg-[#E8F5EE] border-[#CBE6D6] text-[#0F7B6C]';
                        return (
                          <div
                            key={`${impact}-${likelihood}`}
                            className={`h-9 rounded-[6px] border flex items-center justify-center font-mono text-[12px] tabular-nums ${cellTone} ${
                              count > 0 ? 'font-bold' : 'opacity-60'
                            }`}
                            title={`Impact ${impact} × Likelihood ${likelihood} = Score ${cellScore} (${count} open)`}
                          >
                            {count > 0 ? count : '·'}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>

                <p className="text-[11.5px] text-[#52504A] pt-1">
                  14-day review rule:{' '}
                  <span
                    className={`font-semibold ${
                      telemetry.staleRisksCount > 0
                        ? 'text-[#C93B2B]'
                        : 'text-[#0F7B6C]'
                    }`}
                  >
                    {telemetry.staleRisksCount} open risk
                    {telemetry.staleRisksCount === 1 ? '' : 's'} not reviewed in
                    &gt;14 days
                  </span>
                </p>
              </div>

              {/* Log Risk Form + Stale Filter */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[15px] font-semibold text-[#37352F]">
                      Risks Register &amp; 14-Day Review Radar
                    </h4>
                    <p className="text-[12.5px] text-[#6E6D68]">
                      Category, L×I score, severity, residual score, mitigation, contingency, trigger &amp; owner
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOnlyStaleRisks((v) => !v)}
                    className={`h-8 px-3 rounded-[7px] border text-[12px] font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                      onlyStaleRisks
                        ? 'bg-[#C93B2B] border-[#C93B2B] text-white'
                        : 'bg-white border-[#D3D1CB] text-[#52504A] hover:bg-[#FAF9F6]'
                    }`}
                  >
                    Stale &gt;14d ({telemetry.staleRisksCount})
                  </button>
                </div>

                <form
                  onSubmit={handleAddRisk}
                  className="rounded-[12px] border border-[#E9E9E7] bg-[#FAF9F6] p-3.5 space-y-2"
                >
                  <input
                    type="text"
                    value={newRiskTitle}
                    onChange={(e) => setNewRiskTitle(e.target.value)}
                    placeholder="Log new project risk..."
                    aria-label="New risk title"
                    className="w-full h-9 px-3 rounded-[8px] border border-[#D3D1CB] bg-white text-[12.5px] text-[#37352F]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={newRiskProjectId}
                        onChange={(e) => setNewRiskProjectId(e.target.value)}
                        aria-label="Risk project"
                        className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] bg-white text-[12px] text-[#37352F] max-w-[175px]"
                      >
                        {projects.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                      <select
                        value={newRiskCategory}
                        onChange={(e) =>
                          setNewRiskCategory(e.target.value as RiskCategory)
                        }
                        aria-label="Risk category"
                        className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] bg-white text-[12px] text-[#37352F]"
                      >
                        {RISK_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <select
                        value={newRiskLikelihood}
                        onChange={(e) =>
                          setNewRiskLikelihood(
                            Number(e.target.value) as 1 | 2 | 3 | 4 | 5
                          )
                        }
                        aria-label="Risk likelihood"
                        className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] bg-white text-[12px] text-[#37352F]"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            L{n}
                          </option>
                        ))}
                      </select>
                      <select
                        value={newRiskImpact}
                        onChange={(e) =>
                          setNewRiskImpact(
                            Number(e.target.value) as 1 | 2 | 3 | 4 | 5
                          )
                        }
                        aria-label="Risk impact"
                        className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] bg-white text-[12px] text-[#37352F]"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            I{n}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="h-9 px-3.5 rounded-[8px] bg-[#37352F] hover:bg-[#1F1E1B] text-white text-[12.5px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Log risk</span>
                    </button>
                  </div>
                </form>
                {riskError && (
                  <p className="text-[12px] text-[#C93B2B] font-medium">
                    {riskError}
                  </p>
                )}

                <div className="space-y-2.5">
                  {filteredRisks.map((r) => (
                    <div
                      key={r.id}
                      data-testid={`pt-risk-card-${r.id}`}
                      className="rounded-[12px] border border-[#E9E9E7] bg-white p-3.5 space-y-2"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-0.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px]">
                            <span className="font-semibold text-[#37352F]">
                              {r.title}
                            </span>
                            {r.isStale14d && (
                              <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#C93B2B]">
                                <AlertTriangle className="w-3.5 h-3.5" />
                                <span>Stale ({r.daysSinceReview}d unreviewed)</span>
                              </span>
                            )}
                          </div>
                          <p className="font-mono text-[11.5px] text-[#6E6D68] tabular-nums">
                            {r.projectName} · {r.category} · L{r.likelihood}×I{r.impact} ={' '}
                            <span className={`font-bold ${severityColor(r.severity)}`}>
                              {r.score} ({r.severity})
                            </span>{' '}
                            · Residual {r.residualScore} · Owner: {r.owner} · Status: {r.status}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {r.isStale14d && (
                            <button
                              type="button"
                              aria-label={`Mark risk ${r.title} reviewed`}
                              onClick={() => handleMarkRiskReviewed(r.id)}
                              className="h-7 px-2.5 rounded-[7px] bg-[#2383E2] hover:bg-[#1B6EC2] text-white text-[11.5px] font-semibold cursor-pointer whitespace-nowrap"
                            >
                              Mark reviewed
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleToggleRiskStatus(r.id)}
                            className="h-7 px-2.5 rounded-[7px] border border-[#D3D1CB] bg-white hover:bg-[#FAF9F6] text-[11.5px] font-semibold text-[#52504A] cursor-pointer whitespace-nowrap"
                          >
                            {r.status === 'Open' ? 'Mitigate' : 'Reopen'}
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-2 border-t border-[#F1F1EF] text-[12px] text-[#52504A]">
                        <p>
                          <span className="font-semibold text-[#37352F]">
                            Mitigation:
                          </span>{' '}
                          {r.mitigation}
                        </p>
                        <p>
                          <span className="font-semibold text-[#37352F]">
                            Contingency:
                          </span>{' '}
                          {r.contingency}
                        </p>
                        <p>
                          <span className="font-semibold text-[#37352F]">
                            Trigger:
                          </span>{' '}
                          {r.trigger}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 5: CLIENT & BILLING (CRs, INVOICES, CSAT, LESSONS LEARNED)
           ================================================================ */}
        {activeTab === 'billing' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Change Requests Database */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[15px] font-semibold text-[#37352F]">
                      Change Requests (Extra Scope &amp; Billing)
                    </h4>
                    <p className="text-[12.5px] text-[#6E6D68]">
                      Click any approval status to cycle Proposed → Approved → Billed
                    </p>
                  </div>
                  <span className="font-mono text-[12px] font-semibold text-[#0F7B6C] tabular-nums">
                    {formatInr(telemetry.approvedCrValue)} approved
                  </span>
                </div>

                <form
                  onSubmit={handleAddCr}
                  className="flex flex-wrap items-center gap-2"
                >
                  <input
                    type="text"
                    value={newCrTitle}
                    onChange={(e) => setNewCrTitle(e.target.value)}
                    placeholder="Extra scope change request..."
                    aria-label="New change request title"
                    className="h-9 px-3 rounded-[8px] border border-[#D3D1CB] text-[12.5px] text-[#37352F] flex-1 min-w-[150px]"
                  />
                  <select
                    value={newCrProjectId}
                    onChange={(e) => setNewCrProjectId(e.target.value)}
                    aria-label="Change request project"
                    className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] bg-white text-[12px] text-[#37352F] max-w-[140px]"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1000}
                    step={1000}
                    value={newCrCost}
                    onChange={(e) => setNewCrCost(e.target.value)}
                    aria-label="Change request cost in INR"
                    className="h-9 px-2 rounded-[8px] border border-[#D3D1CB] text-[12px] text-[#37352F] w-[90px] tabular-nums"
                  />
                  <button
                    type="submit"
                    className="h-9 px-3 rounded-[8px] bg-[#37352F] hover:bg-[#1F1E1B] text-white text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add CR</span>
                  </button>
                </form>
                {crError && (
                  <p className="text-[12px] text-[#C93B2B] font-medium">
                    {crError}
                  </p>
                )}

                <div className="rounded-[12px] border border-[#E9E9E7] divide-y divide-[#F1F1EF]">
                  {changeRequests.map((cr) => (
                    <div
                      key={cr.id}
                      data-testid={`pt-cr-row-${cr.id}`}
                      className="px-3.5 py-3 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <p className="text-[13px] font-semibold text-[#37352F]">
                          {cr.title}
                        </p>
                        <p className="text-[12px] text-[#52504A]">
                          {cr.extraScope}
                        </p>
                        <p className="font-mono text-[11.5px] text-[#6E6D68] tabular-nums">
                          {projectMap.get(cr.projectId)?.name} ·{' '}
                          <span className="font-semibold text-[#37352F]">
                            {formatInr(cr.cost)}
                          </span>{' '}
                          · {cr.requestedDate}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCycleCrStatus(cr.id)}
                        className={`h-7 px-2.5 rounded-[7px] border text-[11.5px] font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                          cr.status === 'Approved' || cr.status === 'Billed'
                            ? 'border-[#0F7B6C]/30 bg-[#EFF7F3] text-[#0F7B6C]'
                            : cr.status === 'Rejected'
                            ? 'border-[#C93B2B]/30 bg-[#FDF2F2] text-[#C93B2B]'
                            : 'border-[#D3D1CB] bg-white text-[#52504A]'
                        }`}
                      >
                        {cr.status}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Invoices & Payments Database */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[15px] font-semibold text-[#37352F]">
                      Invoices &amp; Payments
                    </h4>
                    <p className="text-[12.5px] text-[#6E6D68]">
                      Linked to each project — click status to toggle Paid / Pending / Overdue
                    </p>
                  </div>
                  <span className="font-mono text-[12px] text-[#52504A] tabular-nums">
                    Paid {formatInr(telemetry.paidInvoicesTotal)} · Pending{' '}
                    {formatInr(telemetry.pendingInvoicesTotal)}
                  </span>
                </div>

                <div className="rounded-[12px] border border-[#E9E9E7] divide-y divide-[#F1F1EF]">
                  {invoices.map((inv) => (
                    <div
                      key={inv.id}
                      data-testid={`pt-invoice-row-${inv.id}`}
                      className="px-3.5 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <p className="text-[13px] font-semibold text-[#37352F] truncate">
                          {inv.invoiceNumber} · {projectMap.get(inv.projectId)?.name}
                        </p>
                        <p className="font-mono text-[11.5px] text-[#6E6D68] tabular-nums">
                          {inv.client} · Due {inv.dueDate}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-[13px] font-bold text-[#37352F] tabular-nums">
                          {formatInr(inv.amount)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCycleInvoiceStatus(inv.id)}
                          className={`h-7 px-2.5 rounded-[7px] border text-[11.5px] font-semibold cursor-pointer whitespace-nowrap ${
                            inv.status === 'Paid'
                              ? 'border-[#0F7B6C]/30 bg-[#EFF7F3] text-[#0F7B6C]'
                              : inv.status === 'Overdue'
                              ? 'border-[#C93B2B]/30 bg-[#FDF2F2] text-[#C93B2B]'
                              : 'border-[#D3D1CB] bg-white text-[#52504A]'
                          }`}
                        >
                          {inv.status}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Client Satisfaction (CSAT) + Lessons Learned Retrospective Page Template */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-[#EFEFED]">
              {/* Client Satisfaction */}
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[15px] font-semibold text-[#37352F]">
                      Client Satisfaction (CSAT)
                    </h4>
                    <p className="text-[12.5px] text-[#6E6D68]">
                      End-of-project score &amp; qualitative client feedback
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[13px] font-bold text-[#37352F] tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-[#EAB308] text-[#EAB308]" />
                    <span>{telemetry.avgCsat} / 5.0</span>
                  </span>
                </div>

                <div className="space-y-2.5">
                  {projects
                    .filter((p) => p.csatScore !== undefined)
                    .map((p) => (
                      <div
                        key={p.id}
                        className="rounded-[10px] border border-[#E9E9E7] bg-[#FAF9F6] p-3 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-semibold text-[#37352F]">
                            {p.name} · {p.client}
                          </span>
                          <span className="font-mono text-[12px] font-bold text-[#0F7B6C] tabular-nums">
                            {p.csatScore?.toFixed(1)} / 5
                          </span>
                        </div>
                        <p className="text-[12.5px] text-[#52504A] leading-snug">
                          “{p.csatFeedback}”
                        </p>
                      </div>
                    ))}
                </div>
              </div>

              {/* Lessons Learned Retrospective Template */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[15px] font-semibold text-[#37352F]">
                      Lessons Learned · Retrospective Page Template
                    </h4>
                    <p className="text-[12.5px] text-[#6E6D68]">
                      Built-in Notion retro template per project — edit any block live
                    </p>
                  </div>
                  <select
                    value={retroProjectId}
                    onChange={(e) => setRetroProjectId(e.target.value)}
                    aria-label="Select project retrospective"
                    className="h-8 px-2.5 rounded-[7px] border border-[#D3D1CB] bg-white text-[12px] font-medium text-[#37352F]"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedRetroProject && (
                  <div className="rounded-[12px] border border-[#E9E9E7] bg-[#FAF9F6] p-4 space-y-3">
                    <p className="font-mono text-[11.5px] text-[#6E6D68]">
                      Retrospective Template · {selectedRetroProject.name} ·{' '}
                      {selectedRetroProject.phase} · Owner: {selectedRetroProject.owner}
                    </p>
                    <div className="space-y-2.5">
                      <label className="block space-y-1">
                        <span className="text-[12px] font-semibold text-[#0F7B6C]">
                          01. What went well
                        </span>
                        <textarea
                          rows={2}
                          value={selectedRetroProject.retrospective.wentWell}
                          onChange={(e) =>
                            handleUpdateRetroField(
                              selectedRetroProject.id,
                              'wentWell',
                              e.target.value
                            )
                          }
                          className="w-full rounded-[8px] border border-[#D3D1CB] bg-white px-3 py-2 text-[12.5px] text-[#37352F] leading-snug"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-[12px] font-semibold text-[#B86E00]">
                          02. Friction &amp; root cause
                        </span>
                        <textarea
                          rows={2}
                          value={selectedRetroProject.retrospective.friction}
                          onChange={(e) =>
                            handleUpdateRetroField(
                              selectedRetroProject.id,
                              'friction',
                              e.target.value
                            )
                          }
                          className="w-full rounded-[8px] border border-[#D3D1CB] bg-white px-3 py-2 text-[12.5px] text-[#37352F] leading-snug"
                        />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-[12px] font-semibold text-[#2383E2]">
                          03. Playbook change for next project
                        </span>
                        <textarea
                          rows={2}
                          value={selectedRetroProject.retrospective.nextTime}
                          onChange={(e) =>
                            handleUpdateRetroField(
                              selectedRetroProject.id,
                              'nextTime',
                              e.target.value
                            )
                          }
                          className="w-full rounded-[8px] border border-[#D3D1CB] bg-white px-3 py-2 text-[12.5px] text-[#37352F] leading-snug"
                        />
                      </label>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            TAB 6: TELEMETRY (BURN BARS >80%, MARGIN VS TARGET, UTILIZATION)
           ================================================================ */}
        {activeTab === 'telemetry' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Budget Burn Bars with 80% Warning Line */}
              <div className="lg:col-span-6 rounded-[12px] border border-[#E9E9E7] p-4 space-y-4">
                <div>
                  <h4 className="text-[15px] font-semibold text-[#37352F]">
                    Budget Burn Radar (80% Warning Threshold)
                  </h4>
                  <p className="text-[12.5px] text-[#6E6D68]">
                    Spent as % of ₹ budget — vertical marker flags any project crossing 80%
                  </p>
                </div>

                <div className="space-y-3.5">
                  {telemetry.enrichedProjects.map((p) => (
                    <div key={p.id} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[12.5px]">
                        <span className="font-semibold text-[#37352F] truncate">
                          {p.name}
                        </span>
                        <span
                          className={`font-mono text-[12px] font-semibold tabular-nums shrink-0 ${
                            p.burnWarning ? 'text-[#C93B2B]' : 'text-[#52504A]'
                          }`}
                        >
                          {p.burnPct}% ({formatInr(p.spent)} / {formatInr(p.budget)})
                        </span>
                      </div>
                      <div className="relative h-2.5 rounded-full bg-[#EFEFED] overflow-hidden">
                        <div
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 w-[1.5px] bg-[#37352F]/50 z-10"
                          style={{ left: '80%' }}
                        />
                        <div
                          className={`h-full rounded-full ${
                            p.burnWarning ? 'bg-[#C93B2B]' : 'bg-[#2383E2]'
                          }`}
                          style={{ width: `${Math.min(100, p.burnPct)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projected Margin vs Target Margin */}
              <div className="lg:col-span-6 rounded-[12px] border border-[#E9E9E7] p-4 space-y-4">
                <div>
                  <h4 className="text-[15px] font-semibold text-[#37352F]">
                    Projected Margin vs Target Margin %
                  </h4>
                  <p className="text-[12.5px] text-[#6E6D68]">
                    Compares actual remaining margin against each project’s target margin
                  </p>
                </div>

                <div className="divide-y divide-[#F1F1EF]">
                  {telemetry.enrichedProjects.map((p) => (
                    <div
                      key={p.id}
                      className="py-2.5 flex items-center justify-between gap-3 text-[12.5px]"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#37352F] truncate">
                          {p.name}
                        </p>
                        <p className="font-mono text-[11.5px] text-[#6E6D68] tabular-nums">
                          Target {p.targetMarginPct}% · Variance {formatInr(p.budgetVariance)}
                        </p>
                      </div>
                      <div className="text-right font-mono tabular-nums shrink-0">
                        <p className="font-bold text-[#37352F]">
                          {p.projectedMarginPct}% actual
                        </p>
                        <p
                          className={`text-[11.5px] font-semibold ${
                            p.marginDeltaPct >= 0
                              ? 'text-[#0F7B6C]'
                              : 'text-[#C93B2B]'
                          }`}
                        >
                          {p.marginDeltaPct >= 0
                            ? `+${p.marginDeltaPct}% ahead`
                            : `${p.marginDeltaPct}% behind`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Executive Telemetry Summary Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              <div className="rounded-[10px] border border-[#E9E9E7] bg-[#FAF9F6] p-3.5 space-y-1">
                <p className="text-[11.5px] text-[#6E6D68]">
                  Paid vs Pending Invoices
                </p>
                <p className="font-mono text-[16px] font-bold text-[#0F7B6C] tabular-nums">
                  {formatInr(telemetry.paidInvoicesTotal)} paid
                </p>
                <p className="font-mono text-[11.5px] text-[#6E6D68] tabular-nums">
                  {formatInr(telemetry.pendingInvoicesTotal)} pending / overdue
                </p>
              </div>
              <div className="rounded-[10px] border border-[#E9E9E7] bg-[#FAF9F6] p-3.5 space-y-1">
                <p className="text-[11.5px] text-[#6E6D68]">
                  Approved Change Requests
                </p>
                <p className="font-mono text-[16px] font-bold text-[#37352F] tabular-nums">
                  {formatInr(telemetry.approvedCrValue)}
                </p>
                <p className="text-[11.5px] text-[#6E6D68]">
                  Extra scope captured for client billing
                </p>
              </div>
              <div className="rounded-[10px] border border-[#E9E9E7] bg-[#FAF9F6] p-3.5 space-y-1">
                <p className="text-[11.5px] text-[#6E6D68]">
                  Average Client CSAT
                </p>
                <p className="font-mono text-[16px] font-bold text-[#37352F] tabular-nums">
                  {telemetry.avgCsat} / 5.0
                </p>
                <p className="text-[11.5px] text-[#6E6D68]">
                  Across {projects.filter((p) => p.csatScore !== undefined).length} rated engagements
                </p>
              </div>
              <div className="rounded-[10px] border border-[#E9E9E7] bg-[#FAF9F6] p-3.5 space-y-1">
                <p className="text-[11.5px] text-[#6E6D68]">
                  14-Day Risk Review Hygiene
                </p>
                <p
                  className={`font-mono text-[16px] font-bold tabular-nums ${
                    telemetry.staleRisksCount > 0
                      ? 'text-[#C93B2B]'
                      : 'text-[#0F7B6C]'
                  }`}
                >
                  {telemetry.staleRisksCount} stale alerts
                </p>
                <p className="text-[11.5px] text-[#6E6D68]">
                  Flags open risks unreviewed &gt;14 days
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
