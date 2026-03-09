import { cookies } from "next/headers";

import { LOCALE_COOKIE_KEY, normalizeLocale, type Locale } from "@/lib/i18n";
import { getSiteContent } from "@/lib/site-content";

export async function getRequestLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  return normalizeLocale(cookieStore.get(LOCALE_COOKIE_KEY)?.value);
}

export async function getRequestSiteContent() {
  const locale = await getRequestLocale();
  return getSiteContent(locale);
}