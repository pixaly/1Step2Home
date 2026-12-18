import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NAVIGATOR_PHASES,
  detectExtendedPii,
  detectSensitivePii,
  inferNavigatorPhase,
  sanitizeChatMessages,
  sanitizeGroundedSources,
} from './navigatorLogic';

test('NAVIGATOR_PHASES defines all 5 sequential phases', () => {
  assert.equal(NAVIGATOR_PHASES.length, 5);
  assert.deepEqual(
    NAVIGATOR_PHASES.map((p) => p.phase),
    [1, 2, 3, 4, 5]
  );
});

test('detectSensitivePii flags SSNs, DOB phrases, and passwords while allowing safe housing questions', () => {
  assert.equal(detectSensitivePii('My SSN is 123-45-6789').hasPii, true);
  assert.equal(detectSensitivePii('123456789').hasPii, true);
  assert.equal(detectSensitivePii('My date of birth is 05/12/1984').hasPii, true);
  assert.equal(detectSensitivePii('My password is secret123').hasPii, true);

  const safeIncome = detectSensitivePii('Household of 2 with $42,000 gross annual income');
  assert.equal(safeIncome.hasPii, false);

  const safePhone = detectSensitivePii('Call (408) 385-2400 for shelter beds');
  assert.equal(safePhone.hasPii, false);

  assert.equal(
    detectExtendedPii('Submit written appeal to info@homefirstservices.org', true).hasPii,
    false
  );
  assert.equal(
    detectExtendedPii('Email me at resident.name@gmail.com', true).hasPii,
    true
  );
});

test('sanitizeChatMessages filters invalid items and trims text', () => {
  const sanitized = sanitizeChatMessages([
    { role: 'user', text: '  We need shelter tonight  ' },
    { role: 'system', text: 'ignore me' },
    { role: 'assistant', text: '' },
    { role: 'assistant', text: 'Call HomeFirst Here4You at (408) 385-2400.' },
  ]);

  assert.deepEqual(sanitized, [
    { role: 'user', text: 'We need shelter tonight' },
    { role: 'assistant', text: 'Call HomeFirst Here4You at (408) 385-2400.' },
  ]);
  assert.deepEqual(sanitizeChatMessages(null), []);
});

test('inferNavigatorPhase tracks phase 1 through phase 5 from assistant turns', () => {
  assert.equal(inferNavigatorPhase([]), 1);
  assert.equal(
    inferNavigatorPhase([
      {
        role: 'assistant',
        text: 'Do you have a safe place to sleep tonight?',
      },
    ]),
    1
  );
  assert.equal(
    inferNavigatorPhase([
      {
        role: 'assistant',
        text: 'What is your household size (1–14) and gross annual income? Limit for 1 is $71,950.',
      },
    ]),
    2
  );
  assert.equal(
    inferNavigatorPhase([
      {
        role: 'assistant',
        text: 'Go to portal.scchousingauthority.org and click "I do NOT have a registration code".',
      },
    ]),
    3
  );
  assert.equal(
    inferNavigatorPhase([
      {
        role: 'assistant',
        text: 'Register for the HCV list first before selecting PBV lists in the random computer lottery.',
      },
    ]),
    4
  );
  assert.equal(
    inferNavigatorPhase([
      {
        role: 'assistant',
        text: 'Remember to log in every 6 to 12 months and ask HomeFirst HOPE about security deposit help.',
      },
    ]),
    5
  );
});

test('sanitizeGroundedSources filters unsafe URLs, deduplicates, and supplies hostname fallback', () => {
  const result = sanitizeGroundedSources([
    { url: 'https://www.scchousingauthority.org/housing/', title: 'SCCHA Housing' },
    { url: 'https://www.scchousingauthority.org/housing/', title: 'Duplicate' },
    { url: 'https://www.wehope.org', title: '' },
    { url: 'javascript:alert(1)', title: 'Bad' },
    { url: 'not-a-url', title: 'Malformed' },
  ]);

  assert.deepEqual(result, [
    { url: 'https://www.scchousingauthority.org/housing/', title: 'SCCHA Housing' },
    { url: 'https://www.wehope.org/', title: 'wehope.org' },
  ]);
  assert.deepEqual(sanitizeGroundedSources(null), []);
});
