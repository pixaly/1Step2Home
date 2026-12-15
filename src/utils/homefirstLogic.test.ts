import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMoveInDepositPlan,
  evaluateHomeFirstTriage,
  formatHomeFirstTriageSummary,
  formatHopeDepositSummary,
} from './homefirstLogic';

test('evaluateHomeFirstTriage routes unsheltered youth in North County with DV safely', () => {
  const plan = evaluateHomeFirstTriage({
    householdType: 'youth',
    sleepSituation: 'unsheltered',
    subRegion: 'north-county',
    chronicHomeless: false,
    hasDisability: false,
    fleeingDv: true,
    hasRentCafeProfile: false,
  });

  assert.equal(plan.priorityTier, 'Urgent Crisis & Immediate Triage');
  assert.ok(plan.routes.some((r) => r.program.includes('Here4You') && r.contact.includes('385-2400')));
  assert.ok(plan.routes.some((r) => r.program.includes('Bill Wilson Center')));
  assert.ok(plan.routes.some((r) => r.program.includes('WeHOPE')));
  assert.ok(plan.routes.some((r) => r.program.includes('Confidential DV')));
  assert.ok(plan.rentCafeSyncReminder.includes('I do NOT have a registration code'));
});

test('evaluateHomeFirstTriage routes housed veteran with active RentCafe profile', () => {
  const plan = evaluateHomeFirstTriage({
    householdType: 'veteran',
    sleepSituation: 'temporary',
    subRegion: 'central-sj',
    chronicHomeless: true,
    hasDisability: true,
    fleeingDv: false,
    hasRentCafeProfile: true,
  });

  assert.equal(plan.priorityTier, 'Priority Coordinated Entry Pool');
  assert.ok(plan.routes.some((r) => r.program.includes('Veterans Services')));
  assert.ok(!plan.routes.some((r) => r.program.includes('Here4You')));
  assert.ok(plan.rentCafeSyncReminder.includes('Active SCCHA RentCafé profile confirmed'));
});

test('formatHomeFirstTriageSummary produces zero-PII brief with routing steps', () => {
  const input = {
    householdType: 'family' as const,
    sleepSituation: 'at-risk' as const,
    subRegion: 'south-county' as const,
    chronicHomeless: false,
    hasDisability: false,
    fleeingDv: false,
    hasRentCafeProfile: true,
  };
  const plan = evaluateHomeFirstTriage(input);
  const summary = formatHomeFirstTriageSummary(input, plan);

  assert.ok(summary.includes('No PII'));
  assert.ok(summary.includes('Family with Minor Children'));
  assert.ok(summary.includes('HomeFirst Family Living Center'));
  assert.ok(summary.includes('HomeFirst Coordinated Entry'));
});

test('calculateMoveInDepositPlan computes bridge amount and 1-month rent cap check', () => {
  const overCap = calculateMoveInDepositPlan({
    monthlyRent: '2400',
    requestedDeposit: '3200',
    firstMonthRent: '2400',
    moveInFees: '150',
    clientContribution: '500',
    subsidyContribution: '2000',
  });

  assert.equal(overCap.totalMoveInCashNeeded, 5750);
  assert.equal(overCap.totalCoveredByOthers, 2500);
  assert.equal(overCap.hopeBridgeNeeded, 3250);
  assert.equal(overCap.exceedsOneMonthCap, true);
  assert.equal(overCap.capExcessAmount, 800);

  const withinCap = calculateMoveInDepositPlan({
    monthlyRent: '2400',
    requestedDeposit: '2400',
    firstMonthRent: '0',
    moveInFees: '0',
    clientContribution: '400',
    subsidyContribution: '2200',
  });

  assert.equal(withinCap.exceedsOneMonthCap, false);
  assert.equal(withinCap.capExcessAmount, 0);
  assert.equal(withinCap.hopeBridgeNeeded, 0);
});

test('formatHopeDepositSummary outputs formatted financial summary without PII', () => {
  const input = {
    monthlyRent: '2200',
    requestedDeposit: '2200',
    firstMonthRent: '1100',
    moveInFees: '100',
    clientContribution: '300',
    subsidyContribution: '1100',
  };
  const plan = calculateMoveInDepositPlan(input);
  const summary = formatHopeDepositSummary(input, plan, 3, 5);

  assert.ok(summary.includes('No PII'));
  assert.ok(summary.includes('$2,000'));
  assert.ok(summary.includes('Within standard 1-month rent cap'));
  assert.ok(summary.includes('3 of 5 verified'));
});
