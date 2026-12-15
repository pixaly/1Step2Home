import { FolderOpen, PhoneCall, Printer } from 'lucide-react';
import {
  SCCHA_HELP_CONTACTS,
  SCCHA_INCOME_LIMITS,
  SCCHA_PORTAL_STEPS,
  TWENTY_ITEM_APPLICATION_CHECKLIST,
} from '../data/housingData';
import { OFFICIAL_URLS } from '../utils/linkifyText';
import { LinkedText, OfficialExternalLink } from './LinkedText';
import { WeHopeHelpView } from './WeHopeHelpView';

interface MaterialsViewProps {
  checkedOrderItems: number[];
  onToggleOrderItem: (order: number) => void;
}

export function MaterialsView({ checkedOrderItems, onToggleOrderItem }: MaterialsViewProps) {
  const incomeEntries = Object.entries(SCCHA_INCOME_LIMITS);

  return (
    <div className="space-y-10">
      {/* Header Banner */}
      <section className="bg-[#F1F5F9] border border-[#CBD5E1] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#334155]">
            <FolderOpen className="w-4 h-4" aria-hidden="true" />
            <span>Housing Materials &amp; Printable Checklists</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
            20-Step RentCafé Checklist &amp; Reference Tables
          </h1>
          <p className="text-base text-[#334155] leading-relaxed max-w-2xl">
            <LinkedText text="Follow the exact application order, verify 2026 SCCHA gross annual income limits, and reach local WeHOPE intake sites." />
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 print:hidden"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>Print Guide</span>
        </button>
      </section>

      {/* 20-Item Application Order Checklist */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
              Complete 20-Item Application Order
            </h2>
            <p className="text-xs text-[#475569] mt-1">
              Check off each item in sequence as you prepare and submit your regional housing
              applications.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#0F766E] tabular-nums">
            {checkedOrderItems.length} of {TWENTY_ITEM_APPLICATION_CHECKLIST.length} Complete
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          {TWENTY_ITEM_APPLICATION_CHECKLIST.map((item) => {
            const checked = checkedOrderItems.includes(item.order);
            return (
              <label
                key={item.order}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer text-sm min-h-[56px] transition-colors ${
                  checked
                    ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#0F172A]'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] hover:bg-[#F1F5F9]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleOrderItem(item.order)}
                  className="mt-1 w-4 h-4 accent-[#0F766E] shrink-0"
                />
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#0F766E] tabular-nums">
                    <span>#{String(item.order).padStart(2, '0')}</span>
                    <span className="text-[#475569] font-sans font-medium">· {item.phase}</span>
                  </div>
                  <p className="leading-snug break-words">
                    <LinkedText text={item.task} />
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </section>

      {/* Official SCCHA 6-Step Sequence + Income Limits */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-7 min-w-0 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
            <LinkedText text="SCCHA RentCafé 6-Step Sequence" />
          </h2>
          <div className="divide-y divide-[#E2E8F0]">
            {SCCHA_PORTAL_STEPS.map((step) => (
              <div key={step.step} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                    0{step.step}
                  </span>
                  <h3 className="text-base font-semibold text-[#0F172A]">{step.title}</h3>
                </div>
                <p className="text-sm text-[#334155] leading-relaxed break-words">
                  <LinkedText text={step.detail} />
                </p>
                <p className="text-xs text-[#0F766E] font-medium break-words">
                  Tip: <LinkedText text={step.tip} />
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 min-w-0 space-y-6">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
              <LinkedText text="SCCHA Gross Income Limits" />
            </h2>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {incomeEntries.map(([size, limit]) => (
                <div
                  key={size}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] tabular-nums"
                >
                  <span className="font-medium text-[#475569]">
                    {size} {Number(size) === 1 ? 'person' : 'people'}
                  </span>
                  <span className="font-semibold text-[#0F172A]">${limit.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
            <h3 className="text-base font-semibold text-[#0F172A]">
              <LinkedText text="SCCHA Direct Contacts" />
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SCCHA_HELP_CONTACTS.map((contact) => (
                <li key={contact.label} className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[#475569] text-xs">
                    <LinkedText text={contact.label} />
                  </span>
                  <a
                    href={contact.href}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E] hover:underline text-xs tabular-nums break-all"
                  >
                    <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{contact.value}</span>
                  </a>
                </li>
              ))}
              <li className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0]">
                <span className="text-[#475569] text-xs">Applicant Portal</span>
                <OfficialExternalLink
                  href={OFFICIAL_URLS.scchaPortal}
                  domain="portal.scchousingauthority.org"
                  className="text-xs break-all"
                >
                  portal.scchousingauthority.org
                </OfficialExternalLink>
              </li>
              <li className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[#475569] text-xs">Official Website</span>
                <OfficialExternalLink
                  href={OFFICIAL_URLS.scchaMain}
                  domain="www.scchousingauthority.org"
                  className="text-xs break-all"
                >
                  www.scchousingauthority.org
                </OfficialExternalLink>
              </li>
            </ul>
          </div>
        </section>
      </div>

      {/* WeHOPE Locations & Community Programs */}
      <WeHopeHelpView />
    </div>
  );
}
