import { ArrowRight, FileText } from "lucide-react";
import { COC_MYTH_ITEMS } from "../data/cocData";

interface MythRealitySectionProps {
  onGoToSteps?: () => void;
  onOpenHandout?: () => void;
}

export function MythRealitySection({ onGoToSteps, onOpenHandout }: MythRealitySectionProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
      <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Plain-Language Clarifications · CA-500 CoC
          </p>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1 text-balance">
            Common Housing Myths vs. 2026–2027 Facts
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Clear answers to frequent misunderstandings about Santa Clara County&apos;s Coordinated
            Entry priority list, rent rules, and survivor rights.
          </p>
        </div>
        {onOpenHandout && (
          <button
            type="button"
            onClick={onOpenHandout}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Open Check-In Prep Handout</span>
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {COC_MYTH_ITEMS.map((item, idx) => (
          <article
            key={item.id}
            className="border border-slate-200 rounded-xl p-5 sm:p-6 bg-slate-50/60 flex flex-col justify-between gap-4"
          >
            <div>
              <p className="text-xs font-semibold text-rose-800">
                0{idx + 1}. Common Misconception · {item.label}
              </p>
              <h3 className="font-bold text-slate-900 mt-2 text-base leading-snug">
                {item.mythQuote}
              </h3>
            </div>
            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs font-semibold text-emerald-800 mb-1">2026–27 Reality</p>
              <p className="text-sm text-slate-700 leading-relaxed">{item.realityText}</p>
            </div>
          </article>
        ))}
      </div>

      {onGoToSteps && (
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onGoToSteps}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Back to Step-by-Step Guide</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
