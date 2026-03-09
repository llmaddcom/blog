import { Github, MessageCircle, Twitter } from "lucide-react";

import { cn } from "@/lib/utils";

type SocialIconKey = "x" | "reddit" | "github";

type SocialLink = {
  label: string;
  url: string;
  icon?: string;
};

const iconMap: Record<SocialIconKey, typeof Twitter> = {
  x: Twitter,
  reddit: MessageCircle,
  github: Github
};

export function SocialLinks({
  links,
  showLabel = false,
  className
}: {
  links: SocialLink[];
  showLabel?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {links.map((link) => {
        const iconKey = (link.icon ?? "github") as SocialIconKey;
        const Icon = iconMap[iconKey] ?? Github;

        return (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-input px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            aria-label={link.label}
            title={link.label}
          >
            <Icon className="h-4 w-4" />
            {showLabel ? <span>{link.label}</span> : null}
          </a>
        );
      })}
    </div>
  );
}