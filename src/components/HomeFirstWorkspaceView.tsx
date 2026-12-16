import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Mail,
  PhoneCall,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  HOMEFIRST_HANDOFF_MATRIX,
  HOMEFIRST_HOPE_CHECKLIST,
  HOMEFIRST_PROGRAMS,
} from '../data/housingData';
import {
  CountySubRegion,
  HomeFirstTriageInput,
  HouseholdProfileType,
  MoveInDepositInput,
  SleepSituation,
  calculateMoveInDepositPlan,
  evaluateHomeFirstTriage,
  formatHomeFirstTriageSummary,
  formatHopeDepositSummary,
} from '../utils/homefirstLogic';
import { LinkedText } from './LinkedText';

export type HomeFirstTab = 'triage' | 'hope-deposit' | 'directory';

interface HomeFirstWorkspaceViewProps {
  activeTab: HomeFirstTab;
  onSelectTab: (tab: HomeFirstTab) => void;
  homefirstChecks: string[];
  onToggleHomefirstCheck: (id: string) => void;
}

const DEFAULT_TRIAGE_INPUT: HomeFirstTriageInput = {
  householdType: 'adult',
  sleepSituation: 'unsheltered',
  subRegion: 'central-sj',
  chronicHomeless: false,
  hasDisability: false,
  fleeingDv: false,
  hasRentCafeProfile: false,
};

const DEFAULT_DEPOSIT_INPUT: MoveInDepositInput = {
  monthlyRent: '2400',
  requestedDeposit: '2400',
  firstMonthRent: '1200',
  moveInFees: '150',
  clientContribution: '400',
  subsidyContribution: '1200',
};

