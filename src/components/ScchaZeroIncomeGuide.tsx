import { useState } from 'react';
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileText,
  PhoneCall,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SCCHA_RESIDENT_TENANT_PORTAL_URL } from '../data/housingData';
import { LinkedText } from './LinkedText';

export interface ScchaZeroIncomeGuideProps {
  completedStepIds?: string[];
  onToggleStep?: (id: string) => void;
  onResetSteps?: () => void;
  compact?: boolean;
}

export function ScchaZeroIncomeGuide({
  completedStepIds,
  onToggleStep,
  onResetSteps,
  compact = false,
}: ScchaZeroIncomeGuideProps) {
  const { t } = useLanguage();
  const content = t.guide.scchaZeroIncomeGuide;
  const docHelp = t.guide.zeroIncomeGuide;
  const participantGuide = t.guide.participantZeroIncomeGuide;

  const [localCompleted, setLocalCompleted] = useState<string[]>([]);

  const isControlled = completedStepIds !== undefined;
  const activeCompleted = isControlled ? completedStepIds : localCompleted;

  const handleToggle = (id: string) => {
    if (onToggleStep) {
      onToggleStep(id);
      return;
    }
    setLocalCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    if (onResetSteps) {
      onResetSteps();
      return;
    }
    setLocalCompleted([]);
  };

  const totalSteps = content.steps.length;
  const completedCount = content.steps.filter((s) => activeCompleted.includes(s.id)).length;
  const progressPercent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;
  const allComplete = totalSteps > 0 && completedCount === totalSteps;
  const headingId = compact
    ? 'sccha-zero-income-guide-compact-heading'
    : 'sccha-zero-income-guide-heading';
  const participantHeadingId = compact
    ? 'sccha-participant-zero-income-compact-heading'
    : 'sccha-participant-zero-income-heading';

  return (
    <section
      aria-labelledby={participantHeadingId}
      className={
        compact
          ? 'rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 sm:p-6 space-y-7 sm:space-y-8'
          : 'bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-8 space-y-8 sm:space-y-10'
      }
    >
      {/* Part 1: Current Section 8 Participants with $0 Income */}
      <div className="space-y-6 pb-8 border-b border-[#E2E8F0]">
        <div className="space-y-2.5 max-w-3xl">
          <p className="text-xs font-semibold text-[#0F766E]">{participantGuide.eyebrow}</p>
          <h2
            id={participantHeadingId}
            className={`font-display font-semibold tracking-tight text-[#0F172A] text-balance ${
              compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            {participantGuide.title}
          </h2>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            <LinkedText text={participantGuide.intro} />
          </p>
        </div>

        {/* Core Reassurance */}
        <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] p-4 sm:p-5 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 min-w-0">
            <h3 className="text-sm font-semibold text-[#166534]">
              {participantGuide.reassuranceTitle}
            </h3>
            <p className="text-sm text-[#14532D] leading-relaxed">
              {participantGuide.reassuranceBody}
            </p>
          </div>
        </div>

        {/* 5 Actionable Steps for Current SCCHA Participants */}
        <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
          {participantGuide.actions.map((action) => (
            <article key={action.id} className="py-5 first:pt-4 last:pb-4 space-y-2.5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums shrink-0">
                  {action.number}
                </span>
                <h3 className="text-base font-semibold text-[#0F172A] leading-snug">
                  {action.title}
                </h3>
              </div>

              <p className="text-sm text-[#334155] leading-relaxed sm:pl-6">
                <LinkedText text={action.summary} />
              </p>

              {action.bullets && action.bullets.length > 0 && (
                <ul className="space-y-2 sm:pl-6 pt-1">
                  {action.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-[#334155] leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-[#0F766E] font-semibold mt-0.5" aria-hidden="true">
                        ·
                      </span>
                      <span className="min-w-0">
                        {bullet.label && (
                          <strong className="font-semibold text-[#0F172A]">
                            {bullet.label}:{' '}
                          </strong>
                        )}
                        <LinkedText text={bullet.text} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {(action.linkUrl || action.phoneHref) && (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:pl-6 pt-1">
                  {action.linkText && action.linkUrl && (
                    <a
                      href={action.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] rounded"
                    >
                      <span>{action.linkText}</span>
                      {action.linkDomain && (
                        <span className="text-xs font-normal text-[#475569]">
                          · {action.linkDomain}
                        </span>
                      )}
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                  {action.phoneLabel && action.phoneHref && (
                    <a
                      href={action.phoneHref}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline tabular-nums sm:whitespace-nowrap"
                    >
                      <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{action.phoneLabel}</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Direct Housing Specialist Follow-Up + Lobby Closure Notice */}
        <div className="grid md:grid-cols-12 gap-4 items-stretch">
          <div className="md:col-span-7 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold text-[#0F172A]">
                {participantGuide.specialistTitle}
              </h3>
              <p className="text-sm text-[#334155] leading-relaxed">
                <LinkedText text={participantGuide.specialistBody} />
              </p>
            </div>
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href={SCCHA_RESIDENT_TENANT_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#115E59] transition-colors text-center sm:whitespace-nowrap"
              >
                <span>{participantGuide.tenantPortalBtnLabel}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="tel:4082758770"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] text-xs font-semibold hover:bg-[#F1F5F9] transition-colors tabular-nums text-center sm:whitespace-nowrap"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                <span>{participantGuide.callScchaLabel}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-5 rounded-xl bg-[#FFFBEB] border border-[#FCD34D] p-4 sm:p-5 flex items-start gap-3">
            <CalendarClock className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 min-w-0">
              <h3 className="text-sm font-semibold text-[#92400E]">
                {participantGuide.lobbyNoticeLabel}
              </h3>
              <p className="text-sm text-[#78350F] leading-relaxed">
                <LinkedText text={participantGuide.lobbyNoticeBody} tone="amber" />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: SCCHA Verification Checklist (IRS Non-Filing & Zero Income) */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
              <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{content.eyebrow}</span>
            </div>
            <h2
              id={headingId}
              className={`font-display font-semibold tracking-tight text-[#0F172A] text-balance ${
                compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              {content.title}
            </h2>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              <LinkedText text={content.subtitle} />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="text-xs font-semibold text-[#0F766E] tabular-nums whitespace-nowrap">
              {completedCount} / {totalSteps} {content.completedOfLabel}
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#334155] hover:bg-[#F1F5F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{content.resetLabel}</span>
              </button>
            )}
          </div>
        </div>

        {/* Subtle Progress Track */}
        <div
          role="progressbar"
          aria-label={content.title}
          aria-valuemin={0}
          aria-valuemax={totalSteps}
          aria-valuenow={completedCount}
          className="h-1.5 w-full rounded-full bg-[#E2E8F0] overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-[#0F766E] transition-transform duration-200 origin-left"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>

        {/* HUD EIV Important Note */}
        <div className="rounded-xl bg-[#FFFBEB] border border-[#FCD34D] p-4 sm:p-5 flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-[#78350F] leading-relaxed min-w-0">
            <strong className="font-semibold text-[#92400E]">{content.eivNoteLabel}:</strong>{' '}
            <LinkedText text={content.eivNoteBody} tone="amber" />
          </p>
        </div>

        {/* Interactive 4-Step Verification Checklist */}
        <div className="space-y-3">
          {content.steps.map((step) => {
            const isDone = activeCompleted.includes(step.id);
            const checkboxId = `${compact ? 'compact-' : ''}sccha-step-${step.id}`;

            return (
              <div
                key={step.id}
                className={`rounded-xl border p-4 sm:p-5 transition-colors ${
                  isDone
                    ? 'bg-[#F0FDFA] border-[#99F6E4]'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#94A3B8]'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <input
                    id={checkboxId}
                    type="checkbox"
                    checked={isDone}
                    onChange={() => handleToggle(step.id)}
                    className="mt-1 h-5 w-5 rounded border-[#94A3B8] accent-[#0F766E] cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                  />
                  <div className="space-y-2 min-w-0 flex-1">
                    <label
                      htmlFor={checkboxId}
                      className={`block text-base font-semibold cursor-pointer leading-snug ${
                        isDone ? 'line-through text-[#64748B]' : 'text-[#0F172A]'
                      }`}
                    >
                      {step.title}
                    </label>

                    <p className="text-sm text-[#334155] leading-relaxed break-words">
                      <LinkedText text={step.details} />
                    </p>

                    {step.linkText && step.linkUrl && (
                      <div className="pt-1">
                        <a
                          href={step.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${step.linkText}${step.linkDomain ? ` (${step.linkDomain}, opens in new tab)` : ' (opens in new tab)'}`}
                          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] rounded"
                        >
                          <span>{step.linkText}</span>
                          {step.linkDomain && (
                            <span className="text-xs font-normal text-[#475569]">
                              · {step.linkDomain}
                            </span>
                          )}
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    )}

                    {step.id === 'confirm-receipt' && (
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                        <a
                          href="tel:4082758770"
                          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline tabular-nums sm:whitespace-nowrap"
                        >
                          <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{content.mainPhoneLabel}: (408) 275-8770</span>
                        </a>
                        <a
                          href="tel:8888277090"
                          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline tabular-nums sm:whitespace-nowrap"
                        >
                          <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{content.portalHotlineLabel}: (888) 827-7090</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {allComplete && (
          <div
            role="status"
            className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] px-4 py-3 flex items-center gap-2.5 text-sm font-medium text-[#166534]"
          >
            <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
            <span>{content.allCompleteLabel}</span>
          </div>
        )}
      </div>

      {/* Part 2: Step 1 Document Help — Proof of $0 Income & Free Local Options */}
      <div className="pt-7 border-t border-[#E2E8F0] space-y-6">
        <div className="space-y-2.5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{docHelp.eyebrow}</span>
          </div>
          <h3
            className={`font-display font-semibold tracking-tight text-[#0F172A] text-balance ${
              compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {docHelp.title}
          </h3>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            <LinkedText text={docHelp.intro} />
          </p>
        </div>

        {/* Clear Privacy & Documentation Guidance */}
        <div className="rounded-xl bg-[#FFFBEB] border border-[#FCD34D] p-4 sm:p-5 space-y-3">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <h4 className="text-sm font-semibold text-[#92400E]">{docHelp.guidanceTitle}</h4>
          </div>
          <ul className="space-y-2.5 text-sm text-[#78350F] leading-relaxed">
            {docHelp.guidancePoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#B45309] mt-0.5 shrink-0 tabular-nums">
                  0{idx + 1}
                </span>
                <span className="min-w-0 break-words">
                  <LinkedText text={point} tone="amber" />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Free Alternate Choices */}
        <div className="space-y-4">
          <div className="space-y-1 border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
              <h4 className="font-display text-lg sm:text-xl font-semibold text-[#0F172A]">
                {docHelp.alternatesTitle}
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-[#475569]">{docHelp.alternatesSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {docHelp.alternates.map((option) => (
              <article
                key={option.id}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#15803D]">{option.costLabel}</p>
                  <h5 className="text-base font-semibold text-[#0F172A] leading-snug">
                    {option.title}
                  </h5>
                  <p className="text-xs font-medium text-[#475569]">{option.bestFor}</p>
                  <p className="text-sm text-[#334155] leading-relaxed pt-1">
                    <LinkedText text={option.description} />
                  </p>
                </div>

                {option.actionHref && option.actionLabel && (
                  <div className="pt-3 border-t border-[#E2E8F0]">
                    {option.isExternal ? (
                      <a
                        href={option.actionHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline min-h-[36px]"
                      >
                        <span>{option.actionLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href={option.actionHref}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline min-h-[36px] tabular-nums"
                      >
                        <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{option.actionLabel}</span>
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScchaZeroIncomeGuide;
