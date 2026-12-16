export type HouseholdProfileType = 'adult' | 'family' | 'youth' | 'veteran';
export type SleepSituation = 'unsheltered' | 'temporary' | 'at-risk';
export type CountySubRegion = 'central-sj' | 'north-county' | 'south-county';

export interface HomeFirstTriageInput {
  householdType: HouseholdProfileType;
  sleepSituation: SleepSituation;
  subRegion: CountySubRegion;
  chronicHomeless: boolean;
  hasDisability: boolean;
  fleeingDv: boolean;
  hasRentCafeProfile: boolean;
}

export interface HomeFirstReferralRoute {
  program: string;
  contact: string;
  tel?: string;
  action: string;
  urgency: 'Immediate Today' | 'Within 48 Hours' | 'Ongoing Pathway';
}

export interface HomeFirstTriagePlan {
  priorityTier: string;
  summaryNote: string;
  routes: HomeFirstReferralRoute[];
  hmisChecklist: string[];
  rentCafeSyncReminder: string;
}

export interface MoveInDepositInput {
  monthlyRent: string;
  requestedDeposit: string;
  firstMonthRent: string;
  moveInFees: string;
  clientContribution: string;
  subsidyContribution: string;
}

export interface MoveInDepositPlan {
  monthlyRent: number;
  requestedDeposit: number;
  firstMonthRent: number;
  moveInFees: number;
  totalMoveInCashNeeded: number;
  clientContribution: number;
  subsidyContribution: number;
  totalCoveredByOthers: number;
  hopeBridgeNeeded: number;
  exceedsOneMonthCap: boolean;
  capExcessAmount: number;
}

function parseCurrency(value: string): number {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return Math.round(parsed);
}

