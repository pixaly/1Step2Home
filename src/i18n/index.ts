import { EN_TRANSLATIONS } from './en';
import { ES_TRANSLATIONS } from './es';
import {
  LANGUAGE_STORAGE_KEY,
  LanguageCode,
  SUPPORTED_LANGUAGES,
  SupportedLanguageMeta,
  TranslationBundle,
} from './types';
import { VI_TRANSLATIONS } from './vi';

export * from './types';

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: EN_TRANSLATIONS,
  es: ES_TRANSLATIONS,
  vi: VI_TRANSLATIONS,
};

export function normalizeLanguageCode(value: unknown): LanguageCode {
  if (typeof value !== 'string') return 'en';
  const normalized = value.trim().toLowerCase();
  if (normalized === 'es' || normalized.startsWith('es-')) return 'es';
  if (normalized === 'vi' || normalized.startsWith('vi-')) return 'vi';
  return 'en';
}

export function getTranslation(language: LanguageCode): TranslationBundle {
  return TRANSLATIONS[language] ?? EN_TRANSLATIONS;
}

export function getLanguageMeta(language: LanguageCode): SupportedLanguageMeta {
  return SUPPORTED_LANGUAGES.find((item) => item.code === language) ?? SUPPORTED_LANGUAGES[0];
}

export function getSpeechLangForLanguage(language: LanguageCode): string {
  return getLanguageMeta(language).speechLang;
}

export function loadStoredLanguage(storage?: Pick<Storage, 'getItem'>): LanguageCode {
  try {
    const target =
      storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!target) return 'en';
    const raw = target.getItem(LANGUAGE_STORAGE_KEY);
    return normalizeLanguageCode(raw);
  } catch {
    return 'en';
  }
}

export function saveStoredLanguage(
  language: LanguageCode,
  storage?: Pick<Storage, 'setItem'>
): void {
  try {
    const target =
      storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!target) return;
    target.setItem(LANGUAGE_STORAGE_KEY, normalizeLanguageCode(language));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}
