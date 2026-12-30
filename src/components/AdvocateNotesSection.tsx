export function AdvocateNotesSection() {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <h2 className="text-2xl font-bold text-slate-900">
          2026–2027 Case Manager &amp; Audit Readiness Standards
        </h2>
        <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
          Operational reference for Resident Service Coordinators (RSCs) and Case Managers
          maintaining audit-compliant files in San José.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-lg border border-slate-200 bg-slate-50/70">
          <h3 className="font-bold text-slate-900 text-sm">1. Documented Housing Plans</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            San José Housing Department amendments require active, signed participant housing plans
            updated regularly and reviewed annually. Every resident file must reflect concrete next
            steps—not just bed check-ins.
          </p>
        </div>

        <div className="p-5 rounded-lg border border-slate-200 bg-slate-50/70">
          <h3 className="font-bold text-slate-900 text-sm">2. CalAIM / ECM Documentation</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            With tiny home sites (Cherry Ave, Cerone, Evans Lane) adopting Medi-Cal CalAIM billing,
            housing navigation notes must clearly document care coordination milestones and
            housing-related health needs.
          </p>
        </div>

        <div className="p-5 rounded-lg border border-slate-200 bg-slate-50/70">
          <h3 className="font-bold text-slate-900 text-sm">3. Warm Handoff Integrity</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            When transferring residents from motels to tiny homes or transitioning between site
            operators, verify MyConnectSV uploads, ROI forms, and SCCHA contact backups before
            exit.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-6">
        <h3 className="font-bold text-slate-900 text-base mb-3">
          Essential SCCHA &amp; Coordinated Entry Packet Checklist
        </h3>
        <ul className="text-sm text-slate-700 space-y-2.5 list-disc pl-5 leading-relaxed">
          <li>
            <strong>Identity &amp; Citizenship:</strong> Government photo ID, Social Security card
            (or verification), birth certificate, and signed HUD Section 214 Declaration.
          </li>
          <li>
            <strong>Income &amp; Benefits:</strong> Current award letters (SSI/SSDI, CalWORKs, GA),
            pay stubs, or signed <strong>Zero-Income Affidavit</strong>.
          </li>
          <li>
            <strong>Homelessness Verification:</strong> Third-party chronic homelessness
            verification letters (12+ months continuous or 4+ episodes totaling 12 months in 3
            years) + disability verification for PSH.
          </li>
          <li>
            <strong>Release of Information (ROI):</strong> Active Santa Clara County HMIS ROI +
            SCCHA third-party advocate ROI so case managers can troubleshoot voucher issues.
          </li>
        </ul>
      </div>
    </section>
  );
}
