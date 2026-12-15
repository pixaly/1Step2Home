import { useState } from 'react';
import { AlertTriangle, CheckCircle2, PhoneCall, ShieldAlert, ShieldCheck } from 'lucide-react';
import {
  SCAM_SHIELD_RULES,
  SCAM_VERIFICATION_CHECKLIST,
  WEHOPE_LOCATIONS,
} from '../data/housingData';
import { evaluateScamRisk } from '../utils/routeHelpers';
import { LinkedText } from './LinkedText';

interface ScamShieldViewProps {
  onGoToAdvocate: () => void;
}

export function ScamShieldView({ onGoToAdvocate }: ScamShieldViewProps) {
  const [verifiedItems, setVerifiedItems] = useState<number[]>([]);
  const [askedForMoney, setAskedForMoney] = useState(false);
  const [askedForSsnOrPassword, setAskedForSsnOrPassword] = useState(false);
  const [unverifiedDomain, setUnverifiedDomain] = useState(false);

  const toggleVerification = (idx: number) => {
    setVerifiedItems((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const verdict = evaluateScamRisk({
    askedForMoney,
    askedForSsnOrPassword,
    unverifiedDomain,
  });

  return (
    <div className="space-y-8">
      {/* Amber Hero Banner */}
      <section className="bg-[#FFFBEB] border border-[#FCD34D] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="w-11 h-11 rounded-lg bg-[#FEF3C7] border border-[#F59E0B] flex items-center justify-center shrink-0">
          <ShieldAlert className="w-5 h-5 text-[#B45309]" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#B45309]">
            Scam Shield · Official Cost Guarantee
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
            Protect Your Housing Search
          </h1>
          <p className="text-base text-[#334155] leading-relaxed max-w-2xl">
            <LinkedText
              tone="amber"
              text="WeHOPE services, Coordinated Entry assessments, and SCCHA RentCafé interest lists are"
            />{' '}
            <strong className="font-semibold text-[#0F172A]">100% FREE</strong>. Anyone asking for
            money or passwords to move you up a list is running a scam.
          </p>
        </div>
      </section>

      {/* Verification Checklist + Quick-Check Tool */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
          <div className="flex items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0F172A]">
                <LinkedText tone="amber" text="Official SCCHA Verification Checklist" />
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">
                Confirm every item before entering personal details or clicking a housing link.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#B45309] tabular-nums whitespace-nowrap">
              {verifiedItems.length} of {SCAM_VERIFICATION_CHECKLIST.length}
            </span>
          </div>

          <ul className="space-y-2.5">
            {SCAM_VERIFICATION_CHECKLIST.map((item, idx) => {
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
                      className="mt-0.5 w-4 h-4 accent-[#B45309] shrink-0"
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
        <section className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
          <div className="border-b border-[#E2E8F0] pb-3">
            <h2 className="font-display text-xl font-semibold text-[#0F172A]">
              Message &amp; Link Quick-Check
            </h2>
            <p className="text-xs text-[#475569] mt-0.5">
              Got a text, email, or link about housing? Check any warning signs below.
            </p>
          </div>

          <div className="space-y-2.5">
            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] cursor-pointer text-sm min-h-[48px]">
              <input
                type="checkbox"
                checked={askedForMoney}
                onChange={(e) => setAskedForMoney(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#B45309] shrink-0"
              />
              <span className="text-[#0F172A]">
                Asked for money, gift cards, Zelle/Venmo, or a waitlist fee
              </span>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] cursor-pointer text-sm min-h-[48px]">
              <input
                type="checkbox"
                checked={askedForSsnOrPassword}
                onChange={(e) => setAskedForSsnOrPassword(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#B45309] shrink-0"
              />
              <span className="text-[#0F172A]">
                Asked to text or DM your SSN, birth date, or RentCafé password
              </span>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] cursor-pointer text-sm min-h-[48px]">
              <input
                type="checkbox"
                checked={unverifiedDomain}
                onChange={(e) => setUnverifiedDomain(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#B45309] shrink-0"
              />
              <span className="text-[#0F172A] min-w-0 break-words">
                <LinkedText tone="amber" text="Link does not end in scchousingauthority.org" />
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
              <p className="text-xs leading-relaxed">{verdict.guidance}</p>
            </div>
          </div>
        </section>
      </div>

      {/* Common RentCafé Scam Red Flags */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
          Common RentCafé Scam Red Flags
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {SCAM_SHIELD_RULES.map((rule) => (
            <article
              key={rule.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <span className="text-xs font-mono font-semibold text-[#B45309] tabular-nums">
                  0{rule.id}. RED FLAG RULE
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
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            Not sure if a message or portal link is real?
          </h2>
          <p className="text-sm text-[#334155] leading-relaxed">
            <LinkedText
              tone="amber"
              text="Call a verified WeHOPE office or check the Advocate Directory before sharing documents."
            />
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={WEHOPE_LOCATIONS[0].tel}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#B45309] text-white text-sm font-semibold hover:bg-[#92400E] transition-colors tabular-nums"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            <span>{WEHOPE_LOCATIONS[0].phone}</span>
          </a>
          <button
            type="button"
            onClick={onGoToAdvocate}
            className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-white text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
          >
            Open Advocate Directory
          </button>
        </div>
      </section>
    </div>
  );
}
