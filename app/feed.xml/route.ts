import { getAllPostsMeta } from "@/lib/posts";
import { absoluteUrl, siteRuntimeConfig } from "@/lib/site";
import { DEFAULT_LOCALE } from "@/lib/i18n";
import { getSiteContent } from "@/lib/site-content";

export async function GET() {
  const siteContent = getSiteContent(DEFAULT_LOCALE);
  const posts = getAllPostsMeta();
  const items = posts
    .map(
      (post) => `
      <item>
        <title><![CDATA[${post.title}]]></title>
        <link>${absoluteUrl(`/posts/${post.slug}`)}</link>
        <guid>${absoluteUrl(`/posts/${post.slug}`)}</guid>
        <pubDate>${new Date(post.date).toUTCString()}</pubDate>
        <description><![CDATA[${post.description}]]></description>
      </item>`
    )
    .join("\n");

  const feed = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
      <title><![CDATA[${siteContent.site.name}]]></title>
      <link>${siteRuntimeConfig.siteUrl}</link>
      <description><![CDATA[${siteContent.site.description}]]></description>
      ${items}
    </channel>
  </rss>`;

  return new Response(feed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8"
    }
  });
}