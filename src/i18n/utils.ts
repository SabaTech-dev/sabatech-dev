import en from "./en";
import es from "./es";

export type TranslationKey = keyof typeof en;
export type Translations = typeof en;

export const translations: Record<string, Record<string, string>> = { en, es };

export const defaultLang = "en";
export const supportedLangs = ["en", "es"] as const;
export type SupportedLang = (typeof supportedLangs)[number];

export function getTranslations(lang: string): Record<string, string> {
  return translations[lang] || translations[defaultLang];
}

export function t(key: TranslationKey, lang: string = defaultLang): string {
  const dict = getTranslations(lang);
  return dict[key] || key;
}
