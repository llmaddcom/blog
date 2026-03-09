import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PostMeta } from "@/lib/posts";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Card className="h-full transition-colors hover:border-primary/40">
      <CardHeader>
        <CardTitle className="text-xl">
          <Link href={`/posts/${post.slug}`} className="hover:text-primary">
            {post.title}
          </Link>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {post.formattedDate} · {post.readingTime}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="max-h-20 overflow-hidden text-muted-foreground">{post.description}</p>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Link key={tag} href={`/tags/${encodeURIComponent(tag.toLowerCase())}`}>
              <Badge variant="subtle" className="hover:bg-secondary">
                #{tag}
              </Badge>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

