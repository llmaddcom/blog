import type { Metadata } from "next";
import "./globals.css";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { absoluteUrl, siteRuntimeConfig } from "@/lib/site";
import { getRequestSiteContent } from "@/lib/site-content-server";

export async function generateMetadata(): Promise<Metadata> {
  const siteContent = await getRequestSiteContent();

  return {
    metadataBase: new URL(siteRuntimeConfig.siteUrl),
    title: {
      default: siteContent.site.name,
      template: `%s | ${siteContent.site.name}`
    },
    description: siteContent.site.description,
    alternates: {
      canonical: "/"
    },
    openGraph: {
      type: "website",
      locale: siteContent.site.locale,
      url: siteRuntimeConfig.siteUrl,
      title: siteContent.site.name,
      description: siteContent.site.description,
      siteName: siteContent.site.name,
      images: [
        {
          url: absoluteUrl(siteContent.seo.ogImage),
          width: 1200,
          height: 630,
          alt: siteContent.site.name
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: siteContent.site.name,
      description: siteContent.site.description,
      images: [absoluteUrl(siteContent.seo.ogImage)]
    },
    category: siteContent.site.category,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1
      }
    }
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteContent = await getRequestSiteContent();

  return (
    <html lang={siteContent.site.language} suppressHydrationWarning>
      <body className="page-shell min-h-screen">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">{children}</main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
