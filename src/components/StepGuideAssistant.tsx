import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Compass,
  ListChecks,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { detectExtendedPii } from '../utils/navigatorLogic';
import {
  StepGuideResponse,
  StepGuideTurn,
  buildNextStepPrompt,
  computeStepProgressPercent,
} from '../utils/stepGuideLogic';
import { CommunityNavigatorChat } from './CommunityNavigatorChat';
import { LinkedText } from './LinkedText';

type AssistantMode = 'navigator' | 'step-guide' | 'open-qa';

interface QaMessage {
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_GOALS = [
  'How do I apply on SCCHA RentCafé for the first time?',
  'How do I enter Coordinated Entry from a WeHOPE shelter?',
  'How do I verify if a housing text or link is legitimate?',
  'What do I do after a unit match for security deposit help?',
];

const QA_SUGGESTIONS = [
  'Does staying at a WeHOPE shelter put me on the Section 8 list?',
  'Which RentCafé boxes should I check first?',
  'Who helps pay for my security deposit after a unit match?',
];

interface StepGuideAssistantProps {
  strictPiiGuard?: boolean;
}

export function StepGuideAssistant({ strictPiiGuard = true }: StepGuideAssistantProps) {
  const [mode, setMode] = useState<AssistantMode>('navigator');

  // Step-by-Step Guide state
  const [goalInput, setGoalInput] = useState('');
  const [activeGoal, setActiveGoal] = useState<string | null>(null);
  const [stepHistory, setStepHistory] = useState<StepGuideTurn[]>([]);
  const [completedStepCards, setCompletedStepCards] = useState<StepGuideResponse[]>([]);
  const [currentStep, setCurrentStep] = useState<StepGuideResponse | null>(null);
  const [isGuideFinished, setIsGuideFinished] = useState(false);
  const [clarifyInput, setClarifyInput] = useState('');
  const [isStepLoading, setIsStepLoading] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const [lastFailedTurn, setLastFailedTurn] = useState<{
    message: string;
    baseHistory: StepGuideTurn[];
    options?: { isNewGoal?: boolean; completedPrevious?: StepGuideResponse };
  } | null>(null);

  // Open Q&A state
  const [qaInput, setQaInput] = useState('');
  const [qaMessages, setQaMessages] = useState<QaMessage[]>([]);
  const [isQaLoading, setIsQaLoading] = useState(false);
  const [qaError, setQaError] = useState<string | null>(null);

  const sendStepTurn = async (
    message: string,
    baseHistory: StepGuideTurn[],
    options?: { isNewGoal?: boolean; completedPrevious?: StepGuideResponse }
  ) => {
    const trimmed = message.trim();
    if (!trimmed || isStepLoading) return;

    const piiCheck = detectExtendedPii(trimmed, strictPiiGuard);
    if (piiCheck.hasPii) {
      setStepError(
        `Privacy block: Please remove the ${piiCheck.reasons.join(' and ')} before sending. Enter sensitive details only on portal.scchousingauthority.org.`
      );
      return;
    }

    setStepError(null);
    setLastFailedTurn(null);
    setIsStepLoading(true);

    if (options?.isNewGoal) {
      setActiveGoal(trimmed);
      setCompletedStepCards([]);
      setCurrentStep(null);
      setIsGuideFinished(false);
      setGoalInput('');
    } else if (options?.completedPrevious) {
      const prev = options.completedPrevious;
      setCompletedStepCards((existing) =>
        existing.some((item) => item.stepNumber === prev.stepNumber && item.instruction === prev.instruction)
          ? existing
          : [...existing, prev]
      );
    }

    try {
      const response = await fetch('/api/step-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: baseHistory,
        }),
      });
      const data = (await response.json()) as {
        step?: StepGuideResponse;
        rawText?: string;
        error?: string;
      };

      if (!response.ok || !data.step) {
        throw new Error(data.error || 'Unable to load the next guided step.');
      }

