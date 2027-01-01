import test from 'node:test';
import assert from 'node:assert/strict';
import { buildProgressNote, formatCountdown, sanitizeText } from './sanitize';
import {
  COC_MYTH_ITEMS,
  COC_ROADMAP_DATA,
  COC_TRACK_LABELS,
  COC_TRACK_OPTIONS
} from '../data/cocData';

test('sanitizeText redacts SSNs, 9-digit/HMIS IDs, phone numbers, emails, and DOBs without false positives', () => {
  assert.equal(sanitizeText('SSN 123-45-6789'), 'SSN [REDACTED-SSN]');
  assert.equal(sanitizeText('SSN 123 45 6789'), 'SSN [REDACTED-SSN]');
  assert.equal(sanitizeText('ID 123456789'), 'ID [REDACTED-ID]');
  assert.equal(sanitizeText('HMIS #123456'), '[REDACTED-ID]');
  assert.equal(sanitizeText('Clarity ID: AB1234'), '[REDACTED-ID]');
  assert.equal(sanitizeText('Client ID 98765'), '[REDACTED-ID]');
  assert.equal(sanitizeText('Call (408) 555-1234'), 'Call [REDACTED-PHONE]');
  assert.equal(sanitizeText('Email client@example.org'), 'Email [REDACTED-EMAIL]');
  assert.equal(sanitizeText('DOB 04/12/1988 and 1-5-2001'), 'DOB [REDACTED-DOB] and [REDACTED-DOB]');
  assert.equal(
    sanitizeText('Updated Clarity HMIS profile; awaiting client verification form'),
    'Updated Clarity HMIS profile; awaiting client verification form'
  );
});

test('formatCountdown formats mm:ss with zero-padded seconds', () => {
  assert.equal(formatCountdown(900), '15:00');
  assert.equal(formatCountdown(65), '1:05');
  assert.equal(formatCountdown(0), '0:00');
});

test('buildProgressNote truncates pending items by default, counts hidden items, and expands when toggled', () => {
  const pending = ['[ ] Item 1', '[ ] Item 2', '[ ] Item 3', '[ ] Item 4', '[ ] Item 5', '[ ] Item 6'];
  const truncated = buildProgressNote({
    dateStr: '2026-12-31',
    trackLabel: COC_TRACK_LABELS.general,
    totalItems: 7,
    doneItems: ['[x] Done 1'],
    pendingItems: pending,
    barrierNote: 'Awaiting landlord packet',
    includeAllPending: false
  });

  assert.equal(truncated.isTruncated, true);
  assert.equal(truncated.shownPending, 4);
  assert.equal(truncated.hiddenPending, 2);
  assert.equal(truncated.noteText.includes('[ ] Item 4'), true);
  assert.equal(truncated.noteText.includes('[ ] Item 5'), false);
  assert.equal(truncated.noteText.includes('2 more unchecked items hidden'), true);

  const expanded = buildProgressNote({
    dateStr: '2026-12-31',
    trackLabel: COC_TRACK_LABELS.general,
    totalItems: 7,
    doneItems: ['[x] Done 1'],
    pendingItems: pending,
    barrierNote: '',
    includeAllPending: true
  });

  assert.equal(expanded.isTruncated, false);
  assert.equal(expanded.shownPending, 6);
  assert.equal(expanded.hiddenPending, 0);
  assert.equal(expanded.noteText.includes('[ ] Item 6'), true);
  assert.equal(expanded.noteText.includes('hidden'), false);
});

test('cocData contains only legal 24 CFR Part 578 CoC program tracks and excludes non-CoC nuances', () => {
  const forbiddenTerms = [
    'SCCHA',
    'RentCaf',
    'Arena Hotel',
    'Tiny Home',
    'EIH',
    'Cherry',
    'Cerone',
    'Guadalupe',
    'Evans Lane',
    'CalAIM',
    'ECM',
    'Homelessness Prevention System',
    'HPS',
    'HUD-VASH',
    'VASH',
    'FUP',
    'FYI',
    'Mainstream Voucher',
    'Section 8',
    'Section 214',
    'HCV',
    'PBV',
    'RFTA',
    'throughput policy',
    'transitional motel',
    'Safe Parking',
    'San José Housing Department',
    'emergency shelter',
    'Housing First'
  ];

  const serialized = JSON.stringify({
    COC_ROADMAP_DATA,
    COC_TRACK_LABELS,
    COC_TRACK_OPTIONS,
    COC_MYTH_ITEMS
  });

  for (const term of forbiddenTerms) {
    assert.equal(
      serialized.toLowerCase().includes(term.toLowerCase()),
      false,
      `Found non-CoC or legacy term "${term}" in cocData`
    );
  }

  for (const requiredTerm of [
    'PH-PSH',
    'PH-RRH',
    '24 CFR § 578.103',
    '24 CFR § 578.75(b)',
    '24 CFR § 5.703',
    '24 CFR § 578.99(j)',
    'Permission Form to Share Your Info (ROI)',
    'Housing Needs & Priority Check-In (Coordinated Entry / vulnerability assessment prep)',
    'Long-term or repeated time unhoused — separate from any medical or disability form',
    'No-Income Form (Zero-Income Affidavit)',
    'County Housing Priority List (CA-500 Community Queue)',
    'Home Safety Check (HQS / NSPIRE inspection)',
    'Fair Rent Check (Rent Reasonableness / FMR)'
  ]) {
    assert.equal(
      serialized.includes(requiredTerm),
      true,
      `Missing required plain-language or CoC term "${requiredTerm}" in cocData`
    );
  }

  assert.deepEqual(
    COC_TRACK_OPTIONS.map((o) => o.value),
    ['general', 'psh', 'rrh', 'th']
  );
  assert.equal(COC_ROADMAP_DATA.length, 5);
  assert.equal(COC_MYTH_ITEMS.length, 4);
});
