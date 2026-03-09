import siteContentEnJson from "@/config/site-content.en.json";
import siteContentZhJson from "@/config/site-content.zh.json";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n";

export type SiteContent = typeof siteContentZhJson;

const contentByLocale: Record<Locale, SiteContent> = {
  zh: siteContentZhJson,
  en: siteContentEnJson
};

export function getSiteContent(locale: Locale = DEFAULT_LOCALE): SiteContent {
  return contentByLocale[locale];
}

export function formatContentTemplate(
  template: string,
  values: Record<string, string | number>
): string {
  return Object.entries(values).reduce((result, [key, value]) => {
    return result.replace(new RegExp(`\\{${key}\\}`, "g"), String(value));
  }, template);
}