export function evaluateHomeFirstTriage(input: HomeFirstTriageInput): HomeFirstTriagePlan {
  const routes: HomeFirstReferralRoute[] = [];

  if (input.sleepSituation === 'unsheltered') {
    routes.push({
      program: 'HomeFirst Here4You Shelter Hotline',
      contact: '(408) 385-2400 · Daily 9 AM–7 PM',
      tel: 'tel:4083852400',
      action:
        'Call immediately for same-day Santa Clara County emergency shelter bed screening and intake.',
      urgency: 'Immediate Today',
    });
  }

  if (input.fleeingDv) {
    routes.push({
      program: 'Confidential DV & Crisis Coordinated Entry',
      contact: 'Call 211 or Santa Clara County OSH (408) 278-6400 · Request Confidential DV Routing',
      tel: 'tel:4082786400',
      action:
        'Use confidential comparable-database safety protocols; never enter shelter addresses in shared records.',
      urgency: 'Immediate Today',
    });
  }

  if (input.subRegion === 'north-county') {
    routes.push({
      program: 'WeHOPE Emergency Shelter & Dignity on Wheels',
      contact: '(650) 330-8000 · 1854 Bay Rd, East Palo Alto (or dial 211)',
      tel: 'tel:6503308000',
      action:
        'North County shelter intake, mobile showers/laundry, or Sunnyvale Community Services (408) 738-4321.',
      urgency: input.sleepSituation === 'unsheltered' ? 'Immediate Today' : 'Within 48 Hours',
    });
  }

  if (input.householdType === 'youth') {
    routes.push({
      program: 'Bill Wilson Center · Youth Coordinated Entry (18–24)',
      contact: '(408) 243-0222',
      tel: 'tel:4082430222',
      action:
        'Route transition-age youth for youth-specific shelter beds, FUP/FYI voucher screening, and TAY housing pools.',
      urgency: input.sleepSituation === 'unsheltered' ? 'Immediate Today' : 'Within 48 Hours',
    });
  } else if (input.householdType === 'family') {
    routes.push({
      program: 'HomeFirst Family Living Center & Rapid Rehousing',
      contact: '(408) 539-2100 · Sobrato / Family Intake via Here4You',
      tel: 'tel:4085392100',
      action:
        'Screen for family shelter placement and Santa Clara County Family Rapid Rehousing + deposit support.',
      urgency: input.sleepSituation === 'unsheltered' ? 'Immediate Today' : 'Within 48 Hours',
    });
  } else if (input.householdType === 'veteran') {
    routes.push({
      program: 'HomeFirst Veterans Services (SSVF & HUD-VASH Bridge)',
      contact: '(408) 539-2100 · HomeFirst Vet Intake',
      tel: 'tel:4085392100',
      action:
        'Verify veteran discharge status for SSVF deposit/rental assistance and VA Palo Alto / San Jose HUD-VASH vouchers.',
      urgency: 'Within 48 Hours',
    });
  } else {
    routes.push({
      program: 'HomeFirst Boccardo Reception Center & Adult Services',
      contact: '(408) 539-2100 · Santa Clara County OSH (408) 278-6400',
      tel: 'tel:4085392100',
      action:
        'Complete or update adult VI-SPDAT assessment and confirm active shelter or outreach contact details in HMIS.',
      urgency: input.sleepSituation === 'unsheltered' ? 'Immediate Today' : 'Within 48 Hours',
    });
  }

  routes.push({
    program: 'HomeFirst Coordinated Entry (Santa Clara County VI-SPDAT / HMIS)',
    contact: 'HomeFirst (408) 539-2100 · County OSH (408) 278-6400 · osh.santaclaracounty.gov',
    tel: 'tel:4085392100',
    action:
      'Ensure VI-SPDAT assessment, disability/chronicity verification, and backup phone are current in County HMIS.',
    urgency: 'Ongoing Pathway',
  });

  const priorityTier =
    input.fleeingDv || input.sleepSituation === 'unsheltered'
      ? 'Urgent Crisis & Immediate Triage'
      : input.chronicHomeless || input.hasDisability
        ? 'Priority Coordinated Entry Pool'
        : 'Standard County Housing Pathway';

  const summaryNote =
    input.sleepSituation === 'unsheltered'
      ? 'Address immediate shelter safety first via Here4You or regional access points, then verify Coordinated Entry and SCCHA RentCafé enrollment.'
      : 'Household is stabilized for tonight—focus on keeping HMIS VI-SPDAT current and unlocking every eligible SCCHA RentCafé pool.';

  const hmisChecklist = [
    'Confirm safe sleep status and emergency callback number (no PII stored in 1Step2Home)',
    'Verify VI-SPDAT assessment date and county sub-region in HMIS',
    input.chronicHomeless
      ? 'Attach 12-month homelessness timeline / third-party verification for PSH eligibility'
      : 'Document current housing barrier and income source (or Zero-Income Affidavit)',
    input.hasDisability
      ? 'Flag disability verification for SCCHA Mainstream Voucher (18–61) & PSH consideration'
      : 'Confirm any reasonable accommodation needs for future unit matching',
  ];

  const rentCafeSyncReminder = input.hasRentCafeProfile
    ? 'Active SCCHA RentCafé profile confirmed—verify HCV was selected first, PBV + 5-year Live/Work Preference are checked, and set a 6-month renewal reminder.'
    : 'No SCCHA RentCafé profile yet—shelter beds do NOT auto-enroll guests. Register at portal.scchousingauthority.org ("I do NOT have a registration code") and select HCV first.';

  return {
    priorityTier,
    summaryNote,
    routes,
    hmisChecklist,
    rentCafeSyncReminder,
  };
}

