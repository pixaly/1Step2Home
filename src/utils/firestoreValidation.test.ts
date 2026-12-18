import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_PRIVACY_SETTINGS,
  MAX_COMPLETED_STEPS,
  MAX_HANDOFF_CHECKS,
  NOTE_BODY_MAX,
  NOTE_TITLE_MAX,
  createSafeNoteId,
  isValidFirestoreId,
  maskEmailAddress,
  mergeUserProgress,
  sanitizePrivacySettings,
  sanitizeUserProgress,
  validateWorkflowNoteDraft,
} from './firestoreValidation';
import { detectExtendedPii } from './navigatorLogic';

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

  const strictEmailBlocked = validateWorkflowNoteDraft(
    {
      title: 'Follow up',
      body: 'Email resident at jane.doe@example.com tomorrow',
      category: 'handoff',
    },
    true
  );
  assert.equal(strictEmailBlocked.ok, false);
});

test('sanitizePrivacySettings enforces allowlisted autoLockMinutes and boolean defaults', () => {
  assert.deepEqual(sanitizePrivacySettings(undefined), DEFAULT_PRIVACY_SETTINGS);
  assert.deepEqual(
    sanitizePrivacySettings({
      cloudSyncEnabled: false,
      sharedDeviceMode: true,
      strictPiiGuard: false,
      maskEmailInUi: true,
      autoLockMinutes: 5,
    }),
    {
      cloudSyncEnabled: false,
      sharedDeviceMode: true,
      strictPiiGuard: false,
      maskEmailInUi: true,
      autoLockMinutes: 5,
    }
  );
  // Invalid autoLockMinutes falls back to default (15)
  const sanitizedInvalid = sanitizePrivacySettings({
    autoLockMinutes: 99 as never,
  });
  assert.equal(sanitizedInvalid.autoLockMinutes, 15);
});

test('maskEmailAddress obscures local part while preserving domain', () => {
  assert.equal(maskEmailAddress('applicant@example.com'), 'ap***@example.com');
  assert.equal(maskEmailAddress('a@example.org'), 'a***@example.org');
  assert.equal(maskEmailAddress(''), '');
});

test('detectExtendedPii blocks personal contact/HMIS data in strict mode while allowing official hotlines', () => {
  assert.equal(detectExtendedPii('Call WeHOPE at 650-330-8000 or ce@homefirstservices.org', true).hasPii, false);
  assert.equal(detectExtendedPii('Call SCCHA TDD (408) 993-3041 or email fairhousing@scchousingauthority.org', true).hasPii, false);
  assert.equal(detectExtendedPii('My phone is 408-555-0199', true).hasPii, true);
  assert.equal(detectExtendedPii('Call me at (408) 555-0199', true).hasPii, true);
  assert.equal(detectExtendedPii('Reach me at +1 408-555-0199', true).hasPii, true);
  assert.equal(detectExtendedPii('HMIS ID: 98421', true).hasPii, true);
  assert.equal(detectExtendedPii('1234 Oak Street Apt 4', true).hasPii, true);
  assert.equal(detectExtendedPii('My phone is 408-555-0199', false).hasPii, false);
});
