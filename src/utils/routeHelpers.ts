import { SubStepItem } from '../data/housingData';
import { LanguageCode, getTranslation } from '../i18n';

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

export function getSubStepsForStep(
  stepId: number,
  language: LanguageCode = 'en'
): SubStepItem[] {
  const bundle = getTranslation(language);
  return bundle.stepDetail.subSteps.filter((item) => item.stepId === stepId);
}

export function evaluateScamRisk(
  input: ScamRiskInput,
  language: LanguageCode = 'en'
): ScamRiskVerdict {
  const { verdicts } = getTranslation(language).scamShield;

  if (input.askedForMoney || input.askedForSsnOrPassword) {
    return {
      level: 'danger',
      headline: verdicts.danger.headline,
      guidance: verdicts.danger.guidance,
    };
  }

  if (input.unverifiedDomain) {
    return {
      level: 'caution',
      headline: verdicts.caution.headline,
      guidance: verdicts.caution.guidance,
    };
  }

  return {
    level: 'safe',
    headline: verdicts.safe.headline,
    guidance: verdicts.safe.guidance,
  };
}

export function getVoiceSummaryForState(
  activePage: ActivePage,
  selectedStepId: number | null,
  selectedSubStepIndex: number,
  language: LanguageCode = 'en'
): string {
  const bundle = getTranslation(language);
  const { voiceSummaries } = bundle;

  switch (activePage) {
    case 'guide':
      return voiceSummaries.guide;
    case 'step-detail': {
      const stepId = selectedStepId ?? 1;
      const steps = bundle.guide.steps;
      const step = steps.find((s) => s.id === stepId) ?? steps[0];
      const subSteps = getSubStepsForStep(step.id, language);
      const subStep = subSteps[selectedSubStepIndex] ?? subSteps[0];
      if (subStep) {
        return `${step.title}. ${subStep.subLabel}: ${subStep.title}. ${subStep.summary} ${voiceSummaries.tipWord} ${subStep.actionTip}`;
      }
      return `${step.title}. ${step.summary}`;
    }
    case 'scam-shield':
      return voiceSummaries.scamShield;
    case 'simulator':
      return voiceSummaries.simulator;
    case 'advocate':
      return voiceSummaries.advocate;
    case 'materials':
      return voiceSummaries.materials;
    default:
      return voiceSummaries.fallback;
  }
}
