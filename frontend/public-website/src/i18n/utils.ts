import { DEFAULT_LANG, TRANSLATIONS, type Lang, type TranslationKey } from './translations';

export type { Lang, TranslationKey };
export { DEFAULT_LANG, LANG_STORAGE_KEY, TRANSLATIONS } from './translations';

/**
 * Retrieve a localized static UI string with Bahasa Indonesia as default fallback.
 * Never used for dynamic/CMS blog article content.
 */
export function t(key: TranslationKey, lang: Lang = DEFAULT_LANG): string {
  return TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS[DEFAULT_LANG][key];
}

export function isValidLang(value: string | null | undefined): value is Lang {
  return value === 'id' || value === 'en';
}
