import { useState } from 'react';
import { Check, ClipboardCopy, Info, RotateCcw } from 'lucide-react';
import {
  DEFAULT_ELIGIBILITY_CRITERIA,
  EligibilityCriteria,
  computeUnlockedVouchers,
  formatBlueprintSummary,
} from '../utils/housingLogic';
import { LinkedText } from './LinkedText';

const BLUEPRINT_FACTORS: { key: keyof EligibilityCriteria; label: string }[] = [
  { key: 'localCounty', label: 'Lived or worked in Santa Clara County (last 5 years)' },
  { key: 'disability', label: 'Adult (18–61) with a qualifying disability' },
  { key: 'veteran', label: 'U.S. Military Veteran' },
  { key: 'fosterYouth', label: 'Youth (18–24) with foster care history' },
  { key: 'chronicHomeless', label: 'Meets Chronic Homelessness definition' },
];

interface RentCafeBlueprintCardProps {
  criteria: EligibilityCriteria;
  onChangeCriteria: (next: EligibilityCriteria) => void;
  accent?: 'teal' | 'navy';
}

export function RentCafeBlueprintCard({
  criteria,
  onChangeCriteria,
  accent = 'teal',
}: RentCafeBlueprintCardProps) {
  const [copied, setCopied] = useState(false);

  const unlockedVouchers = computeUnlockedVouchers(criteria);
  const isNavy = accent === 'navy';
  const linkTone = isNavy ? 'navy' : 'teal';

  const handleCopy = async () => {
    const text = formatBlueprintSummary(unlockedVouchers);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-labelledby="rentcafe-blueprint-heading"
      className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-8 space-y-5 sm:space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div className="space-y-1 max-w-2xl">
          <p
            className={`text-xs font-semibold uppercase tracking-wide ${
              isNavy ? 'text-[#1E3A5F]' : 'text-[#0F766E]'
            }`}
          >
            <LinkedText tone={linkTone} text="Anonymized SCCHA RentCafé Selection Blueprint · No PII" />
          </p>
          <h2
            id="rentcafe-blueprint-heading"
            className="font-display text-xl sm:text-2xl font-semibold text-[#0F172A]"
          >
            <LinkedText tone={linkTone} text="Unlock Every Eligible SCCHA Voucher List" />
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed">
            <LinkedText
              tone={linkTone}
              text="Toggle anonymized household factors to generate your RentCafé checklist before signing in at portal.scchousingauthority.org."
            />
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full sm:w-auto shrink-0">
          <button
            type="button"
            onClick={() => onChangeCriteria(DEFAULT_ELIGIBILITY_CRITERIA)}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 text-xs font-semibold rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Factors</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-semibold rounded-lg text-white transition-colors whitespace-nowrap ${
              isNavy ? 'bg-[#1E3A5F] hover:bg-[#172D4A]' : 'bg-[#0F766E] hover:bg-[#115E59]'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Blueprint Copied</span>
              </>
            ) : (
              <>
                <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Blueprint</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left: Anonymized Factors */}
        <div className="lg:col-span-5 space-y-2.5">
          <p className="text-xs font-semibold text-[#334155]">
            Anonymized Household Factors
          </p>
          {BLUEPRINT_FACTORS.map((item) => {
            const checked = criteria[item.key];
            return (
              <label
                key={item.key}
                className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors min-h-[48px] ${
                  checked
                    ? isNavy
                      ? 'border-[#1E3A5F] bg-[#EFF6FF]'
                      : 'border-[#0F766E] bg-[#F0FDFA]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#F1F5F9]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) =>
                    onChangeCriteria({ ...criteria, [item.key]: e.target.checked })
                  }
                  className={`w-5 h-5 shrink-0 ${
                    isNavy ? 'accent-[#1E3A5F]' : 'accent-[#0F766E]'
                  }`}
                />
                <span className="text-sm font-medium text-[#0F172A]">{item.label}</span>
              </label>
            );
          })}
        </div>

        {/* Right: Ordered Selection Blueprint */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3
              className={`text-sm font-semibold tabular-nums ${
                isNavy ? 'text-[#1E3A5F]' : 'text-[#0F766E]'
              }`}
            >
              Unlocked Options ({unlockedVouchers.length})
            </h3>
            <span className="text-xs text-[#475569]">
              Random computer lottery · Apply HCV first
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-2.5 text-xs text-[#78350F] leading-relaxed">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
            <span>
              <strong>Critical Order Rule:</strong> Select{' '}
              <strong>Housing Choice Voucher (HCV / Section 8)</strong> FIRST, then add{' '}
              <strong>PBV (Project-Based Vouchers)</strong> and targeted lists. When creating an
              account, choose <strong>&ldquo;I do NOT have a registration code&rdquo;</strong>.
            </span>
          </div>

          <ol className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl px-4 bg-[#F8FAFC]">
            {unlockedVouchers.map((voucher, idx) => (
              <li key={voucher.code} className="py-3.5 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#0F172A] tabular-nums">
                    {idx + 1}. {voucher.code}
                  </span>
                  <span
                    className={`text-xs font-semibold whitespace-nowrap ${
                      voucher.priority === 'Fast-Track'
                        ? 'text-[#0F766E]'
                        : voucher.priority === 'High Priority'
                          ? 'text-[#9A3412]'
                          : voucher.priority === 'Essential'
                            ? 'text-[#15803D]'
                            : 'text-[#475569]'
                    }`}
                  >
                    {voucher.priority}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                  <LinkedText text={voucher.reason} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
