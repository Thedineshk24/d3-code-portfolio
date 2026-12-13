"use client";

import { type RefObject, useEffect, useRef, useState } from "react";

/**
 * Scroll engine for the sticky "stage" pages (/manifesto, /optimism).
 *
 * Markup contract, inside `rootRef`:
 * - `[data-chapter="<id>"]` — a tall section whose first child is a sticky 100vh stage.
 * - `[data-frame]` — frames inside a chapter; each takes an equal slice of the chapter's scroll.
 *
 * Writes `--p` (0..1 chapter progress) on each chapter and `--lp` (0..1 frame progress) on each
 * frame, so CSS can drive the reveals. With reduced motion it writes nothing and reports every
 * frame once at lp = 1.
 */
export type ScrollStageHandlers = {
  /** Head start so the first frame is already on stage as its chapter arrives. */
  lead?: number;
  /** Per-frame hook for things CSS cannot do (counters, typing). */
  onFrame?: (frame: HTMLElement, lp: number) => void;
  /** Called with the id of the chapter under the viewport's midline when it changes. */
  onActive?: (chapterId: string) => void;
  /** Whole-page progress, 0..1. */
  onProgress?: (progress: number) => void;
};

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True after mount when the reader has asked for reduced motion. Stays false on the server. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return reduced;
}

/** Keeps Tab inside an open sheet. Shift-Tab on the first control wraps to the last, and the reverse. */
export function trapTabKey(container: HTMLElement, event: KeyboardEvent) {
  if (event.key !== "Tab") return;
  const items = [...container.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input, textarea, select")].filter(
    (el) => !el.hasAttribute("disabled"),
  );
  const first = items[0];
  const last = items[items.length - 1];
  if (!first || !last) return;
  const active = document.activeElement;
  if (event.shiftKey && (active === first || !container.contains(active))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

export function useScrollStages(rootRef: RefObject<HTMLElement | null>, handlers: ScrollStageHandlers) {
  const handlersRef = useRef(handlers);

  useEffect(() => {
    handlersRef.current = handlers;
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = prefersReducedMotion();
    const lead = handlersRef.current.lead ?? 0.18;

    const chapters = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]")).map((el) => ({
      el,
      id: el.dataset.chapter ?? "",
      frames: Array.from(el.querySelectorAll<HTMLElement>("[data-frame]")),
    }));

    if (reduced) {
      chapters.forEach((c) => c.frames.forEach((f) => handlersRef.current.onFrame?.(f, 1)));
    }

    let lastId = "";
    let lastProgress = -1;
    let req = 0;

    const update = () => {
      req = 0;
      const vh = window.innerHeight;
      const mid = vh / 2;
      let current = chapters[0]?.id ?? "";

      for (const c of chapters) {
        const r = c.el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) current = c.id;
        if (reduced || r.bottom < -vh || r.top > vh * 2) continue;

        const p = clamp01(-r.top / Math.max(1, r.height - vh));
        c.el.style.setProperty("--p", p.toFixed(4));

        const n = c.frames.length;
        c.frames.forEach((f, i) => {
          const raw = p * n - i + lead;
          const lp = clamp01(raw);
          f.style.setProperty("--lp", lp.toFixed(4));
          // Overlap the handoff so a fading frame never sits there with its links dead.
          const hot = raw > 0.02 && raw < 1.2;
          if (hot) f.setAttribute("data-hot", "");
          else f.removeAttribute("data-hot");
          handlersRef.current.onFrame?.(f, lp);
        });
      }

      if (current !== lastId) {
        lastId = current;
        handlersRef.current.onActive?.(current);
      }

      const max = document.documentElement.scrollHeight - vh;
      const total = max > 0 ? clamp01(window.scrollY / max) : 0;
      if (Math.abs(total - lastProgress) > 0.0005) {
        lastProgress = total;
        handlersRef.current.onProgress?.(total);
      }
    };

    const schedule = () => {
      if (!req) req = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (req) cancelAnimationFrame(req);
    };
  }, [rootRef]);
}

/**
 * Auto-scrolls the page while `active` is true; any wheel, touch or navigation key hands control
 * back to the reader by calling `onStop`.
 */
export function useAutoScroll(active: boolean, onStop: () => void, viewportsPerSecond = 0.32) {
  const stopRef = useRef(onStop);

  useEffect(() => {
    stopRef.current = onStop;
  });

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      stopRef.current();
      return;
    }
    let raf = 0;
    let last = performance.now();
    let pos = window.scrollY;
    const stop = () => stopRef.current();

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      pos += (window.innerHeight * viewportsPerSecond * dt) / 1000;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (pos >= max) {
        window.scrollTo({ top: max, behavior: "instant" });
        stop();
        return;
      }
      window.scrollTo({ top: pos, behavior: "instant" });
      raf = requestAnimationFrame(tick);
    };

    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End", "Escape"].includes(e.key)) stop();
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", onKey);
    };
  }, [active, viewportsPerSecond]);
}

/** Scrolls to a chapter, landing a little way into its first frame so it is fully revealed. */
export function jumpToChapter(id: string, into = 0.42) {
  const el = document.getElementById(id);
  if (!el) return;
  const frames = el.querySelectorAll("[data-frame]").length;
  const range = el.offsetHeight - window.innerHeight;
  const top = el.offsetTop + (frames ? (range * into) / frames : 0);
  window.scrollTo({ top, behavior: "instant" });
}