export function formatHomeFirstTriageSummary(
  input: HomeFirstTriageInput,
  plan: HomeFirstTriagePlan
): string {
  const householdLabels: Record<HouseholdProfileType, string> = {
    adult: 'Single Adult (25+)',
    family: 'Family with Minor Children',
    youth: 'Transition-Age Youth (18–24)',
    veteran: 'U.S. Military Veteran',
  };

  return [
    '1Step2Home — HomeFirst Coordinated Entry Triage Brief (No PII)',
    `Priority Tier: ${plan.priorityTier}`,
    `Household Profile: ${householdLabels[input.householdType]}`,
    `Sleep Situation: ${input.sleepSituation} | Sub-Region: ${input.subRegion}`,
    `Flags: Chronic=${input.chronicHomeless ? 'Yes' : 'No'}, Disability=${input.hasDisability ? 'Yes' : 'No'}, DV=${input.fleeingDv ? 'Yes' : 'No'}, RentCafé=${input.hasRentCafeProfile ? 'Active' : 'Needs Setup'}`,
    'Recommended Routing:',
    ...plan.routes.map((route, idx) => `${idx + 1}. [${route.urgency}] ${route.program} (${route.contact})`),
    `SCCHA Sync: ${plan.rentCafeSyncReminder}`,
  ].join('\n');
}

export function calculateMoveInDepositPlan(input: MoveInDepositInput): MoveInDepositPlan {
  const monthlyRent = parseCurrency(input.monthlyRent);
  const requestedDeposit = parseCurrency(input.requestedDeposit);
  const firstMonthRent = parseCurrency(input.firstMonthRent);
  const moveInFees = parseCurrency(input.moveInFees);
  const clientContribution = parseCurrency(input.clientContribution);
  const subsidyContribution = parseCurrency(input.subsidyContribution);

  const totalMoveInCashNeeded = requestedDeposit + firstMonthRent + moveInFees;
  const totalCoveredByOthers = clientContribution + subsidyContribution;
  const hopeBridgeNeeded = Math.max(0, totalMoveInCashNeeded - totalCoveredByOthers);

  const exceedsOneMonthCap = monthlyRent > 0 && requestedDeposit > monthlyRent;
  const capExcessAmount = exceedsOneMonthCap ? requestedDeposit - monthlyRent : 0;

  return {
    monthlyRent,
    requestedDeposit,
    firstMonthRent,
    moveInFees,
    totalMoveInCashNeeded,
    clientContribution,
    subsidyContribution,
    totalCoveredByOthers,
    hopeBridgeNeeded,
    exceedsOneMonthCap,
    capExcessAmount,
  };
}

export function formatHopeDepositSummary(
  input: MoveInDepositInput,
  plan: MoveInDepositPlan,
  completedChecklistCount: number,
  totalChecklistCount: number
): string {
  const capStatus =
    plan.monthlyRent === 0
      ? 'Monthly rent not entered'
      : plan.exceedsOneMonthCap
        ? `Exceeds 1-month standard cap by $${plan.capExcessAmount.toLocaleString()} (check CA AB 12 / Civ. Code § 1950.5—small-landlord ≤2 properties / ≤4 units exception may allow up to 2 months unless active-duty military)`
        : 'Within standard 1-month rent cap';

  return [
    '1Step2Home — HomeFirst HOPE Deposit & Move-In Bridge Summary (No PII)',
    `Monthly Contract Rent: $${plan.monthlyRent.toLocaleString()}`,
    `Requested Deposit: $${plan.requestedDeposit.toLocaleString()} (${capStatus})`,
    `First Month / Prorated Rent: $${plan.firstMonthRent.toLocaleString()} | Move-In / Utility Fees: $${plan.moveInFees.toLocaleString()}`,
    `Total Move-In Cash Needed: $${plan.totalMoveInCashNeeded.toLocaleString()}`,
    `Covered by Household ($${parseCurrency(input.clientContribution).toLocaleString()}) + Subsidy ($${parseCurrency(input.subsidyContribution).toLocaleString()}): $${plan.totalCoveredByOthers.toLocaleString()}`,
    `Requested HomeFirst HOPE Bridge: $${plan.hopeBridgeNeeded.toLocaleString()}`,
    `Disbursement Packet Readiness: ${completedChecklistCount} of ${totalChecklistCount} verified`,
  ].join('\n');
}
