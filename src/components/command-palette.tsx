"use client";

import { useMemo, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  Copy,
  FileCode2,
  FolderKanban,
  Palette,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { applyIdeTheme } from "@/components/theme-toggle";
import { IDE_THEMES } from "@/data/themes";
import type { FeaturedProject } from "@/types/portfolio";

interface CommandItem {
  readonly id: string;
  readonly group:
    | "Sections"
    | "Featured Projects"
    | "Color Themes"
    | "Quick Actions";
  readonly label: string;
  readonly hint: string;
  readonly icon: "file" | "project" | "theme" | "ai" | "terminal" | "copy";
  readonly run: () => void;
}

interface CommandPaletteProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly projects: readonly FeaturedProject[];
  readonly email: string;
  readonly onSelectProject: (slug: string) => void;
  readonly onToggleAi: () => void;
  readonly onToggleTerminal: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  projects,
  email,
  onSelectProject,
  onToggleAi,
  onToggleTerminal,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const items = useMemo<readonly CommandItem[]>(() => {
    const closeAnd = (fn: () => void) => () => {
      onOpenChange(false);
      fn();
    };

    const jumpTo = (hash: string) =>
      closeAnd(() => {
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: "auto" });
      });

    return [
      {
        id: "action-ai",
        group: "Quick Actions",
        label: "Toggle AI Portfolio Guide",
        hint: "⌘L",
        icon: "ai",
        run: closeAnd(onToggleAi),
      },
      {
        id: "action-terminal",
        group: "Quick Actions",
        label: "Toggle Portfolio Shell Terminal",
        hint: "CLI",
        icon: "terminal",
        run: closeAnd(onToggleTerminal),
      },
      {
        id: "action-copy-email",
        group: "Quick Actions",
        label: `Copy Direct Email (${email})`,
        hint: "Clipboard",
        icon: "copy",
        run: closeAnd(() => {
          void navigator.clipboard?.writeText(email);
        }),
      },
      {
        id: "file-dinesh",
        group: "Sections",
        label: "Overview & Interactive Skill Map",
        hint: "dinesh.tsx",
        icon: "file",
        run: jumpTo("#top"),
      },
      {
        id: "file-projects",
        group: "Sections",
        label: `Shipped Projects (${projects.length} Case Studies)`,
        hint: "projects.ts",
        icon: "file",
        run: jumpTo("#projects"),
      },
      {
        id: "file-experience",
        group: "Sections",
        label: "Career Timeline & Education",
        hint: "experience.json",
        icon: "file",
        run: jumpTo("#experience"),
      },
      {
        id: "file-workflow",
        group: "Sections",
        label: "How I Work · Engineering Workflow",
        hint: "workflow.md",
        icon: "file",
        run: jumpTo("#workflow"),
      },
      {
        id: "file-about",
        group: "Sections",
        label: "Beyond Code · D3 Code, Relentless & Ideas",
        hint: "about.md",
        icon: "file",
        run: jumpTo("#about"),
      },
      {
        id: "file-contact",
        group: "Sections",
        label: "Contact & Inquiry Form",
        hint: "contact.ts",
        icon: "file",
        run: jumpTo("#contact"),
      },
      ...projects.map((project) => ({
        id: `project-${project.slug}`,
        group: "Featured Projects" as const,
        label: project.title,
        hint: project.access,
        icon: "project" as const,
        run: closeAnd(() => onSelectProject(project.slug)),
      })),
      ...IDE_THEMES.map((theme) => ({
        id: `theme-${theme.id}`,
        group: "Color Themes" as const,
        label: `Theme: ${theme.label}`,
        hint: theme.polarity,
        icon: "theme" as const,
        run: closeAnd(() => applyIdeTheme(theme.id)),
      })),
    ];
  }, [
    email,
    onOpenChange,
    onSelectProject,
    onToggleAi,
    onToggleTerminal,
    projects,
  ]);

  const filtered = useMemo(() => {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) {
      return items;
    }
    return items.filter((item) => {
      const hay = `${item.group} ${item.label} ${item.hint}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [items, query]);

  const clampedIndex =
    filtered.length > 0 ? Math.min(highlightedIndex, filtered.length - 1) : 0;

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (filtered.length === 0) {
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((clampedIndex + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex(
        (clampedIndex - 1 + filtered.length) % filtered.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filtered[clampedIndex];
      target?.run();
    }
  }

  function renderIcon(kind: CommandItem["icon"]) {
    switch (kind) {
      case "ai":
        return <Sparkles className="size-3.5 text-[var(--accent)]" aria-hidden="true" />;
      case "terminal":
        return <Terminal className="size-3.5 text-[var(--signal-live)]" aria-hidden="true" />;
      case "copy":
        return <Copy className="size-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />;
      case "project":
        return <FolderKanban className="size-3.5 text-[var(--accent)]" aria-hidden="true" />;
      case "theme":
        return <Palette className="size-3.5 text-[var(--accent-gold)]" aria-hidden="true" />;
      case "file":
        return <FileCode2 className="size-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />;
    }
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        onOpenChange(nextOpen);
        setHighlightedIndex(0);
        if (!nextOpen) {
          setQuery("");
        }
      }}
    >
      <Dialog.Portal>
        {/* Zero-animation Backdrop & Popup for instant keyboard speed */}
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60" />
        <Dialog.Popup
          data-testid="command-palette"
          aria-label="Quick Jump Command Palette"
          className="fixed top-[12%] left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-2xl"
        >
          <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-3.5 py-2.5">
            <Search className="size-4 shrink-0 text-[var(--accent-cyan)]" aria-hidden="true" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setHighlightedIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Jump to section, project, theme, or action…"
              aria-label="Quick jump search"
              data-testid="command-palette-input"
              className="h-7 flex-1 bg-transparent font-mono text-xs text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:outline-none sm:text-sm"
            />
            <Dialog.Close
              aria-label="Close quick jump palette"
              className="tactile-press inline-flex size-7 items-center justify-center rounded text-[var(--text-subtle)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
            >
              <X className="size-3.5" aria-hidden="true" />
            </Dialog.Close>
          </div>

          <div className="max-h-80 overflow-y-auto p-1.5">
            {filtered.length === 0 ? (
              <p className="px-3 py-6 text-center font-mono text-xs text-[var(--text-subtle)]">
                No matching items for &ldquo;{query}&rdquo;
              </p>
            ) : (
              filtered.map((item, idx) => {
                const active = idx === clampedIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`palette-item-${item.id}`}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    onClick={item.run}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left ${
                      active
                        ? "bg-[var(--surface-elevated)] text-[var(--text)]"
                        : "text-[var(--text-muted)] hover:bg-[var(--surface-elevated)]/60"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      {renderIcon(item.icon)}
                      <span className="truncate font-mono text-xs">
                        {item.label}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-[var(--text-subtle)]">
                      {item.hint}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-elevated)]/60 px-3.5 py-2 font-mono text-[10px] text-[var(--text-subtle)]">
            <span>↑↓ navigate · ↵ run · esc close</span>
            <span>D3 Code · Quick Jump</span>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
