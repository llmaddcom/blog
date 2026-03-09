import { getRequestSiteContent } from "@/lib/site-content-server";

export async function SiteFooter() {
  const siteContent = await getRequestSiteContent();

  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {siteContent.site.author}
        </p>
        <p>{siteContent.footer.builtWith}</p>
      </div>
    </footer>
  );
}
