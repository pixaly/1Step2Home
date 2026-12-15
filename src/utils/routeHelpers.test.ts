import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateScamRisk,
  getSubStepsForStep,
  getVoiceSummaryForState,
} from './routeHelpers';

test('getSubStepsForStep returns matching sub-steps for each of the 5 steps', () => {
  for (let id = 1; id <= 5; id += 1) {
    const items = getSubStepsForStep(id);
    assert.equal(items.length, 2);
    assert.ok(items.every((item) => item.stepId === id));
  }
  assert.deepEqual(getSubStepsForStep(99), []);
});

test('evaluateScamRisk prioritizes danger over caution and safe defaults', () => {
  assert.equal(
    evaluateScamRisk({
      askedForMoney: false,
      askedForSsnOrPassword: false,
      unverifiedDomain: false,
    }).level,
    'safe'
  );

  assert.equal(
    evaluateScamRisk({
      askedForMoney: false,
      askedForSsnOrPassword: false,
      unverifiedDomain: true,
    }).level,
    'caution'
  );

  assert.equal(
    evaluateScamRisk({
      askedForMoney: true,
      askedForSsnOrPassword: false,
      unverifiedDomain: true,
    }).level,
    'danger'
  );

  assert.equal(
    evaluateScamRisk({
      askedForMoney: false,
      askedForSsnOrPassword: true,
      unverifiedDomain: false,
    }).level,
    'danger'
  );
});

test('getVoiceSummaryForState returns concise plain-text summaries for each page', () => {
  assert.ok(getVoiceSummaryForState('guide', 1, 0).includes('5-Step Housing Readiness Guide'));
  assert.ok(getVoiceSummaryForState('step-detail', 3, 1).includes('Step 3.2'));
  assert.ok(getVoiceSummaryForState('scam-shield', null, 0).includes('100 percent free'));
  assert.ok(getVoiceSummaryForState('simulator', null, 0).includes('RentCafé Portal Simulator'));
  assert.ok(getVoiceSummaryForState('advocate', null, 0).includes('Advocate Directory'));
  assert.ok(getVoiceSummaryForState('materials', null, 0).includes('20-Item Application Checklist'));
});
