"use client";

import { useCallback, useEffect, useState } from "react";
import { Terminal } from "lucide-react";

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
    }, 450);

    const autoCloseTimer = window.setTimeout(() => {
      dismiss();
    }, 2400);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(interval);
      window.clearTimeout(autoCloseTimer);
    };
  }, [dismiss, replayTrigger]);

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg)]/96 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="modal-dialog w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--text)]">
            <Terminal className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>dinesh@d3-code — zsh --mind</span>
          </div>
          <button
            type="button"
            onClick={dismiss}
            data-testid="cli-boot-skip"
            className="tactile-press rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--accent-cyan)] hover:border-[var(--border-strong)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
          >
            Enter Portfolio [Esc]
          </button>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <div className="font-mono text-xs text-[var(--text-muted)]">
            <span className="text-[var(--signal-live)]">visitor@d3-code</span>{" "}
            <span className="text-[var(--text-subtle)]">~ %</span>{" "}
            <span className="text-[var(--accent-cyan)]">./boot --mind</span>
          </div>

          <pre
            aria-label="ASCII illustration of a thinker reflecting on computer science, philosophy, consciousness, purpose, and RSI or ASI"
            className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-mono text-[11px] leading-snug text-[var(--accent-cyan)] sm:text-xs"
          >
            {ASCII_THINKER}
          </pre>

          <div className="space-y-1.5 font-mono text-[11px] sm:text-xs">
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
      </div>
    </div>
  );
}
