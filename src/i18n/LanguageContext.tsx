import React, { createContext, useContext } from 'react';
import { EN_TRANSLATIONS } from './en';
import { LanguageCode, TranslationBundle, getTranslation } from './index';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
  t: EN_TRANSLATIONS,
});

interface LanguageProviderProps {
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  children: React.ReactNode;
}

export function LanguageProvider({
  language,
  onChangeLanguage,
  children,
}: LanguageProviderProps) {
  const value: LanguageContextValue = {
    language,
    setLanguage: onChangeLanguage,
    t: getTranslation(language),
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
