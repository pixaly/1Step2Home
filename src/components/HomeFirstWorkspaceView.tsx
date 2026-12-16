import { ArrowRight, CheckCircle2, Laptop, ShieldCheck } from 'lucide-react';
import { HOMEFIRST_HOPE_CHECKLIST, PARTNER_LANES } from '../data/housingData';
import { EligibilityCriteria } from '../utils/housingLogic';
import { LinkedText } from './LinkedText';
import { RentCafeBlueprintCard } from './RentCafeBlueprintCard';

export type HomeFirstTab = 'blueprint' | 'bridge';

interface HomeFirstWorkspaceViewProps {
  activeTab: HomeFirstTab;
  criteria: EligibilityCriteria;
  onChangeCriteria: (next: EligibilityCriteria) => void;
  homefirstChecks: string[];
  onToggleHomefirstCheck: (id: string) => void;
  onOpenSimulator: () => void;
}

export function HomeFirstWorkspaceView({
  activeTab,
  criteria,
  onChangeCriteria,
  homefirstChecks,
  onToggleHomefirstCheck,
  onOpenSimulator,
}: HomeFirstWorkspaceViewProps) {
  return (
    <div className="space-y-8">
      {/* HomeFirst Resident Applicant Workshop Banner */}
      <section className="bg-[#1E3A5F] text-white rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-[#BFDBFE]">
            <LinkedText
              tone="on-dark"
              text="HomeFirst Resident Applicant Workshop · Facilitation Desk"
            />
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#DBEAFE]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Zero-PII Safe · No resident names or HMIS IDs</span>
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold">
          Resident Applicant Housing Pool &amp; Side-by-Side RentCafé Facilitation
        </h2>
        <p className="text-sm sm:text-base text-[#E0F2FE] leading-relaxed max-w-3xl">
          <LinkedText
            tone="on-dark"
            text="Facilitate side-by-side intake sessions with HomeFirst resident applicants: unlock every eligible SCCHA RentCafé voucher list, launch the safe training simulator, and prepare HOPE security deposit readiness packets."
          />
        </p>
      </section>

      {activeTab === 'blueprint' && (
        <section className="space-y-6">
          {/* Launch Shared Localized Portal Simulator */}
          <div className="bg-[#EEF2FF] border border-[#C7D2FE] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-white border border-[#C7D2FE] flex items-center justify-center shrink-0">
                <Laptop className="w-5 h-5 text-[#3730A3]" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Side-by-Side Resident Walkthrough: SCCHA RentCafé Simulator
                </h3>
                <p className="text-xs text-[#334155] leading-relaxed">
                  Practice the exact 4-screen RentCafé setup (including “No registration code”,
                  Santa Clara Live/Work Preference, and PBV/Mainstream boxes) with coach tips before
                  entering portal.scchousingauthority.org.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenSimulator}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#3730A3] text-white text-xs sm:text-sm font-semibold hover:bg-[#312E81] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Portal Simulator</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Shared Single Source of Truth Voucher Blueprint */}
          <RentCafeBlueprintCard
            criteria={criteria}
            onChangeCriteria={onChangeCriteria}
            accent="navy"
          />
        </section>
      )}

      {activeTab === 'bridge' && (
        <section className="space-y-8">
          <div className="space-y-2">
            <h3 className="font-display text-2xl font-semibold text-[#0F172A]">
              HomeFirst Partner Lanes &amp; Security Deposit Bridge
            </h3>
            <p className="text-sm text-[#475569] max-w-2xl leading-relaxed">
              Coordinate clear agency boundaries so HomeFirst resident applicants transition
              smoothly from temporary shelter and Coordinated Entry to SCCHA monthly subsidies and
              HOPE security deposit support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PARTNER_LANES.map((lane) => (
              <article
                key={lane.stepNumber}
                className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-2.5"
              >
                <span className="text-xs font-mono text-[#475569] tabular-nums">
                  {lane.stepNumber}. {lane.role}
                </span>
                <h4 className="text-lg font-semibold text-[#1E3A5F]">
                  <LinkedText tone="navy" text={lane.partner} />
                </h4>
                <p className="text-sm text-[#334155] leading-relaxed">
                  <LinkedText tone="navy" text={lane.description} />
                </p>
              </article>
            ))}
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <div>
                <h4 className="text-base font-semibold text-[#0F172A]">
                  HomeFirst Security Deposit Readiness Checklist
                </h4>
                <p className="text-xs text-[#475569] mt-0.5">
                  <LinkedText
                    tone="navy"
                    text="Verify each item before requesting HOPE security deposit support from HomeFirst and move-in partners."
                  />
                </p>
              </div>
              <span className="text-xs font-semibold text-[#1E3A5F] tabular-nums">
                {homefirstChecks.length} of {HOMEFIRST_HOPE_CHECKLIST.length} Verified
              </span>
            </div>

            <div className="space-y-2.5">
              {HOMEFIRST_HOPE_CHECKLIST.map((item) => {
                const checked = homefirstChecks.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#1E3A5F] bg-[#EFF6FF]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleHomefirstCheck(item.id)}
                      className="w-4 h-4 accent-[#1E3A5F] mt-0.5 shrink-0"
                    />
                    <div className="space-y-0.5 min-w-0">
                      <span className="text-sm font-medium text-[#0F172A] flex items-center gap-1.5 flex-wrap">
                        <span>
                          <LinkedText tone="navy" text={item.label} />
                        </span>
                        {checked && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3A5F]" aria-hidden="true" />
                        )}
                      </span>
                      <p className="text-xs text-[#475569]">
                        <LinkedText tone="navy" text={item.note} />
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
