"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { LOCALE_COOKIE_KEY, type Locale } from "@/lib/i18n";

type LanguageToggleProps = {
  currentLocale: Locale;
  ariaLabel: string;
  zhLabel: string;
  enLabel: string;
};

export function LanguageToggle({
  currentLocale,
  ariaLabel,
  zhLabel,
  enLabel
}: LanguageToggleProps) {
  const [activeLocale, setActiveLocale] = useState<Locale>(currentLocale);

  const switchLocale = (locale: Locale) => {
    if (locale === activeLocale) {
      return;
    }

    document.cookie = `${LOCALE_COOKIE_KEY}=${locale}; path=/; max-age=31536000; samesite=lax`;
    setActiveLocale(locale);
    window.location.reload();
  };

  return (
    <div className="flex items-center" aria-label={ariaLabel}>
      <div className="inline-flex rounded-md border border-input bg-background p-0.5">
        <Button
          variant={activeLocale === "zh" ? "default" : "ghost"}
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => switchLocale("zh")}
        >
          {zhLabel}
        </Button>
        <Button
          variant={activeLocale === "en" ? "default" : "ghost"}
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => switchLocale("en")}
        >
          {enLabel}
        </Button>
      </div>
    </div>
  );
}