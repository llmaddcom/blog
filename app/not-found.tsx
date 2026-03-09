import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getRequestSiteContent } from "@/lib/site-content-server";

export default async function NotFound() {
  const siteContent = await getRequestSiteContent();

  return (
    <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl font-semibold">{siteContent.notFound.title}</h1>
      <p className="text-muted-foreground">{siteContent.notFound.description}</p>
      <Button asChild>
        <Link href="/">{siteContent.notFound.backHomeText}</Link>
      </Button>
    </div>
  );
}
