import { ShieldAlert } from "lucide-react";
import logoImg from "../assets/images/logo_1step2home.jpg";

interface PrivacyGateModalProps {
  onAcknowledge: () => void;
}

export function PrivacyGateModal({ onAcknowledge }: PrivacyGateModalProps) {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 sm:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-gate-title"
        className="bg-white max-w-xl w-full rounded-xl shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-[#f5f6f7] border border-slate-200 overflow-hidden shadow-xs shrink-0 flex items-center justify-center">
            <img
              src={logoImg}
              alt="1Step2Home logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 id="privacy-gate-title" className="text-xl font-bold text-slate-900 leading-snug">
              1Step2Home Privacy &amp; Terms Notice
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Client Protection · Independent Tool Disclosure
            </p>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-950 space-y-2.5">
          <div className="flex items-center gap-2 font-bold text-amber-950">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
            <span>
              Privacy Protection Rule — No Personal Details (24 CFR § 578.103(b) / VAWA / HMIS)
            </span>
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm leading-relaxed">
            <li>
              <strong>
                Do not type names, dates of birth (DOBs), SSNs, street addresses, phone numbers, or
                ID numbers (such as Clarity HMIS IDs).
              </strong>
            </li>
            <li>
              This tool uses <strong>tab-only memory</strong> and automatically clears after 15
              minutes of inactivity to protect shared kiosk or agency devices.
            </li>
            <li>
              1Step2Home is an <strong>independent educational guide</strong>—not an official portal
              of the County of Santa Clara Office of Supportive Housing (OSH), CA-500 CoC, Bitfocus
              Clarity HMIS, HUD, or any government or nonprofit agency.
            </li>
          </ul>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          By continuing, you agree to use this guide only as a private, non-identifying housing prep
          checklist (not legal advice) and to enter all personal records exclusively inside
          authorized, secure agency systems (24 CFR § 578.103(b) &amp; VAWA).
        </p>

        <button
          type="button"
          onClick={onAcknowledge}
          className="w-full min-h-[44px] bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
        >
          I Understand — Open Private Workspace
        </button>
      </div>
    </div>
  );
}
