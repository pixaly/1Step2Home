import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ELIGIBILITY_CRITERIA,
  MASTER_STAFF_CODES,
  calculateReadinessProgress,
  computeUnlockedVouchers,
  evaluateScchaEligibility,
  formatBlueprintSummary,
  formatScchaHandoffSummary,
  formatSimulatorPracticeSummary,
  getNextSimulatorIndex,
  resolveStaffPasscodePartner,
  validateStaffPasscode,
} from './housingLogic';

test('validateStaffPasscode and resolveStaffPasscodePartner accept only master codes WEHOPE2026 and HOMEFIRST2026', () => {
  assert.equal(MASTER_STAFF_CODES.wehope, 'WEHOPE2026');
  assert.equal(MASTER_STAFF_CODES.homefirst, 'HOMEFIRST2026');
  assert.equal(validateStaffPasscode('WEHOPE2026'), true);
  assert.equal(validateStaffPasscode('  wehope2026  '), true);
  assert.equal(validateStaffPasscode('HOMEFIRST2026'), true);
  assert.equal(resolveStaffPasscodePartner('wehope2026'), 'wehope');
  assert.equal(resolveStaffPasscodePartner(' homefirst2026 '), 'homefirst');
  assert.equal(resolveStaffPasscodePartner('ADMIN'), null);
  assert.equal(resolveStaffPasscodePartner('OVERRIDE'), null);
  assert.equal(resolveStaffPasscodePartner('WRONG'), null);
  assert.equal(validateStaffPasscode('WRONG'), false);
  assert.equal(validateStaffPasscode(''), false);
});

test('calculateReadinessProgress deduplicates valid step IDs and calculates percentage', () => {
  assert.deepEqual(calculateReadinessProgress([], 5), { count: 0, total: 5, percent: 0 });
  assert.deepEqual(calculateReadinessProgress([1, 2, 2, 99], 5), {
    count: 2,
    total: 5,
    percent: 40,
  });
  assert.deepEqual(calculateReadinessProgress([1, 2, 3, 4, 5], 5), {
    count: 5,
    total: 5,
    percent: 100,
  });
});

test('computeUnlockedVouchers returns baseline plus conditional pathways', () => {
  const baselineOnly = computeUnlockedVouchers({
    localCounty: false,
    disability: false,
    veteran: false,
    fosterYouth: false,
    chronicHomeless: false,
  });
  assert.equal(baselineOnly.length, 2);
  assert.equal(baselineOnly[0].code, 'HCV (Section 8)');
  assert.equal(baselineOnly[1].code, 'PBV (Project-Based Vouchers)');

  const defaultResult = computeUnlockedVouchers(DEFAULT_ELIGIBILITY_CRITERIA);
  assert.equal(defaultResult.length, 3);
  assert.ok(defaultResult.some((v) => v.code.includes('Local Preference')));

  const allUnlocked = computeUnlockedVouchers({
    localCounty: true,
    disability: true,
    veteran: true,
    fosterYouth: true,
    chronicHomeless: true,
  });
  assert.equal(allUnlocked.length, 7);
  assert.ok(allUnlocked.some((v) => v.code.includes('HUD-VASH')));
  assert.ok(allUnlocked.some((v) => v.code.includes('Mainstream')));
  assert.ok(allUnlocked.some((v) => v.code.includes('FUP / FYI')));
});

test('formatBlueprintSummary omits PII and lists all unlocked vouchers', () => {
  const vouchers = computeUnlockedVouchers(DEFAULT_ELIGIBILITY_CRITERIA);
  const summary = formatBlueprintSummary(vouchers);
  assert.ok(summary.includes('No PII'));
  assert.ok(summary.includes('Unlocked Options (3):'));
  assert.ok(summary.includes('PBV (Project-Based Vouchers)'));
});

test('getNextSimulatorIndex steps safely forward (wrapping) and backward (clamped)', () => {
  assert.equal(getNextSimulatorIndex(0, 4, 'prev'), 0);
  assert.equal(getNextSimulatorIndex(2, 4, 'prev'), 1);
  assert.equal(getNextSimulatorIndex(2, 4, 'next'), 3);
  assert.equal(getNextSimulatorIndex(3, 4, 'next'), 0);
});

test('formatSimulatorPracticeSummary reflects selected and empty voucher lists', () => {
  assert.equal(
    formatSimulatorPracticeSummary([]),
    'No interest lists selected — select all eligible options below'
  );
  assert.equal(
    formatSimulatorPracticeSummary(['HCV', 'PBV']),
    'Checked: HCV + PBV'
  );
});

test('evaluateScchaEligibility checks household income limit (1–14) and baseline criteria', () => {
  const eligible = evaluateScchaEligibility({
    householdSize: 1,
    annualIncome: '71950',
    isOver18: true,
    hasLegalDocs: true,
    livedOrWorkedSCC: true,
    housingBarrier: 'none',
  });
  assert.equal(eligible.maxLimit, 71950);
  assert.equal(eligible.isIncomeEligible, true);
  assert.equal(eligible.isBasicallyEligible, true);

  const overIncome = evaluateScchaEligibility({
    householdSize: 4,
    annualIncome: '105000',
    isOver18: true,
    hasLegalDocs: true,
    livedOrWorkedSCC: false,
    housingBarrier: 'homeless',
  });
  assert.equal(overIncome.maxLimit, 102750);
  assert.equal(overIncome.isIncomeEligible, false);
  assert.equal(overIncome.isBasicallyEligible, false);

  const largeHousehold = evaluateScchaEligibility({
    householdSize: 14,
    annualIncome: '180000',
    isOver18: true,
    hasLegalDocs: false,
    livedOrWorkedSCC: true,
    housingBarrier: 'youth',
  });
  assert.equal(largeHousehold.maxLimit, 184950);
  assert.equal(largeHousehold.isIncomeEligible, true);
  assert.equal(largeHousehold.isBasicallyEligible, false);
});

test('formatScchaHandoffSummary generates zero-PII summary with referral flag', () => {
  const input = {
    householdSize: 2,
    annualIncome: '45000',
    isOver18: true,
    hasLegalDocs: true,
    livedOrWorkedSCC: true,
    housingBarrier: 'homeless' as const,
  };
  const result = evaluateScchaEligibility(input);
  const summary = formatScchaHandoffSummary(input, result);
  assert.ok(summary.includes('No PII'));
  assert.ok(summary.includes('2 people'));
  assert.ok(summary.includes('$45,000'));
  assert.ok(summary.includes('$82,200'));
  assert.ok(summary.includes('Within Limit'));
  assert.ok(summary.includes('HOMELESS'));
});
