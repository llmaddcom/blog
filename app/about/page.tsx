import Image from "next/image";
import type { Metadata } from "next";

import { SocialLinks } from "@/components/social-links";
import { Badge } from "@/components/ui/badge";
import { getRequestSiteContent } from "@/lib/site-content-server";

export async function generateMetadata(): Promise<Metadata> {
  const siteContent = await getRequestSiteContent();

  return {
    title: siteContent.about.metaTitle,
    description: siteContent.about.metaDescription
  };
}

export default async function AboutPage() {
  const siteContent = await getRequestSiteContent();

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div className="flex items-center gap-4">
        <Image
          src={siteContent.about.avatar}
          alt={siteContent.about.profile.name}
          width={88}
          height={88}
          className="h-[88px] w-[88px] rounded-full border object-cover"
          priority
        />
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{siteContent.about.title}</h1>
          <p className="text-sm text-muted-foreground">{siteContent.about.profile.name}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">{siteContent.about.profile.role}</Badge>
        <Badge variant="secondary">{siteContent.about.profile.company}</Badge>
        <Badge variant="secondary">{siteContent.about.profile.location}</Badge>
      </div>

      <p className="text-muted-foreground">{siteContent.about.summary}</p>
      <p className="text-muted-foreground">{siteContent.about.focus}</p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{siteContent.about.socialTitle}</h2>
        <SocialLinks links={siteContent.about.socialLinks} showLabel />
      </section>
    </div>
  );
}
