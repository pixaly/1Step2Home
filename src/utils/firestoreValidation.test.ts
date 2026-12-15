import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MAX_COMPLETED_STEPS,
  MAX_HANDOFF_CHECKS,
  NOTE_BODY_MAX,
  NOTE_TITLE_MAX,
  createSafeNoteId,
  isValidFirestoreId,
  mergeUserProgress,
  sanitizeUserProgress,
  validateWorkflowNoteDraft,
} from './firestoreValidation';

test('isValidFirestoreId enforces blueprint regex and length limits', () => {
  assert.equal(isValidFirestoreId('user_123-ABC'), true);
  assert.equal(isValidFirestoreId(''), false);
  assert.equal(isValidFirestoreId('bad$id!'), false);
  assert.equal(isValidFirestoreId('a'.repeat(129)), false);
  assert.equal(isValidFirestoreId(createSafeNoteId()), true);
});

test('sanitizeUserProgress deduplicates, sorts, and enforces array bounds', () => {
  const sanitized = sanitizeUserProgress({
    completedSteps: [3, 1, 3, -5, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    handoffChecks: Array.from({ length: 40 }, (_, i) => `chk_${i}`),
  });

  assert.equal(sanitized.completedSteps.length, MAX_COMPLETED_STEPS);
  assert.deepEqual(sanitized.completedSteps, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.equal(sanitized.handoffChecks.length, MAX_HANDOFF_CHECKS);
});

test('mergeUserProgress combines local and remote checkmarks without duplicates', () => {
  const merged = mergeUserProgress(
    {
      completedSteps: [1, 2],
      checkedPrepItems: [0],
      checkedOrderItems: [1],
      handoffChecks: ['a'],
      homefirstChecks: [],
    },
    {
      completedSteps: [2, 3],
      checkedPrepItems: [0, 4],
      checkedOrderItems: [2],
      handoffChecks: ['a', 'b'],
      homefirstChecks: ['hf_1'],
    }
  );

  assert.deepEqual(merged.completedSteps, [1, 2, 3]);
  assert.deepEqual(merged.checkedPrepItems, [0, 4]);
  assert.deepEqual(merged.checkedOrderItems, [1, 2]);
  assert.deepEqual(merged.handoffChecks, ['a', 'b']);
  assert.deepEqual(merged.homefirstChecks, ['hf_1']);
});

test('validateWorkflowNoteDraft enforces lengths and blocks PII', () => {
  const ok = validateWorkflowNoteDraft({
    title: '  RentCafe 6-Month Renewal  ',
    body: 'Log in before October to keep interest lists active.',
    category: 'renewal',
  });
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.value.title, 'RentCafe 6-Month Renewal');
  }

  const tooLongTitle = validateWorkflowNoteDraft({
    title: 'x'.repeat(NOTE_TITLE_MAX + 1),
    body: 'Valid body',
    category: 'general',
  });
  assert.equal(tooLongTitle.ok, false);

  const tooLongBody = validateWorkflowNoteDraft({
    title: 'Valid title',
    body: 'y'.repeat(NOTE_BODY_MAX + 1),
    category: 'general',
  });
  assert.equal(tooLongBody.ok, false);

  const ssnBlocked = validateWorkflowNoteDraft({
    title: 'Client info',
    body: 'SSN 123-45-6789 for intake',
    category: 'handoff',
  });
  assert.equal(ssnBlocked.ok, false);
});
