import { useEffect } from "react";
import { Printer, ShieldCheck, X } from "lucide-react";
import logoImg from "../assets/images/logo_1step2home.jpg";
import { CLIENT_PREP_HANDOUT } from "../data/clientPrepHandout";

interface ClientPrepHandoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ClientPrepHandoutModal({ isOpen, onClose }: ClientPrepHandoutModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    document.body.dataset.printTarget = "handout";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      delete document.body.dataset.printTarget;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="handout-modal-overlay"
      className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs overflow-y-auto p-3 sm:p-6 flex items-start justify-center print:static print:inset-auto print:bg-white print:p-0 print:block"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="handout-modal-title"
        className="w-full max-w-4xl bg-slate-100 rounded-xl border border-slate-300 shadow-2xl overflow-hidden my-2 sm:my-4 print:max-w-none print:bg-white print:border-0 print:shadow-none print:rounded-none print:my-0"
      >
        {/* Modal Action Toolbar (hidden when printing) */}
        <div className="no-print sticky top-0 z-10 bg-slate-900 text-white px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
          <div className="min-w-0">
            <h2 id="handout-modal-title" className="text-sm sm:text-base font-bold text-white">
              Client Check-In Prep Handout (1-Page Print Guide)
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Privacy-protected, plain-language sheet to review or print before your Housing Needs
              &amp; Priority Check-In (Coordinated Entry).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print 1-Page Handout</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Client Check-In Prep Handout"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs sm:text-sm font-medium border border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
        </div>

        {/* Printable 1-Page Handout Sheet */}
        <div className="p-3 sm:p-6 print:p-0">
          <article
            id="client-prep-handout-sheet"
            data-testid="client-prep-handout-sheet"
            className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xs text-slate-900 print:border-0 print:rounded-none print:shadow-none print:p-0"
          >
            {/* Handout Masthead */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 print:pb-3">
              <div className="space-y-1.5 min-w-0 flex-1">
                <p className="text-xs font-semibold text-blue-800 tracking-wide">
                  {CLIENT_PREP_HANDOUT.eyebrow}
                </p>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 leading-tight text-balance print:text-[21px]">
                  {CLIENT_PREP_HANDOUT.title}
                </h1>
                <p className="text-sm text-slate-600 leading-snug print:text-[13px]">
                  {CLIENT_PREP_HANDOUT.subtitle}
                </p>
              </div>
              <div className="w-11 h-11 rounded-lg bg-[#f5f6f7] border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center print:w-10 print:h-10">
                <img
                  src={logoImg}
                  alt="1Step2Home logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Warm Reassurance Lead */}
            <div className="mt-4 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 print:mt-3 print:px-3.5 print:py-2.5">
              <p className="text-sm text-slate-800 leading-relaxed font-medium print:text-[12.5px] print:leading-snug">
                {CLIENT_PREP_HANDOUT.reassuranceLead}
              </p>
            </div>

            {/* 4 Core Plain-Language Guidance Blocks */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 print:mt-3.5 print:grid-cols-2 print:gap-3">
              {CLIENT_PREP_HANDOUT.sections.map((section) => (
                <section
                  key={section.id}
                  className="border border-slate-200 rounded-lg p-4 bg-white flex flex-col justify-start print:p-3"
                >
                  <p className="text-xs font-semibold text-blue-800 tracking-wide">
                    {section.number}. Key Thing to Know
                  </p>
                  <h2 className="mt-1 text-base font-bold text-slate-900 leading-snug print:text-[14px]">
                    {section.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed print:mt-1.5 print:text-[12px] print:leading-snug">
                    {section.summary}
                  </p>
                  {section.bullets && (
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-800 leading-relaxed print:mt-1.5 print:space-y-1 print:text-[12px] print:leading-snug">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="bg-slate-50 border border-slate-200 rounded-md px-3 py-2 print:px-2.5 print:py-1.5">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Strict Zero-PII Privacy Promise (No Blank Spaces) */}
            <div className="mt-5 rounded-lg border border-emerald-300 bg-emerald-50/70 p-4 print:mt-3.5 print:p-3">
              <div className="flex items-start gap-2.5">
                <ShieldCheck
                  className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5 print:w-4 print:h-4"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-sm font-bold text-emerald-950 print:text-[13px]">
                    {CLIENT_PREP_HANDOUT.zeroPiiHeading}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-emerald-950 leading-relaxed print:text-[12px] print:leading-snug">
                    {CLIENT_PREP_HANDOUT.zeroPiiBody}
                  </p>
                </div>
              </div>
            </div>

            {/* Quiet Non-Affiliation Print Footer */}
            <footer className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-600 leading-relaxed print:mt-3 print:pt-2 print:text-[10.5px]">
              {CLIENT_PREP_HANDOUT.footerNote}
            </footer>
          </article>
        </div>
      </div>
    </div>
  );
}
