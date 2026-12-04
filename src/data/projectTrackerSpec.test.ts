import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeProjectTrackerTelemetry,
  computeRiskScore,
  computeRiskSeverity,
  formatInr,
  INITIAL_CHANGE_REQUESTS,
  INITIAL_INVOICES,
  INITIAL_PROJECT_RISKS,
  INITIAL_PROJECT_TASKS,
  INITIAL_PROJECTS,
  isRiskReviewStale,
  isTaskOverdue,
  PROJECT_TRACKER_REFERENCE_DATE,
} from './projectTrackerSpec';

test('Project Tracker formats INR figures cleanly and computes risk severity + 14-day stale rule', () => {
  assert.equal(formatInr(650000), '₹6,50,000');
  assert.equal(formatInr(-24500), '-₹24,500');

  assert.equal(computeRiskScore(4, 5), 20);
  assert.equal(computeRiskSeverity(20), 'Critical');
  assert.equal(computeRiskSeverity(12), 'High');
  assert.equal(computeRiskSeverity(6), 'Medium');
  assert.equal(computeRiskSeverity(3), 'Low');

  // >14 days unreviewed on an Open risk flags stale; <=14 days or Closed does not
  assert.equal(
    isRiskReviewStale(
      { status: 'Open', lastReviewedDate: '2026-11-15' },
      PROJECT_TRACKER_REFERENCE_DATE
    ),
    true
  );
  assert.equal(
    isRiskReviewStale(
      { status: 'Open', lastReviewedDate: '2026-11-25' },
      PROJECT_TRACKER_REFERENCE_DATE
    ),
    false
  );
  assert.equal(
    isRiskReviewStale(
      { status: 'Closed', lastReviewedDate: '2026-10-01' },
      PROJECT_TRACKER_REFERENCE_DATE
    ),
    false
  );
});

test('Project Tracker KPIs, burn warnings (>80%), projected margin, and upcoming 7-day reviews calculate accurately', () => {
  const telemetry = computeProjectTrackerTelemetry(
    INITIAL_PROJECTS,
    INITIAL_PROJECT_TASKS,
    INITIAL_PROJECT_RISKS,
    INITIAL_CHANGE_REQUESTS,
    INITIAL_INVOICES
  );

  // Active + At risk projects = prj-01, prj-02, prj-03 -> 3
  assert.equal(telemetry.activeProjectsCount, 3);
  assert.equal(telemetry.totalBudget, 2050000);
  assert.equal(telemetry.totalSpent, 1322400);
  assert.equal(telemetry.openRisksCount, 5);
  assert.equal(telemetry.staleRisksCount, 3);
  assert.equal(telemetry.overdueTasksCount, 3);

  // Kanso Commerce Replatform has 84% burn (>80% warning) and 2 overdue tasks
  const kanso = telemetry.enrichedProjects.find((p) => p.id === 'prj-01')!;
  assert.equal(kanso.burnPct, 84);
  assert.equal(kanso.burnWarning, true);
  assert.equal(kanso.budgetLeft, 104000);
  assert.equal(kanso.projectedMarginPct, 16);
  assert.equal(kanso.marginDeltaPct, -19); // 16% vs 35% target
  assert.equal(kanso.tasksDone, 2);
  assert.equal(kanso.tasksTotal, 4);
  assert.equal(kanso.progressPct, 50);
  assert.equal(kanso.openRisksCount, 2);
  assert.equal(kanso.health, 'Critical');
  assert.equal(kanso.isReviewInNext7Days, true);

  // Upcoming reviews in next 7 days sorted by nearest review date
  assert.equal(telemetry.upcomingReviewsCount, 4);
  assert.equal(telemetry.upcomingReviewProjects[0].id, 'prj-01'); // Dec 4 (2d)
  assert.equal(telemetry.upcomingReviewProjects[1].id, 'prj-05'); // Dec 5 (3d)

  // Heatmap matrix total equals open risks count
  const matrixSum = telemetry.heatmapMatrix
    .flat()
    .reduce((sum, count) => sum + count, 0);
  assert.equal(matrixSum, telemetry.openRisksCount);
});

test('Completing overdue tasks and reviewing stale risks updates KPIs and project progress live', () => {
  const updatedTasks = INITIAL_PROJECT_TASKS.map((t) =>
    t.id === 'pt-01' ? { ...t, done: true } : t
  );
  const updatedRisks = INITIAL_PROJECT_RISKS.map((r) =>
    r.id === 'rsk-01'
      ? { ...r, lastReviewedDate: PROJECT_TRACKER_REFERENCE_DATE }
      : r
  );

  assert.equal(isTaskOverdue(updatedTasks[0]), false);

  const after = computeProjectTrackerTelemetry(
    INITIAL_PROJECTS,
    updatedTasks,
    updatedRisks,
    INITIAL_CHANGE_REQUESTS,
    INITIAL_INVOICES
  );

  assert.equal(after.overdueTasksCount, 2);
  assert.equal(after.staleRisksCount, 2);

  const kanso = after.enrichedProjects.find((p) => p.id === 'prj-01')!;
  assert.equal(kanso.tasksDone, 3);
  assert.equal(kanso.progressPct, 75);
});
