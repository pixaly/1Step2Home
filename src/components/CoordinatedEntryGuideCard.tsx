import { Clock, Compass, Lightbulb, PhoneCall } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LinkedText } from './LinkedText';

export function CoordinatedEntryGuideCard() {
  const { t } = useLanguage();
  const content = t.coordinatedEntryGuide;

  return (
    <section
      id="coordinated-entry-guide"
      aria-labelledby="coordinated-entry-guide-heading"
      className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-8 space-y-5 sm:space-y-6 scroll-mt-20"
    >
      {/* Header */}
      <div className="space-y-3 border-b border-[#E2E8F0] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{content.eyebrow}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] tabular-nums">
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{content.time}</span>
          </span>
        </div>

        <h2
          id="coordinated-entry-guide-heading"
          className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A] text-balance"
        >
          {content.title}
        </h2>
        <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-3xl">
          <LinkedText text={content.summary} />
        </p>

        <ul className="space-y-2 pt-1 max-w-3xl">
          {content.details.map((detail, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm text-[#334155] leading-relaxed"
            >
              <span className="font-mono text-xs font-semibold text-[#0F766E] mt-0.5 shrink-0 tabular-nums">
                0{idx + 1}
              </span>
              <span className="min-w-0 break-words">
                <LinkedText text={detail} />
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Sub-sections: VI-SPDAT / HMIS + 5-Year Live/Work Preference */}
      <div className="grid md:grid-cols-2 gap-6">
        {content.subSections.map((sub) => (
          <article
            key={sub.id}
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-[#0F766E] uppercase">
                  {sub.label}
                </span>
                <span className="text-[#64748B]">{sub.readTime}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#0F172A] leading-snug">
                {sub.title}
              </h3>
              <p className="text-sm text-[#334155] leading-relaxed">
                <LinkedText text={sub.summary} />
              </p>

              <ul className="space-y-2 pt-1">
                {sub.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-[#E2E8F0] text-sm text-[#0F172A] leading-relaxed"
                  >
                    <span className="font-mono text-xs font-semibold text-[#0F766E] mt-0.5 shrink-0 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="min-w-0 break-words">
                      <LinkedText text={bullet} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-start gap-2.5 text-xs sm:text-sm text-[#115E59]">
              <Lightbulb className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5 min-w-0">
                <p className="font-semibold text-[#0F766E]">{content.actionTipHeading}</p>
                <p className="leading-relaxed break-words">
                  <LinkedText text={sub.actionTip} />
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Direct Coordinated Entry Contacts */}
      <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
          {content.directContactsHeading}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href="tel:4085392100"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#1E3A5F] hover:underline tabular-nums sm:whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{content.homefirstCeLabel}: (408) 539-2100</span>
          </a>
          <a
            href="tel:4082786400"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#1E3A5F] hover:underline tabular-nums sm:whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{content.wehopeSjLabel}: (408) 278-6400</span>
          </a>
          <a
            href="tel:4083852400"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0F766E] hover:underline tabular-nums sm:whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Here4You Shelter Hotline: (408) 385-2400</span>
          </a>
          <a
            href="tel:+16503308000"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0F766E] hover:underline tabular-nums sm:whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{content.wehopeEpaLabel}: (650) 330-8000</span>
          </a>
        </div>
      </div>
    </section>
  );
}
