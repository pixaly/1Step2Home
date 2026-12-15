import { ArrowRight, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { MYTHS_VS_REALITY, PUBLIC_STEPS } from '../data/housingData';
import { calculateReadinessProgress } from '../utils/housingLogic';
import { ActivePage, getSubStepsForStep } from '../utils/routeHelpers';
import { EditorialImage } from './EditorialImage';
import { LinkedText } from './LinkedText';

interface PublicGuideViewProps {
  completedSteps: number[];
  onOpenStep: (stepId: number) => void;
  onToggleComplete: (stepId: number) => void;
  onResetProgress: () => void;
  onNavigatePage: (page: ActivePage) => void;
}

export function PublicGuideView({
  completedSteps,
  onOpenStep,
  onToggleComplete,
  onResetProgress,
  onNavigatePage,
}: PublicGuideViewProps) {
  const progress = calculateReadinessProgress(completedSteps, PUBLIC_STEPS.length);

  return (
    <div className="space-y-10">
      {/* Editorial Hero Split */}
      <section className="grid lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">
              <LinkedText text="Powered by WeHOPE & HomeFirst · Healthy · Employed · Housed" />
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] leading-tight">
              Your Path from Temporary Stay to Permanent Home
            </h1>
            <p className="text-base text-[#334155] leading-relaxed max-w-2xl">
              Powered by <LinkedText text="WeHOPE" /> (
              <em>We Help Other People Excel</em>) and <LinkedText text="HomeFirst" />. Temporary
              shelter and safe parking keep you stable—follow these 5 steps to enter the regional
              housing pool and unlock every eligible voucher (HCV, PBV, Mainstream, HUD-VASH, and
              FUP/FYI).
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#E2E8F0]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] tabular-nums">
                <span>
                  {progress.count} of {progress.total} Steps Complete
                </span>
                <span className="text-[#475569] font-normal">({progress.percent}%)</span>
              </div>
              {progress.count > 0 && (
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0F172A] min-h-[44px] px-3 rounded-lg hover:bg-[#F8FAFC] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Progress</span>
                </button>
              )}
            </div>

            <div
              className="w-full h-2.5 bg-[#E2E8F0] rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progress.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Housing readiness progress"
            >
              <div
                className="h-full bg-[#0F766E] transition-all duration-200"
                style={{ width: `${progress.percent}%` }}
              />
            </div>

            <div className="flex items-start gap-2 text-xs text-[#475569]">
              <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Privacy Safe: Never enter real client names, Social Security numbers, or HMIS IDs
                into this tool. Progress saves only on this device.
              </span>
            </div>
          </div>
        </div>

        <EditorialImage
          src="/src/assets/images/hero_housing_pathway_1797210677042.jpg"
          alt="Sunlit Northern California courtyard apartment building with wooden porch and olive trees"
          caption={
            <LinkedText text="Stable permanent housing starts with Coordinated Entry and active SCCHA RentCafé enrollment." />
          }
          className="lg:col-span-5"
        />
      </section>

      {/* Main Content Split: Clickable 5-Step Cards + Myths & Quick Links */}
      <section className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#E2E8F0] pb-3">
            <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
              5-Step Pool Readiness Guide
            </h2>
            <span className="text-xs font-medium text-[#475569] tabular-nums whitespace-nowrap">
              Tap any step for sub-steps
            </span>
          </div>

          <div className="space-y-3.5">
            {PUBLIC_STEPS.map((step) => {
              const isDone = completedSteps.includes(step.id);
              const subStepCount = getSubStepsForStep(step.id).length;

              return (
                <article
                  key={step.id}
                  className={`rounded-2xl border transition-colors ${
                    isDone
                      ? 'bg-[#F0FDFA] border-[#99F6E4]'
                      : 'bg-white border-[#E2E8F0] hover:border-[#0F766E]'
                  }`}
                >
                  <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div
                      onClick={() => onOpenStep(step.id)}
                      className="flex-1 text-left space-y-2 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="text-xs font-mono font-semibold text-[#0F766E] tabular-nums">
                          STEP 0{step.id}
                        </span>
                        <span className="text-xs text-[#64748B] tabular-nums">
                          · {step.time} · {subStepCount} Sub-Steps
                        </span>
                        {isDone && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E]">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Complete</span>
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-[#0F172A]">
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

                    <div className="flex flex-wrap sm:flex-col items-stretch sm:items-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenStep(step.id)}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] transition-colors whitespace-nowrap"
                      >
                        <span>Open Step</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleComplete(step.id)}
                        className={`min-h-[44px] px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                          isDone
                            ? 'bg-white border-[#CBD5E1] text-[#0F172A] hover:bg-[#F8FAFC]'
                            : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] hover:bg-[#E2E8F0]/60'
                        }`}
                      >
                        {isDone ? 'Completed' : 'Mark Complete'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Editorial Rail: Housing Myths vs Reality & Quick Links */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
            <div className="border-b border-[#E2E8F0] pb-3">
              <h2 className="font-display text-xl font-semibold text-[#0F172A]">
                Housing Myths vs. Reality
              </h2>
              <p className="text-xs text-[#475569] mt-1">
                Know how Santa Clara &amp; San Mateo county housing lists actually work.
              </p>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {MYTHS_VS_REALITY.map((item, idx) => (
                <div key={idx} className="py-4 first:pt-0 last:pb-0 space-y-2">
                  <p className="text-xs font-semibold text-[#B45309]">Myth: {item.myth}</p>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    <strong className="font-semibold text-[#0F766E]">Reality:</strong>{' '}
                    <LinkedText text={item.reality} />
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
            <h3 className="text-base font-semibold text-[#0F172A]">Quick Jump Tools</h3>
            <p className="text-sm text-[#334155] leading-relaxed">
              Practice the portal safely, verify suspicious messages, or get 1-on-1 guidance.
            </p>
            <div className="flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigatePage('advocate')}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg bg-[#15803D] text-white hover:bg-[#166534] transition-colors text-left"
              >
                5-Phase Housing Navigator &amp; Blueprint
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('advocate')}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg bg-[#1E3A5F] text-white hover:bg-[#172D4A] transition-colors text-left"
              >
                HomeFirst &amp; WeHOPE Partner Tools
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('simulator')}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg bg-[#3730A3] text-white hover:bg-[#312E81] transition-colors text-left"
              >
                Practice RentCafé Simulator
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('scam-shield')}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg border border-[#F59E0B] bg-[#FFFBEB] text-[#B45309] hover:bg-[#FEF3C7] transition-colors text-left"
              >
                Scam Shield Quick-Check
              </button>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
