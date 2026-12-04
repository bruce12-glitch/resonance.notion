import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CRM_REFERENCE_DATE,
  INITIAL_ACTIVITIES,
  INITIAL_COMPANIES,
  INITIAL_CONTACTS,
  INITIAL_CRM_TASKS,
  INITIAL_DEALS,
  INITIAL_MEETING_NOTES,
  INITIAL_REFERRALS,
  EMAIL_MESSAGE_TEMPLATES,
  computeClientHealth,
  computeCrmTelemetry,
  computeDaysSince,
  computeLeadScore,
  computeWeightedDealValue,
  isFollowUpOverdue,
} from './crmTemplateSpec';

test('CRM pure date, client health, and overdue follow-up formulas behave deterministically', () => {
  assert.equal(computeDaysSince('2026-12-02', CRM_REFERENCE_DATE), 0);
  assert.equal(computeDaysSince('2026-11-30', CRM_REFERENCE_DATE), 2);
  assert.equal(computeDaysSince('2026-11-12', CRM_REFERENCE_DATE), 20);
  assert.equal(computeDaysSince('2026-10-24', CRM_REFERENCE_DATE), 39);

  assert.equal(computeClientHealth(0), 'Active');
  assert.equal(computeClientHealth(14), 'Active');
  assert.equal(computeClientHealth(15), 'At risk');
  assert.equal(computeClientHealth(30), 'At risk');
  assert.equal(computeClientHealth(31), 'Dormant');

  assert.equal(isFollowUpOverdue('2026-12-01', CRM_REFERENCE_DATE), true);
  assert.equal(isFollowUpOverdue('2026-12-02', CRM_REFERENCE_DATE), false);
  assert.equal(isFollowUpOverdue('2026-12-08', CRM_REFERENCE_DATE), false);
});

test('CRM lead scoring ranks high-value active Referral leads above cold Instagram leads', () => {
  const hotReferral = computeLeadScore({
    dealValue: 9600,
    source: 'Referral',
    activityCount: 2,
    daysSinceLastContact: 2,
  });
  const coldInstagram = computeLeadScore({
    dealValue: 2500,
    source: 'Instagram',
    activityCount: 0,
    daysSinceLastContact: 39,
  });

  assert.equal(hotReferral.tier, 'Hot');
  assert.ok(hotReferral.score >= 85);
  assert.equal(coldInstagram.tier, 'Cool');
  assert.ok(hotReferral.score > coldInstagram.score + 50);
});

test('CRM weighted pipeline forecast and stage movement recalculate telemetry live', () => {
  // Proposal = 50% exactly
  assert.equal(computeWeightedDealValue({ value: 6400, stage: 'Proposal' }), 3200);
  assert.equal(computeWeightedDealValue({ value: 9600, stage: 'Negotiation' }), 7200);
  assert.equal(computeWeightedDealValue({ value: 7500, stage: 'Won' }), 7500);
  assert.equal(computeWeightedDealValue({ value: 3800, stage: 'Lost' }), 0);

  const base = computeCrmTelemetry(
    INITIAL_COMPANIES,
    INITIAL_CONTACTS,
    INITIAL_DEALS,
    INITIAL_ACTIVITIES,
    INITIAL_CRM_TASKS,
    INITIAL_REFERRALS,
    CRM_REFERENCE_DATE
  );

  // Open deals: 9600 (75% = 7200) + 6400 (50% = 3200) + 8200 (25% = 2050) + 4500 (15% = 675) = 28700 raw / 13125 weighted
  assert.equal(base.openDealsCount, 4);
  assert.equal(base.openPipelineValue, 28700);
  assert.equal(base.weightedForecastValue, 13125);
  assert.equal(base.wonDealsCount, 2);
  assert.equal(base.wonRevenueValue, 12700);
  assert.equal(base.lostDealsCount, 2);
  assert.equal(base.winRatePct, 50);
  assert.equal(base.tasksDueTodayCount, 2);
  assert.equal(base.overdueFollowUpsCount, 3);
  assert.equal(base.rewardsOwedCount, 1);

  // Move BuildLog ($6,400) from Proposal (50%) -> Won (100%)
  const movedDeals = INITIAL_DEALS.map((d) =>
    d.id === 'dl-buildlog-ux' ? { ...d, stage: 'Won' as const } : d
  );
  const afterWin = computeCrmTelemetry(
    INITIAL_COMPANIES,
    INITIAL_CONTACTS,
    movedDeals,
    INITIAL_ACTIVITIES,
    INITIAL_CRM_TASKS,
    INITIAL_REFERRALS,
    CRM_REFERENCE_DATE
  );

  assert.equal(afterWin.openDealsCount, 3);
  assert.equal(afterWin.openPipelineValue, 22300);
  assert.equal(afterWin.weightedForecastValue, 9925);
  assert.equal(afterWin.wonDealsCount, 3);
  assert.equal(afterWin.wonRevenueValue, 19100);
  assert.equal(afterWin.winRatePct, 60);
});

test('Logging a fresh activity restores a Dormant contact to Active health and boosts lead score', () => {
  const before = computeCrmTelemetry(
    INITIAL_COMPANIES,
    INITIAL_CONTACTS,
    INITIAL_DEALS,
    INITIAL_ACTIVITIES,
    INITIAL_CRM_TASKS,
    INITIAL_REFERRALS,
    CRM_REFERENCE_DATE
  );
  const marcusBefore = before.enrichedContacts.find((c) => c.id === 'ct-marcus')!;
  assert.equal(marcusBefore.health, 'Dormant');
  assert.equal(marcusBefore.daysSinceLastContact, 39);

  const after = computeCrmTelemetry(
    INITIAL_COMPANIES,
    INITIAL_CONTACTS,
    INITIAL_DEALS,
    [
      {
        id: 'act-new',
        type: 'Call',
        contactId: 'ct-marcus',
        summary: 'Re-opened ops portal conversation.',
        date: CRM_REFERENCE_DATE,
        owner: 'Inba',
      },
      ...INITIAL_ACTIVITIES,
    ],
    INITIAL_CRM_TASKS,
    INITIAL_REFERRALS,
    CRM_REFERENCE_DATE
  );
  const marcusAfter = after.enrichedContacts.find((c) => c.id === 'ct-marcus')!;
  assert.equal(marcusAfter.daysSinceLastContact, 0);
  assert.equal(marcusAfter.health, 'Active');
  assert.ok(marcusAfter.leadScore > marcusBefore.leadScore);

  // Verify email templates, meeting notes, channel tracking, and loss reasons exist
  assert.equal(EMAIL_MESSAGE_TEMPLATES.length, 4);
  assert.equal(INITIAL_MEETING_NOTES.length, 3);
  assert.equal(before.channelMetrics[0].source, 'Referral');
  assert.equal(before.lossReasons.length, 2);
});
