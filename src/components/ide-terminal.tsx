"use client";

import { useRef, useState } from "react";
import { Terminal as TerminalIcon, X } from "lucide-react";
import { applyIdeTheme } from "@/components/theme-toggle";
import { featuredProjects, portfolioOwner } from "@/data";
import { IDE_THEMES, isIdeThemeId } from "@/data/themes";

interface TerminalLine {
  readonly id: string;
  readonly cmd?: string;
  readonly output: string;
}

interface IdeTerminalProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onOpenProject: (slug: string) => void;
  readonly onReplayBoot?: () => void;
}

const QUICK_COMMANDS = [
  "whoami",
  "skills",
  "projects",
  "boot",
  "theme tokyo-night",
  "open validateitnow",
] as const;

export function IdeTerminal({
  open,
  onClose,
  onOpenProject,
  onReplayBoot,
}: IdeTerminalProps) {
  const [command, setCommand] = useState("");
  const nextIdRef = useRef(0);
  const [lines, setLines] = useState<readonly TerminalLine[]>([
    {
      id: "init",
      output:
        "D3 Code Portfolio Shell — try `whoami`, `skills`, `projects`, `boot`, `open validateitnow`, `theme tokyo-night`, or `help`.",
    },
  ]);

  if (!open) {
    return null;
  }

  function runCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) {
      return;
    }

    const lower = trimmed.toLowerCase();
    nextIdRef.current += 1;
    const id = `term-${nextIdRef.current}`;

    if (lower === "clear") {
      setLines([]);
      setCommand("");
      return;
    }

    let output = "";

    if (lower === "help") {
      output =
        "Commands: whoami | skills | projects | boot | ls | cat skills.txt | open <validateitnow|getkavoo|builder|design-system|cli|relentless> | theme <synthwave84|obsidian|tokyo-night|dracula|monokai-pro|daylight> | clear";
    } else if (lower === "boot" || lower === "think") {
      onReplayBoot?.();
      output = "Launched ASCII CLI thinking sequence (`./boot --mind`).";
    } else if (lower === "whoami") {
      output = `${portfolioOwner.name} — ${portfolioOwner.headline} (${portfolioOwner.experienceYears}, ${portfolioOwner.location})`;
    } else if (lower === "ls") {
      output = "portfolio/   .d3/   GLOSSARY.md   package.json";
    } else if (lower === "skills" || lower === "cat skills.txt") {
      output = portfolioOwner.topSkills.join(" · ");
    } else if (lower === "projects") {
      output = featuredProjects.map((p) => `${p.title} [${p.access}]`).join(" | ");
    } else if (lower.startsWith("theme ")) {
      const target = lower.replace("theme ", "").trim();
      if (isIdeThemeId(target)) {
        applyIdeTheme(target);
        output = `Switched IDE color theme to "${target}".`;
      } else {
        output = `Unknown theme "${target}". Available: ${IDE_THEMES.map((t) => t.id).join(", ")}`;
      }
    } else if (lower.startsWith("open ")) {
      const token = lower.replace("open ", "").trim();
      const match = featuredProjects.find(
        (p) =>
          p.slug.includes(token) || p.title.toLowerCase().includes(token),
      );
      if (match) {
        onOpenProject(match.slug);
        output = `Opened architecture drawer for ${match.title}.`;
      } else {
        output = `No project matching "${token}". Try: validateitnow, getkavoo, design-system, builder, cli.`;
      }
    } else {
      output = `zsh: command not found: ${trimmed}. Type "help" for available commands.`;
    }

    setLines((prev) => [...prev, { id, cmd: trimmed, output }]);
    setCommand("");
  }

  return (
    <section
      data-testid="ide-terminal"
      aria-label="Integrated Terminal"
      className="terminal-reveal border-t border-[var(--border-strong)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
          <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-[var(--text)]">
            <TerminalIcon className="size-3.5 text-[var(--signal-live)]" aria-hidden="true" />
            <span>PORTFOLIO SHELL · zsh</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="tactile-press rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                {cmd}
              </button>
            ))}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal"
              data-testid="close-terminal"
              className="tactile-press ml-1 inline-flex size-6 items-center justify-center rounded text-[var(--text-subtle)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-2 max-h-44 space-y-1.5 overflow-y-auto font-mono text-xs">
          {lines.map((line) => (
            <div key={line.id} className="space-y-0.5">
              {line.cmd && (
                <p className="text-[var(--accent-cyan)]">
                  <span className="text-[var(--signal-live)]">visitor@d3-code</span>{" "}
                  <span className="text-[var(--text-subtle)]">~/portfolio %</span>{" "}
                  {line.cmd}
                </p>
              )}
              <p className="break-words text-[var(--text-muted)]">{line.output}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            runCommand(command);
          }}
          className="mt-2 flex items-center gap-2 font-mono text-xs"
        >
          <span className="shrink-0 text-[var(--signal-live)]">~/portfolio %</span>
          <input
            type="text"
            value={command}
            onChange={(event) => setCommand(event.target.value)}
            placeholder="type `whoami`, `skills`, `boot`, `theme tokyo-night`, or `help`…"
            aria-label="Terminal command input"
            data-testid="terminal-input"
            className="h-7 min-w-0 flex-1 bg-transparent text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:outline-none"
          />
        </form>
      </div>
    </section>
  );
}
