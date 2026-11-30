export const SUPPORTED_LOCALES = ["de", "en", "es", "fr", "ja", "ko", "pt", "ru", "zh"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export interface LanguageItem {
  code: Locale;
  name: string;
  localName: string;
  flag: string;
}

export const LANGUAGES: LanguageItem[] = [
  { code: "de", name: "German", localName: "Deutsch", flag: "🇩🇪" },
  { code: "en", name: "English", localName: "English", flag: "🇺🇸" },
  { code: "es", name: "Spanish", localName: "Español", flag: "🇪🇸" },
  { code: "fr", name: "French", localName: "Français", flag: "🇫🇷" },
  { code: "ja", name: "Japanese", localName: "日本語", flag: "🇯🇵" },
  { code: "ko", name: "Korean", localName: "한국어", flag: "🇰🇷" },
  { code: "pt", name: "Portuguese", localName: "Português", flag: "🇵🇹" },
  { code: "ru", name: "Russian", localName: "Русский", flag: "🇷🇺" },
  { code: "zh", name: "Chinese", localName: "中文", flag: "🇨🇳" },
];

export const DEFAULT_LOCALE: Locale = "en";

export function isSupportedLocale(lang: string | undefined | null): lang is Locale {
  return Boolean(lang && (SUPPORTED_LOCALES as readonly string[]).includes(lang));
}

export function getLanguageLocalName(lang: string | undefined | null): string {
  if (!lang || lang === "und") return "Original";
  const found = LANGUAGES.find((l) => l.code === lang.toLowerCase());
  return found ? found.localName : lang;
}
