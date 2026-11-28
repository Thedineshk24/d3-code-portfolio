"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Terminal } from "lucide-react";

const BOOT_STORAGE_KEY = "dk-cli-boot-seen";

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
  "[ready] With AI: Now I can build anything I want 🙂",
] as const;

interface CliBootOverlayProps {
  readonly replayTrigger?: number;
}

export function CliBootOverlay({ replayTrigger = 0 }: CliBootOverlayProps) {
  const [visible, setVisible] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(BOOT_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access failures
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced && replayTrigger === 0) {
      return;
    }

    if (replayTrigger === 0) {
      try {
        if (window.sessionStorage.getItem(BOOT_STORAGE_KEY) === "1") {
          return;
        }
      } catch {
        // Proceed with showing intro if sessionStorage is blocked
      }
    }

    let currentStep = 0;
    const startTimer = window.setTimeout(() => {
      setStepIndex(0);
      setVisible(true);
    }, 0);

    const interval = window.setInterval(() => {
      currentStep += 1;
      if (currentStep < BOOT_LINES.length) {
        setStepIndex(currentStep);
      } else {
        window.clearInterval(interval);
      }
    }, 420);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(interval);
    };
  }, [replayTrigger]);

  useEffect(() => {
    if (!visible) {
      return;
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.key === "Escape" ||
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();
        dismiss();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dismiss, visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio CLI Boot Sequence"
      data-testid="cli-boot-overlay"
      onClick={dismiss}
      className="fixed inset-0 z-50 flex cursor-pointer flex-col justify-between overflow-y-auto bg-[var(--bg)] p-5 text-[var(--text)] sm:p-10"
    >
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--text)] sm:text-sm">
          <Terminal className="size-4 text-[var(--accent)]" aria-hidden="true" />
          <span>dinesh@d3-code — zsh --mind</span>
        </div>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            dismiss();
          }}
          data-testid="cli-boot-skip"
          className="tactile-press inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--accent-cyan)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
        >
          <span>Enter Portfolio</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="mx-auto my-auto flex w-full max-w-4xl flex-col items-start justify-center py-8">
        <p className="font-mono text-xs text-[var(--text-muted)] sm:text-sm">
          <span className="text-[var(--signal-live)]">visitor@d3-code</span>{" "}
          <span className="text-[var(--text-subtle)]">~ %</span>{" "}
          <span className="text-[var(--accent-cyan)]">./boot --mind</span>
        </p>

        <pre
          aria-label="ASCII illustration of a thinker reflecting on computer science, philosophy, consciousness, purpose, and RSI or ASI"
          className="mt-4 w-full overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 px-4 py-4 font-mono text-[11px] leading-snug text-[var(--accent-cyan)] sm:px-6 sm:py-6 sm:text-sm"
        >
          {ASCII_THINKER}
        </pre>

        <div className="mt-6 space-y-2 font-mono text-xs sm:text-sm">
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
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--text-subtle)]">
        <span>Click anywhere on screen or press Enter / Esc to continue</span>
        <span className="text-[var(--accent-gold)]">waiting for input _</span>
      </div>
    </div>
  );
}
