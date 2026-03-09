import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllTags } from "@/lib/posts";
import { getRequestSiteContent } from "@/lib/site-content-server";

export async function generateMetadata(): Promise<Metadata> {
  const siteContent = await getRequestSiteContent();

  return {
    title: siteContent.tags.metaTitle,
    description: siteContent.tags.metaDescription
  };
}

export default async function TagsPage() {
  const [tags, siteContent] = await Promise.all([getAllTags(), getRequestSiteContent()]);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{siteContent.tags.title}</h1>
        <p className="text-muted-foreground">{siteContent.tags.description}</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {tags.map((tag) => (
          <Link key={tag.slug} href={`/tags/${tag.slug}`}>
            <Card className="h-full transition-colors hover:border-primary/50">
              <CardHeader>
                <CardTitle className="text-lg">#{tag.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant="secondary">
                  {tag.count} {siteContent.tags.itemCountSuffix}
                </Badge>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
