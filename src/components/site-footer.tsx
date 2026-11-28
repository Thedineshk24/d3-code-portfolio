"use client";

import { GitBranch, Sparkles, Terminal } from "lucide-react";
import { IdeBrandMark } from "@/components/ide-logo";
import { SocialLinksList } from "@/components/social-links";
import type { PortfolioOwner } from "@/types/portfolio";

interface SiteFooterProps {
  readonly owner: PortfolioOwner;
  readonly terminalOpen: boolean;
  readonly onToggleTerminal: () => void;
  readonly onOpenAiPanel: () => void;
}

export function SiteFooter({
  owner,
  terminalOpen,
  onToggleTerminal,
  onOpenAiPanel,
}: SiteFooterProps) {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-4 py-2.5 sm:flex-row sm:items-center sm:px-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5 rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[var(--accent)]">
            <IdeBrandMark className="size-3" />
            <span>D3 Code</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[var(--text-muted)]">
            <GitBranch className="size-3 text-[var(--accent-cyan)]" aria-hidden="true" />
            main
          </span>
          <button
            type="button"
            onClick={onOpenAiPanel}
            data-testid="footer-ai-button"
            className="tactile-press inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 text-[var(--accent-cyan)] hover:border-[var(--border-strong)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
          >
            <Sparkles className="size-3" aria-hidden="true" />
            <span>Ask AI</span>
          </button>
          <button
            type="button"
            onClick={onToggleTerminal}
            aria-pressed={terminalOpen}
            data-testid="toggle-terminal-button"
            className={`tactile-press inline-flex items-center gap-1.5 rounded border px-2 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)] ${
              terminalOpen
                ? "border-[var(--signal-live)]/50 bg-[var(--signal-live-soft)] text-[var(--signal-live)]"
                : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <Terminal className="size-3" aria-hidden="true" />
            <span>Terminal</span>
          </button>
          <span>{owner.name} · {owner.location}</span>
          <span className="hidden text-[var(--text-subtle)] md:inline">
            | Next.js 16 · TS 6 · Base UI
          </span>
        </div>

        <SocialLinksList socials={owner.socials} variant="compact" />
      </div>
    </footer>
  );
}
