import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { VOUCHER_OPTIONS } from "../data/housingData";

interface RentCafeSimulatorProps {
  simVouchers: string[];
  onToggleVoucher: (id: string) => void;
  simContact: string;
  onChangeContact: (val: string) => void;
  simRenewal: string;
  onChangeRenewal: (val: string) => void;
  simDocs: string;
  onChangeDocs: (val: string) => void;
  onResetSimulator: () => void;
}

export function RentCafeSimulator({
  simVouchers,
  onToggleVoucher,
  simContact,
  onChangeContact,
  simRenewal,
  onChangeRenewal,
  simDocs,
  onChangeDocs,
  onResetSimulator
}: RentCafeSimulatorProps) {
  const simIssues: string[] = [];
  if (simVouchers.length === 0) simIssues.push("No voucher waitlists selected.");
  if (simVouchers.length === 1) {
    simIssues.push(
      "Only 1 voucher list selected—check if household also qualifies for PBV or Mainstream."
    );
  }
  if (simContact !== "dual") {
    simIssues.push(
      "Missing backup agency/advocate contact—shelter phone changes cause missed SCCHA letters."
    );
  }
  if (simRenewal !== "active") {
    simIssues.push("6-month RentCafé renewal not active—SCCHA drops inactive profiles.");
  }
  if (simDocs !== "complete") {
    simIssues.push(
      "MyConnectSV vital document packet incomplete—will delay voucher packet submission."
    );
  }

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
      <div className="border-b border-slate-200 pb-5 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700 tracking-wide">
            Training &amp; Verification Sandbox
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            SCCHA RentCafé Multi-Voucher &amp; Renewal Simulator
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Practice configuring multi-waitlist selections and 6-month renewal hygiene without
            entering real applicant credentials.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetSimulator}
          className="text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
        >
          Reset Simulator
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="space-y-3">
          <h3 className="font-bold text-slate-900 text-base">
            Step A: Select All Eligible Voucher Lists
          </h3>
          <div className="space-y-2.5">
            {VOUCHER_OPTIONS.map((v) => {
              const isSelected = simVouchers.includes(v.id);
              return (
                <label
                  key={v.id}
                  className={`flex items-start gap-3 p-3.5 border rounded-lg cursor-pointer transition-colors min-h-[44px] ${
                    isSelected
                      ? "border-blue-300 bg-blue-50/50"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleVoucher(v.id)}
                    className="mt-0.5 h-4 w-4 rounded accent-blue-600 shrink-0"
                  />
                  <div>
                    <span className="font-semibold text-sm text-slate-900 block">{v.title}</span>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{v.desc}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="font-bold text-slate-900 text-base">
            Step B: Portal Hygiene &amp; 6-Month Renewal Check
          </h3>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-4">
            <div>
              <label
                htmlFor="sim-contact"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Backup Contact Method (Non-PII Check)
              </label>
              <select
                id="sim-contact"
                value={simContact}
                onChange={(e) => onChangeContact(e.target.value)}
                className="w-full min-h-[42px] text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <option value="none">Only a temporary shelter phone (High Drop Risk)</option>
                <option value="email_only">Personal email only, no backup advocate</option>
                <option value="dual">Personal email + case manager / agency backup contact</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="sim-renewal"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Last SCCHA RentCafé Interest Renewal
              </label>
              <select
                id="sim-renewal"
                value={simRenewal}
                onChange={(e) => onChangeRenewal(e.target.value)}
                className="w-full min-h-[42px] text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <option value="unknown">Never renewed / unsure of portal login</option>
                <option value="expired">Over 6 months ago</option>
                <option value="active">Within the last 6 months + calendar alert set</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="sim-docs"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                MyConnectSV Document Upload Status
              </label>
              <select
                id="sim-docs"
                value={simDocs}
                onChange={(e) => onChangeDocs(e.target.value)}
                className="w-full min-h-[42px] text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <option value="missing">Missing ID, SSN card, or Income/Zero-Income Affidavit</option>
                <option value="partial">ID uploaded, awaiting Chronic Homelessness verification</option>
                <option value="complete">
                  Full packet uploaded (ID, SSN, Income/Zero-Income, 214, Chronic Verif.)
                </option>
              </select>
            </div>
          </div>

          {simIssues.length === 0 ? (
            <div
              role="status"
              className="p-4 rounded-lg border bg-emerald-50 border-emerald-300 text-sm text-emerald-950 flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold">Audit Passed ({simVouchers.join(", ")})</p>
                <p className="mt-1 text-emerald-900 leading-relaxed">
                  Multi-voucher selection, dual contact backup, active 6-month renewal, and full
                  MyConnectSV packet are properly configured.
                </p>
              </div>
            </div>
          ) : (
            <div
              role="status"
              className="p-4 rounded-lg border bg-amber-50 border-amber-300 text-sm text-amber-950 flex items-start gap-3"
            >
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold tabular-nums">
                  Action Needed ({simIssues.length} Risk{simIssues.length > 1 ? "s" : ""})
                </p>
                <ul className="list-disc pl-5 mt-1.5 space-y-1 text-amber-900 leading-relaxed">
                  {simIssues.map((issue, idx) => (
                    <li key={idx}>{issue}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
