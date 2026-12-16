import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_EXPORT_OPTIONS,
  buildReadinessExportPacket,
  sanitizePdfText,
} from './exportSummary';
import { DEFAULT_ELIGIBILITY_CRITERIA } from './housingLogic';

test('buildReadinessExportPacket aggregates completion counts and Zero-PII notice', () => {
  const packet = buildReadinessExportPacket({
    language: 'en',
    completedSteps: [1, 2, 2],
    checkedPrepItems: [0, 3, 99],
    checkedOrderItems: [1, 2, 16, 25],
    handoffChecks: ['match-letter'],
    homefirstChecks: ['hf-match-letter', 'hf-rent-cap'],
    criteria: {
      ...DEFAULT_ELIGIBILITY_CRITERIA,
      veteran: true,
    },
    now: new Date('2026-12-15T12:00:00Z'),
  });

  assert.equal(packet.stepsSection?.completedCount, 2);
  assert.equal(packet.stepsSection?.totalCount, 5);
  assert.equal(packet.stepsSection?.percent, 40);

  assert.equal(packet.prepSection?.completedCount, 2);
  assert.equal(packet.prepSection?.totalCount, 5);

  assert.equal(packet.applicationOrderSection?.completedCount, 3);
  assert.equal(packet.applicationOrderSection?.totalCount, 20);

  // Overall: 2 + 2 + 3 = 7 out of 30 (23%)
  assert.equal(packet.overallCompletion.completedCount, 7);
  assert.equal(packet.overallCompletion.totalCount, 30);
  assert.equal(packet.overallCompletion.percent, 23);

  assert.ok(packet.zeroPiiNotice.includes('Contains no client names, Social Security numbers'));
  assert.ok(packet.blueprintSection?.vouchers.some((v) => v.code.includes('HUD-VASH')));
  assert.equal(packet.workshopProgress.rscHandoffDone, 1);
  assert.equal(packet.workshopProgress.homefirstHopeDone, 2);
});

test('buildReadinessExportPacket respects section filter options and localization', () => {
  const packet = buildReadinessExportPacket({
    language: 'es',
    completedSteps: [1, 2, 3, 4, 5],
    checkedPrepItems: [],
    checkedOrderItems: [],
    handoffChecks: [],
    homefirstChecks: [],
    criteria: DEFAULT_ELIGIBILITY_CRITERIA,
    options: {
      ...DEFAULT_EXPORT_OPTIONS,
      includeApplicationOrder: false,
      includeBlueprint: false,
      includeContacts: false,
    },
  });

  assert.equal(packet.languageName, 'Español');
  assert.equal(packet.stepsSection?.percent, 100);
  assert.ok(packet.stepsSection?.items[0].title.includes('Paso 1'));
  assert.equal(packet.applicationOrderSection, undefined);
  assert.equal(packet.blueprintSection, undefined);
  assert.equal(packet.contactsSection, undefined);
});

test('sanitizePdfText replaces curly quotes/dashes and strips unsupported Unicode diacritics safely', () => {
  const cleaned = sanitizePdfText('“RentCafé” — Paso 1 · Bước 1: Đường dẫn ↔');
  assert.equal(cleaned, '"RentCafé" - Paso 1 · Buoc 1: Duong dan <->');
});
