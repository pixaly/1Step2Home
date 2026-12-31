import { MYTH_ITEMS } from "../data/housingData";

export function MythRealitySection() {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
      <div className="border-b border-slate-200 pb-5">
        <h2 className="text-2xl font-bold text-slate-900">
          CoC Housing Myths vs. 2026–2027 Reality
        </h2>
        <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
          Plain-language facts for residents and staff navigating Santa Clara County&apos;s HUD
          Continuum of Care (CA-500) Coordinated Entry and CoC-funded housing pipelines.
        </p>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-5">
        {MYTH_ITEMS.map((item) => (
          <article
            key={item.id}
            className="border border-slate-200 rounded-lg p-5 bg-slate-50/70 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-bold text-rose-700 tracking-wide">
                Common Misconception · {item.label}
              </p>
              <h3 className="font-bold text-slate-900 mt-1.5 text-base leading-snug">
                {item.mythQuote}
              </h3>
            </div>
            <div className="mt-4 pt-3.5 border-t border-slate-200">
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-slate-900">2026–27 Reality:</strong> {item.realityText}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
