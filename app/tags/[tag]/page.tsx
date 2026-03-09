import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { getAllTags, getPostsByTag } from "@/lib/posts";
import { formatContentTemplate } from "@/lib/site-content";
import { getRequestSiteContent } from "@/lib/site-content-server";

type TagPageProps = {
  params: Promise<{ tag: string }>;
};

export async function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag: tag.slug }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const siteContent = await getRequestSiteContent();

  return {
    title: `${siteContent.tags.metaTitlePrefix}${decodedTag}`,
    description: formatContentTemplate(siteContent.tags.metaDescriptionTemplate, { tag: decodedTag })
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const [posts, siteContent] = await Promise.all([getPostsByTag(tag), getRequestSiteContent()]);

  if (posts.length === 0) {
    notFound();
  }

  const decodedTag = decodeURIComponent(tag);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Button variant="ghost" asChild className="px-0">
          <Link href="/tags">{siteContent.tags.backText}</Link>
        </Button>
        <h1 className="text-3xl font-semibold tracking-tight">#{decodedTag}</h1>
        <p className="text-muted-foreground">
          {formatContentTemplate(siteContent.tags.countTemplate, { count: posts.length })}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}