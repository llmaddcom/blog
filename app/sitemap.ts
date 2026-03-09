import type { MetadataRoute } from "next";

import { getAllPostsMeta, getAllTags } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      changeFrequency: "daily",
      priority: 1
    },
    {
      url: absoluteUrl("/tags"),
      changeFrequency: "weekly",
      priority: 0.7
    },
    {
      url: absoluteUrl("/about"),
      changeFrequency: "monthly",
      priority: 0.4
    }
  ];

  const postPages: MetadataRoute.Sitemap = getAllPostsMeta().map((post) => ({
    url: absoluteUrl(`/posts/${post.slug}`),
    lastModified: post.date,
    changeFrequency: "weekly",
    priority: 0.9
  }));

  const tagPages: MetadataRoute.Sitemap = getAllTags().map((tag) => ({
    url: absoluteUrl(`/tags/${tag.slug}`),
    changeFrequency: "weekly",
    priority: 0.6
  }));

  return [...staticPages, ...postPages, ...tagPages];
}
