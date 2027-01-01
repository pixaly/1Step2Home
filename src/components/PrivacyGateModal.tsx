import { ArrowRight, ShieldCheck } from "lucide-react";
import logoImg from "../assets/images/logo_1step2home.jpg";
import welcomeRoomImg from "../assets/images/guide_vawa_support_1798766347536.jpg";

interface PrivacyGateModalProps {
  onAcknowledge: () => void;
}

export function PrivacyGateModal({ onAcknowledge }: PrivacyGateModalProps) {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 sm:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-gate-title"
        className="bg-white max-w-3xl w-full rounded-xl shadow-lg border border-slate-200 overflow-hidden grid md:grid-cols-12 items-stretch"
      >
        <div className="md:col-span-5 bg-slate-100 border-b md:border-b-0 md:border-r border-slate-200 relative min-h-[180px]">
          <img
            src={welcomeRoomImg}
            alt="Quiet sunlit community support room"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover aspect-[16/9] md:aspect-auto"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent flex flex-col justify-end p-5 text-white">
            <p className="text-xs font-semibold text-blue-200">Santa Clara County · CA-500 CoC</p>
            <p className="text-sm font-bold leading-snug mt-1">
              Private, step-by-step housing prep—at your own pace.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-[#f5f6f7] border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                <img
                  src={logoImg}
                  alt="1Step2Home logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1
                  id="privacy-gate-title"
                  className="text-xl font-extrabold text-slate-900 leading-snug"
                >
                  Welcome to 1Step2Home
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Privacy-First Housing Prep Guide · Independent Resource
                </p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-950 space-y-2.5">
              <div className="flex items-center gap-2 font-bold text-amber-950 text-xs sm:text-sm">
                <ShieldCheck className="w-4 h-4 text-amber-800 shrink-0" aria-hidden="true" />
                <span>3 Quick Privacy Promises Before You Start</span>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm leading-relaxed">
                <li>
                  <strong>Keep personal info private:</strong> Do not type your name, birth date,
                  SSN, phone number, address, or Clarity HMIS ID here.
                </li>
                <li>
                  <strong>Safe on shared devices:</strong> Everything clears automatically when you
                  close this tab or after 15 minutes of inactivity.
                </li>
                <li>
                  <strong>Independent guide:</strong> 1Step2Home is an educational checklist—not an
                  official County of Santa Clara, Clarity HMIS, or HUD portal.
                </li>
              </ul>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              By continuing, you agree to use this guide as a non-identifying checklist (not legal
              advice) and enter personal records only inside official agency systems (24 CFR §
              578.103(b) &amp; VAWA).
            </p>
          </div>

          <button
            type="button"
            onClick={onAcknowledge}
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-semibold py-3 px-5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
          >
            <span>I Understand — Open Private Guide</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
