import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ClipboardCopy,
  Info,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  DEPOSIT_HANDOFF_CHECKLIST,
  PARTNER_LANES,
  SIMULATOR_SCREENS,
} from '../data/housingData';
import {
  DEFAULT_ELIGIBILITY_CRITERIA,
  EligibilityCriteria,
  computeUnlockedVouchers,
  formatBlueprintSummary,
  formatSimulatorPracticeSummary,
  getNextSimulatorIndex,
} from '../utils/housingLogic';
import { LinkedText } from './LinkedText';
export type StaffTab = 'unlocker' | 'simulator' | 'bridge';

interface StaffWorkspaceViewProps {
  staffTab: StaffTab;
  criteria: EligibilityCriteria;
  onChangeCriteria: (next: EligibilityCriteria) => void;
  simIndex: number;
  onChangeSimIndex: (next: number) => void;
  coachTipsOn: boolean;
  onToggleCoachTips: () => void;
  handoffChecks: string[];
  onToggleHandoffCheck: (id: string) => void;
}

const CRITERIA_OPTIONS: { key: keyof EligibilityCriteria; label: string }[] = [
  { key: 'localCounty', label: 'Lives or works in Santa Clara County' },
  { key: 'disability', label: 'Adult (18–61) with a qualifying disability' },
  { key: 'veteran', label: 'U.S. Military Veteran' },
  { key: 'fosterYouth', label: 'Youth (18–24) with foster care history' },
  { key: 'chronicHomeless', label: 'Meets Chronic Homelessness definition' },
];