export function HomeFirstWorkspaceView({
  activeTab,
  onSelectTab,
  homefirstChecks,
  onToggleHomefirstCheck,
}: HomeFirstWorkspaceViewProps) {
  const [triageInput, setTriageInput] = useState<HomeFirstTriageInput>(DEFAULT_TRIAGE_INPUT);
  const [copiedTriage, setCopiedTriage] = useState(false);

  const [depositInput, setDepositInput] = useState<MoveInDepositInput>(DEFAULT_DEPOSIT_INPUT);
  const [copiedDeposit, setCopiedDeposit] = useState(false);

  const triagePlan = evaluateHomeFirstTriage(triageInput);
  const depositPlan = calculateMoveInDepositPlan(depositInput);

  const handleCopyTriage = async () => {
    const summary = formatHomeFirstTriageSummary(triageInput, triagePlan);
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedTriage(true);
      window.setTimeout(() => setCopiedTriage(false), 2000);
    } catch {
      setCopiedTriage(false);
    }
  };

  const handleCopyDeposit = async () => {
    const summary = formatHopeDepositSummary(
      depositInput,
      depositPlan,
      homefirstChecks.length,
      HOMEFIRST_HOPE_CHECKLIST.length
    );
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedDeposit(true);
      window.setTimeout(() => setCopiedDeposit(false), 2000);
    } catch {
      setCopiedDeposit(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HomeFirst Resident Applicant Workshop Banner */}
      <section className="bg-[#1E3A5F] text-white rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-[#BFDBFE]">
            <LinkedText
              tone="on-dark"
              text="HomeFirst Resident Applicant Workshop · Santa Clara County Coordinated Entry & HOPE"
            />
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#DBEAFE]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Zero-PII Safe · No legal names, SSNs, or HMIS IDs</span>
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold">
          Resident Applicant Triage &amp; HOPE Move-In Planner
        </h2>
        <p className="text-sm sm:text-base text-[#E0F2FE] leading-relaxed max-w-3xl">
          <LinkedText
            tone="on-dark"
            text="Designed for HomeFirst resident applicants: find immediate Here4You shelter routing, confirm VI-SPDAT & SCCHA RentCafé synchronization, and estimate one-time HOPE security deposit assistance once matched to an apartment."
          />
        </p>
      </section>

      {/* HomeFirst Resident Applicant Workshop Sub-Tabs */}
      <div
        className="bg-white border border-[#E2E8F0] rounded-2xl p-2 flex flex-wrap gap-2"
        role="tablist"
        aria-label="HomeFirst Resident Applicant Workshop modules"
      >
        {(
          [
            { id: 'triage', label: '1. Applicant Housing Triage' },
            { id: 'hope-deposit', label: '2. HOPE Move-In & Deposit Planner' },
            { id: 'directory', label: '3. Shelter & County Contacts' },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectTab(tab.id)}
              className={`flex-1 min-w-[190px] min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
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

      {/* Tab 1: Coordinated Entry & Urgent Shelter Triage */}
      {activeTab === 'triage' && (
        <section className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Triage Intake Controls */}
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
              <div>
                <h3 className="text-base font-semibold text-[#0F172A]">
                  1. Your Household Triage (Zero PII)
                </h3>
                <p className="text-xs text-[#475569] mt-0.5">
                  Select your current situation without entering names or personal IDs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTriageInput(DEFAULT_TRIAGE_INPUT)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#0F172A] min-h-[36px] px-2"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="hf-household-type"
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Household Profile
                </label>
                <select
                  id="hf-household-type"
                  value={triageInput.householdType}
                  onChange={(e) =>
                    setTriageInput((prev) => ({
                      ...prev,
                      householdType: e.target.value as HouseholdProfileType,
                    }))
                  }
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A]"
                >
                  <option value="adult">Single Adult (25+)</option>
                  <option value="family">Family with Minor Children</option>
                  <option value="youth">Transition-Age Youth (18–24)</option>
                  <option value="veteran">U.S. Military Veteran</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="hf-sleep-situation"
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Tonight&apos;s Sleep Situation
                </label>
                <select
                  id="hf-sleep-situation"
                  value={triageInput.sleepSituation}
                  onChange={(e) =>
                    setTriageInput((prev) => ({
                      ...prev,
                      sleepSituation: e.target.value as SleepSituation,
                    }))
                  }
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A]"
                >
                  <option value="unsheltered">Unsheltered / Vehicle tonight</option>
                  <option value="temporary">Temporary Shelter / Safe Parking</option>
                  <option value="at-risk">Stably housed or at imminent risk (≤14 days)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="hf-subregion" className="block text-xs font-semibold text-[#0F172A]">
                  Santa Clara County Sub-Region
                </label>
                <select
                  id="hf-subregion"
                  value={triageInput.subRegion}
                  onChange={(e) =>
                    setTriageInput((prev) => ({
                      ...prev,
                      subRegion: e.target.value as CountySubRegion,
                    }))
                  }
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A]"
                >
                  <option value="central-sj">San Jose / Central Santa Clara County</option>
                  <option value="north-county">Palo Alto / East Palo Alto / North County</option>
                  <option value="south-county">Morgan Hill / Gilroy / South County</option>
                </select>
              </div>

              <div className="space-y-2 pt-1">
                <label className="flex items-center gap-3 p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] cursor-pointer text-sm text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={triageInput.chronicHomeless}
                    onChange={(e) =>
                      setTriageInput((prev) => ({ ...prev, chronicHomeless: e.target.checked }))
                    }
                    className="w-4 h-4 accent-[#1E3A5F] shrink-0"
                  />
                  <span>12+ months homeless (or 4+ episodes in 3 yrs)</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] cursor-pointer text-sm text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={triageInput.hasDisability}
                    onChange={(e) =>
                      setTriageInput((prev) => ({ ...prev, hasDisability: e.target.checked }))
                    }
                    className="w-4 h-4 accent-[#1E3A5F] shrink-0"
                  />
                  <span>Qualifying disability or accommodation need</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] cursor-pointer text-sm text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={triageInput.fleeingDv}
                    onChange={(e) =>
                      setTriageInput((prev) => ({ ...prev, fleeingDv: e.target.checked }))
                    }
                    className="w-4 h-4 accent-[#1E3A5F] shrink-0"
                  />
                  <span>Fleeing domestic violence / urgent safety risk</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] cursor-pointer text-sm text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={triageInput.hasRentCafeProfile}
                    onChange={(e) =>
                      setTriageInput((prev) => ({ ...prev, hasRentCafeProfile: e.target.checked }))
                    }
                    className="w-4 h-4 accent-[#1E3A5F] shrink-0"
                  />
                  <span>
                    <LinkedText tone="navy" text="Active SCCHA RentCafé profile verified" />
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Right: Generated Referral Plan */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
              <div>
                <p className="text-xs font-semibold text-[#1E3A5F]">{triagePlan.priorityTier}</p>
                <h3 className="text-base font-semibold text-[#0F172A] mt-0.5">
                  <LinkedText tone="navy" text="2. Your HomeFirst Routing & Coordinated Entry Plan" />
                </h3>
              </div>

              <button
                type="button"
                onClick={handleCopyTriage}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC] transition-colors whitespace-nowrap"
              >
                {copiedTriage ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Brief Copied</span>
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Triage Brief</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-sm text-[#334155] leading-relaxed">
              <LinkedText tone="navy" text={triagePlan.summaryNote} />
            </p>

            <div className="divide-y divide-[#E2E8F0]">
              {triagePlan.routes.map((route) => (
                <div key={route.program} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#0F172A]">
                      <LinkedText tone="navy" text={route.program} />
                    </h4>
                    <span
                      className={`text-xs font-semibold whitespace-nowrap ${
                        route.urgency === 'Immediate Today'
                          ? 'text-[#B91C1C]'
                          : route.urgency === 'Within 48 Hours'
                            ? 'text-[#B45309]'
                            : 'text-[#1E3A5F]'
                      }`}
                    >
                      {route.urgency}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#1E3A5F] tabular-nums">
                    {route.tel ? (
                      <a href={route.tel} className="hover:underline">
                        {route.contact}
                      </a>
                    ) : (
                      route.contact
                    )}
                  </p>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    <LinkedText tone="navy" text={route.action} />
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-[#0F172A]">
                HMIS &amp; VI-SPDAT Readiness Notes
              </h4>
              <ul className="space-y-1.5 text-xs text-[#334155]">
                {triagePlan.hmisChecklist.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-[#1E3A5F] font-semibold">0{idx + 1}</span>
                    <span>
                      <LinkedText tone="navy" text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`p-4 rounded-xl border text-xs leading-relaxed ${
                triageInput.hasRentCafeProfile
                  ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]'
                  : 'bg-[#FFFBEB] border-[#FCD34D] text-[#78350F]'
              }`}
            >
              <strong className="font-semibold">
                <LinkedText
                  tone={triageInput.hasRentCafeProfile ? 'green' : 'amber'}
                  text="SCCHA RentCafé Sync:"
                />
              </strong>{' '}
              <LinkedText
                tone={triageInput.hasRentCafeProfile ? 'green' : 'amber'}
                text={triagePlan.rentCafeSyncReminder}
              />
            </div>
          </div>
        </section>
      )}

      {/* Tab 2: HOPE Security Deposit & Move-In Processor */}
      {activeTab === 'hope-deposit' && (
        <section className="space-y-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Calculator Inputs */}
            <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
                <div>
                  <h3 className="text-base font-semibold text-[#0F172A]">
                    HOPE Move-In &amp; Security Deposit Estimator
                  </h3>
                  <p className="text-xs text-[#475569] mt-0.5">
                    Calculate the one-time deposit bridge needed after unit match.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDepositInput(DEFAULT_DEPOSIT_INPUT)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#0F172A] min-h-[36px] px-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="hf-monthly-rent"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Monthly Contract Rent ($)
                  </label>
                  <input
                    id="hf-monthly-rent"
                    type="number"
                    min={0}
                    step={50}
                    value={depositInput.monthlyRent}
                    onChange={(e) =>
                      setDepositInput((prev) => ({ ...prev, monthlyRent: e.target.value }))
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="hf-requested-deposit"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Requested Security Deposit ($)
                  </label>
                  <input
                    id="hf-requested-deposit"
                    type="number"
                    min={0}
                    step={50}
                    value={depositInput.requestedDeposit}
                    onChange={(e) =>
                      setDepositInput((prev) => ({ ...prev, requestedDeposit: e.target.value }))
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="hf-first-month"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    First Month / Prorated Rent ($)
                  </label>
                  <input
                    id="hf-first-month"
                    type="number"
                    min={0}
                    step={50}
                    value={depositInput.firstMonthRent}
                    onChange={(e) =>
                      setDepositInput((prev) => ({ ...prev, firstMonthRent: e.target.value }))
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="hf-movein-fees"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Utility / Move-In Fees ($)
                  </label>
                  <input
                    id="hf-movein-fees"
                    type="number"
                    min={0}
                    step={25}
                    value={depositInput.moveInFees}
                    onChange={(e) =>
                      setDepositInput((prev) => ({ ...prev, moveInFees: e.target.value }))
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="hf-client-contrib"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    Household Contribution ($)
                  </label>
                  <input
                    id="hf-client-contrib"
                    type="number"
                    min={0}
                    step={50}
                    value={depositInput.clientContribution}
                    onChange={(e) =>
                      setDepositInput((prev) => ({ ...prev, clientContribution: e.target.value }))
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] tabular-nums"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="hf-subsidy-contrib"
                    className="block text-xs font-semibold text-[#0F172A]"
                  >
                    SCCHA / Partner Subsidy ($)
                  </label>
                  <input
                    id="hf-subsidy-contrib"
                    type="number"
                    min={0}
                    step={50}
                    value={depositInput.subsidyContribution}
                    onChange={(e) =>
                      setDepositInput((prev) => ({ ...prev, subsidyContribution: e.target.value }))
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] tabular-nums"
                  />
                </div>
              </div>

              {/* Calculation Output */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 space-y-3">
                <div className="grid grid-cols-3 gap-3 text-xs tabular-nums border-b border-[#E2E8F0] pb-3">
                  <div>
                    <p className="text-[#475569]">Move-In Total</p>
                    <p className="text-base font-semibold text-[#0F172A]">
                      ${depositPlan.totalMoveInCashNeeded.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#475569]">Covered</p>
                    <p className="text-base font-semibold text-[#15803D]">
                      ${depositPlan.totalCoveredByOthers.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#475569]">HOPE Bridge</p>
                    <p className="text-base font-semibold text-[#1E3A5F]">
                      ${depositPlan.hopeBridgeNeeded.toLocaleString()}
                    </p>
                  </div>
                </div>

                {depositPlan.exceedsOneMonthCap ? (
                  <div className="flex items-start gap-2 text-xs text-[#9A3412]">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="tabular-nums">
                      <strong>Deposit Cap Alert:</strong> Requested deposit exceeds 1-month rent cap
                      by ${depositPlan.capExcessAmount.toLocaleString()}. Ask the landlord to align
                      with California AB 12 guidelines before submitting HOPE funds.
                    </span>
                  </div>
                ) : (
                  <div className="flex items-start gap-2 text-xs text-[#14532D]">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Requested deposit is within standard 1-month California rent cap guidelines.
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right: HOPE Disbursement Checklist */}
            <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
                <div>
                  <h3 className="text-base font-semibold text-[#0F172A]">
                    HOPE Disbursement Packet Checklist
                  </h3>
                  <p className="text-xs text-[#475569] mt-0.5 tabular-nums">
                    {homefirstChecks.length} of {HOMEFIRST_HOPE_CHECKLIST.length} Verified
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyDeposit}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC] transition-colors whitespace-nowrap"
                >
                  {copiedDeposit ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                      <span>Deposit Brief Copied</span>
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Deposit Brief</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-2.5">
                {HOMEFIRST_HOPE_CHECKLIST.map((item) => {
                  const checked = homefirstChecks.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? 'border-[#1E3A5F] bg-[#EFF6FF]'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#F1F5F9]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleHomefirstCheck(item.id)}
                        className="w-4 h-4 accent-[#1E3A5F] mt-0.5 shrink-0"
                      />
                      <div className="space-y-0.5 min-w-0">
                        <span className="text-sm font-medium text-[#0F172A] flex items-center gap-1.5 flex-wrap">
                          <span className="break-words">
                            <LinkedText tone="navy" text={item.label} />
                          </span>
                          {checked && (
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        <p className="text-xs text-[#475569] break-words">
                          <LinkedText tone="navy" text={item.note} />
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tab 3: HomeFirst Shelter Directory & Partner Handoffs */}
      {activeTab === 'directory' && (
        <section className="space-y-8">
          {/* Cross-Agency Handoff Matrix */}
          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#0F172A]">
              <LinkedText
                tone="navy"
                text="HomeFirst ↔ WeHOPE ↔ SCCHA Warm Handoff Protocol"
              />
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {HOMEFIRST_HANDOFF_MATRIX.map((step) => (
                <article
                  key={step.stage}
                  className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-2"
                >
                  <p className="text-xs font-mono font-semibold text-[#1E3A5F] tabular-nums">
                    {step.stage}
                  </p>
                  <h4 className="text-base font-semibold text-[#0F172A]">
                    <LinkedText tone="navy" text={step.owner} />
                  </h4>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    <LinkedText tone="navy" text={step.handoff} />
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* HomeFirst Program Directory */}
          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#0F172A]">
              <LinkedText tone="navy" text="HomeFirst Santa Clara County Sites & Hotlines" />
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {HOMEFIRST_PROGRAMS.map((program) => (
                <article
                  key={program.id}
                  className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#475569]">
                      {program.scope} · {program.hoursOrSite}
                    </p>
                    <h4 className="text-lg font-semibold text-[#0F172A]">
                      <LinkedText tone="navy" text={program.name} />
                    </h4>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      <LinkedText tone="navy" text={program.description} />
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#E2E8F0]">
                    <a
                      href={program.tel}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A5F] hover:underline tabular-nums"
                    >
                      <PhoneCall className="w-4 h-4" aria-hidden="true" />
                      <span>{program.phone}</span>
                    </a>
                    {program.emailOrPortal && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#475569] flex-wrap">
                        <Mail className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0" aria-hidden="true" />
                        <span className="break-all">
                          <LinkedText tone="navy" text={program.emailOrPortal} />
                        </span>
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
