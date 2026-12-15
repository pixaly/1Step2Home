import { PUBLIC_STEPS, STEP_SUB_STEPS, SubStepItem } from '../data/housingData';

export type ActivePage =
  | 'guide'
  | 'step-detail'
  | 'scam-shield'
  | 'simulator'
  | 'advocate'
  | 'materials';

export interface ScamRiskInput {
  askedForMoney: boolean;
  askedForSsnOrPassword: boolean;
  unverifiedDomain: boolean;
}

export interface ScamRiskVerdict {
  level: 'safe' | 'caution' | 'danger';
  headline: string;
  guidance: string;
}

export function getSubStepsForStep(stepId: number): SubStepItem[] {
  return STEP_SUB_STEPS.filter((item) => item.stepId === stepId);
}

export function evaluateScamRisk(input: ScamRiskInput): ScamRiskVerdict {
  if (input.askedForMoney || input.askedForSsnOrPassword) {
    return {
      level: 'danger',
      headline: 'High Scam Risk — Do Not Pay or Share Details',
      guidance:
        'Official WeHOPE navigation, Coordinated Entry, and SCCHA RentCafé waitlists never charge fees and never ask you to text or DM SSNs or passwords. Stop replying and call WeHOPE or SCCHA (408) 275-8770 directly.',
    };
  }

  if (input.unverifiedDomain) {
    return {
      level: 'caution',
      headline: 'Verify the Website Before Logging In',
      guidance:
        'Official Santa Clara County Housing Authority portals end in scchousingauthority.org. Double-check the address with a WeHOPE case manager before entering your email or personal info.',
    };
  }

  return {
    level: 'safe',
    headline: 'No Red Flags Checked Yet',
    guidance:
      'Keep checking every item in the Official Verification Checklist on the left before entering personal details or clicking an unfamiliar housing link.',
  };
}

export function getVoiceSummaryForState(
  activePage: ActivePage,
  selectedStepId: number | null,
  selectedSubStepIndex: number
): string {
  switch (activePage) {
    case 'guide':
      return '1Step2Home 5-Step Housing Readiness Guide. Temporary shelter and safe parking keep you stable, and these five steps help you enter Coordinated Entry and unlock every eligible Santa Clara County RentCafé voucher.';
    case 'step-detail': {
      const stepId = selectedStepId ?? 1;
      const step = PUBLIC_STEPS.find((s) => s.id === stepId) ?? PUBLIC_STEPS[0];
      const subSteps = getSubStepsForStep(step.id);
      const subStep = subSteps[selectedSubStepIndex] ?? subSteps[0];
      if (subStep) {
        return `${step.title}. ${subStep.subLabel}: ${subStep.title}. ${subStep.summary} Tip: ${subStep.actionTip}`;
      }
      return `${step.title}. ${step.summary}`;
    }
    case 'scam-shield':
      return 'Scam Shield Protection. WeHOPE services, Coordinated Entry assessments, and SCCHA RentCafé interest lists are 100 percent free. Never pay application fees or share SSNs or passwords over text.';
    case 'simulator':
      return 'RentCafé Portal Simulator. Practice setting up your account safely, claiming the Santa Clara County local live or work preference, and unlocking every eligible voucher before applying on the official portal.';
    case 'advocate':
      return 'Advocate Directory, Pre-Intake Screener, and Housing Pathway Assistant. Check SCCHA income limits, contact verified county partners, or unlock the WeHOPE and HomeFirst partner workspaces.';
    case 'materials':
      return 'Printable Housing Materials and 20-Item Application Checklist. Follow the step-by-step RentCafé order, review SCCHA income limits, and find WeHOPE East Palo Alto and San Jose intake contacts.';
    default:
      return '1Step2Home Housing Pathway Guide powered by WeHOPE and HomeFirst.';
  }
}
