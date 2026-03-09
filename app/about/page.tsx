import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { siteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: siteContent.about.metaTitle,
  description: siteContent.about.metaDescription
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">{siteContent.about.title}</h1>

      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">{siteContent.about.profile.name}</Badge>
        <Badge variant="secondary">{siteContent.about.profile.role}</Badge>
        <Badge variant="secondary">{siteContent.about.profile.company}</Badge>
        <Badge variant="secondary">{siteContent.about.profile.location}</Badge>
      </div>

      <p className="text-muted-foreground">{siteContent.about.summary}</p>
      <p className="text-muted-foreground">{siteContent.about.focus}</p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{siteContent.about.socialTitle}</h2>
        <ul className="space-y-2 text-sm">
          {siteContent.about.socialLinks.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="text-primary underline-offset-4 hover:underline"
              >
                {link.label}: {link.url}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}