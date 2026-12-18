import { useState } from 'react';
import { AlertTriangle, CheckCircle2, PhoneCall, ShieldAlert, ShieldCheck } from 'lucide-react';
import { WEHOPE_LOCATIONS } from '../data/housingData';
import { useLanguage } from '../i18n/LanguageContext';
import { evaluateScamRisk } from '../utils/routeHelpers';
import { LinkedText } from './LinkedText';

interface ScamShieldViewProps {
  onGoToAdvocate: () => void;
}

export function ScamShieldView({ onGoToAdvocate }: ScamShieldViewProps) {
  const { language, t } = useLanguage();
  const { scamShield } = t;

  const [verifiedItems, setVerifiedItems] = useState<number[]>([]);
  const [askedForMoney, setAskedForMoney] = useState(false);
  const [askedForSsnOrPassword, setAskedForSsnOrPassword] = useState(false);
  const [unverifiedDomain, setUnverifiedDomain] = useState(false);

  const toggleVerification = (idx: number) => {
    setVerifiedItems((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const verdict = evaluateScamRisk(
    {
      askedForMoney,
      askedForSsnOrPassword,
      unverifiedDomain,
    },
    language
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Amber Hero Banner */}
      <section className="bg-[#FFFBEB] border border-[#FCD34D] rounded-2xl p-4 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="w-11 h-11 rounded-lg bg-[#FEF3C7] border border-[#F59E0B] flex items-center justify-center shrink-0">
          <ShieldAlert className="w-5 h-5 text-[#B45309]" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#B45309]">
            {scamShield.eyebrow}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
            {scamShield.heroTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-2xl">
            <LinkedText tone="amber" text={scamShield.heroBodyPrefix} />{' '}
            <strong className="font-semibold text-[#0F172A]">{scamShield.freeHighlight}</strong>.{' '}
            {scamShield.heroBodySuffix}
          </p>
        </div>
      </section>

      {/* Verification Checklist + Quick-Check Tool */}
      <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        <section className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0F172A]">
                <LinkedText tone="amber" text={scamShield.checklistTitle} />
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">{scamShield.checklistSubtitle}</p>
            </div>
            <span className="text-xs font-semibold text-[#B45309] tabular-nums whitespace-nowrap">
              {verifiedItems.length} {scamShield.ofWord} {scamShield.checklist.length}
            </span>
          </div>

          <ul className="space-y-2.5">
            {scamShield.checklist.map((item, idx) => {
              const checked = verifiedItems.includes(idx);
              return (
                <li key={idx}>
                  <label
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer text-sm transition-colors min-h-[48px] ${
                      checked
                        ? 'bg-[#FFFBEB] border-[#FCD34D] text-[#0F172A]'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] hover:bg-[#FEF3C7]/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleVerification(idx)}
                      className="mt-0.5 w-5 h-5 accent-[#B45309] shrink-0"
                    />
                    <span className="min-w-0 break-words">
                      <LinkedText tone="amber" text={item} />
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Quick-Check Tool */}
        <section className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="border-b border-[#E2E8F0] pb-3">
            <h2 className="font-display text-xl font-semibold text-[#0F172A]">
              {scamShield.quickCheckTitle}
            </h2>
            <p className="text-xs text-[#475569] mt-0.5">{scamShield.quickCheckSubtitle}</p>
          </div>

          <div className="space-y-2.5">
            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] cursor-pointer text-sm min-h-[52px]">
              <input
                type="checkbox"
                checked={askedForMoney}
                onChange={(e) => setAskedForMoney(e.target.checked)}
                className="mt-0.5 w-5 h-5 accent-[#B45309] shrink-0"
              />
              <span className="text-[#0F172A]">{scamShield.flagAskedMoney}</span>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] cursor-pointer text-sm min-h-[52px]">
              <input
                type="checkbox"
                checked={askedForSsnOrPassword}
                onChange={(e) => setAskedForSsnOrPassword(e.target.checked)}
                className="mt-0.5 w-5 h-5 accent-[#B45309] shrink-0"
              />
              <span className="text-[#0F172A]">{scamShield.flagAskedSsnPassword}</span>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] cursor-pointer text-sm min-h-[52px]">
              <input
                type="checkbox"
                checked={unverifiedDomain}
                onChange={(e) => setUnverifiedDomain(e.target.checked)}
                className="mt-0.5 w-5 h-5 accent-[#B45309] shrink-0"
              />
              <span className="text-[#0F172A] min-w-0 break-words">
                <LinkedText tone="amber" text={scamShield.flagUnverifiedDomain} />
              </span>
            </label>
          </div>

          <div
            className={`p-4 rounded-xl border text-sm flex items-start gap-3 ${
              verdict.level === 'danger'
                ? 'bg-[#FEF2F2] border-[#FECACA] text-[#7F1D1D]'
                : verdict.level === 'caution'
                  ? 'bg-[#FFFBEB] border-[#FCD34D] text-[#78350F]'
                  : 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]'
            }`}
          >
            {verdict.level === 'danger' ? (
              <AlertTriangle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
            ) : verdict.level === 'caution' ? (
              <ShieldAlert className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            ) : verdict.level === 'safe' && verifiedItems.length > 0 ? (
              <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div className="space-y-1">
              <p className="font-semibold">{verdict.headline}</p>
              <p className="text-xs leading-relaxed">
                <LinkedText
                  tone={
                    verdict.level === 'danger'
                      ? 'amber'
                      : verdict.level === 'caution'
                        ? 'amber'
                        : 'green'
                  }
                  text={verdict.guidance}
                />
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Common RentCafé Scam Red Flags */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
          {scamShield.redFlagsTitle}
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {scamShield.rules.map((rule) => (
            <article
              key={rule.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <span className="text-xs font-mono font-semibold text-[#B45309] tabular-nums">
                  0{rule.id}. {scamShield.redFlagRuleSuffix}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#0F172A]">{rule.title}</h3>
                <p className="text-sm text-[#334155] leading-relaxed">
                  <LinkedText tone="amber" text={rule.body} />
                </p>
              </div>
              <p className="text-xs font-medium text-[#B45309] pt-4 border-t border-[#E2E8F0] leading-relaxed">
                <LinkedText tone="amber" text={rule.actionNote} />
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Verify directly */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6">
        <div className="space-y-1.5">
          <h2 className="text-lg font-semibold text-[#0F172A]">{scamShield.verifyTitle}</h2>
          <p className="text-sm text-[#334155] leading-relaxed">
            <LinkedText tone="amber" text={scamShield.verifyBody} />
          </p>
        </div>
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto shrink-0">
          <a
            href={WEHOPE_LOCATIONS[0].tel}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-lg bg-[#B45309] text-white text-sm font-semibold hover:bg-[#92400E] transition-colors tabular-nums"
          >
            <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{WEHOPE_LOCATIONS[0].phone}</span>
          </a>
          <button
            type="button"
            onClick={onGoToAdvocate}
            className="min-h-[48px] px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-white text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors text-center"
          >
            {scamShield.openAdvocateBtn}
          </button>
        </div>
      </section>
    </div>
  );
}
