"use client";

import Giscus from "@giscus/react";
import { useTheme } from "next-themes";

import { siteRuntimeConfig } from "@/lib/site";

type GiscusCommentsProps = {
  hint: string;
  lang: "zh-CN" | "en";
};

export function GiscusComments({ hint, lang }: GiscusCommentsProps) {
  const { resolvedTheme } = useTheme();

  if (
    !siteRuntimeConfig.giscus.repo ||
    !siteRuntimeConfig.giscus.repoId ||
    !siteRuntimeConfig.giscus.categoryId
  ) {
    return <p className="text-sm text-muted-foreground">{hint}</p>;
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
      lang={lang}
      loading="lazy"
      strict="0"
    />
  );
}