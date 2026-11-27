import { getLocales } from 'expo-localization';

/**
 * Locales supported
 */
const LANGUAGES = ['es', 'en'] as const;

export type SupportedLanguage = (typeof LANGUAGES)[number];

const isSupportedLanguage = (value: string): value is SupportedLanguage =>
  LANGUAGES.some((language) => language === value);

/**
 * Device language code (e.g. "es", "en", "ca")
 */
export function deviceLanguage(): string {
  return getLocales()[0].languageCode ?? 'en';
}

/**
 * Gets current locale, and if it is not one of the accepted it falls back to english
 */
function getLocale(): SupportedLanguage {
  const locale = deviceLanguage();
  const customLocale = locale === 'ca' ? 'es' : locale;
  return isSupportedLanguage(customLocale) ? customLocale : 'en';
}

const Language = {
  filteredLocale: (): SupportedLanguage => getLocale(),
};

export default Language;
