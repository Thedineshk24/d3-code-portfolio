"use client";

import Link from "next/link";
import {
  DaybreakChapter,
  Rich,
  RiseLines,
  StillFrame,
  SunriseGlyph,
  type Vars,
} from "@/components/daybreak/daybreak-parts";
import { DaybreakShell } from "@/components/daybreak/daybreak-shell";
import { optimismChapters, optimismMeta, type OptimismFrame } from "@/data/optimism";
import { stills } from "@/data/stills";

const COVER_VH = 170;

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/* ---------------------------------------------------------------- frames */

const GROWTH_BARS = Array.from({ length: 12 }, (_, k) => Math.pow(1.01, (365 * (k + 1)) / 12) / Math.pow(1.01, 365));

function Frame({ frame }: { frame: OptimismFrame }) {
  switch (frame.type) {
    case "rise":
      return (
        <div
          className={`op-rise op-size-${frame.size ?? "lg"} op-align-${frame.align ?? "left"}`}
          style={{ "--L": frame.lines.length } as Vars}
        >
          {frame.lines.map((line, l) => (
            <span key={line} className="op-mask">
              <span className="op-line" style={{ "--l": l } as Vars}>
                <Rich text={line} />
              </span>
            </span>
          ))}
        </div>
      );
    case "word":
      return (
        <p className="op-word">
          <span>{frame.text}</span>
        </p>
      );
    case "turns":
      return (
        <div className="op-turns" style={{ "--K": frame.items.length } as Vars}>
          <p className="op-chip">{frame.title}</p>
          <ul>
            {frame.items.map(([from, to], k) => (
              <li key={from} style={{ "--k": k } as Vars}>
                <span className="op-from">{from}</span>
                <span className="op-arrow" aria-label="becomes">
                  →
                </span>
                <span className="op-to">{to}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "growth":
      return (
        <div className="op-growth">
          <div className="op-growth-copy">
            <p className="op-chip">1.01 ^ 365 =</p>
            <p className="op-growth-num" data-growth aria-label="37.78">
              1.00
            </p>
            <p className="op-growth-caption">
              <Rich text={frame.caption} />
            </p>
            <p className="op-growth-aside">{frame.aside}</p>
          </div>
          <div className="op-bars" aria-hidden="true" style={{ "--K": GROWTH_BARS.length } as Vars}>
            {GROWTH_BARS.map((h, k) => (
              <i key={k} style={{ "--h": h.toFixed(4), "--k": k } as Vars} />
            ))}
          </div>
        </div>
      );
    case "checklist":
      return (
        <div className="op-card op-checklist" style={{ "--m": frame.items.length } as Vars}>
          <p className="op-card-title">
            <SunriseGlyph className="op-card-glyph" /> {frame.title}
          </p>
          <ul>
            {frame.items.map((item, j) => (
              <li key={item} style={{ "--j": j } as Vars}>
                <svg viewBox="0 0 28 28" aria-hidden="true">
                  <circle cx="14" cy="14" r="12" />
                  <path d="M8 14.5l4 4 8-9" pathLength={1} />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "bloom":
      return (
        <div className="op-bloom" style={{ "--m": frame.items.length } as Vars}>
          <h3 className="op-bloom-title">
            <Rich text={frame.title} />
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
    case "still":
      return <StillFrame still={stills[frame.id]} />;
    case "signoff":
      return (
        <div className="op-signoff">
          <RiseLines lines={frame.lines} size="xl" align="center" />
          <p className="op-sign">{frame.sign}</p>
          <p className="op-note">{frame.note}</p>
          <div className="op-links">
            <Link className="op-chip op-chip-link" href="/">
              ← portfolio
            </Link>
            <Link className="op-chip op-chip-link" href="/manifesto">
              read DINESH.md →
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
      aria-label={`${optimismMeta.file}.md`}
      style={{ height: `${COVER_VH}vh` }}
    >
      <div className="op-stage">
        <div className="op-cover-inner">
          <p className="op-cover-by">
            {optimismMeta.author} · {optimismMeta.place}
          </p>
          <h1 className="op-cover-title" aria-label={`${optimismMeta.file}.md`}>
            <span>{optimismMeta.file}</span>
            <SunriseGlyph className="op-cover-glyph" />
            <em>md</em>
          </h1>
          <ul className="op-cover-chips">
            {optimismMeta.chips.map((c) => (
              <li key={c} className="op-chip">
                {c}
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


/* ------------------------------------------------------------------ page */

function updateGrowth(frame: HTMLElement, lp: number) {
  const num = frame.querySelector<HTMLElement>("[data-growth]");
  if (!num) return;
  const value = Math.pow(1.01, 365 * clamp01(lp * 1.7)).toFixed(2);
  if (num.textContent !== value) num.textContent = value;
}

export function OptimismExperience() {
  return (
    <DaybreakShell
      file={optimismMeta.file}
      chapters={optimismChapters}
      dayStartMinutes={optimismMeta.dayStartMinutes}
      dayLengthMinutes={optimismMeta.dayLengthMinutes}
      onFrame={updateGrowth}
      hudLinks={
        <>
          <Link href="/">dinesh.md</Link>
          <Link href="/manifesto">DINESH.md</Link>
        </>
      }
    >
      <Cover />
      {optimismChapters.map((c) => (
        <DaybreakChapter
          key={c.id}
          id={c.id}
          title={c.title}
          number={c.number}
          frames={c.frames.map((f, i) => (
            <Frame key={i} frame={f} />
          ))}
        />
      ))}
    </DaybreakShell>
  );
}
