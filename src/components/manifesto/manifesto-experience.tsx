"use client";

import Link from "next/link";
import { type CSSProperties, Fragment, useCallback, useEffect, useRef, useState } from "react";
import {
  manifestoChapters,
  manifestoMeta,
  type ManifestoChapter,
  type ManifestoFrame,
} from "@/data/manifesto";
import { ArcLamp, MugMark, PlantOnStool, RubberDuck } from "@/components/manifesto/manifesto-art";
import { jumpToChapter, trapTabKey, useAutoScroll, usePrefersReducedMotion, useScrollStages } from "@/lib/use-scroll-stages";

/** Scroll distance (in vh) each frame occupies. */
const FRAME_VH = 110;
const HERO_VH = 180;
/** Head start so the first frame of a chapter is already on stage as it arrives. */
const FRAME_LEAD = 0.18;

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/* ---------------------------------------------------------------- text */

type Word = { text: string; accent: boolean };

function toWords(text: string): Word[] {
  const words: Word[] = [];
  text.split("*").forEach((chunk, idx) => {
    const accent = idx % 2 === 1;
    chunk
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => words.push({ text: w, accent }));
  });
  return words;
}

function Rich({ text, className }: { text: string; className?: string }) {
  const words = toWords(text);
  return (
    <span className={className} style={{ "--m": words.length } as Vars}>
      {words.map((w, j) => (
        <Fragment key={j}>
          <span className={w.accent ? "hm-w hm-em" : "hm-w"} style={{ "--j": j } as Vars}>
            {w.text}
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

/* ---------------------------------------------------------------- frames */

const CARD_SPOTS: Array<[number, number, number]> = [
  [6, 26, -6],
  [52, 20, 4],
  [24, 46, 3],
  [62, 50, -4],
  [8, 68, 5],
  [44, 74, -2],
];

function Frame({ frame }: { frame: ManifestoFrame }) {
  switch (frame.type) {
    case "line":
      return (
        <p className={`hm-line hm-size-${frame.size ?? "lg"} hm-align-${frame.align ?? "left"}`}>
          <Rich text={frame.text} />
        </p>
      );
    case "word":
      return (
        <p className="hm-bigword">
          <span>{frame.text}</span>
        </p>
      );
    case "rules":
      return (
        <ul className="hm-rules" style={{ "--K": frame.items.length } as Vars}>
          {frame.items.map((item, k) => (
            <li key={item} className="hm-rule" style={{ "--k": k } as Vars}>
              <span className="hm-rule-text">{item}</span>{" "}
              <span className="hm-rule-verdict">{frame.verdict}</span>
            </li>
          ))}
        </ul>
      );
    case "cards":
      return (
        <div className="hm-cards" style={{ "--K": frame.items.length } as Vars}>
          <p className="hm-line hm-size-md hm-cards-intro">{frame.intro}</p>
          {frame.items.map((item, k) => {
            const [x, y, r] = CARD_SPOTS[k % CARD_SPOTS.length] ?? [0, 0, 0];
            return (
              <p
                key={item}
                className="hm-card"
                style={{ "--k": k, "--x": `${x}%`, "--y": `${y}%`, "--r": `${r}deg` } as Vars}
              >
                {item}
              </p>
            );
          })}
        </div>
      );
    case "stickers": {
      const words = toWords(frame.text);
      return (
        <p className="hm-stickers" style={{ "--m": words.length } as Vars}>
          {words.map((w, j) => (
            <span key={j} className="hm-sticker" style={{ "--j": j, "--r": `${((j * 47) % 9) - 4}deg` } as Vars}>
              {w.text}
            </span>
          ))}
        </p>
      );
    }
    case "tally":
      return (
        <div className="hm-tally">
          <span className="hm-tally-num" data-tally={frame.to} aria-label={String(frame.to)}>
            0
          </span>
          <div className="hm-tally-lines">
            {frame.lines.map((l) => (
              <p key={l} className="hm-line hm-size-lg">
                <Rich text={l} />
              </p>
            ))}
          </div>
        </div>
      );
    case "terminal":
      return (
        <div className="hm-term" role="img" aria-label={frame.lines.join(". ")}>
          <div className="hm-term-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>pairing.sh</span>
          </div>
          <div className="hm-term-body" aria-hidden="true">
            {frame.lines.map((l) => (
              <p key={l} data-term-line={l} />
            ))}
            <span className="hm-caret" />
          </div>
        </div>
      );
    case "list":
      return (
        <div className={`hm-list hm-list-${frame.style}`} style={{ "--m": frame.items.length } as Vars}>
          <h3 className="hm-list-title">
            <span aria-hidden="true">»</span> {frame.title}
          </h3>
          <ul>
            {frame.items.map((item, j) => (
              <li key={item} style={{ "--j": j } as Vars}>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "signoff":
      return (
        <div className="hm-signoff">
          {frame.lines.map((l, i) => (
            <p key={l} className={`hm-line ${i === 0 ? "hm-size-lg" : "hm-size-md"}`}>
              <Rich text={l} />
            </p>
          ))}
          <p className="hm-sign">{frame.sign}</p>
          <p className="hm-note">{frame.note}</p>
          <Link className="hm-back" href="/">
            ← back to the portfolio
          </Link>
        </div>
      );
  }
}

function Chapter({ chapter }: { chapter: ManifestoChapter }) {
  const n = chapter.frames.length;
  const style = {
    "--bg": chapter.bg,
    "--fg": chapter.fg,
    "--accent": chapter.accent,
    "--floor": chapter.floor ?? "transparent",
    height: `${100 + n * FRAME_VH}vh`,
  } as Vars;

  return (
    <section
      id={chapter.id}
      className="hm-chapter"
      data-chapter={chapter.id}
      data-paper={chapter.paper}
      aria-label={chapter.heading.replace(/^#+\s*/, "")}
      style={style}
    >
      <div className="hm-stage">
        {chapter.floor ? <div className="hm-floor" aria-hidden="true" /> : null}
        {chapter.frames.map((frame, i) => (
          <div key={i} className="hm-frame" data-frame data-last={i === n - 1 ? "" : undefined}>
            <Frame frame={frame} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="hm-chapter hm-hero"
      data-chapter="top"
      aria-label={`${manifestoMeta.file}.md`}
      style={{ height: `${HERO_VH}vh` } as Vars}
    >
      <div className="hm-stage">
        <div className="hm-hero-floor" aria-hidden="true" />
        <PlantOnStool className="hm-art hm-art-plant" />
        <ArcLamp className="hm-art hm-art-lamp" />
        <RubberDuck className="hm-art hm-art-duck" />

        <h1 className="hm-hero-title" aria-label={`${manifestoMeta.file}.md`}>
          <span className="hm-hero-name">{manifestoMeta.file}</span>
          <span className="hm-hero-dot" aria-hidden="true" />
          <span className="hm-hero-ext">md</span>
        </h1>

        <ul className="hm-hero-tags">
          {manifestoMeta.taglines.map((t) => (
            <li key={t}>
              <span aria-hidden="true">&gt;</span> {t}
            </li>
          ))}
        </ul>

        <div className="hm-hero-foot">
          <span>{manifestoMeta.author}</span>
          <span className="hm-hero-scroll" aria-hidden="true">
            scroll
          </span>
          <span>{manifestoMeta.date}</span>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- page */

type Active = { id: string; heading: string; tone: "light" | "dark" };
const HERO_ACTIVE: Active = { id: "top", heading: "", tone: "dark" };

export function ManifestoExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const indexBtnRef = useRef<HTMLButtonElement>(null);
  const firstIndexLinkRef = useRef<HTMLAnchorElement>(null);
  const [active, setActive] = useState<Active>(HERO_ACTIVE);
  const [watching, setWatching] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const progressRef = useRef<HTMLDivElement>(null);

  /* Scroll engine: --p on chapters, --lp on frames; counters and typing are driven here. */
  useScrollStages(rootRef, {
    lead: FRAME_LEAD,
    onFrame: (frame, lp) => {
      const tally = frame.querySelector<HTMLElement>("[data-tally]");
      if (tally) {
        const value = String(Math.round(Number(tally.dataset.tally) * clamp01(lp * 1.8)));
        if (tally.textContent !== value) tally.textContent = value;
      }
      const term = Array.from(frame.querySelectorAll<HTMLElement>("[data-term-line]"));
      if (term.length) {
        const total = term.reduce((s, t) => s + (t.dataset.termLine?.length ?? 0), 0);
        let budget = Math.floor(total * clamp01((lp - 0.05) * 1.6));
        term.forEach((t) => {
          const full = t.dataset.termLine ?? "";
          const shown = full.slice(0, Math.max(0, budget));
          budget -= full.length;
          if (t.textContent !== shown) t.textContent = shown;
        });
      }
    },
    onActive: (id) => {
      const ch = manifestoChapters.find((c) => c.id === id);
      setActive(ch ? { id: ch.id, heading: ch.heading, tone: ch.tone } : HERO_ACTIVE);
    },
    onProgress: (total) => {
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${total})`;
    },
  });

  /* The little orange dot that trails the pointer. */
  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tx = window.innerWidth * 0.62;
    let ty = window.innerHeight * 0.5;
    let x = tx;
    let y = ty;
    let last = performance.now();
    let pointerSeen = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerSeen = true;
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (!pointerSeen) {
        tx = window.innerWidth * (0.62 + Math.sin(now / 2400) * 0.05);
        ty = window.innerHeight * (0.5 + Math.cos(now / 1900) * 0.04);
      }
      const k = reduced ? 1 : 1 - Math.pow(0.9, dt / 16);
      const vx = (tx - x) * k;
      const vy = (ty - y) * k;
      x += vx;
      y += vy;
      const speed = Math.min(1, Math.hypot(vx, vy) / 30);
      const angle = Math.atan2(vy, vx);
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}rad) scale(${1 + speed * 0.5}, ${1 - speed * 0.25})`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* "watch" mode: auto-scrolls the whole manifesto until the reader takes over. */
  useAutoScroll(watching, () => setWatching(false));

  /* Index overlay: focus, Escape, scroll lock. */
  useEffect(() => {
    if (!indexOpen) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const main = rootRef.current?.querySelector<HTMLElement>("main");
    main?.setAttribute("inert", "");
    firstIndexLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndexOpen(false);
      const index = document.getElementById("hm-index");
      if (index) trapTabKey(index, e);
    };
    window.addEventListener("keydown", onKey);
    const btn = indexBtnRef.current;
    return () => {
      html.style.overflow = prev;
      main?.removeAttribute("inert");
      window.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [indexOpen]);

  const jumpTo = useCallback((id: string) => {
    setIndexOpen(false);
    setWatching(false);
    requestAnimationFrame(() => jumpToChapter(id));
  }, []);

  return (
    <div ref={rootRef} className="hm" data-tone={indexOpen ? "light" : active.tone}>
      <header className="hm-hud">
        <a
          className="hm-hud-brand"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            jumpTo("top");
          }}
        >
          <MugMark className="hm-hud-mug" />
          <span className="hm-hud-file">
            {manifestoMeta.file}.md
            <span className="hm-hud-dot" aria-hidden="true" />
          </span>
        </a>
        <p className="hm-hud-crumb" aria-live="polite">
          {active.heading}
        </p>
        <div className="hm-hud-actions">
          {reducedMotion ? null : (
            <button type="button" className="hm-hud-watch" aria-pressed={watching} onClick={() => setWatching((w) => !w)}>
              {watching ? "pause" : "watch"}
            </button>
          )}
          <button
            ref={indexBtnRef}
            type="button"
            className="hm-hud-index"
            aria-expanded={indexOpen}
            aria-controls="hm-index"
            onClick={() => setIndexOpen((o) => !o)}
          >
            {indexOpen ? "close" : "index"} <span className="hm-burger" data-open={indexOpen} aria-hidden="true" />
          </button>
        </div>
        <div ref={progressRef} className="hm-hud-progress" aria-hidden="true" />
      </header>

      <nav id="hm-index" className="hm-index" data-open={indexOpen} aria-label="Manifesto index" inert={!indexOpen}>
        <div className="hm-index-inner">
          <p className="hm-index-kicker">{manifestoMeta.file}.md / index</p>
          <ol>
            <li>
              <a
                ref={firstIndexLinkRef}
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  jumpTo("top");
                }}
              >
                <span className="hm-index-num">00</span> the cover
              </a>
            </li>
            {manifestoChapters.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  aria-current={active.id === c.id ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(c.id);
                  }}
                >
                  <span className="hm-index-num">{String(i + 1).padStart(2, "0")}</span> {c.label}
                </a>
              </li>
            ))}
          </ol>
          <div className="hm-index-foot">
            <Link href="/">← portfolio</Link>
            <button type="button" onClick={() => setIndexOpen(false)}>
              close
            </button>
          </div>
        </div>
      </nav>

      <div ref={dotRef} className="hm-blob" aria-hidden="true" />

      <main>
        <Hero />
        {manifestoChapters.map((c) => (
          <Chapter key={c.id} chapter={c} />
        ))}
      </main>
    </div>
  );
}
