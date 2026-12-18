import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ClipboardCheck,
  DollarSign,
  Globe,
  HelpCircle,
  Home,
  Info,
  Laptop,
  ListChecks,
  LogOut,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  User,
  Users,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { OFFICIAL_URLS } from '../utils/linkifyText';
import { LinkedText, OfficialExternalLink } from './LinkedText';

interface Member {
  id: string;
  name: string;
  relationship: string;
  age: string;
}

interface SimulatorViewProps {
  simIndex: number;
  onChangeSimIndex: (next: number) => void;
  coachTipsOn: boolean;
  onToggleCoachTips: () => void;
}

const STEPS = [
  { id: 1, title: 'Language Selection' },
  { id: 2, title: 'Welcome Page' },
  { id: 3, title: 'Household Members' },
  { id: 4, title: 'Household Income' },
  { id: 5, title: 'Interest List Preferences' },
  { id: 6, title: 'Interest Lists' },
  { id: 7, title: 'Review & Submit' },
] as const;

const PORTAL_LANGUAGES = [
  { id: 'English', native: 'English', note: 'Default portal language' },
  { id: 'Spanish', native: 'Español', note: 'Traducción disponible en el portal' },
  { id: 'Vietnamese', native: 'Tiếng Việt', note: 'Hỗ trợ tiếng Việt trên cổng thông tin' },
  { id: 'Chinese', native: '中文 (繁體 / 简体)', note: 'Traditional & Simplified Chinese' },
  { id: 'Tagalog', native: 'Tagalog', note: 'Filipino language support' },
];

const INCOME_TYPES = [
  'Wages & Salary',
  'Unemployment',
  'TANF',
  'Pension',
  'SSI / SSDI',
  'Child Support',
  'Family Contributions',
];

const UNIT_SIZES = ['Studio', '1 Bedroom', '2 Bedrooms', '3+ Bedrooms'];

const INTEREST_LIST_OPTIONS = [
  {
    id: 'hcv',
    label: 'Housing Choice Voucher (HCV / Section 8)',
    category: 'Select First · RentCafé Open List',
    note: 'Portable voucher usable with private landlords across Santa Clara County.',
  },
  {
    id: 'pbv',
    label: 'Project-Based Vouchers (PBV)',
    category: 'Add Second · Property-Specific Lists',
    note: 'Tied to specific affordable developments; often moves faster than HCV alone.',
  },
  {
    id: 'mainstream',
    label: 'Mainstream Vouchers (Adults 18–61 w/ Disability)',
    category: 'Partner Referral Awareness',
    note: 'Coordinate with a case manager or regional center if an adult household member has a qualifying disability.',
  },
  {
    id: 'vash',
    label: 'HUD-VASH (U.S. Military Veterans)',
    category: 'VA Referral Pathway',
    note: 'Handled through VA Palo Alto / Santa Clara County Veterans Services alongside RentCafé.',
  },
  {
    id: 'fup',
    label: 'FUP / FYI (Transition-Age Youth 18–24)',
    category: 'DFCS / Partner Referral',
    note: 'For eligible youth with foster care history or families referred through DFCS.',
  },
];

const STEP_COACH_TIPS: Record<number, string> = {
  1: 'Pick the language you are most comfortable reading before starting. You can switch languages on SCCHA RentCafé at any time without losing your progress.',
  2: 'When creating a real account at portal.scchousingauthority.org, choose "I do NOT have a registration code" and use a personal email you control long-term.',
  3: 'List every person who will live in the unit—including children and dependents—so SCCHA calculates the correct bedroom size and 50% AMI income limit.',
  4: 'Enter gross income before taxes. If your household currently has $0 income, enter 0 rather than leaving the field blank—entering $0 does not disqualify you and aligns with the SCCHA Zero-Income Affidavit process.',
  5: 'Select every bedroom size that fits your household and check the Santa Clara County Live/Work Local Preference if anyone in your household lived or worked in the county within the last 5 years.',
  6: 'Critical Order Rule: select Housing Choice Voucher (HCV / Section 8) first, then add Project-Based Voucher (PBV) lists to maximize your lottery chances.',
  7: 'After submitting on the real SCCHA portal, save your confirmation number and set a calendar reminder every 180 days (6 months) so your active pool profile never expires.',
};

