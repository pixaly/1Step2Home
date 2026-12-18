import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HOMEFIRST_SITE_OPTIONS,
  INITIAL_APPEAL_FORM_DATA,
  buildHomeFirstAppealLetter,
  formatAppealDate,
  getRequiredFieldCompletion,
} from './appealLetter';

test('formatAppealDate formats ISO YYYY-MM-DD dates in US long format and falls back cleanly', () => {
  assert.equal(formatAppealDate('2026-03-15'), 'March 15, 2026');
  assert.equal(formatAppealDate(''), '[Date]');
  assert.equal(formatAppealDate('invalid'), '[Date]');
});

test('HOMEFIRST_SITE_OPTIONS includes verified San Jose and Sunnyvale sites', () => {
  const sjSites = HOMEFIRST_SITE_OPTIONS.filter((opt) => opt.group === 'San Jose');
  const sunnyvaleSites = HOMEFIRST_SITE_OPTIONS.filter((opt) => opt.group === 'Sunnyvale');
  assert.ok(sjSites.length >= 5);
  assert.ok(sunnyvaleSites.length >= 2);
});

test('buildHomeFirstAppealLetter renders San Jose BRC recipient and placeholders by default', () => {
  const fixedDate = new Date(2026, 11, 15);
  const letter = buildHomeFirstAppealLetter(INITIAL_APPEAL_FORM_DATA, fixedDate);

  assert.ok(letter.startsWith('December 15, 2026'));
  assert.ok(letter.includes('Boccardo Reception Center (BRC)'));
  assert.ok(letter.includes('2011 Little Orchard Street, San Jose, CA 95125'));
  assert.ok(letter.includes('info@homefirstservices.org'));
  assert.ok(letter.includes('[Your Full Name]'));
  assert.ok(letter.includes('Subject: Formal Written Request for Hearing / Appeal'));
  assert.ok(!letter.includes('Client / Case ID:'));
});

test('buildHomeFirstAppealLetter renders Sunnyvale site recipient, client ID, and multi-line bulleted reasons', () => {
  const fixedDate = new Date(2026, 11, 15);
  const letter = buildHomeFirstAppealLetter(
    {
      program: 'sunnyvale-hamlin',
      fullName: 'Jane Doe',
      clientId: 'ID-12345',
      address: 'Sunnyvale Shelter, Bed #4, Sunnyvale, CA 94089',
      phone: '(408) 555-0199',
      email: 'jane@example.com',
      noticeType: 'informal grievance outcome',
      noticeDate: '2026-12-01',
      summary: 'my shelter stay was scheduled for exit.',
      reasons: 'Updated documentation submitted\n\nFacts were overlooked',
      attachments: 'Case note dated Nov 28, 2026',
      accommodations: 'Spanish interpreter',
      representative: 'Law Foundation of Silicon Valley advocate',
    },
    fixedDate
  );

  assert.ok(letter.includes('Sunnyvale Shelter (Hamlin Court)'));
  assert.ok(letter.includes('999 Hamlin Court, Sunnyvale, CA 94089'));
  assert.ok(letter.includes('Client / Case ID: ID-12345'));
  assert.ok(letter.includes('informal grievance outcome dated December 1, 2026'));
  assert.ok(letter.includes('• Updated documentation submitted\n• Facts were overlooked'));
  assert.ok(letter.includes('• Attached Documents: Case note dated Nov 28, 2026'));
  assert.ok(letter.includes('• Language / Accessibility Needs: Spanish interpreter'));
  assert.ok(
    letter.includes('• Authorized Representative: Law Foundation of Silicon Valley advocate')
  );
  assert.ok(letter.endsWith('______________________________\nJane Doe'));
});

test('getRequiredFieldCompletion counts completed required fields accurately', () => {
  const empty = getRequiredFieldCompletion(INITIAL_APPEAL_FORM_DATA);
  assert.equal(empty.completed, 0);
  assert.equal(empty.total, 6);
  assert.equal(empty.missingLabels.length, 6);

  const partial = getRequiredFieldCompletion({
    ...INITIAL_APPEAL_FORM_DATA,
    fullName: 'Jane Doe',
    address: '123 Main St',
    phone: '408-555-0199',
  });
  assert.equal(partial.completed, 3);
  assert.equal(partial.total, 6);
  assert.deepEqual(partial.missingLabels, [
    'Date of Notice',
    'Decision Summary',
    'Reasons for Request',
  ]);
});

test('buildHomeFirstAppealLetter strips duplicate leading bullet markers on reason lines', () => {
  const letter = buildHomeFirstAppealLetter(
    {
      ...INITIAL_APPEAL_FORM_DATA,
      reasons: '- First reason\n• Second reason\n* Third reason',
    },
    new Date(2026, 11, 15)
  );
  assert.ok(letter.includes('• First reason\n• Second reason\n• Third reason'));
});
