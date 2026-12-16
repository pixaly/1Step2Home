import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  ClipboardCopy,
  FileDown,
  Lock,
  LogOut,
  PhoneCall,
} from 'lucide-react';
import {
  CASEWORKER_PREP_TIPS,
  SCC_ADVOCATE_DIRECTORY,
  SCCHA_PREP_CHECKLIST,
} from '../data/housingData';
import {
  EligibilityCriteria,
  HousingBarrierType,
  StaffPartner,
  evaluateScchaEligibility,
  formatScchaHandoffSummary,
} from '../utils/housingLogic';
import { getDisplayDomain } from '../utils/linkifyText';
import { useLanguage } from '../i18n/LanguageContext';
import type { User } from 'firebase/auth';
import { CloudNotesPanel } from './CloudNotesPanel';
import { CoordinatedEntryGuideCard } from './CoordinatedEntryGuideCard';
import { HomeFirstTab, HomeFirstWorkspaceView } from './HomeFirstWorkspaceView';
import { LinkedText, OfficialExternalLink } from './LinkedText';
import { RentCafeBlueprintCard } from './RentCafeBlueprintCard';
import { StaffWorkspaceView } from './StaffWorkspaceView';
import { StepGuideAssistant } from './StepGuideAssistant';
import { UserProgressData } from '../utils/firestoreValidation';

interface AdvocateViewProps {
  checkedPrepItems: number[];
  onTogglePrepItem: (idx: number) => void;
  isHomeFirstUnlocked: boolean;
  isWeHopeUnlocked: boolean;
  staffPartner: StaffPartner;
  onSelectStaffPartner: (partner: StaffPartner) => void;
  onOpenStaffLogin: (preferredPartner?: StaffPartner) => void;
  onStaffLogout: (partner?: StaffPartner) => void;
  homefirstTab: HomeFirstTab;
  onSelectHomefirstTab: (tab: HomeFirstTab) => void;
  criteria: EligibilityCriteria;
  onChangeCriteria: (next: EligibilityCriteria) => void;
  homefirstChecks: string[];
  onToggleHomefirstCheck: (id: string) => void;
  onOpenSimulator: () => void;
  onOpenExport: () => void;
  authReady: boolean;
  firebaseUser: User | null;
  progress: UserProgressData;
  cloudDataVersion: number;
  strictPiiGuard: boolean;
  onSignInWithGoogle: () => Promise<void>;
  isSigningIn: boolean;
}

const DIRECTORY_CATEGORIES = [
  'All',
  'Navigation & Shelter',
  'Coordinated Entry & Deposits',
  'Legal Aid & Fair Housing',
  'Housing Authority',
] as const;

