"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Terminal } from "lucide-react";
import { applyIdeTheme } from "@/components/theme-toggle";
import { featuredProjects, portfolioOwner } from "@/data";
import { IDE_THEMES, isIdeThemeId } from "@/data/themes";
import { answerVisitorQuestion } from "@/lib/cursor-assistant";

const BOOT_STORAGE_KEY = "dk-cli-boot-seen";
const CLI_BOOT_EVENT = "dk-cli-boot-change";

const ASCII_THINKER = String.raw`
      .-------------------------------.
     (  computer science · philosophy  )
     (  consciousness · human purpose  )
     (  what happens after RSI / ASI?  )
      '--------------. ,--------------'
                     |/
         .---.      o
        /     \    o
       |  o _ o|
       |   \_/ |
        \  --- /
      ___/   \___
     /  /|   |\  \
    /__/ |___| \__\
`;

const BOOT_LINES = [
  "[ok] loading web platforms, design systems & Base UI...",
  "[ok] syncing 5-engineer team leadership @ Docthub...",
  "[ok] mounting Validateitnow, Getkavoo & Relentless...",
  "[ready] Interactive shell online. Explore via commands or click Enter Portfolio.",
] as const;

const QUICK_SHELL_CMDS = [
  "help",
  "whoami",
  "skills",
  "projects",
  "philosophy",
  "relentless",
  "exit",
] as const;

interface ShellEntry {
  readonly id: string;
  readonly cmd: string;
  readonly output: string;
}

function subscribeCliBoot(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener(CLI_BOOT_EVENT, callback);
  return () => window.removeEventListener(CLI_BOOT_EVENT, callback);
}

function getCliBootSnapshot(): boolean {
  if (typeof document === "undefined") {
    return false;
  }
  return document.documentElement.dataset.cliBoot === "pending";
}

function getServerCliBootSnapshot(): boolean {
  return false;
}

export function openCliBootOverlay(): void {
  if (typeof document === "undefined") {
    return;
  }
  document.documentElement.dataset.cliBoot = "pending";
  window.dispatchEvent(new Event(CLI_BOOT_EVENT));
}

export function dismissCliBootOverlay(): void {
  if (typeof document === "undefined") {
    return;
  }
  try {
    window.sessionStorage.setItem(BOOT_STORAGE_KEY, "1");
  } catch {
    // Ignore storage access failures
  }
  delete document.documentElement.dataset.cliBoot;
  window.dispatchEvent(new Event(CLI_BOOT_EVENT));
}

interface CliBootOverlayProps {
  readonly onOpenProject: (slug: string) => void;
}

export function CliBootOverlay({ onOpenProject }: CliBootOverlayProps) {
  const visible = useSyncExternalStore(
    subscribeCliBoot,
    getCliBootSnapshot,
    getServerCliBootSnapshot,
  );

  if (!visible) {
    return null;
  }

  return <CliBootShell onOpenProject={onOpenProject} />;
}

