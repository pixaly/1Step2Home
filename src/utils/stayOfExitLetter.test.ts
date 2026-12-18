import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_STAY_OF_EXIT_FORM_DATA,
  buildHomeFirstStayOfExitLetter,
  getStayRequiredFieldCompletion,
} from './stayOfExitLetter';

test('buildHomeFirstStayOfExitLetter renders San Jose BRC recipient and placeholders by default', () => {
  const fixedDate = new Date(2026, 11, 15);
  const letter = buildHomeFirstStayOfExitLetter(INITIAL_STAY_OF_EXIT_FORM_DATA, fixedDate);

  assert.ok(letter.startsWith('December 15, 2026'));
  assert.ok(
    letter.includes('HomeFirst – Program Manager & Appeals and Grievance Coordinator')
  );
  assert.ok(letter.includes('Boccardo Reception Center (BRC)'));
  assert.ok(letter.includes('2011 Little Orchard Street, San Jose, CA 95125'));
  assert.ok(
    letter.includes(
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)'
    )
  );
  assert.ok(letter.includes('[Your Full Name]'));
  assert.ok(letter.includes('[Current Shelter Site / Room or Bed Number / Program Name]'));
  assert.ok(
    letter.includes(
      'Subject: URGENT: Request for Immediate Stay of Program Exit Pending Formal Appeal'
    )
  );
  assert.ok(letter.includes('4. Confirmation Requested'));
  assert.ok(!letter.includes('Client / Case ID:'));
});

test('buildHomeFirstStayOfExitLetter renders Sunnyvale recipient, client ID, formatted dates, and core reason', () => {
  const fixedDate = new Date(2026, 11, 15);
  const letter = buildHomeFirstStayOfExitLetter(
    {
      program: 'sunnyvale-hamlin',
      fullName: 'Jane Doe',
      clientId: 'ID-12345',
      address: 'Sunnyvale Shelter, Bed #12, Sunnyvale, CA 94089',
      phone: '(408) 555-0199',
      email: 'client@example.com',
      noticeDate: '2026-12-10',
      exitDate: '2026-12-20',
      appealDate: '2026-12-12',
      stayBasis: 'I did not receive prior written warning and am requesting a reasonable accommodation',
    },
    fixedDate
  );

  assert.ok(letter.includes('Sunnyvale Shelter (Hamlin Court)'));
  assert.ok(letter.includes('999 Hamlin Court, Sunnyvale, CA 94089'));
  assert.ok(letter.includes('Client / Case ID: ID-12345'));
  assert.ok(letter.includes('• Date of Exit Notice: December 10, 2026'));
  assert.ok(letter.includes('• Scheduled Exit Date: December 20, 2026'));
  assert.ok(letter.includes('• Date Appeal / Hearing Request Submitted: December 12, 2026'));
  assert.ok(
    letter.includes(
      'I have formally appealed the exit decision because I did not receive prior written warning and am requesting a reasonable accommodation.'
    )
  );
  assert.ok(
    letter.includes('prior to my scheduled exit date of December 20, 2026—that my exit is placed on hold')
  );
  assert.ok(letter.endsWith('______________________________\nJane Doe'));
});

test('getStayRequiredFieldCompletion counts completed required fields accurately', () => {
  const empty = getStayRequiredFieldCompletion(INITIAL_STAY_OF_EXIT_FORM_DATA);
  assert.equal(empty.completed, 0);
  assert.equal(empty.total, 7);
  assert.equal(empty.missingLabels.length, 7);

  const partial = getStayRequiredFieldCompletion({
    ...INITIAL_STAY_OF_EXIT_FORM_DATA,
    fullName: 'Jane Doe',
    address: 'Boccardo Reception Center, Bed #12',
    phone: '(408) 555-0199',
    noticeDate: '2026-12-10',
  });
  assert.equal(partial.completed, 4);
  assert.equal(partial.total, 7);
  assert.deepEqual(partial.missingLabels, [
    'Scheduled Exit Date',
    'Appeal Submission Date',
    'Core Reason for Stay',
  ]);
});

test('buildHomeFirstStayOfExitLetter avoids double periods when stayBasis ends with a period', () => {
  const letter = buildHomeFirstStayOfExitLetter(
    {
      ...INITIAL_STAY_OF_EXIT_FORM_DATA,
      stayBasis: 'I submitted updated medical accommodation documents.',
    },
    new Date(2026, 11, 15)
  );
  assert.ok(
    letter.includes(
      'I have formally appealed the exit decision because I submitted updated medical accommodation documents. Exiting me'
    )
  );
  assert.ok(!letter.includes('documents..'));
});