      const modelText = data.rawText || JSON.stringify(data.step);
      setStepHistory([
        ...baseHistory,
        { role: 'user', text: trimmed },
        { role: 'model', text: modelText },
      ]);
      setCurrentStep(data.step);
      setClarifyInput('');
    } catch (err) {
      setLastFailedTurn({ message: trimmed, baseHistory, options });
      setStepError(
        err instanceof Error ? err.message : 'Unable to reach the step-by-step guide.'
      );
    } finally {
      setIsStepLoading(false);
    }
  };

  const handleStartGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendStepTurn(goalInput, [], { isNewGoal: true });
  };

  const handleStepActionClick = () => {
    if (!currentStep || isStepLoading) return;
    if (currentStep.isCompleted) {
      setCompletedStepCards((existing) =>
        existing.some(
          (item) =>
            item.stepNumber === currentStep.stepNumber &&
            item.instruction === currentStep.instruction
        )
          ? existing
          : [...existing, currentStep]
      );
      setIsGuideFinished(true);
      return;
    }

    const nextMessage = buildNextStepPrompt(currentStep);
    void sendStepTurn(nextMessage, stepHistory, { completedPrevious: currentStep });
  };

  const handleClarifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clarifyInput.trim() || isStepLoading) return;
    void sendStepTurn(clarifyInput, stepHistory);
  };

  const handleResetGuide = () => {
    setActiveGoal(null);
    setStepHistory([]);
    setCompletedStepCards([]);
    setCurrentStep(null);
    setIsGuideFinished(false);
    setClarifyInput('');
    setStepError(null);
    setLastFailedTurn(null);
  };

  const submitQaQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isQaLoading) return;

    const piiCheck = detectExtendedPii(trimmed, strictPiiGuard);
    if (piiCheck.hasPii) {
      setQaError(
        `Privacy block: Please remove the ${piiCheck.reasons.join(' and ')} before sending. Enter sensitive details only on portal.scchousingauthority.org.`
      );
      return;
    }

    setQaError(null);
    const nextHistory = [...qaMessages, { role: 'user' as const, text: trimmed }];
    setQaMessages(nextHistory);
    setQaInput('');
    setIsQaLoading(true);

    try {
      const response = await fetch('/api/advocate-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          history: qaMessages,
        }),
      });
      const data = (await response.json()) as { answer?: string; error?: string };
      if (!response.ok || !data.answer) {
        throw new Error(data.error || 'Unable to get a response right now.');
      }
      setQaMessages([...nextHistory, { role: 'assistant', text: data.answer }]);
    } catch (err) {
      setQaError(
        err instanceof Error ? err.message : 'Unable to reach the housing pathway assistant.'
      );
    } finally {
      setIsQaLoading(false);
    }
  };

  const handleQaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitQaQuestion(qaInput);
  };

  const progressPercent = currentStep
    ? computeStepProgressPercent(
        currentStep.stepNumber,
        currentStep.totalEstimatedSteps,
        isGuideFinished
      )
    : 0;

  return (
    <section
      id="housing-pathway-assistant"
      className="lg:col-span-6 min-w-0 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4"
    >
      <div className="space-y-3 border-b border-[#E2E8F0] pb-3">
        <div className="min-w-0">
          <h2 className="font-display text-xl font-semibold text-[#0F172A]">
            Community Housing Navigator
          </h2>
          <p className="text-xs text-[#475569] mt-1">
            <LinkedText
              tone="green"
              text="Independent guide for HomeFirst, WeHOPE & SCCHA RentCafé pathways—one phase at a time."
            />
          </p>
        </div>

        <div
          className="grid grid-cols-3 gap-1 p-1 bg-[#F1F5F9] rounded-lg"
          role="tablist"
          aria-label="Assistant interaction mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'navigator'}
            onClick={() => setMode('navigator')}
            className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
              mode === 'navigator'
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
            <span>5-Phase Chat</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'step-guide'}
            onClick={() => setMode('step-guide')}
            className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
              mode === 'step-guide'
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5 text-[#15803D] shrink-0" aria-hidden="true" />
            <span>Step Guide</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'open-qa'}
            onClick={() => setMode('open-qa')}
            className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
              mode === 'open-qa'
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
            <span>Open Q&amp;A</span>
          </button>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] flex items-start gap-2 text-xs text-[#14532D]">
        <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
        <span className="min-w-0 break-words">
          <LinkedText
            tone="green"
            text="Zero-PII Rule: Never share SSNs, birth dates, street addresses, or passwords. Enter sensitive details only on portal.scchousingauthority.org."
          />
        </span>
      </div>

      {mode === 'navigator' ? (
        <CommunityNavigatorChat strictPiiGuard={strictPiiGuard} />
      ) : mode === 'step-guide' ? (
        <div className="space-y-4">
          {!activeGoal ? (
            <>
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#334155]">
                  Choose a common 1Step2Home walkthrough:
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {STARTER_GOALS.map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      disabled={isStepLoading}
                      onClick={() => void sendStepTurn(goal, [], { isNewGoal: true })}
                      className="text-left text-xs font-medium px-3 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#15803D] hover:text-[#0F172A] transition-colors min-h-[44px]"
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleStartGoalSubmit} className="space-y-2 pt-1">
                <label
                  htmlFor="step-guide-goal-input"
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Or describe what you want to do step by step
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="step-guide-goal-input"
                    type="text"
                    value={goalInput}
                    onChange={(e) => setGoalInput(e.target.value)}
                    placeholder="e.g., How do I claim the Santa Clara live/work preference?"
                    className="flex-1 min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/20"
                  />
                  <button
                    type="submit"
                    disabled={isStepLoading || !goalInput.trim()}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{isStepLoading ? 'Starting...' : 'Start Guide'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="space-y-4">
              {/* Active Goal Header + Progress */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <p className="text-xs font-medium text-[#475569]">Current Goal</p>
                  <p className="text-sm font-semibold text-[#0F172A] break-words">{activeGoal}</p>
                </div>
                <button
                  type="button"
                  onClick={handleResetGuide}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#334155] hover:text-[#0F172A] hover:bg-[#E2E8F0]/60 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>New Topic</span>
                </button>
              </div>

              {currentStep && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-[#15803D] tabular-nums">
                      STEP {String(currentStep.stepNumber).padStart(2, '0')} OF{' '}
                      {String(currentStep.totalEstimatedSteps).padStart(2, '0')}
                    </span>
                    <span className="text-[#475569] tabular-nums">{progressPercent}%</span>
                  </div>
                  <div
                    className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden"
                    role="progressbar"
                    aria-valuenow={progressPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Step-by-step guide progress"
                  >
                    <div
                      className="h-full bg-[#15803D] transition-all duration-200"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Loading State */}
              {isStepLoading && !currentStep && (
                <div
                  className="p-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3"
                  aria-live="polite"
                >
                  <div className="h-3 w-24 bg-[#E2E8F0] rounded" />
                  <div className="h-4 w-full bg-[#E2E8F0] rounded" />
                  <div className="h-4 w-4/5 bg-[#E2E8F0] rounded" />
                </div>
              )}

              {/* Completed Confirmation or Current Step Card */}
              {isGuideFinished ? (
                <div className="p-5 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] space-y-3">
                  <div className="flex items-center gap-2 text-[#15803D] font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>All steps complete for this guide</span>
                  </div>
                  <p className="text-sm text-[#14532D] leading-relaxed">
                    You finished every step in this walkthrough. Start a new topic anytime or open
                    the full 5-Step Guide to track your overall readiness.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetGuide}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] transition-colors whitespace-nowrap"
                  >
                    <span>Start Another Guide</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                currentStep && (
                  <div
                    data-testid="active-step-card"
                    className="p-5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] space-y-4"
                  >
                    <p className="text-[15px] text-[#0F172A] leading-relaxed break-words">
                      <LinkedText tone="green" text={currentStep.instruction} />
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        disabled={isStepLoading}
                        onClick={handleStepActionClick}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                      >
                        <span>
                          {isStepLoading ? 'Loading next step...' : currentStep.actionButtonLabel}
                        </span>
                        {currentStep.isCompleted ? (
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>

                      {currentStep.isCompleted && (
                        <span className="text-xs font-semibold text-[#15803D]">
                          Final step reached
                        </span>
                      )}
                    </div>

                    {!currentStep.isCompleted && (
                      <form onSubmit={handleClarifySubmit} className="pt-3 border-t border-[#E2E8F0]">
                        <label
                          htmlFor="step-clarify-input"
                          className="block text-xs font-medium text-[#475569] mb-1.5"
                        >
                          Need clarification on this step?
                        </label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            id="step-clarify-input"
                            type="text"
                            value={clarifyInput}
                            onChange={(e) => setClarifyInput(e.target.value)}
                            placeholder="e.g., What if I don't have a California ID yet?"
                            className="flex-1 min-h-[40px] px-3 py-1.5 text-xs sm:text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#15803D]"
                          />
                          <button
                            type="submit"
                            disabled={isStepLoading || !clarifyInput.trim()}
                            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>Ask on Step</span>
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )
              )}

              {/* Completed Steps Trail */}
              {completedStepCards.length > 0 && (
                <div className="space-y-2 pt-1">
                  <p className="text-xs font-semibold text-[#475569]">
                    Completed Steps ({completedStepCards.length})
                  </p>
                  <ul className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                    {completedStepCards.map((item, idx) => (
                      <li
                        key={`${item.stepNumber}-${idx}`}
                        className="flex items-start gap-2.5 p-2.5 rounded-lg border border-[#E2E8F0] bg-white text-xs text-[#475569]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="min-w-0 break-words">
                          <strong className="font-mono text-[#0F172A] mr-1.5 tabular-nums">
                            Step {item.stepNumber}:
                          </strong>
                          <LinkedText tone="green" text={item.instruction} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {stepError && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] flex flex-wrap items-start justify-between gap-2"
            >
              <div className="flex items-start gap-2 flex-1 min-w-0">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="break-words">{stepError}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {lastFailedTurn && (
                  <button
                    type="button"
                    disabled={isStepLoading}
                    onClick={() =>
                      void sendStepTurn(
                        lastFailedTurn.message,
                        lastFailedTurn.baseHistory,
                        lastFailedTurn.options
                      )
                    }
                    className="text-xs font-semibold underline hover:text-[#7F1D1D] disabled:opacity-50"
                  >
                    Try Again
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setStepError(null);
                    setLastFailedTurn(null);
                  }}
                  className="text-xs font-semibold underline hover:text-[#7F1D1D]"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {QA_SUGGESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={isQaLoading}
                onClick={() => void submitQaQuestion(q)}
                className="text-left text-xs font-medium px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#15803D] hover:text-[#0F172A] transition-colors min-h-[36px]"
              >
                {q}
              </button>
            ))}
          </div>

          {qaMessages.length > 0 && (
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {qaMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] font-medium'
                      : 'bg-[#F0FDF4] border border-[#BBF7D0] text-[#14532D]'
                  }`}
                >
                  <span className="block text-[11px] font-semibold uppercase tracking-wide mb-1 opacity-75">
                    {msg.role === 'user' ? 'You' : 'Pathway Assistant'}
                  </span>
                  {msg.role === 'assistant' ? (
                    <LinkedText tone="green" text={msg.text} />
                  ) : (
                    msg.text
                  )}
                </div>
              ))}
            </div>
          )}

          {qaError && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{qaError}</span>
            </div>
          )}

          <form onSubmit={handleQaSubmit} className="space-y-2.5 pt-1">
            <label
              htmlFor="advocate-assistant-input"
              className="block text-xs font-semibold text-[#0F172A]"
            >
              Ask a Housing Question
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="advocate-assistant-input"
                type="text"
                value={qaInput}
                onChange={(e) => setQaInput(e.target.value)}
                placeholder="e.g., How often do I renew RentCafé?"
                className="flex-1 min-h-[44px] px-3.5 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] focus:outline-none focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/20"
              />
              <button
                type="submit"
                disabled={isQaLoading || !qaInput.trim()}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{isQaLoading ? 'Thinking...' : 'Ask Assistant'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