export function StaffWorkspaceView({
  staffTab,
  criteria,
  onChangeCriteria,
  simIndex,
  onChangeSimIndex,
  coachTipsOn,
  onToggleCoachTips,
  handoffChecks,
  onToggleHandoffCheck,
}: StaffWorkspaceViewProps) {
  const [copiedBlueprint, setCopiedBlueprint] = useState(false);
  const [practiceSelections, setPracticeSelections] = useState<string[]>([
    'Housing Choice Voucher (HCV / Section 8)',
    'Project-Based Vouchers (PBV)',
    'Mainstream Vouchers (18–61 w/ Disability)',
  ]);

  const unlockedVouchers = computeUnlockedVouchers(criteria);
  const currentScreen = SIMULATOR_SCREENS[simIndex] ?? SIMULATOR_SCREENS[0];

  const handleCopyBlueprint = async () => {
    const text = formatBlueprintSummary(unlockedVouchers);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBlueprint(true);
      window.setTimeout(() => setCopiedBlueprint(false), 2000);
    } catch {
      setCopiedBlueprint(false);
    }
  };

  const togglePracticeOption = (option: string) => {
    setPracticeSelections((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  return (
    <div className="space-y-8">
      {/* Staff Workspace Banner */}
      <section className="bg-[#0F4C47] text-white rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-[#B7E3DD]">
            <LinkedText tone="on-dark" text="WeHOPE Internal Staff Workspace · Case Manager Mode" />
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#D6F3EF]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Zero-PII Safe · No client names or HMIS IDs</span>
          </span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold">
          Housing Pool & RentCafé Voucher Navigator
        </h1>
        <p className="text-sm sm:text-base text-[#E2F4F1] leading-relaxed max-w-3xl">
          <LinkedText
            tone="on-dark"
            text="Because WeHOPE provides temporary placement and partners like HomeFirst cover security deposits, use these tools side-by-side with guests to unlock every eligible RentCafé voucher pathway."
          />
        </p>
      </section>

      {staffTab === 'unlocker' && (
        <section className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Step 1 Criteria */}
          <div className="lg:col-span-5 bg-white border border-[#E6E2DA] rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#E6E2DA] pb-3">
              <div>
                <h2 className="text-base font-semibold text-[#18181B]">
                  1. Anonymized Guest Factors
                </h2>
                <p className="text-xs text-[#57534E] mt-0.5">
                  Check all criteria that apply during intake.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onChangeCriteria(DEFAULT_ELIGIBILITY_CRITERIA)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E] hover:text-[#18181B] min-h-[36px] px-2"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {CRITERIA_OPTIONS.map((item) => {
                const checked = criteria[item.key];
                return (
                  <label
                    key={item.key}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors min-h-[48px] ${
                      checked
                        ? 'border-[#0F6E66] bg-[#F3FAF8]'
                        : 'border-[#E6E2DA] bg-[#FAF8F4] hover:bg-[#F3EFE7]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        onChangeCriteria({ ...criteria, [item.key]: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#0F6E66] shrink-0"
                    />
                    <span className="text-sm font-medium text-[#18181B]">{item.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Right: Step 2 RentCafe Blueprint */}
          <div className="lg:col-span-7 bg-white border border-[#E6E2DA] rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E2DA] pb-3">
              <div>
                <h2 className="text-base font-semibold text-[#0F6E66]">
                  2. RentCafé Selection Blueprint
                </h2>
                <p className="text-xs text-[#57534E] mt-0.5 tabular-nums">
                  {unlockedVouchers.length} Voucher Options Unlocked
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyBlueprint}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#D6D0C4] bg-white text-[#18181B] hover:bg-[#F7F5F0] transition-colors whitespace-nowrap"
              >
                {copiedBlueprint ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0F6E66]" aria-hidden="true" />
                    <span>Blueprint Copied</span>
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Blueprint</span>
                  </>
                )}
              </button>
            </div>

            <div className="divide-y divide-[#E6E2DA]">
              {unlockedVouchers.map((voucher) => (
                <div key={voucher.code} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#18181B]">{voucher.code}</h3>
                    <span
                      className={`text-xs font-semibold whitespace-nowrap ${
                        voucher.priority === 'Fast-Track'
                          ? 'text-[#0F6E66]'
                          : voucher.priority === 'High Priority'
                            ? 'text-[#9A3412]'
                            : 'text-[#57534E]'
                      }`}
                    >
                      {voucher.priority === 'Fast-Track' && (
                        <Sparkles className="w-3 h-3 inline mr-1 -mt-0.5" aria-hidden="true" />
                      )}
                      {voucher.priority}
                    </span>
                  </div>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    <LinkedText text={voucher.reason} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {staffTab === 'simulator' && (
        <section className="space-y-6">
          <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#78350F]">
              <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Training Simulator · Safe Practice Screen (Sample Persona)</span>
            </div>
            <button
              type="button"
              onClick={onToggleCoachTips}
              aria-pressed={coachTipsOn}
              className="min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-white border border-[#FCD34D] text-[#78350F] hover:bg-[#FEF3C7] transition-colors whitespace-nowrap"
            >
              Coach Tips: {coachTipsOn ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="bg-white border border-[#E6E2DA] rounded-2xl p-6 sm:p-8 space-y-6">
            {/* Step Progress Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E2DA] pb-4">
              <div className="flex flex-wrap items-center gap-2">
                {SIMULATOR_SCREENS.map((screen, idx) => {
                  const isCurrent = idx === simIndex;
                  return (
                    <button
                      key={screen.step}
                      type="button"
                      onClick={() => onChangeSimIndex(idx)}
                      className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap tabular-nums ${
                        isCurrent
                          ? 'bg-[#0F6E66] text-white'
                          : 'bg-[#F7F5F0] text-[#57534E] hover:text-[#18181B]'
                      }`}
                    >
                      Screen {screen.step}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-[#57534E] tabular-nums">
                Screen {simIndex + 1} of {SIMULATOR_SCREENS.length} · RentCafé Side-by-Side
                Walkthrough
              </span>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#18181B]">
                {currentScreen.title}
              </h2>

              <div className="space-y-2">
                <label
                  htmlFor="simulator-sample-field"
                  className="block text-xs font-semibold text-[#44403C]"
                >
                  {currentScreen.fieldLabel}
                </label>
                <input
                  id="simulator-sample-field"
                  type="text"
                  readOnly
                  value={
                    currentScreen.practiceOptions
                      ? formatSimulatorPracticeSummary(practiceSelections)
                      : currentScreen.sampleValue
                  }
                  className="w-full min-h-[44px] px-4 py-3 text-sm bg-[#FAF8F4] border border-[#D6D0C4] rounded-xl text-[#18181B] font-medium"
                />
              </div>

              {currentScreen.practiceOptions && (
                <div className="pt-2 space-y-2.5">
                  <p className="text-xs font-semibold text-[#44403C]">
                    Practice Selecting All Eligible Vouchers ({practiceSelections.length} selected)
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {currentScreen.practiceOptions.map((option) => {
                      const active = practiceSelections.includes(option);
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer text-sm ${
                            active
                              ? 'border-[#0F6E66] bg-[#F3FAF8] text-[#18181B] font-medium'
                              : 'border-[#E6E2DA] bg-white text-[#44403C]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => togglePracticeOption(option)}
                            className="w-4 h-4 accent-[#0F6E66]"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {coachTipsOn && (
                <div className="p-4 rounded-xl bg-[#F3FAF8] border border-[#B7DFD9] text-sm text-[#11423D] leading-relaxed">
                  <strong className="font-semibold">Case Manager Tip:</strong>{' '}
                  <LinkedText text={currentScreen.coachTip} />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E6E2DA]">
              <button
                type="button"
                disabled={simIndex === 0}
                onClick={() =>
                  onChangeSimIndex(getNextSimulatorIndex(simIndex, SIMULATOR_SCREENS.length, 'prev'))
                }
                className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg border border-[#D6D0C4] bg-white text-[#18181B] hover:bg-[#F7F5F0] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Previous Screen
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeSimIndex(getNextSimulatorIndex(simIndex, SIMULATOR_SCREENS.length, 'next'))
                }
                className="min-h-[44px] px-5 py-2 text-sm font-semibold rounded-lg bg-[#0F6E66] text-white hover:bg-[#0C5A53] transition-colors"
              >
                {simIndex === SIMULATOR_SCREENS.length - 1
                  ? 'Restart Walkthrough'
                  : 'Save & Next Screen'}
              </button>
            </div>
          </div>
        </section>
      )}

      {staffTab === 'bridge' && (
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#18181B]">
              Partner Lanes & Security Deposit Bridge
            </h2>
            <p className="text-sm text-[#44403C] max-w-2xl leading-relaxed">
              Understanding exact partner boundaries prevents delays when a guest gets pulled from
              the housing pool.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PARTNER_LANES.map((lane) => (
              <article
                key={lane.stepNumber}
                className="bg-white border border-[#E6E2DA] rounded-2xl p-6 space-y-2.5"
              >
                <span className="text-xs font-mono text-[#57534E] tabular-nums">
                  {lane.stepNumber}. {lane.role}
                </span>
                <h3 className="text-lg font-semibold text-[#0F6E66]">
                  <LinkedText text={lane.partner} />
                </h3>
                <p className="text-sm text-[#292524] leading-relaxed">
                  <LinkedText text={lane.description} />
                </p>
              </article>
            ))}
          </div>

          <div className="bg-white border border-[#E6E2DA] rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6E2DA] pb-3">
              <div>
                <h3 className="text-base font-semibold text-[#18181B]">
                  Deposit Handoff Readiness Checklist
                </h3>
                <p className="text-xs text-[#57534E] mt-0.5">
                  <LinkedText text="Verify all 3 items before sending a warm handoff to HomeFirst or move-in partners." />
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0F6E66] tabular-nums">
                {handoffChecks.length} of {DEPOSIT_HANDOFF_CHECKLIST.length} Verified
              </span>
            </div>

            <div className="space-y-2.5">
              {DEPOSIT_HANDOFF_CHECKLIST.map((item) => {
                const checked = handoffChecks.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#0F6E66] bg-[#F3FAF8]'
                        : 'border-[#E6E2DA] bg-[#FAF8F4] hover:bg-[#F3EFE7]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleHandoffCheck(item.id)}
                      className="w-4 h-4 accent-[#0F6E66] mt-0.5 shrink-0"
                    />
                    <div className="space-y-0.5 min-w-0">
                      <span className="text-sm font-medium text-[#18181B] flex items-center gap-1.5 flex-wrap">
                        <span>
                          <LinkedText text={item.label} />
                        </span>
                        {checked && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0F6E66]" aria-hidden="true" />
                        )}
                      </span>
                      <p className="text-xs text-[#57534E]">
                        <LinkedText text={item.note} />
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
