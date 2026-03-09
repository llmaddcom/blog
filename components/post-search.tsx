"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import { Search } from "lucide-react";

import { PostCard } from "@/components/post-card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import type { PostMeta } from "@/lib/posts";
import { formatContentTemplate, siteContent } from "@/lib/site-content";

type SearchablePost = PostMeta & { searchableText: string };

export function PostSearch({ posts }: { posts: SearchablePost[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>(siteContent.search.allToken);

  const tags = useMemo(() => {
    const allTags = new Set<string>();
    posts.forEach((post) => post.tags.forEach((tag) => allTags.add(tag)));
    return [siteContent.search.allToken, ...Array.from(allTags).sort((a, b) => a.localeCompare(b))];
  }, [posts]);

  const fuse = useMemo(
    () =>
      new Fuse(posts, {
        keys: ["title", "description", "tags", "searchableText"],
        threshold: 0.35,
        ignoreLocation: true,
        minMatchCharLength: 2
      }),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const fromQuery = query.trim() ? fuse.search(query.trim()).map((result) => result.item) : posts;

    if (activeTag === siteContent.search.allToken) {
      return fromQuery;
    }

    return fromQuery.filter((post) => post.tags.some((tag) => tag.toLowerCase() === activeTag.toLowerCase()));
  }, [activeTag, fuse, posts, query]);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={siteContent.search.placeholder}
            className="pl-10"
            aria-label={siteContent.search.ariaLabel}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => {
            const isActive = tag === activeTag;
            return (
              <button key={tag} type="button" onClick={() => setActiveTag(tag)}>
                <Badge variant={isActive ? "default" : "subtle"}>
                  {tag === siteContent.search.allToken ? siteContent.search.allLabel : `#${tag}`}
                </Badge>
              </button>
            );
          })}
        </div>

        <p className="text-sm text-muted-foreground">
          {formatContentTemplate(siteContent.search.resultsTemplate, { count: filteredPosts.length })}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filteredPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
