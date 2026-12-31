export function AdvocateNotesSection() {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <h2 className="text-2xl font-bold text-slate-900">
          2026–2027 CoC Case Manager &amp; Audit Readiness Standards
        </h2>
        <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
          Operational reference for Case Managers and subrecipients maintaining HUD Continuum of
          Care (24 CFR Part 578) audit-compliant files in Santa Clara County (CA-500).
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-lg border border-slate-200 bg-slate-50/70">
          <h3 className="font-bold text-slate-900 text-sm">1. CoC Eligibility &amp; Annual Review</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            HUD CoC rules (24 CFR Part 578) require documented homeless status at entry, annual
            income and eligibility re-evaluations for rental assistance, and active Housing Stability
            Plans in Clarity HMIS.
          </p>
        </div>

        <div className="p-5 rounded-lg border border-slate-200 bg-slate-50/70">
          <h3 className="font-bold text-slate-900 text-sm">2. Habitability &amp; Rent Reasonableness</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Before CoC PSH or RRH leasing/rental assistance funds are disbursed (24 CFR 578.51 &amp;
            578.75), files must document HQS / NSPIRE unit inspection pass dates and Rent
            Reasonableness comparisons.
          </p>
        </div>

        <div className="p-5 rounded-lg border border-slate-200 bg-slate-50/70">
          <h3 className="font-bold text-slate-900 text-sm">3. Coordinated Entry Handoff Integrity</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            When transferring a Coordinated Entry match from the CA-500 Community Queue to a CoC PSH,
            RRH, or TH subrecipient, verify MyConnectSV uploads, active HMIS ROI, and third-party
            status forms prior to enrollment.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-6">
        <h3 className="font-bold text-slate-900 text-base mb-3">
          Essential CoC (CA-500) &amp; Coordinated Entry Packet Checklist
        </h3>
        <ul className="text-sm text-slate-700 space-y-2.5 list-disc pl-5 leading-relaxed">
          <li>
            <strong>Identity &amp; Lease-Up Docs:</strong> Government photo ID and Social Security
            documentation gathered for landlord lease-up and benefits (CoC intake remains low-barrier
            under Housing First; Section 214 immigration rules do not apply to CoC 24 CFR Part 578).
          </li>
          <li>
            <strong>Income &amp; Rent Calculation:</strong> Current award letters (SSI/SSDI, CalWORKs,
            GA), pay stubs, or signed <strong>Zero-Income Affidavit</strong> for CoC tenant rent share
            determination (24 CFR 578.77).
          </li>
          <li>
            <strong>Homelessness &amp; Disability Verification:</strong> Third-party chronic
            homelessness verification (12+ months continuous or 4+ episodes totaling 12 months in 3
            years) + qualifying disability documentation for CoC PSH; Category 1/4 documentation for
            CoC RRH or TH.
          </li>
          <li>
            <strong>Release of Information (ROI):</strong> Active Santa Clara County Clarity HMIS ROI
            and Coordinated Entry consent so CA-500 CoC providers can coordinate queue matches and
            warm handoffs.
          </li>
        </ul>
      </div>
    </section>
  );
}
