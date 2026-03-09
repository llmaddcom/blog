export type Locale = "zh" | "en";

export const LOCALE_COOKIE_KEY = "zhuhai_locale";
export const DEFAULT_LOCALE: Locale = "zh";

export function normalizeLocale(locale?: string | null): Locale {
  return locale === "en" ? "en" : "zh";
}