"use client";

import Giscus from "@giscus/react";
import { useTheme } from "next-themes";

import { siteRuntimeConfig } from "@/lib/site";
import { siteContent } from "@/lib/site-content";

export function GiscusComments() {
  const { resolvedTheme } = useTheme();

  if (
    !siteRuntimeConfig.giscus.repo ||
    !siteRuntimeConfig.giscus.repoId ||
    !siteRuntimeConfig.giscus.categoryId
  ) {
    return <p className="text-sm text-muted-foreground">{siteContent.ui.giscusHint}</p>;
  }

  return (
    <Giscus
      id="comments"
      repo={siteRuntimeConfig.giscus.repo as `${string}/${string}`}
      repoId={siteRuntimeConfig.giscus.repoId}
      category={siteRuntimeConfig.giscus.category}
      categoryId={siteRuntimeConfig.giscus.categoryId}
      mapping={siteRuntimeConfig.giscus.mapping as "pathname"}
      reactionsEnabled={siteRuntimeConfig.giscus.reactionsEnabled as "0" | "1"}
      emitMetadata={siteRuntimeConfig.giscus.emitMetadata as "0" | "1"}
      inputPosition={siteRuntimeConfig.giscus.inputPosition as "top" | "bottom"}
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      lang={siteRuntimeConfig.giscus.lang}
      loading="lazy"
      strict="0"
    />
  );
}
