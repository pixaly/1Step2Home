import { FileDown, FolderOpen, Mail, PhoneCall, Printer } from 'lucide-react';
import {
  SCCHA_HELP_CONTACTS,
  SCCHA_INCOME_LIMITS,
  SCCHA_PORTAL_STEPS,
  TWENTY_ITEM_APPLICATION_CHECKLIST,
} from '../data/housingData';
import { useLanguage } from '../i18n/LanguageContext';
import { OFFICIAL_URLS } from '../utils/linkifyText';
import { HomeFirstAppealGenerator, HomeFirstLetterMode } from './HomeFirstAppealGenerator';
import { LinkedText, OfficialExternalLink } from './LinkedText';
import { ScchaZeroIncomeGuide } from './ScchaZeroIncomeGuide';
import { WeHopeHelpView } from './WeHopeHelpView';

interface MaterialsViewProps {
  checkedOrderItems: number[];
  onToggleOrderItem: (order: number) => void;
  onOpenExport: () => void;
  onPrintGuide?: () => void;
  onPrintAppealLetter: (letterText: string) => void;
  requestedLetterMode?: HomeFirstLetterMode;
  letterModeRequestVersion?: number;
  scchaZeroIncomeSteps: string[];
  onToggleScchaZeroIncomeStep: (id: string) => void;
  onResetScchaZeroIncomeSteps: () => void;
}

export function MaterialsView({
  checkedOrderItems,
  onToggleOrderItem,
  onOpenExport,
  onPrintGuide,
  onPrintAppealLetter,
  requestedLetterMode,
  letterModeRequestVersion,
  scchaZeroIncomeSteps,
  onToggleScchaZeroIncomeStep,
  onResetScchaZeroIncomeSteps,
}: MaterialsViewProps) {
  const { t } = useLanguage();
  const { materials } = t;
  const incomeEntries = Object.entries(SCCHA_INCOME_LIMITS);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Header Banner */}
      <section className="bg-[#F1F5F9] border border-[#CBD5E1] rounded-2xl p-4 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#334155]">
            <FolderOpen className="w-4 h-4" aria-hidden="true" />
            <span>{materials.eyebrow}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
            {materials.title}
          </h1>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-2xl">
            <LinkedText text={materials.subtitle} />
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 w-full sm:w-auto shrink-0 print:hidden">
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-3 sm:px-4 py-2.5 rounded-lg bg-[#0F766E] text-white text-xs sm:text-sm font-semibold hover:bg-[#115E59] transition-colors whitespace-nowrap"
          >
            <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{materials.exportPdfBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => (onPrintGuide ? onPrintGuide() : window.print())}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-3 sm:px-4 py-2.5 rounded-lg bg-[#0F172A] text-white text-xs sm:text-sm font-semibold hover:bg-[#1E293B] transition-colors whitespace-nowrap"
          >
            <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{materials.printBtn}</span>
          </button>
        </div>
      </section>

      {/* HomeFirst Written Request Tools: Formal Appeal & Urgent Stay of Exit (Strictly On-Device) */}
      <HomeFirstAppealGenerator
        requestedMode={requestedLetterMode}
        modeRequestVersion={letterModeRequestVersion}
        onPrintLetter={onPrintAppealLetter}
      />

      {/* 20-Item Application Order Checklist */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0F172A]">
              {materials.checklistTitle}
            </h2>
            <p className="text-xs text-[#475569] mt-1">{materials.checklistSubtitle}</p>
          </div>
          <span className="text-xs font-semibold text-[#0F766E] tabular-nums">
            {checkedOrderItems.length} {materials.ofWord} {TWENTY_ITEM_APPLICATION_CHECKLIST.length}{' '}
            {materials.completeSuffix}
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
                  className="mt-0.5 w-5 h-5 accent-[#0F766E] shrink-0"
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

      {/* Combined SCCHA Verification Checklist & Step 1 Document Help */}
      <ScchaZeroIncomeGuide
        completedStepIds={scchaZeroIncomeSteps}
        onToggleStep={onToggleScchaZeroIncomeStep}
        onResetSteps={onResetScchaZeroIncomeSteps}
      />

      {/* Official SCCHA 6-Step Sequence + Income Limits */}
      <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        <section className="lg:col-span-7 min-w-0 bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
            <LinkedText text={materials.portalStepsTitle} />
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
                  {materials.tipPrefix} <LinkedText text={step.tip} />
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 min-w-0 space-y-6">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
              <LinkedText text={materials.incomeLimitsTitle} />
            </h2>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {incomeEntries.map(([size, limit]) => (
                <div
                  key={size}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] tabular-nums"
                >
                  <span className="font-medium text-[#475569]">
                    {size} {Number(size) === 1 ? materials.personWord : materials.peopleWord}
                  </span>
                  <span className="font-semibold text-[#0F172A]">${limit.toLocaleString()}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-[#475569] leading-relaxed">
              HUD Very Low Income (50% AMI) initial HCV limits for Santa Clara County; limits
              update annually—verify current figures at{' '}
              <OfficialExternalLink
                href={OFFICIAL_URLS.scchaMain}
                domain="www.scchousingauthority.org"
                className="text-[11px]"
              >
                scchousingauthority.org
              </OfficialExternalLink>
              .
            </p>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-6 space-y-3">
            <h3 className="text-base font-semibold text-[#0F172A]">
              <LinkedText text={materials.directContactsTitle} />
            </h3>
            <ul className="space-y-1.5 text-sm">
              {SCCHA_HELP_CONTACTS.map((contact) => {
                const isEmail = contact.href.startsWith('mailto:');
                return (
                  <li key={contact.label} className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[#475569] text-xs">
                      <LinkedText text={contact.label} />
                    </span>
                    <a
                      href={contact.href}
                      className="inline-flex items-center gap-1.5 min-h-[44px] py-1 font-semibold text-[#0F766E] hover:underline text-xs tabular-nums break-all"
                    >
                      {isEmail ? (
                        <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{contact.value}</span>
                    </a>
                  </li>
                );
              })}
              <li className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0]">
                <span className="text-[#475569] text-xs">{materials.applicantPortalLabel}</span>
                <OfficialExternalLink
                  href={OFFICIAL_URLS.scchaPortal}
                  domain="portal.scchousingauthority.org"
                  className="inline-flex items-center min-h-[44px] text-xs break-all"
                >
                  portal.scchousingauthority.org
                </OfficialExternalLink>
              </li>
              <li className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[#475569] text-xs">{materials.officialWebsiteLabel}</span>
                <OfficialExternalLink
                  href={OFFICIAL_URLS.scchaMain}
                  domain="www.scchousingauthority.org"
                  className="inline-flex items-center min-h-[44px] text-xs break-all"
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
