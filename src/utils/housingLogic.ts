import { SCCHA_INCOME_LIMITS } from '../data/housingData';

export interface EligibilityCriteria {
  localCounty: boolean;
  disability: boolean;
  veteran: boolean;
  fosterYouth: boolean;
  chronicHomeless: boolean;
}

export interface UnlockedVoucher {
  code: string;
  reason: string;
  priority: 'Standard' | 'High Priority' | 'Essential' | 'Fast-Track';
}

export type HousingBarrierType = 'none' | 'homeless' | 'youth' | 'dv';

export interface ScchaScreeningInput {
  householdSize: number;
  annualIncome: string;
  isOver18: boolean;
  hasLegalDocs: boolean;
  livedOrWorkedSCC: boolean;
  housingBarrier: HousingBarrierType;
}

export interface ScchaScreeningResult {
  maxLimit: number;
  numericIncome: number;
  isIncomeEligible: boolean;
  isBasicallyEligible: boolean;
}

export const DEFAULT_ELIGIBILITY_CRITERIA: EligibilityCriteria = {
  localCounty: true,
  disability: false,
  veteran: false,
  fosterYouth: false,
  chronicHomeless: false,
};

export type StaffPartner = 'wehope' | 'homefirst';

export const MASTER_STAFF_CODES: Readonly<Record<StaffPartner, string>> = {
  wehope: 'WEHOPE2026',
  homefirst: 'HOMEFIRST2026',
};

export function resolveStaffPasscodePartner(input: string): StaffPartner | null {
  const normalized = input.trim().toUpperCase();
  if (normalized === MASTER_STAFF_CODES.wehope) return 'wehope';
  if (normalized === MASTER_STAFF_CODES.homefirst) return 'homefirst';
  return null;
}

export function validateStaffPasscode(input: string): boolean {
  return resolveStaffPasscodePartner(input) !== null;
}

export function calculateReadinessProgress(
  completedSteps: number[],
  totalSteps: number
): { count: number; total: number; percent: number } {
  const safeTotal = Math.max(1, totalSteps);
  const uniqueValid = new Set(
    completedSteps.filter((id) => Number.isInteger(id) && id >= 1 && id <= safeTotal)
  );
  const count = uniqueValid.size;
  const percent = Math.round((count / safeTotal) * 100);
  return { count, total: safeTotal, percent };
}

export function computeUnlockedVouchers(criteria: EligibilityCriteria): UnlockedVoucher[] {
  const list: UnlockedVoucher[] = [
    {
      code: 'HCV (Section 8)',
      reason: 'Baseline tenant-based voucher—always select on SCCHA RentCafé.',
      priority: 'Standard',
    },
    {
      code: 'PBV (Project-Based Vouchers)',
      reason: 'Site-based supportive units—frequently moves faster than general HCV.',
      priority: 'High Priority',
    },
  ];

  if (criteria.localCounty) {
    list.push({
      code: 'Santa Clara County Local Preference',
      reason: 'Unlocks local residency priority points on SCCHA lists.',
      priority: 'Essential',
    });
  }
  if (criteria.disability) {
    list.push({
      code: 'Mainstream Vouchers (18–61 w/ Disability)',
      reason: 'Partner-referred pool for non-elderly adults with disabilities; coordinate third-party verification through a case manager or OSH access point.',
      priority: 'Fast-Track',
    });
  }
  if (criteria.veteran) {
    list.push({
      code: 'HUD-VASH (Veterans Affairs Supportive Housing)',
      reason: 'Referral-based voucher pairing SCCHA rental assistance with VA Palo Alto / San Jose case management (apply through VA, not the public RentCafé lottery).',
      priority: 'Fast-Track',
    });
  }
  if (criteria.fosterYouth) {
    list.push({
      code: 'FUP / FYI (Foster Youth to Independence)',
      reason: 'Agency-referred voucher for eligible youth (18–24) with foster care history via Santa Clara County DFCS / Bill Wilson Center (not open self-registration).',
      priority: 'Fast-Track',
    });
  }
  if (criteria.chronicHomeless) {
    list.push({
      code: 'Coordinated Entry PSH Match',
      reason: 'Ensure HMIS VI-SPDAT & Chronic Homelessness documentation are uploaded for county PSH pulls.',
      priority: 'High Priority',
    });
  }

  return list;
}

export function formatBlueprintSummary(vouchers: UnlockedVoucher[]): string {
  const lines = [
    '1Step2Home — Anonymized SCCHA RentCafé Selection Blueprint (No PII)',
    `Unlocked Options (${vouchers.length}):`,
    ...vouchers.map((v, idx) => `${idx + 1}. [${v.priority}] ${v.code} — ${v.reason}`),
  ];
  return lines.join('\n');
}

export function getNextSimulatorIndex(
  currentIndex: number,
  totalScreens: number,
  direction: 'next' | 'prev'
): number {
  if (totalScreens <= 0) return 0;
  if (direction === 'prev') {
    return Math.max(0, currentIndex - 1);
  }
  return (currentIndex + 1) % totalScreens;
}

export function formatSimulatorPracticeSummary(selections: string[]): string {
  if (selections.length === 0) {
    return 'No interest lists selected — select all eligible options below';
  }
  return `Checked: ${selections.join(' + ')}`;
}

export function evaluateScchaEligibility(input: ScchaScreeningInput): ScchaScreeningResult {
  const maxLimit = SCCHA_INCOME_LIMITS[input.householdSize] ?? SCCHA_INCOME_LIMITS[1];
  const parsed = Number.parseFloat(input.annualIncome);
  const numericIncome = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  const isIncomeEligible = numericIncome <= maxLimit;
  const isBasicallyEligible = input.isOver18 && input.hasLegalDocs && isIncomeEligible;

  return {
    maxLimit,
    numericIncome,
    isIncomeEligible,
    isBasicallyEligible,
  };
}

export function formatScchaHandoffSummary(
  input: ScchaScreeningInput,
  result: ScchaScreeningResult
): string {
  return [
    '1Step2Home — SCCHA Pre-Intake Summary (No PII)',
    `Household Size: ${input.householdSize} ${input.householdSize === 1 ? 'person' : 'people'}`,
    `Estimated Gross Annual Income: $${result.numericIncome.toLocaleString()} (SCCHA 50% AMI Limit: $${result.maxLimit.toLocaleString()})`,
    `Income Check: ${result.isIncomeEligible ? 'Within Limit' : 'Exceeds Limit'}`,
    `18+ & HUD Citizenship/Immigration Verification Ready: ${input.isOver18 && input.hasLegalDocs ? 'Yes' : 'Needs Review with SCCHA / Legal Aid'}`,
    `Santa Clara County Live/Work Preference (Last 5 Yrs): ${input.livedOrWorkedSCC ? 'Yes (Claim Preference)' : 'No'}`,
    `Special Referral Flag: ${input.housingBarrier === 'none' ? 'Standard Interest List' : input.housingBarrier.toUpperCase()}`,
    'Reminder: Register for HCV list before PBV lists, and log in every 6–12 months to stay active. Informational estimate only—SCCHA makes official eligibility determinations.',
  ].join('\n');
}


