"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Sparkles } from "lucide-react";

const TARGET_TEXT = "Now I can build anything I want 🙂";
const STEP_MS = 32;

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot(): boolean {
  return false;
}

export function HeroTypewriterLine() {
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
  const [visibleCount, setVisibleCount] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      return;
    }

    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setVisibleCount(current);
      if (current >= TARGET_TEXT.length) {
        window.clearInterval(timer);
        setIsDone(true);
      }
    }, STEP_MS);

    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const effectiveCount = prefersReduced ? TARGET_TEXT.length : visibleCount;
  const effectiveDone = prefersReduced || isDone;
  const typed = TARGET_TEXT.slice(0, effectiveCount);

  return (
    <p
      data-testid="hero-typewriter-line"
      aria-label={`With AI: ${TARGET_TEXT}`}
      className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)] sm:text-sm"
    >
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent)]">
        <Sparkles className="size-3" aria-hidden="true" />
        <span>With AI</span>
      </span>

      <span className="relative inline-grid min-w-0">
        {/* Invisible full-length reserve prevents layout shift while typing */}
        <span
          className="col-start-1 row-start-1 invisible select-none"
          aria-hidden="true"
        >
          {TARGET_TEXT}|
        </span>
        <span className="col-start-1 row-start-1 text-[var(--accent-cyan)]">
          {typed}
          {!effectiveDone && (
            <span
              className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-[var(--accent)]"
              aria-hidden="true"
            />
          )}
          {effectiveDone && (
            <span
              className="typewriter-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-[var(--accent)]"
              aria-hidden="true"
            />
          )}
        </span>
      </span>
    </p>
  );
}
