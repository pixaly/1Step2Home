import { ArrowRight, Laptop, ShieldCheck } from 'lucide-react';
import { EligibilityCriteria } from '../utils/housingLogic';
import { LinkedText } from './LinkedText';
import { RentCafeBlueprintCard } from './RentCafeBlueprintCard';

interface StaffWorkspaceViewProps {
  criteria: EligibilityCriteria;
  onChangeCriteria: (next: EligibilityCriteria) => void;
  onOpenSimulator: () => void;
}

export function StaffWorkspaceView({
  criteria,
  onChangeCriteria,
  onOpenSimulator,
}: StaffWorkspaceViewProps) {
  return (
    <div className="space-y-8">
      {/* WeHOPE Residential Service Coordinator (RSC) Workshop Banner */}
      <section className="bg-[#0F766E] text-white rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-[#CCFBF1]">
            <LinkedText
              tone="on-dark"
              text="WeHOPE Residential Service Coordinator (RSC) Workshop · Facilitation Desk"
            />
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#F0FDFA]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Zero-PII Safe · No resident names or HMIS IDs</span>
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold">
          RSC Housing Pool &amp; Side-by-Side RentCafé Facilitation
        </h2>
        <p className="text-sm sm:text-base text-[#F0FDFA] leading-relaxed max-w-3xl">
          <LinkedText
            tone="on-dark"
            text="Facilitate side-by-side intake sessions with residents: unlock every eligible SCCHA RentCafé voucher list and launch the safe training simulator."
          />
        </p>
      </section>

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
        <RentCafeBlueprintCard criteria={criteria} onChangeCriteria={onChangeCriteria} />
      </section>
    </div>
  );
}
