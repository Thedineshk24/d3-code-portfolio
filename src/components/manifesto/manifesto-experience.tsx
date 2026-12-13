"use client";

import Link from "next/link";
import { DaybreakChapter, Rich, RiseLines, SunriseGlyph, type Vars } from "@/components/daybreak/daybreak-parts";
import { DaybreakShell } from "@/components/daybreak/daybreak-shell";
import { manifestoChapters, manifestoMeta, type ManifestoChapter, type ManifestoFrame } from "@/data/manifesto";

const COVER_VH = 170;

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

function chapterNumber(heading: string) {
  const match = heading.match(/^###\s+(\d+)\./);
  return match ? Number(match[1]) : undefined;
}

function Frame({ frame }: { frame: ManifestoFrame }) {
  switch (frame.type) {
    case "line":
      return <RiseLines lines={[frame.text]} size={frame.size ?? "lg"} align={frame.align ?? "left"} />;
    case "word":
      return (
        <p className="op-word">
          <span>{frame.text}</span>
        </p>
      );
    case "rules":
      return (
        <div className="op-card op-checklist" style={{ "--m": frame.items.length } as Vars}>
          <p className="op-card-title">
            <SunriseGlyph className="op-card-glyph" /> {frame.verdict}
          </p>
          <ul>
            {frame.items.map((item, j) => (
              <li key={item} style={{ "--j": j } as Vars}>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "cards":
      return (
        <div className="op-bloom" style={{ "--m": frame.items.length } as Vars}>
          <h3 className="op-bloom-title">
            <Rich text={frame.intro} />
          </h3>
          <ul>
            {frame.items.map((item, j) => (
              <li key={item} style={{ "--j": j, "--r": `${((j * 53) % 7) - 3}deg` } as Vars}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      );
    case "stickers":
      return <RiseLines lines={[frame.text]} size="xl" align="center" />;
    case "tally":
      return (
        <div className="op-growth">
          <div className="op-growth-copy">
            <p className="op-growth-num" data-tally={frame.to} aria-label={String(frame.to)}>
              0
            </p>
            <RiseLines lines={frame.lines} size="lg" />
          </div>
        </div>
      );
    case "terminal":
      return (
        <div className="op-card op-term" role="img" aria-label={frame.lines.join(". ")}>
          <p className="op-card-title">
            <SunriseGlyph className="op-card-glyph" /> pairing
          </p>
          <div className="op-term-body" aria-hidden="true">
            {frame.lines.map((line) => (
              <p key={line} data-term-line={line} />
            ))}
            <span className="op-caret" />
          </div>
        </div>
      );
    case "list":
      return (
        <div
          className={`op-card op-checklist${frame.style === "strike" ? " op-checklist-stop" : ""}`}
          style={{ "--m": frame.items.length } as Vars}
        >
          <p className="op-card-title">
            <SunriseGlyph className="op-card-glyph" /> {frame.title}
          </p>
          <ul>
            {frame.items.map((item, j) => (
              <li key={item} style={{ "--j": j } as Vars}>
                {frame.style === "highlight" ? (
                  <svg viewBox="0 0 28 28" aria-hidden="true">
                    <circle cx="14" cy="14" r="12" />
                    <path d="M8 14.5l4 4 8-9" pathLength={1} />
                  </svg>
                ) : null}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "signoff":
      return (
        <div className="op-signoff">
          <RiseLines lines={frame.lines} size="lg" align="center" />
          <p className="op-sign">{frame.sign}</p>
          <p className="op-note">{frame.note}</p>
          <div className="op-links">
            <Link className="op-chip op-chip-link" href="/">
              ← portfolio
            </Link>
            <Link className="op-chip op-chip-link" href="/optimism">
              read optimist.md →
            </Link>
          </div>
        </div>
      );
  }
}

function Cover() {
  return (
    <section
      id="top"
      className="op-chapter op-cover"
      data-chapter="top"
      aria-label={`${manifestoMeta.file}.md`}
      style={{ height: `${COVER_VH}vh` }}
    >
      <div className="op-stage">
        <div className="op-cover-inner">
          <p className="op-cover-by">
            {manifestoMeta.author} · {manifestoMeta.place}
          </p>
          <h1 className="op-cover-title" aria-label={`${manifestoMeta.file}.md`}>
            <span>{manifestoMeta.file}</span>
            <SunriseGlyph className="op-cover-glyph" />
            <em>md</em>
          </h1>
          <ul className="op-cover-chips">
            {manifestoMeta.taglines.map((line) => (
              <li key={line} className="op-chip">
                {line}
              </li>
            ))}
          </ul>
        </div>
        <p className="op-cover-cue" aria-hidden="true">
          <span className="op-cue-sun" />
          scroll to sunrise
        </p>
      </div>
    </section>
  );
}

function paintFrame(frame: HTMLElement, lp: number) {
  const tally = frame.querySelector<HTMLElement>("[data-tally]");
  if (tally) {
    const value = String(Math.round(Number(tally.dataset.tally) * clamp01(lp * 1.8)));
    if (tally.textContent !== value) tally.textContent = value;
  }
  const term = Array.from(frame.querySelectorAll<HTMLElement>("[data-term-line]"));
  if (!term.length) return;
  const total = term.reduce((sum, line) => sum + (line.dataset.termLine?.length ?? 0), 0);
  let budget = Math.floor(total * clamp01((lp - 0.05) * 1.6));
  term.forEach((line) => {
    const full = line.dataset.termLine ?? "";
    const shown = full.slice(0, Math.max(0, budget));
    budget -= full.length;
    if (line.textContent !== shown) line.textContent = shown;
  });
}

function Chapter({ chapter }: { chapter: ManifestoChapter }) {
  return (
    <DaybreakChapter
      id={chapter.id}
      title={chapter.label}
      number={chapterNumber(chapter.heading)}
      frames={chapter.frames.map((frame, i) => (
        <Frame key={i} frame={frame} />
      ))}
    />
  );
}

export function ManifestoExperience() {
  return (
    <DaybreakShell
      file={manifestoMeta.file}
      chapters={manifestoChapters.map((chapter) => ({
        id: chapter.id,
        title: chapter.label,
        number: chapterNumber(chapter.heading),
      }))}
      onFrame={paintFrame}
      hudLinks={
        <>
          <Link href="/">dinesh.md</Link>
          <Link href="/optimism">optimist.md</Link>
        </>
      }
    >
      <Cover />
      {manifestoChapters.map((chapter) => (
        <Chapter key={chapter.id} chapter={chapter} />
      ))}
    </DaybreakShell>
  );
}