function CliBootShell({ onOpenProject }: CliBootOverlayProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<readonly ShellEntry[]>([]);
  const nextIdRef = useRef(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let step = 0;
    const interval = window.setInterval(() => {
      step += 1;
      if (step < BOOT_LINES.length) {
        setStepIndex(step);
      } else {
        window.clearInterval(interval);
      }
    }, 360);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        dismissCliBootOverlay();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  function executeCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) {
      return;
    }

    const lower = trimmed.toLowerCase();
    nextIdRef.current += 1;
    const id = `boot-cmd-${nextIdRef.current}`;

    if (lower === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    if (
      lower === "exit" ||
      lower === "enter" ||
      lower === "start" ||
      lower === "quit"
    ) {
      setInput("");
      dismissCliBootOverlay();
      return;
    }

    let output = "";

    if (lower === "help") {
      output =
        "Commands: whoami | skills | projects | experience | philosophy | relentless | theme <synthwave84|obsidian|tokyo-night|dracula|monokai-pro|daylight> | open <project> | clear | exit — or ask any question directly!";
    } else if (lower === "whoami") {
      output = `${portfolioOwner.name} — ${portfolioOwner.headline} (${portfolioOwner.experienceYears}, leading ${portfolioOwner.teamSizeLabel}, ${portfolioOwner.location})`;
    } else if (lower === "ls") {
      output = "dinesh.tsx   projects.ts   experience.json   workflow.md   about.md   contact.ts";
    } else if (lower === "skills" || lower === "cat skills.txt") {
      output = portfolioOwner.topSkills.join(" · ");
    } else if (lower === "projects") {
      output = featuredProjects
        .map((p, i) => `${i + 1}. ${p.title} [${p.category}]`)
        .join(" | ");
    } else if (lower === "experience" || lower === "career") {
      output = answerVisitorQuestion("experience").answer;
    } else if (
      lower === "philosophy" ||
      lower === "mind" ||
      lower === "consciousness" ||
      lower === "about"
    ) {
      output = `${portfolioOwner.about.ideOriginBody} | Beyond code: ${portfolioOwner.about.curiosities.join(" • ")}`;
    } else if (lower === "relentless") {
      output = answerVisitorQuestion("relentless").answer;
    } else if (lower.startsWith("theme ")) {
      const target = lower.replace("theme ", "").trim();
      if (isIdeThemeId(target)) {
        applyIdeTheme(target);
        output = `Switched terminal & IDE theme to "${target}".`;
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
        dismissCliBootOverlay();
        onOpenProject(match.slug);
        return;
      }
      output = `No project matching "${token}". Try: design-system, candidate-search, builder, cli, validateitnow, getkavoo, relentless.`;
    } else {
      const reply = answerVisitorQuestion(trimmed);
      output = reply.answer;
    }

    setHistory((prev) => [...prev, { id, cmd: trimmed, output }]);
    setInput("");
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Portfolio CLI Terminal"
      data-testid="cli-boot-overlay"
      onClick={(event) => {
        const target = event.target as HTMLElement | null;
        if (!target?.closest("button, a, input")) {
          inputRef.current?.focus();
        }
      }}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[var(--bg)] p-4 text-[var(--text)] sm:p-8"
    >
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-3 border-b border-[var(--border)] pb-3.5">
        <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-[var(--text)] sm:text-sm">
          <Terminal className="size-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <span className="truncate">dinesh@d3-code — interactive zsh</span>
        </div>
        <button
          type="button"
          onClick={dismissCliBootOverlay}
          data-testid="cli-boot-skip"
          className="tactile-press inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent-fg)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
        >
          <span>Enter Portfolio</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      <div
        ref={scrollRef}
        className="mx-auto my-4 flex min-h-0 w-full max-w-4xl flex-1 flex-col justify-start overflow-y-auto pr-1"
      >
        <p className="font-mono text-xs text-[var(--text-muted)] sm:text-sm">
          <span className="text-[var(--signal-live)]">visitor@d3-code</span>{" "}
          <span className="text-[var(--text-subtle)]">~ %</span>{" "}
          <span className="text-[var(--accent-cyan)]">./boot --mind</span>
        </p>

        <pre
          aria-label="ASCII illustration of a thinker reflecting on computer science, philosophy, consciousness, purpose, and RSI or ASI"
          className="mt-3 w-full overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 px-4 py-3.5 font-mono text-[11px] leading-snug text-[var(--accent-cyan)] sm:px-6 sm:py-5 sm:text-sm"
        >
          {ASCII_THINKER}
        </pre>

        <div className="mt-4 space-y-1 font-mono text-xs sm:text-sm">
          {BOOT_LINES.slice(0, stepIndex + 1).map((line) => (
            <p
              key={line}
              className={
                line.startsWith("[ready]")
                  ? "text-[var(--accent)]"
                  : "text-[var(--signal-live)]"
              }
            >
              {line}
            </p>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {QUICK_SHELL_CMDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="tactile-press rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              {cmd}
            </button>
          ))}
        </div>

        {history.length > 0 && (
          <div
            data-testid="cli-boot-history"
            className="mt-4 space-y-2.5 border-t border-[var(--border)] pt-4 font-mono text-xs sm:text-sm"
          >
            {history.map((entry) => (
              <div key={entry.id} className="space-y-1">
                <p className="text-[var(--accent-cyan)]">
                  <span className="text-[var(--signal-live)]">visitor@d3-code</span>{" "}
                  <span className="text-[var(--text-subtle)]">~ %</span>{" "}
                  {entry.cmd}
                </p>
                <p className="break-words leading-relaxed text-[var(--text-muted)]">
                  {entry.output}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mx-auto w-full max-w-4xl border-t border-[var(--border)] pt-3.5">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            executeCommand(input);
          }}
          className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs focus-within:border-[var(--accent-cyan)] sm:text-sm"
        >
          <span className="shrink-0 text-[var(--signal-live)]">
            visitor@d3-code ~ %
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="type `help`, `whoami`, `philosophy`, ask a question, or `exit`…"
            aria-label="Interactive CLI terminal prompt"
            data-testid="cli-boot-input"
            className="min-w-0 flex-1 bg-transparent text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:outline-none"
          />
        </form>
        <p className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-subtle)]">
          <span>
            Type any command or click a chip above · Click{" "}
            <strong className="text-[var(--text-muted)]">Enter Portfolio</strong>{" "}
            or press <kbd className="text-[var(--accent)]">Esc</kbd> anytime
          </span>
          <span className="text-[var(--accent-gold)]">interactive shell ready</span>
        </p>
      </div>
    </div>
  );
}
