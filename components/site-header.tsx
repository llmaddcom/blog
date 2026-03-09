import Link from "next/link";

import { LanguageToggle } from "@/components/language-toggle";
import { SocialLinks } from "@/components/social-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { getRequestLocale, getRequestSiteContent } from "@/lib/site-content-server";

export async function SiteHeader() {
  const [siteContent, locale] = await Promise.all([getRequestSiteContent(), getRequestLocale()]);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div>
          <Link href="/" className="text-xl font-semibold tracking-tight">
            {siteContent.site.name}
          </Link>
          <p className="hidden text-xs text-muted-foreground sm:block">{siteContent.site.tagline}</p>
        </div>

        <nav className="flex items-center gap-2">
          {siteContent.navigation.map((item) => (
            <Button key={item.href} variant="ghost" asChild>
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}

          <SocialLinks links={siteContent.about.socialLinks} className="hidden md:flex" />
          <LanguageToggle
            currentLocale={locale}
            ariaLabel={siteContent.ui.languageToggleAria}
            zhLabel={siteContent.ui.languageZh}
            enLabel={siteContent.ui.languageEn}
          />
          <ThemeToggle ariaLabel={siteContent.ui.themeToggleAria} />
        </nav>
      </div>
    </header>
  );
}
