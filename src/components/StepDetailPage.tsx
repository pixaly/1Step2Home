import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Lightbulb } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getSubStepsForStep } from '../utils/routeHelpers';
import { LinkedText } from './LinkedText';
import { ScchaZeroIncomeGuide } from './ScchaZeroIncomeGuide';

interface StepDetailPageProps {
  stepId: number | null;
  subStepIndex: number;
  completedSteps: number[];
  onSelectStepAndSubStep: (stepId: number, subIdx: number) => void;
  onBackToAllSteps: () => void;
  onToggleComplete: (stepId: number) => void;
  scchaZeroIncomeSteps: string[];
  onToggleScchaZeroIncomeStep: (id: string) => void;
  onResetScchaZeroIncomeSteps: () => void;
}

export function StepDetailPage({
  stepId,
  subStepIndex,
  completedSteps,
  onSelectStepAndSubStep,
  onBackToAllSteps,
  onToggleComplete,
  scchaZeroIncomeSteps,
  onToggleScchaZeroIncomeStep,
  onResetScchaZeroIncomeSteps,
}: StepDetailPageProps) {
  const { language, t } = useLanguage();
  const steps = t.guide.steps;
  const { stepDetail } = t;

  const activeStep = steps.find((s) => s.id === (stepId ?? 1)) ?? steps[0];
  const subSteps = getSubStepsForStep(activeStep.id, language);
  const safeSubIdx = Math.min(Math.max(0, subStepIndex), Math.max(0, subSteps.length - 1));
  const activeSubStep = subSteps[safeSubIdx];
  const isCompleted = completedSteps.includes(activeStep.id);

  const currentStepIdx = steps.findIndex((s) => s.id === activeStep.id);
  const prevStep = currentStepIdx > 0 ? steps[currentStepIdx - 1] : null;
  const nextStep = currentStepIdx < steps.length - 1 ? steps[currentStepIdx + 1] : null;

  const handlePrevious = () => {
    if (safeSubIdx > 0) {
      onSelectStepAndSubStep(activeStep.id, safeSubIdx - 1);
      return;
    }
    if (prevStep) {
      const prevSubSteps = getSubStepsForStep(prevStep.id, language);
      onSelectStepAndSubStep(prevStep.id, Math.max(0, prevSubSteps.length - 1));
    }
  };

  const handleNext = () => {
    if (safeSubIdx < subSteps.length - 1) {
      onSelectStepAndSubStep(activeStep.id, safeSubIdx + 1);
      return;
    }
    if (nextStep) {
      onSelectStepAndSubStep(nextStep.id, 0);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar: Back + Step Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onBackToAllSteps}
          className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors w-full sm:w-auto"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{stepDetail.backToGuide}</span>
        </button>

        <div
          className="grid grid-cols-4 sm:flex items-center gap-1.5 w-full sm:w-auto"
          role="group"
          aria-label={stepDetail.jumpToStepAria}
        >
          {steps.map((step) => {
            const isActive = step.id === activeStep.id;
            const stepDone = completedSteps.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onSelectStepAndSubStep(step.id, 0)}
                aria-current={isActive ? 'step' : undefined}
                className={`min-h-[44px] px-2 sm:px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors text-center ${
                  isActive
                    ? 'bg-[#0F766E] text-white'
                    : stepDone
                      ? 'bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E] hover:bg-[#CCFBF1]'
                      : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {stepDetail.stepTabPrefix} {step.id}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Header Card */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="font-mono font-semibold text-[#0F766E] tabular-nums">
                {stepDetail.stepPrefix} 0{activeStep.id} {stepDetail.ofWord} 0{steps.length}
              </span>
              <span className="inline-flex items-center gap-1 text-[#475569]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{activeStep.time}</span>
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              {activeStep.title}
            </h1>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-3xl">
              <LinkedText text={activeStep.summary} />
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(activeStep.id)}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors shrink-0 whitespace-nowrap ${
              isCompleted
                ? 'bg-[#F0FDFA] border-[#0F766E] text-[#0F766E] hover:bg-[#CCFBF1]'
                : 'bg-[#0F766E] border-[#0F766E] text-white hover:bg-[#115E59]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isCompleted ? stepDetail.completedBtn : stepDetail.markStepCompleteBtn}</span>
          </button>
        </div>

        {/* Sub-Step Tabs */}
        {subSteps.length > 0 && (
          <div
            className="pt-4 border-t border-[#E2E8F0] grid grid-cols-1 sm:flex sm:flex-wrap gap-2"
            role="tablist"
            aria-label={stepDetail.subSectionsAria}
          >
            {subSteps.map((sub, idx) => {
              const selected = idx === safeSubIdx;
              return (
                <button
                  key={sub.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectStepAndSubStep(activeStep.id, idx)}
                  className={`min-h-[44px] px-3.5 sm:px-4 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold border transition-colors ${
                    selected
                      ? 'bg-[#0F766E] border-[#0F766E] text-white'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] hover:border-[#0F766E]'
                  }`}
                >
                  <span className="font-mono mr-1.5">{sub.subLabel}:</span>
                  <span>{sub.title}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Active Sub-Step Detail */}
      {activeSubStep && (
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-8 space-y-5 sm:space-y-6">
          <div className="space-y-2 border-b border-[#E2E8F0] pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-[#0F766E]">
                {activeSubStep.subLabel.toUpperCase()}
              </span>
              <span className="text-xs text-[#64748B]">{activeSubStep.readTime}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0F172A]">
              {activeSubStep.title}
            </h2>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              <LinkedText text={activeSubStep.summary} />
            </p>
          </div>

          <ul className="space-y-3">
            {activeSubStep.bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm sm:text-base text-[#0F172A] leading-relaxed"
              >
                <span className="font-mono text-xs font-semibold text-[#0F766E] mt-1 shrink-0 tabular-nums">
                  0{idx + 1}
                </span>
                <span className="min-w-0 break-words">
                  <LinkedText text={bullet} />
                </span>
              </li>
            ))}
          </ul>

          <div className="p-4 sm:p-5 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-start gap-3 text-sm text-[#115E59]">
            <Lightbulb className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 min-w-0">
              <p className="font-semibold text-[#0F766E]">{stepDetail.actionTipHeading}</p>
              <p className="leading-relaxed break-words">
                <LinkedText text={activeSubStep.actionTip} />
              </p>
            </div>
          </div>

          {(activeSubStep.id === '1.2' || activeSubStep.id === '3.2') && (
            <ScchaZeroIncomeGuide
              compact
              completedStepIds={scchaZeroIncomeSteps}
              onToggleStep={onToggleScchaZeroIncomeStep}
              onResetSteps={onResetScchaZeroIncomeSteps}
            />
          )}

          {/* Step Navigation Footer */}
          <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2.5 sm:gap-3 pt-4 border-t border-[#E2E8F0]">
            <button
              type="button"
              disabled={!prevStep && safeSubIdx === 0}
              onClick={handlePrevious}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 sm:px-4 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs sm:text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{stepDetail.previousBtn}</span>
            </button>

            {nextStep || safeSubIdx < subSteps.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 sm:px-5 py-2 rounded-lg bg-[#0F766E] text-white text-xs sm:text-sm font-semibold hover:bg-[#115E59] transition-colors"
              >
                <span className="truncate">
                  {safeSubIdx < subSteps.length - 1
                    ? stepDetail.nextSubStepBtn
                    : `${stepDetail.continueToStepPrefix} ${nextStep?.id}`}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onBackToAllSteps}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 sm:px-5 py-2 rounded-lg bg-[#0F766E] text-white text-xs sm:text-sm font-semibold hover:bg-[#115E59] transition-colors"
              >
                <span className="truncate">{stepDetail.finishReturnBtn}</span>
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
