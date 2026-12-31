import test from 'node:test';
import assert from 'node:assert/strict';
import { formatCountdown, sanitizeText } from './sanitize';
import { MYTH_ITEMS, ROADMAP_DATA, SITE_LABELS, SITE_OPTIONS } from '../data/housingData';

test('sanitizeText redacts SSNs, 9-digit IDs, phone numbers, and emails', () => {
  assert.equal(sanitizeText('SSN 123-45-6789'), 'SSN [REDACTED-SSN]');
  assert.equal(sanitizeText('ID 123456789'), 'ID [REDACTED-ID]');
  assert.equal(sanitizeText('Call (408) 555-1234'), 'Call [REDACTED-PHONE]');
  assert.equal(sanitizeText('Email client@example.org'), 'Email [REDACTED-EMAIL]');
  assert.equal(
    sanitizeText('Awaiting CoC chronic homelessness verification form'),
    'Awaiting CoC chronic homelessness verification form'
  );
});

test('formatCountdown formats mm:ss with zero-padded seconds', () => {
  assert.equal(formatCountdown(900), '15:00');
  assert.equal(formatCountdown(65), '1:05');
  assert.equal(formatCountdown(0), '0:00');
});

test('housingData contains only CoC-funded program tracks and excludes non-CoC programs', () => {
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
    'HCV',
    'PBV',
    'RFTA',
    'throughput policy',
    'transitional motel',
    'Safe Parking',
    'San José Housing Department'
  ];

  const serialized = JSON.stringify({ ROADMAP_DATA, SITE_LABELS, SITE_OPTIONS, MYTH_ITEMS });
  for (const term of forbiddenTerms) {
    assert.equal(
      serialized.toLowerCase().includes(term.toLowerCase()),
      false,
      `Found non-CoC term "${term}" in housingData`
    );
  }

  assert.deepEqual(
    SITE_OPTIONS.map((o) => o.value),
    ['general', 'psh', 'rrh', 'th']
  );
  assert.equal(ROADMAP_DATA.length, 5);
  assert.equal(MYTH_ITEMS.length, 4);
});
