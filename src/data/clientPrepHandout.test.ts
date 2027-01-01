import test from 'node:test';
import assert from 'node:assert/strict';
import { CLIENT_PREP_HANDOUT, validateHandoutZeroPii } from './clientPrepHandout';

test('CLIENT_PREP_HANDOUT passes strict Zero-PII validation with zero blank field prompts', () => {
  const result = validateHandoutZeroPii(CLIENT_PREP_HANDOUT);
  assert.equal(result.isValid, true, result.violations.join('; '));
  assert.deepEqual(result.violations, []);
});

test('validateHandoutZeroPii flags accidental blank spaces or PII field labels', () => {
  const badHandout = {
    ...CLIENT_PREP_HANDOUT,
    footerNote: 'Client Name: ________  DOB: ________'
  };
  const result = validateHandoutZeroPii(badHandout);
  assert.equal(result.isValid, false);
  assert.ok(result.violations.length >= 2);
});

test('CLIENT_PREP_HANDOUT covers all five required client guidance points', () => {
  const text = JSON.stringify(CLIENT_PREP_HANDOUT).toLowerCase();

  // 1. Prioritization, not test/judgment, Santa Clara County matching
  assert.equal(text.includes('prioritization'), true);
  assert.equal(text.includes('not a test'), true);
  assert.equal(text.includes('santa clara county'), true);

  // 2. Substance use / Housing First reassurance
  assert.equal(text.includes('substance use'), true);
  assert.equal(text.includes('housing first'), true);
  assert.equal(text.includes('will not disqualify'), true);

  // 3. Honest answers & domestic violence guidance
  assert.equal(text.includes('honest'), true);
  assert.equal(text.includes('domestic violence'), true);

  // 4. Chronic homelessness != medical diagnosis; two separate parts
  assert.equal(text.includes('not a medical diagnosis'), true);
  assert.equal(text.includes('two separate'), true);
  assert.equal(text.includes('qualifying disability'), true);

  // 5. Zero-PII reminder & official agency systems
  assert.equal(text.includes('no blank spaces'), true);
  assert.equal(text.includes('official'), true);
  assert.equal(text.includes('clarity hmis'), true);
});
