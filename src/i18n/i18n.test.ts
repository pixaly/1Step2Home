import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  getSpeechLangForLanguage,
  getTranslation,
  loadStoredLanguage,
  normalizeLanguageCode,
  saveStoredLanguage,
} from './index';
import { tokenizeOfficialLinks } from '../utils/linkifyText';

test('normalizeLanguageCode normalizes en, es, vi and regional variants', () => {
  assert.equal(normalizeLanguageCode('en'), 'en');
  assert.equal(normalizeLanguageCode('es'), 'es');
  assert.equal(normalizeLanguageCode('ES-MX'), 'es');
  assert.equal(normalizeLanguageCode('vi'), 'vi');
  assert.equal(normalizeLanguageCode('vi-VN'), 'vi');
  assert.equal(normalizeLanguageCode('fr'), 'en');
  assert.equal(normalizeLanguageCode(null), 'en');
});

test('every supported language bundle includes all 4 steps, 8 sub-steps, coordinatedEntryGuide, and scam shield rules', () => {
  assert.deepEqual(
    SUPPORTED_LANGUAGES.map((l) => l.code),
    ['en', 'es', 'vi']
  );

  for (const lang of SUPPORTED_LANGUAGES) {
    const bundle = getTranslation(lang.code);
    assert.equal(bundle.guide.steps.length, 4, `${lang.code} must have 4 steps`);
    assert.deepEqual(
      bundle.guide.steps.map((s) => s.id),
      [1, 2, 3, 4]
    );
    assert.equal(
      bundle.coordinatedEntryGuide.subSections.length,
      2,
      `${lang.code} must have 2 Coordinated Entry sub-sections`
    );
    assert.equal(bundle.guide.myths.length, 3, `${lang.code} must have 3 myths`);
    assert.equal(
      bundle.guide.cesComparison.rows.length,
      5,
      `${lang.code} must have 5 CES vs Section 8 comparison rows`
    );
    assert.equal(
      bundle.guide.cesComparison.howItWorks.length,
      3,
      `${lang.code} must have 3 How Each System Works explanations`
    );
    assert.equal(
      JSON.stringify(bundle.guide.zeroIncomeGuide).toLowerCase().includes('lawdepot'),
      false,
      `${lang.code} zeroIncomeGuide must not reference LawDepot`
    );
    assert.equal(
      bundle.guide.zeroIncomeGuide.guidancePoints.length,
      3,
      `${lang.code} must have 3 clear zero-income guidance points`
    );
    assert.equal(
      bundle.guide.zeroIncomeGuide.alternates.length,
      3,
      `${lang.code} must have 3 free alternate choices`
    );
    assert.equal(
      bundle.guide.zeroIncomeGuide.alternates.some((a) => a.id === 'caseworker-letter'),
      false,
      `${lang.code} must not include Case Manager Verification Letter`
    );
    assert.equal(
      JSON.stringify(bundle).toLowerCase().includes('warm handoff'),
      false,
      `${lang.code} must not include warm handoff copy`
    );
    assert.equal(
      bundle.guide.scchaZeroIncomeGuide.steps.length,
      4,
      `${lang.code} must have 4 SCCHA zero-income verification steps`
    );
    assert.equal(
      bundle.guide.scchaZeroIncomeGuide.steps[0].linkUrl,
      'https://www.irs.gov/individuals/get-transcript',
      `${lang.code} step 1 must link to IRS Get Transcript Portal`
    );
    assert.equal(
      bundle.guide.scchaZeroIncomeGuide.steps[2].linkUrl,
      'https://portal.scchousingauthority.org/',
      `${lang.code} step 3 must link to SCCHA Tenant Portal`
    );
    assert.equal(
      bundle.guide.participantZeroIncomeGuide.actions.length,
      5,
      `${lang.code} must have 5 Section 8 participant zero-income actions`
    );
    assert.equal(
      bundle.guide.participantZeroIncomeGuide.actions[0].linkUrl,
      'https://portal-scchousingauthority.securecafe.com/residentservices/santa-clara-county-live-0/userlogin.aspx',
      `${lang.code} action 1 must link to SCCHA Resident Tenant Portal`
    );
    assert.equal(
      bundle.guide.participantZeroIncomeGuide.actions[4].phoneHref,
      'tel:211',
      `${lang.code} action 5 must include 211 phone link`
    );
    assert.equal(bundle.stepDetail.subSteps.length, 8, `${lang.code} must have 8 sub-steps`);
    assert.equal(bundle.scamShield.checklist.length, 4, `${lang.code} must have 4 checklist items`);
    assert.equal(bundle.scamShield.rules.length, 3, `${lang.code} must have 3 scam rules`);
    assert.ok(bundle.scamShield.verdicts.danger.headline.length > 0);
    assert.ok(bundle.scamShield.verdicts.caution.headline.length > 0);
    assert.ok(bundle.scamShield.verdicts.safe.headline.length > 0);
    assert.ok(bundle.simulator.screens.length === 4);
  }
});

test('getSpeechLangForLanguage maps languages to BCP-47 speech tags', () => {
  assert.equal(getSpeechLangForLanguage('en'), 'en-US');
  assert.equal(getSpeechLangForLanguage('es'), 'es-ES');
  assert.equal(getSpeechLangForLanguage('vi'), 'vi-VN');
});

test('loadStoredLanguage and saveStoredLanguage round-trip language preference', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, val: string) => {
      store.set(key, val);
    },
  };

  assert.equal(loadStoredLanguage(mockStorage), 'en');
  saveStoredLanguage('vi', mockStorage);
  assert.equal(store.get(LANGUAGE_STORAGE_KEY), 'vi');
  assert.equal(loadStoredLanguage(mockStorage), 'vi');
  saveStoredLanguage('es', mockStorage);
  assert.equal(loadStoredLanguage(mockStorage), 'es');
});

test('official links remain clickable inside Spanish and Vietnamese translations', () => {
  for (const code of ['es', 'vi'] as const) {
    const bundle = getTranslation(code);
    const heroSegments = tokenizeOfficialLinks(bundle.scamShield.heroBodyPrefix);
    assert.ok(
      heroSegments.some((s) => s.type === 'link' && s.domain === 'wehope.org'),
      `${code} scamShield hero should link WeHOPE`
    );
    assert.ok(
      heroSegments.some((s) => s.type === 'link' && s.domain === 'www.scchousingauthority.org'),
      `${code} scamShield hero should link SCCHA`
    );
    const checklistSegments = tokenizeOfficialLinks(bundle.scamShield.checklist[2]);
    assert.ok(
      checklistSegments.some((s) => s.type === 'link' && s.domain === 'portal.scchousingauthority.org'),
      `${code} checklist should link portal.scchousingauthority.org`
    );
  }
});
