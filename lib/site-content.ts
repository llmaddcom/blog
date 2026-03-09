import siteContentJson from "@/config/site-content.json";

export type SiteContent = typeof siteContentJson;

export const siteContent: SiteContent = siteContentJson;

export function formatContentTemplate(
  template: string,
  values: Record<string, string | number>
): string {
  return Object.entries(values).reduce((result, [key, value]) => {
    return result.replace(new RegExp(`\\{${key}\\}`, "g"), String(value));
  }, template);
}
