import { ArrowUpRight } from "lucide-react";
import type { SocialLink } from "@/types/portfolio";

interface SocialLinksListProps {
  readonly socials: readonly SocialLink[];
  readonly variant?: "pill" | "compact";
}

export function SocialLinksList({
  socials,
  variant = "pill",
}: SocialLinksListProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {socials.map((social) => {
        const isMail = social.href.startsWith("mailto:");
        return (
          <a
            key={social.label}
            href={social.href}
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noopener noreferrer"}
            className={
              variant === "pill"
                ? "tactile-press inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                : "tactile-press inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            }
          >
            <span>{social.label}</span>
            {variant === "pill" && (
              <span className="text-[var(--text-subtle)]">{social.handle}</span>
            )}
            {!isMail && (
              <ArrowUpRight className="size-3 opacity-70" aria-hidden="true" />
            )}
          </a>
        );
      })}
    </div>
  );
}
