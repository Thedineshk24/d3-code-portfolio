"use client";

import Link from "next/link";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { Sky, SunriseGlyph } from "@/components/daybreak/daybreak-parts";
import { sitePages } from "@/data/site";
import { clockLabel, type DaybreakChapterRef, daybreakAt } from "@/lib/daybreak";
import { jumpToChapter, prefersReducedMotion, useAutoScroll, useScrollStages } from "@/lib/use-scroll-stages";

type SheetRow = DaybreakChapterRef & { time: string };

/**
 * Page frame for the Daybreak design system: the sky that follows scroll, the floating HUD with
 * its clock and page switcher, the "play the day" auto-scroll, and the chapters sheet (which
 * also lists every page). Children are the cover and chapters (`[data-chapter]` sections).
 */
export function DaybreakShell({
  file,
  chapters,
  coverLabel = "the cover",
  dayStartMinutes = 4 * 60 + 30,
  dayLengthMinutes = 16 * 60,
  onFrame,
  children,
}: {
  file: string;
  chapters: DaybreakChapterRef[];
  coverLabel?: string;
  dayStartMinutes?: number;
  dayLengthMinutes?: number;
  onFrame?: (frame: HTMLElement, lp: number) => void;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const sheetBtnRef = useRef<HTMLButtonElement>(null);
  const firstRowRef = useRef<HTMLAnchorElement>(null);
  const [tone, setTone] = useState<"light" | "dark">("dark");
  const [activeId, setActiveId] = useState("top");
  const [playing, setPlaying] = useState(false);
  /* Rows outlive the open state so the sheet keeps its content while it slides away. */
  const [sheetRows, setSheetRows] = useState<SheetRow[]>([]);
  const [sheetOpen, setSheetOpen] = useState(false);

  useScrollStages(rootRef, {
    lead: 0.2,
    onFrame,
    onActive: setActiveId,
    onProgress: (t) => {
      /*
       * The sky variables go on the sky's own wrapper, not the page root: custom properties
       * inherit, so writing them on the root restyles every element on the page each frame.
       */
      const sky = skyRef.current;
      if (!sky) return;
      const d = daybreakAt(t);
      const s = sky.style;
      s.setProperty("--sky-top", d.top);
      s.setProperty("--sky-bot", d.bot);
      s.setProperty("--hill-far", d.far);
      s.setProperty("--hill-mid", d.mid);
      s.setProperty("--hill-near", d.near);
      s.setProperty("--sun-x", d.sunX.toFixed(2));
      s.setProperty("--sun-y", d.sunY.toFixed(2));
      s.setProperty("--sun-size", d.sunSize.toFixed(2));
      s.setProperty("--sun-color", d.sunColor);
      s.setProperty("--stars", d.stars.toFixed(3));
      s.setProperty("--clouds", d.clouds.toFixed(3));
      hudRef.current?.style.setProperty("--sky-top", d.top);
      setTone(d.tone);
      if (clockRef.current) clockRef.current.textContent = clockLabel(t, dayStartMinutes, dayLengthMinutes);
    },
  });

  useAutoScroll(playing, () => setPlaying(false), 0.3);

  /* A soft light that follows the pointer; brighter at night. */
  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      glow.dataset.on = "true";
    };
    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const openSheet = useCallback(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const timeOf = (id: string) => {
      const el = document.getElementById(id);
      const t = el && max > 0 ? el.offsetTop / max : 0;
      return clockLabel(t, dayStartMinutes, dayLengthMinutes);
    };
    setPlaying(false);
    setSheetOpen(true);
    setSheetRows([
      { id: "top", title: coverLabel, time: timeOf("top") },
      ...chapters.map((c) => ({ ...c, time: timeOf(c.id) })),
    ]);
  }, [chapters, coverLabel, dayStartMinutes, dayLengthMinutes]);

  const closeSheet = useCallback(() => setSheetOpen(false), []);

  useEffect(() => {
    if (!sheetOpen) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    firstRowRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSheet();
    };
    window.addEventListener("keydown", onKey);
    const btn = sheetBtnRef.current;
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [sheetOpen, closeSheet]);

  const jump = useCallback(
    (id: string) => {
      closeSheet();
      setPlaying(false);
      requestAnimationFrame(() => jumpToChapter(id, 0.45));
    },
    [closeSheet],
  );

  const activeChapter = chapters.find((c) => c.id === activeId);

  return (
    <div ref={rootRef} className="op" data-tone={tone}>
      <div ref={skyRef} className="op-backdrop">
        <Sky />
        <div ref={glowRef} className="op-glow" aria-hidden="true" />
      </div>

      <header ref={hudRef} className="op-hud">
        <nav className="op-hud-pages" aria-label="Pages">
          {sitePages.map((page) =>
            page.file === file ? (
              <a
                key={page.href}
                className="op-hud-page"
                href="#top"
                aria-current="page"
                aria-label={`${file}.md, back to the top`}
                onClick={(e) => {
                  e.preventDefault();
                  jump("top");
                }}
              >
                <SunriseGlyph className="op-hud-glyph" />
                <span className="op-hud-file">{file}.md</span>
              </a>
            ) : (
              <Link key={page.href} className="op-hud-page" href={page.href}>
                {page.file}.md
              </Link>
            ),
          )}
        </nav>
        <span className="op-hud-sep" aria-hidden="true" />
        <span className="op-hud-clock" ref={clockRef} aria-hidden="true">
          {clockLabel(0, dayStartMinutes, dayLengthMinutes)}
        </span>
        <span className="op-hud-now" aria-live="polite">
          {activeChapter ? activeChapter.title : ""}
        </span>
        <button
          type="button"
          className="op-hud-play"
          aria-pressed={playing}
          aria-label={playing ? "Pause the day" : "Play the day"}
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? (
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <rect x="3.5" y="3" width="3" height="10" rx="1" />
              <rect x="9.5" y="3" width="3" height="10" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M5 3.2v9.6a.8.8 0 0 0 1.2.7l7.4-4.8a.8.8 0 0 0 0-1.4L6.2 2.5A.8.8 0 0 0 5 3.2z" />
            </svg>
          )}
        </button>
        <button
          ref={sheetBtnRef}
          type="button"
          className="op-hud-chapters"
          aria-expanded={sheetOpen}
          aria-controls="op-sheet"
          onClick={() => (sheetOpen ? closeSheet() : openSheet())}
        >
          chapters
        </button>
      </header>

      <div className="op-scrim" data-open={sheetOpen} onClick={closeSheet} aria-hidden="true" />
      <nav id="op-sheet" className="op-sheet" data-open={sheetOpen} aria-label="Chapters" inert={!sheetOpen}>
        <div className="op-sheet-handle" aria-hidden="true" />
        <div className="op-sheet-head">
          <p>a day in {file}.md</p>
          <button type="button" onClick={closeSheet}>
            close
          </button>
        </div>
        <ol>
          {sheetRows.map((row, i) => (
            <li key={row.id}>
              <a
                ref={i === 0 ? firstRowRef : undefined}
                href={`#${row.id}`}
                aria-current={row.id === activeId ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  jump(row.id);
                }}
              >
                <span className="op-sheet-time">{row.time}</span>
                <span className="op-sheet-label">
                  {row.number ? <span className="op-sheet-num">{row.number}.</span> : null} {row.title}
                </span>
              </a>
            </li>
          ))}
        </ol>
        <div className="op-sheet-pages">
          <p className="op-sheet-pages-title">pages</p>
          <ul>
            {sitePages.map((page) => {
              const here = page.file === file;
              return (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={here ? "page" : undefined}
                    onClick={(e) => {
                      if (!here) return;
                      e.preventDefault();
                      jump("top");
                    }}
                  >
                    <span className="op-sheet-pages-file">{page.file}.md</span>
                    <span className="op-sheet-pages-blurb">{page.blurb}</span>
                    <span className="op-sheet-pages-go" aria-hidden="true">
                      {here ? "you’re here" : "→"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <main className="op-main">{children}</main>
    </div>
  );
}