const DEFAULT_MEMBERS: Member[] = [
  { id: '1', name: 'Sample Applicant', relationship: 'Head of Household', age: '35' },
];

export function SimulatorView({
  simIndex,
  onChangeSimIndex,
  coachTipsOn,
  onToggleCoachTips,
}: SimulatorViewProps) {
  const { t } = useLanguage();
  const { simulator } = t;

  // Map 0-based simIndex from App state to 1-based step (1..7)
  const currentStep = Math.min(STEPS.length, Math.max(1, simIndex + 1));
  const setCurrentStep = (stepNumber: number) => {
    const clamped = Math.min(STEPS.length, Math.max(1, stepNumber));
    setSubmitted(false);
    setSessionPaused(false);
    onChangeSimIndex(clamped - 1);
  };

  // Step 1 State: Portal Language
  const [portalLanguage, setPortalLanguage] = useState<string>('English');

  // Step 2 State: Welcome & Registration Checks
  const [noRegCodeConfirmed, setNoRegCodeConfirmed] = useState<boolean>(true);
  const [localPreference, setLocalPreference] = useState<boolean>(true);

  // Step 3 State: Household Members
  const [members, setMembers] = useState<Member[]>(DEFAULT_MEMBERS);
  const [newName, setNewName] = useState('');
  const [newRel, setNewRel] = useState('Spouse / Partner');
  const [newAge, setNewAge] = useState('');

  // Step 4 State: Household Income
  const [frequency, setFrequency] = useState<'yearly' | 'monthly'>('yearly');
  const [amount, setAmount] = useState<string>('46000');
  const [showHelper, setShowHelper] = useState<boolean>(false);

  // Step 5 State: Preferences
  const [selectedUnits, setSelectedUnits] = useState<string[]>(['1 Bedroom', '2 Bedrooms']);
  const [accessibleUnit, setAccessibleUnit] = useState<boolean>(false);

  // Step 6 State: Interest Lists
  const [selectedLists, setSelectedLists] = useState<string[]>(['hcv', 'pbv']);

  // Step 7 & Session Feedback State (replaces window.alert)
  const [renewalReminderConfirmed, setRenewalReminderConfirmed] = useState<boolean>(true);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [sessionPaused, setSessionPaused] = useState<boolean>(false);

  const numericAmount = parseFloat(amount.replace(/,/g, '')) || 0;
  const calculatedAnnual = frequency === 'yearly' ? numericAmount : numericAmount * 12;
  const calculatedMonthly = frequency === 'monthly' ? numericAmount : numericAmount / 12;
  const progressPercent = Math.round((currentStep / STEPS.length) * 100);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9.]/g, '');
    setAmount(rawValue);
  };

  const addMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newAge.trim()) return;
    setMembers((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: newName.trim(),
        relationship: newRel,
        age: newAge.trim(),
      },
    ]);
    setNewName('');
    setNewAge('');
  };

  const removeMember = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const toggleUnit = (unit: string) => {
    setSelectedUnits((prev) =>
      prev.includes(unit) ? prev.filter((u) => u !== unit) : [...prev, unit]
    );
  };

  const toggleInterestList = (listId: string) => {
    setSelectedLists((prev) =>
      prev.includes(listId) ? prev.filter((id) => id !== listId) : [...prev, listId]
    );
  };

  const handleResetPractice = () => {
    setPortalLanguage('English');
    setNoRegCodeConfirmed(true);
    setLocalPreference(true);
    setMembers(DEFAULT_MEMBERS);
    setNewName('');
    setNewRel('Spouse / Partner');
    setNewAge('');
    setFrequency('yearly');
    setAmount('46000');
    setShowHelper(false);
    setSelectedUnits(['1 Bedroom', '2 Bedrooms']);
    setAccessibleUnit(false);
    setSelectedLists(['hcv', 'pbv']);
    setRenewalReminderConfirmed(true);
    setSubmitted(false);
    setSessionPaused(false);
    onChangeSimIndex(3); // Return to Step 4 (Household Income)
  };

  const selectedListObjects = INTEREST_LIST_OPTIONS.filter((opt) =>
    selectedLists.includes(opt.id)
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Simulator Hero Banner */}
      <section className="bg-[#EEF2FF] border border-[#C7D2FE] rounded-2xl p-4 sm:p-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-3.5 sm:gap-4">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-white border border-[#C7D2FE] flex items-center justify-center shrink-0">
            <Laptop className="w-5 h-5 text-[#3730A3]" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 sm:space-y-2 min-w-0">
            <p className="text-xs font-semibold text-[#3730A3]">{simulator.eyebrow}</p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              <LinkedText tone="indigo" text={simulator.title} />
            </h1>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-2xl">
              {simulator.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">
          <button
            type="button"
            onClick={handleResetPractice}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-white border border-[#C7D2FE] text-[#334155] hover:bg-[#F8FAFC] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Reset Sample</span>
          </button>
          <button
            type="button"
            onClick={onToggleCoachTips}
            aria-pressed={coachTipsOn}
            className="min-h-[44px] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-white border border-[#C7D2FE] text-[#3730A3] hover:bg-[#E0E7FF] transition-colors whitespace-nowrap text-center"
          >
            {coachTipsOn ? simulator.coachTipsOn : simulator.coachTipsOff}
          </button>
        </div>
      </section>

      {/* Interactive Compliance Portal Frame */}
      <section
        aria-label="Simulated Compliance Portal Pre-Application"
        className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
      >
        {/* Simulated Portal Top Header */}
        <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="bg-teal-600 text-white p-2 rounded-lg shrink-0">
              <Home className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex flex-wrap items-center gap-x-2 text-sm">
              <span className="font-semibold text-slate-900 tracking-tight whitespace-nowrap">
                Compliance Portal
              </span>
              <span className="hidden sm:inline text-slate-300" aria-hidden="true">
                /
              </span>
              <span className="hidden sm:inline text-slate-500 truncate">
                Interest List Pre-Application
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-xs text-slate-600 tabular-nums">
              <User className="w-3.5 h-3.5 text-teal-600 shrink-0" aria-hidden="true" />
              <span className="font-semibold text-slate-800">Sample Applicant</span>
              <span className="text-slate-400">(Practice ID)</span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span>San Jose, CA</span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="text-teal-700 font-medium">{simulator.samplePersona}</span>
            </div>
            <button
              type="button"
              onClick={() => setSessionPaused((prev) => !prev)}
              className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-slate-600 hover:text-rose-700 transition-colors px-3 py-1.5 rounded-lg hover:bg-rose-50 whitespace-nowrap"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>{sessionPaused ? 'Resume Practice' : 'Log Out'}</span>
            </button>
          </div>
        </div>

        {/* Inline Logout / Saved Session Banner (replaces window.alert) */}
        {sessionPaused && (
          <div
            role="status"
            className="mx-4 sm:mx-6 mt-5 p-4 rounded-xl bg-teal-50 border border-teal-200 flex flex-wrap items-center justify-between gap-3 text-sm text-teal-900"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" aria-hidden="true" />
              <span>
                <strong>Practice session saved.</strong> In the real SCCHA portal, logging out saves
                your draft so you can return later—remember to log back in at least every 6 months.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSessionPaused(false)}
              className="min-h-[40px] px-4 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition-colors whitespace-nowrap"
            >
              Continue Practice
            </button>
          </div>
        )}

        {/* Main 2-Column Portal Grid */}
        <div className="p-3.5 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8">
          {/* Mobile Horizontal Stepper (keeps form above the fold) */}
          <div className="lg:hidden">
            <nav
              aria-label={simulator.screensAria}
              className="flex overflow-x-auto gap-1.5 pb-1 no-scrollbar snap-x"
            >
              {STEPS.map((step) => {
                const isCompleted = step.id < currentStep || submitted;
                const isCurrent = step.id === currentStep && !submitted;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setCurrentStep(step.id)}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`snap-start shrink-0 min-h-[44px] inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${
                      isCurrent
                        ? 'bg-teal-600 border-teal-600 text-white'
                        : isCompleted
                          ? 'bg-teal-50 border-teal-200 text-teal-900'
                          : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <span className="font-mono tabular-nums">0{step.id}</span>
                    <span>{step.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Desktop Left Navigation Stepper */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h2 className="text-xs font-semibold text-slate-500 mb-3 px-2">
                Application Steps
              </h2>
              <nav aria-label={simulator.screensAria} className="space-y-1">
                {STEPS.map((step) => {
                  const isCompleted = step.id < currentStep || submitted;
                  const isCurrent = step.id === currentStep && !submitted;

                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setCurrentStep(step.id)}
                      aria-current={isCurrent ? 'step' : undefined}
                      className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition-colors ${
                        isCurrent
                          ? 'bg-teal-50 text-teal-900 font-semibold border border-teal-200'
                          : isCompleted
                            ? 'text-slate-700 hover:bg-slate-50'
                            : 'text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" aria-hidden="true" />
                      ) : isCurrent ? (
                        <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold shrink-0 tabular-nums">
                          {step.id}
                        </span>
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">{step.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Form Stage */}
          <div className="lg:col-span-8 xl:col-span-9 flex flex-col">
            {/* Progress Bar */}
            <div className="mb-4 sm:mb-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-2">
                <span className="font-semibold text-teal-700 tabular-nums">
                  Step {currentStep} of {STEPS.length} · {STEPS[currentStep - 1].title}
                </span>
                <span className="font-semibold text-slate-700 tabular-nums">
                  {submitted ? 100 : progressPercent}% Complete
                </span>
              </div>
              <div
                className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={submitted ? 100 : progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Pre-application completion progress"
              >
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${submitted ? 100 : progressPercent}%` }}
                />
              </div>
            </div>

            {/* Active Step Form Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-8 flex-1 flex flex-col justify-between">
              <div className="space-y-6">
                {/* STEP 1: LANGUAGE SELECTION */}
                {currentStep === 1 && (
                  <div>
                    <div className="border-b border-slate-100 pb-5 mb-6">
                      <div className="flex items-center gap-2 text-teal-700 text-xs font-semibold mb-1">
                        <Globe className="w-4 h-4" aria-hidden="true" />
                        <span>Portal Language</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Language Selection
                      </h2>
                      <p className="text-slate-500 mt-1 text-sm">
                        Choose your preferred language for reading prompts and confirmation notices.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {PORTAL_LANGUAGES.map((lang) => {
                        const active = portalLanguage === lang.id;
                        return (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => setPortalLanguage(lang.id)}
                            aria-pressed={active}
                            className={`min-h-[56px] p-4 rounded-xl border text-left transition-colors flex items-center justify-between gap-3 ${
                              active
                                ? 'bg-teal-50 border-teal-500 text-teal-900'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            <div>
                              <p className="font-semibold text-sm text-slate-900">{lang.native}</p>
                              <p className="text-xs text-slate-500 mt-0.5">{lang.note}</p>
                            </div>
                            {active ? (
                              <CheckCircle2
                                className="w-5 h-5 text-teal-600 shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <Circle
                                className="w-5 h-5 text-slate-300 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 2: WELCOME PAGE */}
                {currentStep === 2 && (
                  <div>
                    <div className="border-b border-slate-100 pb-5 mb-6">
                      <div className="flex items-center gap-2 text-teal-700 text-xs font-semibold mb-1">
                        <Home className="w-4 h-4" aria-hidden="true" />
                        <span>Pre-Application Overview</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Welcome to the Interest List Pre-Application
                      </h2>
                      <p className="text-slate-500 mt-1 text-sm">
                        Review these quick setup confirmations before entering household details.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 min-h-[52px]">
                        <input
                          type="checkbox"
                          checked={noRegCodeConfirmed}
                          onChange={(e) => setNoRegCodeConfirmed(e.target.checked)}
                          className="w-4 h-4 mt-0.5 accent-teal-600 rounded shrink-0"
                        />
                        <div className="text-sm">
                          <p className="font-semibold text-slate-900">
                            New Account Rule: “I do NOT have a registration code”
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            First-time SCCHA RentCafé applicants select “I do NOT have a registration
                            code” when registering with a personal email.
                          </p>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 min-h-[52px]">
                        <input
                          type="checkbox"
                          checked={localPreference}
                          onChange={(e) => setLocalPreference(e.target.checked)}
                          className="w-4 h-4 mt-0.5 accent-teal-600 rounded shrink-0"
                        />
                        <div className="text-sm">
                          <p className="font-semibold text-slate-900">
                            Santa Clara County Live / Work Local Preference
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Check this if the head of household or spouse currently lives or works
                            in Santa Clara County (or did within the last 5 years).
                          </p>
                        </div>
                      </label>
                    </div>

                    <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
                      <p className="font-semibold text-slate-800">Sample Applicant Profile Active</p>
                      <p>
                        Sample Applicant · Practice Mode · San Jose, CA · Practice data never
                        leaves your browser.
                      </p>
                    </div>
                  </div>
                )}

                {/* STEP 3: HOUSEHOLD MEMBERS */}
                {currentStep === 3 && (
                  <div>
                    <div className="border-b border-slate-100 pb-5 mb-6">
                      <div className="flex items-center gap-2 text-teal-700 text-xs font-semibold mb-1">
                        <Users className="w-4 h-4" aria-hidden="true" />
                        <span>Household Composition</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Household Members
                      </h2>
                      <p className="text-slate-500 mt-1 text-sm">
                        List everyone who will live in the unit with you.
                      </p>
                    </div>

                    {/* Member List */}
                    <div className="space-y-3 mb-6">
                      {members.map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200"
                        >
                          <div>
                            <p className="font-semibold text-slate-900">{member.name}</p>
                            <p className="text-xs text-slate-500 tabular-nums">
                              {member.relationship} · Age {member.age}
                            </p>
                          </div>
                          {member.id !== '1' && (
                            <button
                              type="button"
                              onClick={() => removeMember(member.id)}
                              aria-label={`Remove ${member.name}`}
                              className="min-h-[40px] min-w-[40px] flex items-center justify-center text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Add Member Form */}
                    <form
                      onSubmit={addMember}
                      className="p-3.5 sm:p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 grid grid-cols-1 sm:grid-cols-12 gap-3"
                    >
                      <input
                        type="text"
                        placeholder="Full Name"
                        aria-label="Member full name"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="sm:col-span-5 min-h-[44px] px-3 py-2 text-base sm:text-sm bg-white border border-slate-300 rounded-lg outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                      />
                      <select
                        value={newRel}
                        aria-label="Member relationship"
                        onChange={(e) => setNewRel(e.target.value)}
                        className="sm:col-span-4 min-h-[44px] px-3 py-2 text-base sm:text-sm bg-white border border-slate-300 rounded-lg outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                      >
                        <option>Spouse / Partner</option>
                        <option>Child / Dependent</option>
                        <option>Parent / Relative</option>
                        <option>Other Adult</option>
                      </select>
                      <input
                        type="number"
                        min={0}
                        max={120}
                        placeholder="Age"
                        aria-label="Member age"
                        value={newAge}
                        onChange={(e) => setNewAge(e.target.value)}
                        className="sm:col-span-2 min-h-[44px] px-3 py-2 text-base sm:text-sm bg-white border border-slate-300 rounded-lg outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 tabular-nums"
                      />
                      <button
                        type="submit"
                        aria-label="Add household member"
                        title="Add Member"
                        className="sm:col-span-1 min-h-[44px] flex items-center justify-center gap-2 bg-teal-600 text-white text-sm font-semibold rounded-lg py-2 px-3 hover:bg-teal-700 transition-colors"
                      >
                        <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="sm:hidden">Add Member</span>
                      </button>
                    </form>
                  </div>
                )}

                {/* STEP 4: HOUSEHOLD INCOME */}
                {currentStep === 4 && (
                  <div>
                    <div className="border-b border-slate-100 pb-5 mb-6">
                      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Household Income
                      </h2>
                      <p className="text-slate-500 mt-1 text-sm sm:text-base">
                        Enter the total gross amount (before taxes) your household receives.
                      </p>
                    </div>

                    <div className="max-w-md space-y-5">
                      <div>
                        <p className="block text-xs font-semibold text-slate-600 mb-2">
                          How would you like to enter this?
                        </p>
                        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
                          <button
                            type="button"
                            onClick={() => setFrequency('yearly')}
                            aria-pressed={frequency === 'yearly'}
                            className={`min-h-[40px] py-2 px-3 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                              frequency === 'yearly'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Yearly (Annual)
                          </button>
                          <button
                            type="button"
                            onClick={() => setFrequency('monthly')}
                            aria-pressed={frequency === 'monthly'}
                            className={`min-h-[40px] py-2 px-3 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                              frequency === 'monthly'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Monthly
                          </button>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <label
                            htmlFor="income-input"
                            className="block text-sm font-semibold text-slate-800"
                          >
                            {frequency === 'yearly'
                              ? 'Annual Gross Income'
                              : 'Monthly Gross Income'}{' '}
                            <span className="text-rose-500">*</span>
                          </label>
                          <button
                            type="button"
                            onClick={() => setAmount('0')}
                            className="text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap"
                          >
                            Practice $0 Income
                          </button>
                        </div>

                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <DollarSign className="h-5 w-5 text-slate-400" aria-hidden="true" />
                          </div>
                          <input
                            id="income-input"
                            type="text"
                            inputMode="decimal"
                            value={amount}
                            onChange={handleAmountChange}
                            placeholder="0.00"
                            className="block w-full min-h-[52px] pl-11 pr-16 py-3.5 text-lg font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all outline-none tabular-nums"
                          />
                          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                            <span className="text-xs font-medium text-slate-500">
                              {frequency === 'yearly' ? '/ yr' : '/ mo'}
                            </span>
                          </div>
                        </div>

                        {frequency === 'monthly' && numericAmount > 0 && (
                          <p className="mt-2.5 text-xs text-teal-800 font-medium tabular-nums">
                            Estimated Annual Total: $
                            {calculatedAnnual.toLocaleString('en-US', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}{' '}
                            / year
                          </p>
                        )}
                        {frequency === 'yearly' && numericAmount > 0 && (
                          <p className="mt-2.5 text-xs text-slate-500 font-medium tabular-nums">
                            Equivalent Monthly Gross: $
                            {calculatedMonthly.toLocaleString('en-US', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}{' '}
                            / month
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Collapsible Helper & Reassurance */}
                    <div className="mt-8 space-y-4">
                      <div className="border border-slate-200 rounded-xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setShowHelper((prev) => !prev)}
                          aria-expanded={showHelper}
                          className="w-full min-h-[48px] flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-slate-100/80 transition-colors text-left"
                        >
                          <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                            <HelpCircle className="w-4 h-4 text-teal-600 shrink-0" aria-hidden="true" />
                            What counts as household income?
                          </span>
                          {showHelper ? (
                            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronDown
                              className="w-4 h-4 text-slate-500 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>

                        {showHelper && (
                          <div className="p-4 bg-white border-t border-slate-100 space-y-3">
                            <p className="text-xs text-slate-600">
                              Include all gross income sources received by adult members of your
                              household:
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-slate-700">
                              {INCOME_TYPES.map((type) => (
                                <li
                                  key={type}
                                  className="py-1 border-b border-slate-100 font-medium"
                                >
                                  {type}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 text-blue-900">
                        <ShieldCheck
                          className="w-5 h-5 text-blue-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-xs sm:text-sm leading-relaxed text-blue-900">
                          <strong>Good to know:</strong> Entering your income here does not
                          automatically disqualify you or negatively affect how applications are
                          selected.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 5: INTEREST LIST PREFERENCES */}
                {currentStep === 5 && (
                  <div>
                    <div className="border-b border-slate-100 pb-5 mb-6">
                      <div className="flex items-center gap-2 text-teal-700 text-xs font-semibold mb-1">
                        <Building2 className="w-4 h-4" aria-hidden="true" />
                        <span>Housing Needs</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Interest List Preferences
                      </h2>
                      <p className="text-slate-500 mt-1 text-sm">
                        Select all bedroom sizes your household would like to be considered for.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                      {UNIT_SIZES.map((unit) => {
                        const active = selectedUnits.includes(unit);
                        return (
                          <button
                            key={unit}
                            type="button"
                            onClick={() => toggleUnit(unit)}
                            aria-pressed={active}
                            className={`min-h-[52px] p-4 rounded-xl border text-center font-semibold text-sm transition-colors ${
                              active
                                ? 'bg-teal-50 border-teal-500 text-teal-900'
                                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            {unit}
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-3">
                      <label className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 min-h-[52px]">
                        <input
                          type="checkbox"
                          checked={accessibleUnit}
                          onChange={(e) => setAccessibleUnit(e.target.checked)}
                          className="w-4 h-4 accent-teal-600 rounded shrink-0"
                        />
                        <span className="text-sm text-slate-800 font-medium">
                          Request ADA / mobility-accessible unit features
                        </span>
                      </label>

                      <label className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 min-h-[52px]">
                        <input
                          type="checkbox"
                          checked={localPreference}
                          onChange={(e) => setLocalPreference(e.target.checked)}
                          className="w-4 h-4 accent-teal-600 rounded shrink-0"
                        />
                        <span className="text-sm text-slate-800 font-medium">
                          Apply Santa Clara County Live / Work Local Preference
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* STEP 6: INTEREST LISTS */}
                {currentStep === 6 && (
                  <div>
                    <div className="border-b border-slate-100 pb-5 mb-6">
                      <div className="flex items-center gap-2 text-teal-700 text-xs font-semibold mb-1">
                        <ListChecks className="w-4 h-4" aria-hidden="true" />
                        <span>Voucher Programs · {selectedLists.length} selected</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Interest Lists
                      </h2>
                      <p className="text-slate-500 mt-1 text-sm">
                        Practice choosing every SCCHA voucher interest list your household qualifies
                        for. Select HCV first, then add PBV lists.
                      </p>
                    </div>

                    <div className="space-y-3">
                      {INTEREST_LIST_OPTIONS.map((option) => {
                        const checked = selectedLists.includes(option.id);
                        return (
                          <label
                            key={option.id}
                            className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-colors min-h-[56px] ${
                              checked
                                ? 'border-teal-500 bg-teal-50/70'
                                : 'border-slate-200 bg-white hover:bg-slate-50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleInterestList(option.id)}
                              className="w-4 h-4 mt-1 accent-teal-600 rounded shrink-0"
                            />
                            <div className="space-y-0.5">
                              <p className="text-sm font-semibold text-slate-900">{option.label}</p>
                              <p className="text-xs font-medium text-teal-700">{option.category}</p>
                              <p className="text-xs text-slate-600 leading-relaxed">{option.note}</p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 7: REVIEW & SUBMIT */}
                {currentStep === 7 && (
                  <div>
                    <div className="border-b border-slate-100 pb-5 mb-6">
                      <div className="flex items-center gap-2 text-teal-700 text-xs font-semibold mb-1">
                        <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                        <span>Final Verification</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Review &amp; Submit
                      </h2>
                      <p className="text-slate-500 mt-1 text-sm">
                        Double-check your practice pre-application summary before submitting.
                      </p>
                    </div>

                    {submitted ? (
                      <div
                        role="status"
                        className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-4"
                      >
                        <div className="flex items-start gap-3">
                          <CheckCircle2
                            className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div className="space-y-1">
                            <h3 className="text-lg font-bold text-emerald-950">
                              Practice Pre-Application Submitted
                            </h3>
                            <p className="text-sm text-emerald-900 leading-relaxed">
                              Great job walking through the RentCafé compliance portal flow. Sample
                              confirmation ID:{' '}
                              <span className="font-mono font-semibold">PRAC-SAMPLE-2026</span>.
                              Nothing was submitted to SCCHA—use the official portal link below when
                              you are ready to apply for real.
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={handleResetPractice}
                            className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
                          >
                            Start New Practice Walkthrough
                          </button>
                          <button
                            type="button"
                            onClick={() => setSubmitted(false)}
                            className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-900 text-sm font-semibold hover:bg-emerald-100/50 transition-colors"
                          >
                            Edit Summary
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-5">
                        <dl className="bg-slate-50 rounded-xl border border-slate-200 divide-y divide-slate-200 text-sm">
                          <div className="px-4 py-3 flex flex-wrap justify-between gap-2">
                            <dt className="text-slate-500">Portal Language</dt>
                            <dd className="font-semibold text-slate-900">{portalLanguage}</dd>
                          </div>
                          <div className="px-4 py-3 flex flex-wrap justify-between gap-2">
                            <dt className="text-slate-500">Household Size</dt>
                            <dd className="font-semibold text-slate-900 tabular-nums">
                              {members.length} {members.length === 1 ? 'member' : 'members'} (
                              {members.map((m) => m.name).join(', ')})
                            </dd>
                          </div>
                          <div className="px-4 py-3 flex flex-wrap justify-between gap-2">
                            <dt className="text-slate-500">Annual Gross Income</dt>
                            <dd className="font-semibold text-slate-900 tabular-nums">
                              $
                              {calculatedAnnual.toLocaleString('en-US', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}{' '}
                              / yr
                            </dd>
                          </div>
                          <div className="px-4 py-3 flex flex-wrap justify-between gap-2">
                            <dt className="text-slate-500">Preferred Unit Sizes</dt>
                            <dd className="font-semibold text-slate-900">
                              {selectedUnits.length > 0 ? selectedUnits.join(', ') : 'None selected'}
                              {accessibleUnit ? ' · ADA Accessible Requested' : ''}
                            </dd>
                          </div>
                          <div className="px-4 py-3 flex flex-wrap justify-between gap-2">
                            <dt className="text-slate-500">Local Preference</dt>
                            <dd className="font-semibold text-slate-900">
                              {localPreference
                                ? 'Santa Clara County Live / Work Enabled'
                                : 'Not selected'}
                            </dd>
                          </div>
                          <div className="px-4 py-3 flex flex-col gap-1">
                            <dt className="text-slate-500">
                              Selected Interest Lists ({selectedListObjects.length})
                            </dt>
                            <dd className="font-semibold text-slate-900">
                              {selectedListObjects.length > 0
                                ? selectedListObjects.map((l) => l.label).join(' · ')
                                : 'None selected — go back to Step 6 to choose HCV & PBV'}
                            </dd>
                          </div>
                        </dl>

                        <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 min-h-[52px]">
                          <input
                            type="checkbox"
                            checked={renewalReminderConfirmed}
                            onChange={(e) => setRenewalReminderConfirmed(e.target.checked)}
                            className="w-4 h-4 mt-0.5 accent-teal-600 rounded shrink-0"
                          />
                          <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            I understand that on the real SCCHA portal I must log in at least once
                            every <strong>180 days (6 months)</strong> to keep my Interest List
                            profile active.
                          </span>
                        </label>
                      </div>
                    )}
                  </div>
                )}

                {/* Contextual Coach Tip (controlled by Coach Tips toggle) */}
                {coachTipsOn && (
                  <div className="p-4 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] text-sm text-[#312E81] flex items-start gap-3 leading-relaxed">
                    <Info className="w-4 h-4 text-[#3730A3] shrink-0 mt-1" aria-hidden="true" />
                    <p>
                      <strong className="font-semibold">{simulator.coachTipPrefix}</strong>{' '}
                      <LinkedText tone="indigo" text={STEP_COACH_TIPS[currentStep]} />
                    </p>
                  </div>
                )}
              </div>

              {/* Footer Navigation Buttons */}
              <div className="mt-8 pt-5 border-t border-slate-100 grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2.5 sm:gap-3">
                <button
                  type="button"
                  disabled={currentStep === 1}
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 sm:px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-medium text-sm hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Back</span>
                </button>

                {currentStep < STEPS.length ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 sm:px-6 py-2.5 rounded-xl bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 transition-colors whitespace-nowrap"
                  >
                    <span>Save &amp; Continue</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submitted}
                    onClick={() => setSubmitted(true)}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 sm:px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    <span>Submit Application</span>
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Portal Reminder */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-[#0F172A]">
              <LinkedText text={simulator.readyTitle} />
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              {simulator.readyBodyPrefix}{' '}
              <LinkedText text="scchousingauthority.org" /> {simulator.readyBodySuffix}
            </p>
          </div>
        </div>
        <OfficialExternalLink
          href={OFFICIAL_URLS.scchaPortal}
          domain="portal.scchousingauthority.org"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#99F6E4] bg-[#F0FDFA] text-xs hover:bg-[#CCFBF1] text-center sm:whitespace-nowrap shrink-0"
        >
          portal.scchousingauthority.org
        </OfficialExternalLink>
      </section>
    </div>
  );
}
