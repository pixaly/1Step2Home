import { Globe } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../i18n';
import { useLanguage } from '../i18n/LanguageContext';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-2 sm:gap-2.5 mb-5 print:hidden">
      <div className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#475569]">
        <Globe className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
        <span id="language-switcher-label">{t.switcher.label}:</span>
      </div>

      <div
        role="group"
        aria-labelledby="language-switcher-label"
        aria-label={t.switcher.groupAriaLabel}
        className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-xl shadow-2xs w-full sm:w-auto"
      >
        {SUPPORTED_LANGUAGES.map((lang) => {
          const active = language === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              lang={lang.code}
              aria-pressed={active}
              onClick={() => setLanguage(lang.code)}
              className={`min-h-[44px] px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] active:scale-[0.98] ${
                active
                  ? 'bg-[#0F766E] text-white'
                  : 'text-[#334155] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              {lang.nativeLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
