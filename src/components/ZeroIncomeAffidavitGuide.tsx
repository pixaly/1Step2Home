import { AlertCircle, ExternalLink, FileText, PhoneCall, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LinkedText } from './LinkedText';

interface ZeroIncomeAffidavitGuideProps {
  compact?: boolean;
}

export function ZeroIncomeAffidavitGuide({ compact = false }: ZeroIncomeAffidavitGuideProps) {
  const { t } = useLanguage();
  const content = t.guide.zeroIncomeGuide;

  return (
    <section
      aria-labelledby={compact ? 'zero-income-guide-compact-heading' : 'zero-income-guide-heading'}
      className={
        compact
          ? 'rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-5 sm:p-6 space-y-5'
          : 'bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-7'
      }
    >
      {/* Header */}
      <div className="space-y-2.5 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
          <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{content.eyebrow}</span>
        </div>
        <h2
          id={compact ? 'zero-income-guide-compact-heading' : 'zero-income-guide-heading'}
          className={`font-display font-semibold tracking-tight text-[#0F172A] text-balance ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {content.title}
        </h2>
        <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
          <LinkedText text={content.intro} />
        </p>
      </div>

      {/* LawDepot Featured Link + Clear Third-Party Guidance */}
      <div className="rounded-2xl border border-[#CBD5E1] bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-semibold text-[#475569]">{content.featuredLabel}</p>
            <h3 className="text-lg font-semibold text-[#0F172A]">{content.featuredTitle}</h3>
            <p className="text-sm text-[#334155] leading-relaxed max-w-2xl">
              {content.featuredDescription}
            </p>
          </div>

          <a
            href={content.featuredHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${content.featuredCta} (${content.featuredDomain}, opens in new tab)`}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] transition-colors shrink-0 whitespace-nowrap"
          >
            <span>{content.featuredCta}</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Clear Guidance Box */}
        <div className="rounded-xl bg-[#FFFBEB] border border-[#FCD34D] p-4 sm:p-5 space-y-3">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <h4 className="text-sm font-semibold text-[#92400E]">{content.guidanceTitle}</h4>
          </div>
          <ul className="space-y-2.5 text-sm text-[#78350F] leading-relaxed">
            {content.guidancePoints.map((point, idx) => (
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
      </div>

      {/* Free Alternate Choices */}
      <div className="pt-2 space-y-4">
        <div className="space-y-1 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
            <h3 className="font-display text-lg sm:text-xl font-semibold text-[#0F172A]">
              {content.alternatesTitle}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#475569]">{content.alternatesSubtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {content.alternates.map((option) => (
            <article
              key={option.id}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#15803D]">{option.costLabel}</p>
                <h4 className="text-base font-semibold text-[#0F172A] leading-snug">
                  {option.title}
                </h4>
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
    </section>
  );
}
