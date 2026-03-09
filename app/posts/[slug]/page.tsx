import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { GiscusComments } from "@/components/giscus-comments";
import { MarkdownContent } from "@/components/markdown-content";
import { Badge } from "@/components/ui/badge";
import { getAllPostsMeta, getPostBySlug } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";
import { getRequestLocale, getRequestSiteContent } from "@/lib/site-content-server";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPostsMeta().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [post, siteContent] = await Promise.all([getPostBySlug(slug), getRequestSiteContent()]);

  if (!post) {
    return {
      title: siteContent.post.notFoundTitle
    };
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/posts/${post.slug}`
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: absoluteUrl(`/posts/${post.slug}`),
      publishedTime: post.date,
      tags: post.tags
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description
    }
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const [post, siteContent, locale] = await Promise.all([
    getPostBySlug(slug),
    getRequestSiteContent(),
    getRequestLocale()
  ]);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    keywords: post.tags.join(","),
    mainEntityOfPage: absoluteUrl(`/posts/${post.slug}`)
  };

  return (
    <article className="mx-auto w-full max-w-3xl space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <header className="space-y-3">
        <Link href="/" className="text-sm text-muted-foreground hover:text-primary">
          {siteContent.post.backToHomeText}
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{post.title}</h1>
        <p className="text-sm text-muted-foreground">
          {post.formattedDate} · {post.readingTime}
        </p>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Link key={tag} href={`/tags/${encodeURIComponent(tag.toLowerCase())}`}>
              <Badge variant="subtle" className="hover:bg-secondary">
                #{tag}
              </Badge>
            </Link>
          ))}
        </div>
      </header>

      <MarkdownContent html={post.contentHtml} />

      <section className="rounded-xl border bg-card p-5">
        <h2 className="mb-4 text-xl font-semibold">{siteContent.post.commentsTitle}</h2>
        <GiscusComments hint={siteContent.ui.giscusHint} lang={locale === "en" ? "en" : "zh-CN"} />
      </section>
    </article>
  );
}