export function AdvocateView({
  checkedPrepItems,
  onTogglePrepItem,
  isHomeFirstUnlocked,
  isWeHopeUnlocked,
  staffPartner,
  onSelectStaffPartner,
  onOpenStaffLogin,
  onStaffLogout,
  homefirstTab,
  onSelectHomefirstTab,
  criteria,
  onChangeCriteria,
  homefirstChecks,
  onToggleHomefirstCheck,
  onOpenSimulator,
  onOpenExport,
  authReady,
  firebaseUser,
  progress,
  cloudDataVersion,
  strictPiiGuard,
  onSignInWithGoogle,
  isSigningIn,
}: AdvocateViewProps) {
  const { t } = useLanguage();
  const { advocate } = t;

  // Directory filter
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof DIRECTORY_CATEGORIES)[number]>('All');

  // Pre-intake screener state (zero-PII)
  const [householdSize, setHouseholdSize] = useState<number>(1);
  const [annualIncome, setAnnualIncome] = useState<string>('');
  const [isOver18, setIsOver18] = useState<boolean>(true);
  const [hasLegalDocs, setHasLegalDocs] = useState<boolean>(true);
  const [livedOrWorkedSCC, setLivedOrWorkedSCC] = useState<boolean>(true);
  const [housingBarrier, setHousingBarrier] = useState<HousingBarrierType>('homeless');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const screenerInput = {
    householdSize,
    annualIncome,
    isOver18,
    hasLegalDocs,
    livedOrWorkedSCC,
    housingBarrier,
  };
  const screenerResult = evaluateScchaEligibility(screenerInput);

  const filteredDirectory =
    selectedCategory === 'All'
      ? SCC_ADVOCATE_DIRECTORY
      : SCC_ADVOCATE_DIRECTORY.filter((item) => item.category === selectedCategory);

  const handleCopySummary = async () => {
    const text = formatScchaHandoffSummary(screenerInput, screenerResult);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Workshops Hero */}
      <section className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#15803D]">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>{advocate.eyebrow}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
            {advocate.title}
          </h1>
          <p className="text-base text-[#334155] leading-relaxed">
            <LinkedText tone="green" text={advocate.subtitle} />
          </p>
        </div>

        <div className="shrink-0 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] transition-colors whitespace-nowrap"
          >
            <FileDown className="w-4 h-4" aria-hidden="true" />
            <span>{advocate.exportSummaryBtn}</span>
          </button>

          {staffPartner === 'homefirst'
            ? isHomeFirstUnlocked && (
                <button
                  type="button"
                  onClick={() => onStaffLogout('homefirst')}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#1E3A5F] bg-white text-[#1E3A5F] text-sm font-semibold hover:bg-[#EFF6FF] transition-colors whitespace-nowrap"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>{advocate.lockHomefirstWorkshop}</span>
                </button>
              )
            : isWeHopeUnlocked && (
                <button
                  type="button"
                  onClick={() => onStaffLogout('wehope')}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#15803D] bg-white text-[#15803D] text-sm font-semibold hover:bg-[#DCFCE7] transition-colors whitespace-nowrap"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>{advocate.lockRscWorkshop}</span>
                </button>
              )}
        </div>
      </section>

      {/* Workshop Track Switcher: HomeFirst Resident Applicants vs WeHOPE RSCs */}
      <section className="space-y-6">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
              Select Toolkit Workshop Track
            </p>
            <p className="text-xs text-[#64748B] mt-0.5">
              Choose either partner workshop and unlock with your access code to open your
              side-by-side RentCafé facilitation desk.
            </p>
          </div>
          <div
            className="grid sm:inline-grid grid-cols-1 sm:grid-cols-2 gap-1.5 p-1 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl shrink-0"
            role="tablist"
            aria-label="Workshop audience track"
          >
            <button
              type="button"
              role="tab"
              aria-selected={staffPartner === 'homefirst'}
              onClick={() => onSelectStaffPartner('homefirst')}
              className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                staffPartner === 'homefirst'
                  ? 'bg-[#1E3A5F] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {advocate.trackHomefirstLabel}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={staffPartner === 'wehope'}
              onClick={() => onSelectStaffPartner('wehope')}
              className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                staffPartner === 'wehope'
                  ? 'bg-[#0F766E] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {advocate.trackWehopeRscLabel}
            </button>
          </div>
        </div>

        {staffPartner === 'homefirst' ? (
          !isHomeFirstUnlocked ? (
            <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#1E3A5F]">
                  HomeFirst Resident Applicant Workshop
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0F172A]">
                  Resident Applicant Facilitation &amp; Deposit Bridge Desk
                </h2>
                <p className="text-sm text-[#334155] leading-relaxed">
                  Unlock HomeFirst mode to facilitate side-by-side RentCafé walkthroughs, review
                  partner lanes, and verify the HOPE Security Deposit Readiness checklist with
                  resident applicants.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenStaffLogin('homefirst')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#172D4A] transition-colors whitespace-nowrap shrink-0"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>{advocate.unlockHomefirstWorkshop}</span>
              </button>
            </section>
          ) : (
            <div className="space-y-5">
              <div
                className="bg-white border border-[#E2E8F0] rounded-2xl p-2 flex flex-wrap gap-2"
                role="tablist"
                aria-label="HomeFirst Resident Applicant Workshop modules"
              >
                {(
                  [
                    { id: 'blueprint', label: '1. RentCafé Blueprint & Simulator' },
                    { id: 'bridge', label: '2. Partner Lanes & Deposit Readiness' },
                  ] as const
                ).map((tab) => {
                  const active = homefirstTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onSelectHomefirstTab(tab.id)}
                      className={`flex-1 min-w-[200px] min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#1E3A5F] text-white'
                          : 'bg-[#F8FAFC] text-[#334155] hover:bg-[#E2E8F0]/60'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <HomeFirstWorkspaceView
                activeTab={homefirstTab}
                criteria={criteria}
                onChangeCriteria={onChangeCriteria}
                homefirstChecks={homefirstChecks}
                onToggleHomefirstCheck={onToggleHomefirstCheck}
                onOpenSimulator={onOpenSimulator}
              />
            </div>
          )
        ) : !isWeHopeUnlocked ? (
          <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">
                WeHOPE Residential Service Coordinator (RSC) Workshop
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0F172A]">
                Coordinator RentCafé Facilitation Desk
              </h2>
              <p className="text-sm text-[#334155] leading-relaxed">
                Unlock RSC mode to facilitate side-by-side RentCafé walkthroughs and configure the
                SCCHA voucher blueprint with residents.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenStaffLogin('wehope')}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] transition-colors whitespace-nowrap shrink-0"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>{advocate.unlockRscWorkshop}</span>
            </button>
          </section>
        ) : (
          <StaffWorkspaceView
            criteria={criteria}
            onChangeCriteria={onChangeCriteria}
            onOpenSimulator={onOpenSimulator}
          />
        )}
      </section>

      {/* Connect to Coordinated Entry Guide (moved from Readiness Guide) */}
      <CoordinatedEntryGuideCard />

      {/* AI Housing Pathway Assistant + Pre-Intake Screener */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <StepGuideAssistant strictPiiGuard={strictPiiGuard} />

        {/* Zero-PII SCCHA Pre-Intake Screener */}
        <section className="lg:col-span-6 min-w-0 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-3 border-b border-[#E2E8F0] pb-3">
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-xl font-semibold text-[#0F172A]">
                <LinkedText tone="green" text={advocate.screenerTitle} />
              </h2>
              <p className="text-xs text-[#475569] mt-1 break-words">
                <LinkedText tone="green" text={advocate.screenerSubtitle} />
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-[#E2E8F0]/60 transition-colors shrink-0 whitespace-nowrap"
            >
              {copiedSummary ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                  <span>{advocate.summaryCopied}</span>
                </>
              ) : (
                <>
                  <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{advocate.copyPreIntake}</span>
                </>
              )}
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="screener-household-size" className="block text-xs font-semibold text-[#0F172A]">
                {advocate.householdSizeLabel}
              </label>
              <select
                id="screener-household-size"
                value={householdSize}
                onChange={(e) => setHouseholdSize(Number(e.target.value))}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              >
                {Array.from({ length: 14 }, (_, idx) => idx + 1).map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="screener-annual-income" className="block text-xs font-semibold text-[#0F172A]">
                {advocate.annualIncomeLabel}
              </label>
              <input
                id="screener-annual-income"
                type="number"
                min={0}
                step={500}
                placeholder="e.g., 24000"
                value={annualIncome}
                onChange={(e) => setAnnualIncome(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] tabular-nums"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="screener-barrier" className="block text-xs font-semibold text-[#0F172A]">
              {advocate.barrierLabel}
            </label>
            <select
              id="screener-barrier"
              value={housingBarrier}
              onChange={(e) => setHousingBarrier(e.target.value as HousingBarrierType)}
              className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            >
              <option value="homeless">{advocate.barrierOptions.homeless}</option>
              <option value="youth">{advocate.barrierOptions.youth}</option>
              <option value="dv">{advocate.barrierOptions.dv}</option>
              <option value="none">{advocate.barrierOptions.none}</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2.5 text-sm text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={isOver18}
                onChange={(e) => setIsOver18(e.target.checked)}
                className="w-4 h-4 accent-[#15803D]"
              />
              <span>{advocate.checkOver18}</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={hasLegalDocs}
                onChange={(e) => setHasLegalDocs(e.target.checked)}
                className="w-4 h-4 accent-[#15803D]"
              />
              <span>{advocate.checkLegalDocs}</span>
            </label>
            <label className="flex items-center gap-2.5 text-sm text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={livedOrWorkedSCC}
                onChange={(e) => setLivedOrWorkedSCC(e.target.checked)}
                className="w-4 h-4 accent-[#15803D]"
              />
              <span>{advocate.checkLivedWorkedScc}</span>
            </label>
          </div>

          <div
            className={`p-4 rounded-xl border text-sm space-y-1 ${
              screenerResult.isBasicallyEligible
                ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]'
                : 'bg-[#FFFBEB] border-[#FCD34D] text-[#78350F]'
            }`}
          >
            <p className="font-semibold tabular-nums">
              {screenerResult.isIncomeEligible ? (
                <LinkedText
                  tone="green"
                  text={`Within SCCHA 50% AMI Limit ($${screenerResult.maxLimit.toLocaleString()} max for ${householdSize})`}
                />
              ) : (
                `Above SCCHA 50% AMI Limit ($${screenerResult.maxLimit.toLocaleString()} max for ${householdSize})`
              )}
            </p>
            <p className="text-xs leading-relaxed">
              {screenerResult.isBasicallyEligible ? (
                'Meets baseline pre-intake checks. Register for HCV first on RentCafé, add PBV lists, and claim the 5-year Live/Work Preference if checked.'
              ) : (
                <LinkedText
                  tone="amber"
                  text="Review income figures, age, or documentation requirements with a WeHOPE or county caseworker—special programs may still apply."
                />
              )}
            </p>
            <p className="text-[11px] opacity-90 pt-1 border-t border-current/15 leading-relaxed">
              Informational pre-check only—SCCHA makes official eligibility determinations. For
              legal or immigration status questions (HUD 24 CFR Part 5), contact Law Foundation of
              Silicon Valley (408) 280-2424 or Bay Area Legal Aid (800) 551-5554.
            </p>
          </div>
        </section>
      </div>

      {/* Anonymized SCCHA RentCafé Selection Blueprint (shown when not already mounted inside an unlocked workspace Blueprint tab) */}
      {!(
        (staffPartner === 'wehope' && isWeHopeUnlocked) ||
        (staffPartner === 'homefirst' && isHomeFirstUnlocked && homefirstTab === 'blueprint')
      ) && <RentCafeBlueprintCard criteria={criteria} onChangeCriteria={onChangeCriteria} />}

      {/* Prep Checklist + Caseworker Tips */}
      <section className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 min-w-0 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
          <div className="flex items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-3">
            <h2 className="font-display text-xl font-semibold text-[#0F172A]">
              {advocate.prepChecklistTitle}
            </h2>
            <span className="text-xs font-semibold text-[#15803D] tabular-nums">
              {checkedPrepItems.length} {advocate.ofWord} {SCCHA_PREP_CHECKLIST.length}{' '}
              {advocate.readySuffix}
            </span>
          </div>
          <ul className="space-y-2.5">
            {SCCHA_PREP_CHECKLIST.map((item, idx) => {
              const checked = checkedPrepItems.includes(idx);
              return (
                <li key={idx}>
                  <label
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer text-sm min-h-[48px] transition-colors ${
                      checked
                        ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#0F172A]'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onTogglePrepItem(idx)}
                      className="mt-0.5 w-4 h-4 accent-[#15803D] shrink-0"
                    />
                    <span className="min-w-0 break-words">
                      <LinkedText tone="green" text={item} />
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-5 min-w-0 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
            {advocate.tipsTitle}
          </h2>
          <ul className="space-y-3">
            {CASEWORKER_PREP_TIPS.map((tip, idx) => (
              <li key={idx} className="text-sm text-[#334155] leading-relaxed flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#15803D] mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span className="min-w-0 break-words">
                  <LinkedText tone="green" text={tip} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Zero-PII Cloud Notes & Reminders */}
      <CloudNotesPanel
        authReady={authReady}
        user={firebaseUser}
        progress={progress}
        cloudDataVersion={cloudDataVersion}
        strictPiiGuard={strictPiiGuard}
        onSignIn={onSignInWithGoogle}
        isSigningIn={isSigningIn}
      />

      {/* County Advocate Directory */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
            {advocate.directoryTitle}
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label={advocate.directoryFilterAria}>
            {DIRECTORY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-[#15803D] border-[#15803D] text-white'
                      : 'bg-white border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {category === 'All' ? advocate.allCategory : category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredDirectory.map((org) => (
            <article
              key={org.name}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[#15803D]">{org.category}</span>
                <h3 className="text-lg font-semibold text-[#0F172A]">
                  <LinkedText tone="green" text={org.name} />
                </h3>
                <p className="text-sm text-[#334155] leading-relaxed">
                  <LinkedText tone="green" text={org.notes} />
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#E2E8F0]">
                <a
                  href={org.tel}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:underline tabular-nums"
                >
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  <span>{org.phone}</span>
                </a>
                {org.website && (
                  <OfficialExternalLink
                    href={org.website}
                    domain={getDisplayDomain(org.website)}
                    tone="teal"
                    className="text-xs"
                  >
                    {getDisplayDomain(org.website)}
                  </OfficialExternalLink>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
