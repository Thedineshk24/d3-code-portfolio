"use client";

import { FolderTree, Search, Sparkles } from "lucide-react";
import { IdeBrandMark } from "@/components/ide-logo";
import { ThemeToggle } from "@/components/theme-toggle";

const EDITOR_TABS = [
  { href: "#top", label: "Overview", file: "dinesh.tsx", extColor: "text-[var(--accent-cyan)]" },
  { href: "#projects", label: "Projects (7)", file: "projects.ts", extColor: "text-[var(--accent-cyan)]" },
  { href: "#experience", label: "Experience", file: "experience.json", extColor: "text-[var(--accent-gold)]" },
  { href: "#workflow", label: "How I Work", file: "workflow.md", extColor: "text-[var(--accent)]" },
  { href: "#contact", label: "Contact", file: "contact.ts", extColor: "text-[var(--signal-live)]" },
] as const;

interface SiteHeaderProps {
  readonly aiPanelOpen: boolean;
  readonly onOpenCommandPalette: () => void;
  readonly onToggleAiPanel: () => void;
  readonly onOpenMobileExplorer: () => void;
}

export function SiteHeader({
  aiPanelOpen,
  onOpenCommandPalette,
  onToggleAiPanel,
  onOpenMobileExplorer,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-2 border-b border-[var(--border)] px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#ff5f56]" />
            <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="size-2.5 rounded-full bg-[#27c93f]" />
          </div>

          <button
            type="button"
            onClick={onOpenMobileExplorer}
            aria-label="Open sections explorer"
            data-testid="mobile-explorer-button"
            className="tactile-press inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] lg:hidden"
          >
            <FolderTree className="size-3.5" aria-hidden="true" />
          </button>

          <a
            href="#top"
            className="inline-flex min-w-0 items-center gap-2 rounded font-mono text-xs font-medium tracking-tight text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
          >
            <IdeBrandMark className="size-4 shrink-0 text-[var(--accent)]" />
            <span className="truncate font-sans font-semibold">Dinesh Katariya</span>
            <span className="hidden rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-subtle)] sm:inline">
              Portfolio IDE
            </span>
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          data-testid="command-palette-trigger"
          aria-label="Open Quick Jump Palette"
          className="tactile-press hidden items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)] md:inline-flex"
        >
          <Search className="size-3 text-[var(--accent-cyan)]" aria-hidden="true" />
          <span>Jump to section, project, or theme…</span>
          <kbd className="rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-1.5 py-0.5 text-[10px] text-[var(--accent)]">
            ⌘K
          </kbd>
        </button>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            data-testid="mobile-command-palette-trigger"
            aria-label="Open quick jump palette"
            className="tactile-press inline-flex size-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--accent-cyan)] md:hidden"
          >
            <Search className="size-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleAiPanel}
            data-testid="toggle-ai-panel"
            aria-pressed={aiPanelOpen}
            aria-label="Toggle AI Portfolio Guide"
            className={`tactile-press inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 font-mono text-[11px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)] ${
              aiPanelOpen
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            }`}
          >
            <Sparkles className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>

          <ThemeToggle />
        </div>
      </div>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center overflow-x-auto px-2 sm:px-4"
      >
        {EDITOR_TABS.map((tab, index) => (
          <a
            key={tab.href}
            href={tab.href}
            className={`tactile-press inline-flex shrink-0 items-center gap-1.5 border-r border-[var(--border)] px-3.5 py-2 text-xs focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-cyan)] ${
              index === 0
                ? "border-t-2 border-t-[var(--accent)] bg-[var(--surface)] font-medium text-[var(--text)]"
                : "text-[var(--text-muted)] hover:bg-[var(--surface)]/60 hover:text-[var(--text)]"
            }`}
          >
            <span className={`font-mono text-[9px] font-bold ${tab.extColor}`} aria-hidden="true">
              ●
            </span>
            <span>{tab.label}</span>
            <span className="hidden font-mono text-[10px] text-[var(--text-subtle)] lg:inline">
              {tab.file}
            </span>
          </a>
        ))}
      </nav>
    </header>
  );
}
