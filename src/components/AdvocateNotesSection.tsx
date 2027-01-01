import { ArrowRight, Printer } from "lucide-react";

interface AdvocateNotesSectionProps {
  onGoToSteps?: () => void;
}

export function AdvocateNotesSection({ onGoToSteps }: AdvocateNotesSectionProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
      <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Staff &amp; Audit Companion · 24 CFR Part 578
          </p>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1 text-balance">
            2026–2027 Case Manager &amp; File Audit Guide (CoC)
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Quick reference for case managers and housing providers keeping audit-ready files in
            Santa Clara County (HUD CoC / 24 CFR Part 578 / CA-500).
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>Print Guide</span>
        </button>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70">
          <p className="text-xs font-semibold text-blue-700">01. Record Retention</p>
          <h3 className="font-bold text-slate-900 text-base mt-1">
            Eligibility, Yearly Check-In &amp; 5-Year Files
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Under 24 CFR § 578.103 and § 578.77, files document housing status at intake, yearly
            income reviews (PH-PSH/TH), ongoing support check-ins (§ 578.75(e) &amp; §
            578.103(a)(8)), and keep records for 5 years after the final grant payment.
          </p>
        </div>

        <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70">
          <p className="text-xs font-semibold text-blue-700">02. Unit Standards</p>
          <h3 className="font-bold text-slate-900 text-base mt-1">
            Home Safety Check (HQS / NSPIRE inspection) &amp; Fair Rent Check
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Before housing funds are paid, the apartment must pass a Home Safety Check (HQS / NSPIRE
            inspection · 24 CFR § 578.75(b) / 24 CFR § 5.703) and lead-safety rules (24 CFR Part
            35), plus a documented Fair Rent Check (Rent Reasonableness / FMR · § 578.49 for
            Leasing; § 578.51 for Rental Assistance).
          </p>
        </div>

        <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70">
          <p className="text-xs font-semibold text-blue-700">03. Confidentiality</p>
          <h3 className="font-bold text-slate-900 text-base mt-1">
            Survivor Privacy (VAWA) &amp; System Safeguards (HMIS)
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Under 24 CFR § 578.99(j) and § 578.103(b), programs uphold survivor housing and
            emergency transfer protections (VAWA), enforce written privacy rules (HMIS), and never
            share victim-service addresses or personal details.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-6">
        <h3 className="font-bold text-slate-900 text-base mb-3">
          Essential Paperwork Checklist (CA-500 CoC / 24 CFR Part 578)
        </h3>
        <ul className="text-sm text-slate-700 space-y-2.5 list-disc pl-5 leading-relaxed">
          <li>
            <strong>Photo ID &amp; Lease-Up Papers:</strong> Government-issued photo ID and Social
            Security cards gathered as needed for landlords and benefits (not required just to
            qualify for housing help under 24 CFR Part 578).
          </li>
          <li>
            <strong>Income &amp; Rent Calculation:</strong> Proof of income (SSI/SSDI, CalWORKs,
            Santa Clara County General Assistance, pay stubs) or a signed{" "}
            <strong>No-Income Form (Zero-Income Affidavit)</strong> (24 CFR § 578.103(a)(7); §
            578.77 rent rules in PH-PSH/TH; CA-500 standards in PH-RRH).
          </li>
          <li>
            <strong>Time Unhoused &amp; Disability Paperwork:</strong> Written proof of{" "}
            <strong>
              Long-term or repeated time unhoused — separate from any medical or disability form
            </strong>{" "}
            (Chronic Homelessness: 12+ months straight or 4+ times totaling 12 months in 3 years,
            plus a separate qualifying disability verification for PH-PSH; Category 1 or Category 4
            verification for PH-RRH or TH · 24 CFR § 578.103(a)(3)-(4)).
          </li>
          <li>
            <strong>
              Permission Form to Share Your Info (ROI) &amp; Survivor Rights Notice (VAWA):
            </strong>{" "}
            Active Santa Clara County Clarity HMIS Permission Form to Share Your Info (ROI), housing
            matching consent (Coordinated Entry), and signed survivor housing rights notice (VAWA ·
            24 CFR § 578.99(j)) prior to move-in.
          </li>
        </ul>
      </div>

      {onGoToSteps && (
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onGoToSteps}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Return to Client Checklist</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
