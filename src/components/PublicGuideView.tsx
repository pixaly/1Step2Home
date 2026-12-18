import {
  ArrowRight,
  CheckCircle2,
  FileDown,
  FileText,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { calculateReadinessProgress } from '../utils/housingLogic';
import { ActivePage, getSubStepsForStep } from '../utils/routeHelpers';
import { EditorialImage } from './EditorialImage';
import { HomeFirstLetterMode } from './HomeFirstAppealGenerator';
import { LinkedText } from './LinkedText';
import { ScchaZeroIncomeGuide } from './ScchaZeroIncomeGuide';

interface PublicGuideViewProps {
  completedSteps: number[];
  onOpenStep: (stepId: number) => void;
  onToggleComplete: (stepId: number) => void;
  onResetProgress: () => void;
  onNavigatePage: (page: ActivePage) => void;
  onOpenCoordinatedEntry: () => void;
  onOpenAppealGenerator: (mode?: HomeFirstLetterMode) => void;
  onOpenExport: () => void;
  scchaZeroIncomeSteps: string[];
  onToggleScchaZeroIncomeStep: (id: string) => void;
  onResetScchaZeroIncomeSteps: () => void;
  isCloudSynced?: boolean;
  isSharedDeviceMode?: boolean;
}

export function PublicGuideView({
  completedSteps,
  onOpenStep,
  onToggleComplete,
  onResetProgress,
  onNavigatePage,
  onOpenCoordinatedEntry,
  onOpenAppealGenerator,
  onOpenExport,
  scchaZeroIncomeSteps,
  onToggleScchaZeroIncomeStep,
  onResetScchaZeroIncomeSteps,
  isCloudSynced = false,
  isSharedDeviceMode = false,
}: PublicGuideViewProps) {
  const { language, t } = useLanguage();
  const { guide, coordinatedEntryGuide } = t;
  const progress = calculateReadinessProgress(completedSteps, guide.steps.length);

  return (
    <div className="space-y-6 sm:space-y-10">
      {/* Editorial Hero Split */}
      <section className="grid lg:grid-cols-12 gap-5 sm:gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6">
          <div className="space-y-3 sm:space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">
              <LinkedText text={guide.eyebrow} />
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] leading-tight">
              {guide.heroTitle}
            </h1>
            <p className="text-base text-[#334155] leading-relaxed max-w-2xl">
              <LinkedText text={guide.heroIntroPrefix} />
              <LinkedText text="HomeFirst" />. <LinkedText text={guide.heroIntroSuffix} />
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#E2E8F0]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] tabular-nums">
                <span>
                  {progress.count} / {progress.total} {guide.stepsCompleteOf}
                </span>
                <span className="text-[#475569] font-normal">({progress.percent}%)</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onOpenExport}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0F766E] bg-[#F0FDFA] border border-[#99F6E4] hover:bg-[#CCFBF1] min-h-[44px] px-3.5 rounded-lg transition-colors whitespace-nowrap"
                >
                  <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{guide.exportSummaryBtn}</span>
                </button>
                {progress.count > 0 && (
                  <button
                    type="button"
                    onClick={onResetProgress}
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0F172A] min-h-[44px] px-3.5 rounded-lg hover:bg-[#F8FAFC] transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{guide.resetProgress}</span>
                  </button>
                )}
              </div>
            </div>

            <div
              className="w-full h-2.5 bg-[#E2E8F0] rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progress.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={guide.progressAria}
            >
              <div
                className="h-full bg-[#0F766E] transition-all duration-200"
                style={{ width: `${progress.percent}%` }}
              />
            </div>

            <div className="flex items-start gap-2 text-xs text-[#475569]">
              <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {isSharedDeviceMode
                  ? 'Shared Device Mode active: Checklists stay in memory only and are never saved to this browser.'
                  : isCloudSynced
                    ? 'Privacy Safe: Zero-PII checklists are synced to your signed-in Google account. Never enter real names, SSNs, or HMIS IDs.'
                    : guide.privacySafeNotice}
              </span>
            </div>
          </div>
        </div>

        <EditorialImage
          src="/src/assets/images/hero_housing_pathway_1797210677042.jpg"
          alt={guide.heroImageAlt}
          caption={<LinkedText text={guide.heroImageCaption} />}
          className="lg:col-span-5"
        />
      </section>

      {/* Main Content Split: Clickable 4-Step Cards + Myths & Quick Links */}
      <section className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-3">
            <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
              {guide.sectionTitle}
            </h2>
            <span className="text-xs font-medium text-[#475569] tabular-nums whitespace-nowrap">
              {guide.tapAnyStep}
            </span>
          </div>

          <div className="space-y-3.5">
            {guide.steps.map((step) => {
              const isDone = completedSteps.includes(step.id);
              const subStepCount = getSubStepsForStep(step.id, language).length;

              return (
                <article
                  key={step.id}
                  className={`rounded-2xl border transition-colors ${
                    isDone
                      ? 'bg-[#F0FDFA] border-[#99F6E4]'
                      : 'bg-white border-[#E2E8F0] hover:border-[#0F766E]'
                  }`}
                >
                  <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div
                      onClick={() => onOpenStep(step.id)}
                      className="flex-1 text-left space-y-2 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="text-xs font-mono font-semibold text-[#0F766E] tabular-nums">
                          {guide.stepBadgePrefix}
                          {step.id}
                        </span>
                        <span className="text-xs text-[#64748B] tabular-nums">
                          · {step.time} · {subStepCount} {guide.subStepsLabel}
                        </span>
                        {isDone && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E]">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{guide.completeLabel}</span>
                          </span>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-semibold text-[#0F172A]">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenStep(step.id);
                          }}
                          className="text-left hover:text-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] rounded-xs transition-colors"
                        >
                          {step.title}
                        </button>
                      </h3>
                      <p className="text-sm text-[#334155] leading-relaxed">
                        <LinkedText text={step.summary} />
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:flex sm:flex-col items-stretch sm:items-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenStep(step.id)}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] transition-colors whitespace-nowrap active:scale-[0.98]"
                      >
                        <span>{guide.openStep}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleComplete(step.id)}
                        className={`min-h-[44px] px-3 sm:px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap active:scale-[0.98] ${
                          isDone
                            ? 'bg-white border-[#CBD5E1] text-[#0F172A] hover:bg-[#F8FAFC]'
                            : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] hover:bg-[#E2E8F0]/60'
                        }`}
                      >
                        {isDone ? guide.completedBtn : guide.markCompleteBtn}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Editorial Rail: Housing Myths vs Reality & Quick Links */}
        <aside className="lg:col-span-4 space-y-5 sm:space-y-6">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-6 space-y-5">
            <div className="border-b border-[#E2E8F0] pb-3">
              <h2 className="font-display text-xl font-semibold text-[#0F172A]">
                {guide.mythsTitle}
              </h2>
              <p className="text-xs text-[#475569] mt-1">{guide.mythsSubtitle}</p>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {guide.myths.map((item, idx) => (
                <div key={idx} className="py-4 first:pt-0 last:pb-0 space-y-2">
                  <p className="text-xs font-semibold text-[#B45309]">
                    {guide.mythPrefix} {item.myth}
                  </p>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    <strong className="font-semibold text-[#0F766E]">{guide.realityPrefix}</strong>{' '}
                    <LinkedText text={item.reality} />
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-6 space-y-3">
            <h3 className="text-base font-semibold text-[#0F172A]">{guide.quickJumpTitle}</h3>
            <p className="text-sm text-[#334155] leading-relaxed">{guide.quickJumpSubtitle}</p>
            <div className="flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigatePage('advocate')}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg bg-[#15803D] text-white hover:bg-[#166534] transition-colors text-left"
              >
                {guide.quickJumpNavigator}
              </button>
              <button
                type="button"
                onClick={onOpenExport}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg bg-[#0F172A] text-white hover:bg-[#1E293B] transition-colors text-left inline-flex items-center gap-2"
              >
                <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{guide.quickJumpExport}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('simulator')}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg bg-[#3730A3] text-white hover:bg-[#312E81] transition-colors text-left"
              >
                {guide.quickJumpSimulator}
              </button>
              <button
                type="button"
                onClick={() => onOpenAppealGenerator('appeal')}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg bg-[#1E3A5F] text-white hover:bg-[#172D4A] transition-colors text-left inline-flex items-center gap-2"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>HomeFirst Hearing &amp; Appeal Letter</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAppealGenerator('stay-of-exit')}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg bg-[#9A3412] text-white hover:bg-[#7C2D12] transition-colors text-left inline-flex items-center gap-2"
              >
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>HomeFirst Stay of Exit Request</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('scam-shield')}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg border border-[#F59E0B] bg-[#FFFBEB] text-[#B45309] hover:bg-[#FEF3C7] transition-colors text-left"
              >
                {guide.quickJumpScamShield}
              </button>
            </div>
          </div>
        </aside>
      </section>

      {/* Combined SCCHA Verification Checklist & Step 1 Document Help */}
      <ScchaZeroIncomeGuide
        completedStepIds={scchaZeroIncomeSteps}
        onToggleStep={onToggleScchaZeroIncomeStep}
        onResetSteps={onResetScchaZeroIncomeSteps}
      />

      {/* Coordinated Entry System (CES) vs. Section 8 Vouchers */}
      <section
        aria-labelledby="ces-vs-section8-heading"
        className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-8 space-y-6 sm:space-y-8"
      >
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-semibold text-[#0F766E]">
            {guide.cesComparison.eyebrow}
          </p>
          <h2
            id="ces-vs-section8-heading"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A] text-balance"
          >
            {guide.cesComparison.title}
          </h2>
          <p className="text-base text-[#334155] leading-relaxed">
            <LinkedText text={guide.cesComparison.intro} />
          </p>
        </div>

        {/* Key Differences at a Glance */}
        <div className="pt-6 border-t border-[#E2E8F0] space-y-4">
          <h3 className="font-display text-xl font-semibold text-[#0F172A]">
            {guide.cesComparison.tableTitle}
          </h3>

          {/* Mobile Stacked Layout */}
          <div className="sm:hidden divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
            {guide.cesComparison.rows.map((row) => (
              <div key={row.feature} className="py-4 space-y-3">
                <p className="text-sm font-semibold text-[#0F172A]">{row.feature}</p>
                <dl className="space-y-2.5 text-sm">
                  <div className="space-y-1">
                    <dt className="text-xs font-semibold text-[#0F766E]">
                      {guide.cesComparison.colCes}
                    </dt>
                    <dd className="text-[#334155] leading-relaxed flex items-start gap-2">
                      {row.cesStatus === 'included' && (
                        <CheckCircle2
                          className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      {row.cesStatus === 'not-included' && (
                        <XCircle
                          className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        <LinkedText text={row.ces} />
                      </span>
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="text-xs font-semibold text-[#1E3A5F]">
                      {guide.cesComparison.colSection8}
                    </dt>
                    <dd className="text-[#334155] leading-relaxed flex items-start gap-2">
                      {row.section8Status === 'included' && (
                        <CheckCircle2
                          className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      {row.section8Status === 'not-included' && (
                        <XCircle
                          className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        <LinkedText text={row.section8} />
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet Comparison Table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-y border-[#E2E8F0]">
                  <th
                    scope="col"
                    className="py-3.5 pr-4 pl-3 text-xs font-semibold text-[#475569] w-[22%]"
                  >
                    {guide.cesComparison.colFeature}
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 text-xs font-semibold text-[#0F766E] w-[39%]"
                  >
                    {guide.cesComparison.colCes}
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 pl-4 pr-3 text-xs font-semibold text-[#1E3A5F] w-[39%]"
                  >
                    {guide.cesComparison.colSection8}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {guide.cesComparison.rows.map((row) => (
                  <tr key={row.feature} className="align-top">
                    <th
                      scope="row"
                      className="py-4 pr-4 pl-3 font-semibold text-[#0F172A]"
                    >
                      {row.feature}
                    </th>
                    <td className="py-4 px-4 text-[#334155] leading-relaxed">
                      <span className="inline-flex items-start gap-2">
                        {row.cesStatus === 'included' && (
                          <CheckCircle2
                            className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        {row.cesStatus === 'not-included' && (
                          <XCircle
                            className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <span>
                          <LinkedText text={row.ces} />
                        </span>
                      </span>
                    </td>
                    <td className="py-4 pl-4 pr-3 text-[#334155] leading-relaxed">
                      <span className="inline-flex items-start gap-2">
                        {row.section8Status === 'included' && (
                          <CheckCircle2
                            className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        {row.section8Status === 'not-included' && (
                          <XCircle
                            className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <span>
                          <LinkedText text={row.section8} />
                        </span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* How Each System Works */}
        <div className="pt-6 border-t border-[#E2E8F0] space-y-5">
          <h3 className="font-display text-xl font-semibold text-[#0F172A]">
            {guide.cesComparison.howItWorksTitle}
          </h3>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {guide.cesComparison.howItWorks.map((item, idx) => (
              <article
                key={item.title}
                className="pt-4 border-t border-[#E2E8F0] space-y-2.5"
              >
                <p className="text-xs font-mono font-semibold text-[#0F766E] tabular-nums">
                  0{idx + 1}
                </p>
                <h4 className="text-base font-semibold text-[#0F172A]">
                  {item.title}
                </h4>
                <p className="text-sm text-[#334155] leading-relaxed">
                  <LinkedText text={item.body} />
                </p>
              </article>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#334155] leading-relaxed">
              {coordinatedEntryGuide.jumpFromGuideHint}
            </p>
            <button
              type="button"
              onClick={onOpenCoordinatedEntry}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#115E59] transition-colors text-center sm:whitespace-nowrap shrink-0"
            >
              <span>{coordinatedEntryGuide.jumpFromGuideBtn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
