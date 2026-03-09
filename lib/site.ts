import { siteContent } from "@/lib/site-content";

export const siteRuntimeConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.vercel.app",
  giscus: {
    repo: process.env.NEXT_PUBLIC_GISCUS_REPO ?? "",
    repoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID ?? "",
    category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY ?? "General",
    categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID ?? "",
    mapping: "pathname",
    reactionsEnabled: "1",
    emitMetadata: "0",
    inputPosition: "top",
    theme: "preferred_color_scheme",
    lang: "zh-CN"
  }
};

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteRuntimeConfig.siteUrl.replace(/\/$/, "")}${normalizedPath}`;
}

export { siteContent };
