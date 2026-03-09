import type { Metadata } from "next";

import { PostSearch } from "@/components/post-search";
import { getSearchSource } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";
import { siteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: siteContent.home.metaTitle,
  description: siteContent.home.metaDescription,
  alternates: {
    canonical: "/"
  }
};

export default function HomePage() {
  const posts = getSearchSource();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: siteContent.site.name,
    description: siteContent.site.description,
    url: absoluteUrl("/"),
    inLanguage: siteContent.site.language
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{siteContent.home.heroTitle}</h1>
        <p className="max-w-3xl text-muted-foreground">{siteContent.home.heroDescription}</p>
      </section>

      <PostSearch posts={posts} />
    </div>
  );
}
