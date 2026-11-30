import de from "./messages/de.json";
import en from "./messages/en.json";
import es from "./messages/es.json";
import fr from "./messages/fr.json";
import ja from "./messages/ja.json";
import ko from "./messages/ko.json";
import pt from "./messages/pt.json";
import ru from "./messages/ru.json";
import zh from "./messages/zh.json";
import { DEFAULT_LOCALE, type Locale } from "./config";

const MESSAGES: Record<Locale, Record<string, any>> = {
  de,
  en,
  es,
  fr,
  ja,
  ko,
  pt,
  ru,
  zh,
};

export function getMessages(locale: Locale) {
  return MESSAGES[locale] || MESSAGES[DEFAULT_LOCALE];
}

export function t(locale: Locale, keyPath: string, vars?: Record<string, string | number>): string {
  const parts = keyPath.split(".");
  let current: any = getMessages(locale);
  for (const part of parts) {
    current = current?.[part];
  }
  if (typeof current !== "string") {
    let fallback: any = MESSAGES[DEFAULT_LOCALE];
    for (const part of parts) {
      fallback = fallback?.[part];
    }
    current = typeof fallback === "string" ? fallback : keyPath;
  }
  if (!vars) return current;
  return current.replace(/\{(\w+)\}/g, (_: string, name: string) => (vars[name] !== undefined ? String(vars[name]) : `{${name}}`));
}

export function formatDate(isoDate: string | null | undefined, locale: Locale): string {
  if (!isoDate) return "";
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return "";
  if (locale === "zh") {
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export function formatStarCount(count: number): string {
  if (count >= 1000) {
    const k = count / 1000;
    return `${Number(k.toFixed(1))}k`;
  }
  return String(count);
}
