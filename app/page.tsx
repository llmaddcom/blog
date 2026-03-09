import Image from "next/image";
import type { Metadata } from "next";

import { PostSearch } from "@/components/post-search";
import { getSearchSource } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";
import { getRequestSiteContent } from "@/lib/site-content-server";

export async function generateMetadata(): Promise<Metadata> {
  const siteContent = await getRequestSiteContent();

  return {
    title: siteContent.home.metaTitle,
    description: siteContent.home.metaDescription,
    alternates: {
      canonical: "/"
    }
  };
}

export default async function HomePage() {
  const [posts, siteContent] = await Promise.all([getSearchSource(), getRequestSiteContent()]);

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

      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
        <Image
          src={siteContent.about.avatar}
          alt={siteContent.about.profile.name}
          width={84}
          height={84}
          className="h-[84px] w-[84px] rounded-full border object-cover"
          priority
        />
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{siteContent.home.heroTitle}</h1>
          <p className="max-w-3xl text-muted-foreground">{siteContent.home.heroDescription}</p>
        </div>
      </section>

      <PostSearch posts={posts} searchContent={siteContent.search} />
    </div>
  );
}
