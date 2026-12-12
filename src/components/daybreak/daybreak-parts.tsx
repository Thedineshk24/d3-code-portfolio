/* Shared visual pieces of the Daybreak design system (/ and /optimism). */

import Image from "next/image";
import { type CSSProperties, Fragment, type ReactNode } from "react";

import { stillAspectRatio, type Still } from "@/data/stills";

export type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Renders `*phrase*` as the italic, sun-highlighted accent. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((chunk, i) =>
        i % 2 === 1 ? (
          <em key={i} className="op-em">
            {chunk}
          </em>
        ) : (
          <Fragment key={i}>{chunk}</Fragment>
        ),
      )}
    </>
  );
}

/** Lines that rise out of a mask one after another as the frame progresses. */
export function RiseLines({
  lines,
  size = "lg",
  align = "left",
}: {
  lines: string[];
  size?: "md" | "lg" | "xl";
  align?: "left" | "right" | "center";
}) {
  return (
    <div className={`op-rise op-size-${size} op-align-${align}`} style={{ "--L": lines.length } as Vars}>
      {lines.map((line, l) => (
        <span key={line} className="op-mask">
          <span className="op-line" style={{ "--l": l } as Vars}>
            <Rich text={line} />
          </span>
        </span>
      ))}
    </div>
  );
}

/* Portrait frames render at most 51vh wide (68vh × 3/4), never 720px: see `.op-still` in daybreak.css. */
const STILL_SIZES: Record<Still["shape"], string> = {
  landscape: "(max-width: 700px) 92vw, 720px",
  portrait: "(max-width: 700px) 92vw, 51vh",
};

/** A photo with an optional caption. The wrapper's aspect ratio keeps the `fill` image from collapsing to zero height. */
export function StillFrame({ still }: { still: Still }) {
  return (
    <figure
      className="op-still"
      data-shape={still.shape}
      data-still={still.id}
      style={
        {
          "--focus-wide": still.focus.wide,
          "--focus-tall": still.focus.tall,
        } as Vars
      }
    >
      <div className="op-still-photo" style={{ aspectRatio: stillAspectRatio(still.shape) }}>
        <Image
          src={still.src}
          alt={still.alt}
          fill
          sizes={STILL_SIZES[still.shape]}
          placeholder="blur"
        />
      </div>
      {still.caption ? (
        <figcaption className="op-still-caption">
          <Rich text={still.caption} />
        </figcaption>
      ) : null}
      {still.label ? <p className="op-still-label">{still.label}</p> : null}
    </figure>
  );
}

export function SunriseGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 24" aria-hidden="true">
      <path d="M6 22a14 14 0 0 1 28 0z" fill="currentColor" />
      <path d="M20 2v4M6 8l3 3M34 8l-3 3M1 22h38" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/** Deterministic pseudo-random so server and client render the same sky. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const STARS = (() => {
  const rand = seeded(42);
  return Array.from({ length: 80 }, () => ({
    x: rand() * 100,
    y: rand() * 72,
    size: rand() < 0.15 ? 3 : rand() < 0.5 ? 2 : 1.4,
    delay: rand() * 4,
    twinkle: rand() < 0.35,
  }));
})();

/** Fixed sky, sun and hills; colours come from CSS variables set by the shell. */
export function Sky() {
  return (
    <>
      <div className="op-sky" aria-hidden="true">
        <div className="op-stars">
          {STARS.map((s, i) => (
            <i
              key={i}
              className={s.twinkle ? "is-twinkle" : undefined}
              style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
            />
          ))}
        </div>
        <div className="op-clouds">
          {[0, 1, 2, 3].map((i) => (
            <svg key={i} className={`op-cloud op-cloud-${i}`} viewBox="0 0 220 80">
              <path d="M30 70c-16 0-26-10-26-22s11-21 25-21c4-14 17-24 33-24 15 0 28 9 33 22 5-3 11-5 17-5 17 0 30 12 31 27 3-1 6-1 9-1 15 0 26 10 26 22s-11 22-26 22z" />
            </svg>
          ))}
        </div>
      </div>
      <div className="op-sun" aria-hidden="true" />
      <svg className="op-hills" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
        <path className="op-hill-far" d="M0 150 C 180 70 360 60 560 120 S 920 40 1120 90 S 1360 120 1440 80 V320 H0Z" />
        <path className="op-hill-mid" d="M0 210 C 220 140 420 150 620 200 S 1000 130 1220 170 S 1400 190 1440 170 V320 H0Z" />
        <path className="op-hill-near" d="M0 270 C 260 220 520 240 760 262 S 1180 220 1440 250 V320 H0Z" />
      </svg>
    </>
  );
}

/**
 * A scroll-scrubbed chapter: a tall section with a sticky full-screen stage. Each frame takes
 * `frameVh` of scroll. With `flow`, the chapter is ordinary page content (for forms and long
 * lists) and still counts as a chapter for the HUD and sheet.
 */
export function DaybreakChapter({
  id,
  title,
  number,
  frames,
  frameVh = 115,
  flow,
  className,
}: {
  id: string;
  title: string;
  number?: number;
  frames?: ReactNode[];
  frameVh?: number;
  flow?: ReactNode;
  className?: string;
}) {
  const label = number ? `${number}. ${title}` : title;
  const kicker = (
    <p className="op-kicker" aria-hidden="true">
      {number ? <span>{String(number).padStart(2, "0")}</span> : null} {title}
    </p>
  );

  if (flow) {
    return (
      <section id={id} className={`op-chapter op-flow ${className ?? ""}`} data-chapter={id} aria-label={label}>
        {kicker}
        {flow}
      </section>
    );
  }

  const list = frames ?? [];
  const n = list.length;
  return (
    <section
      id={id}
      className={`op-chapter ${className ?? ""}`}
      data-chapter={id}
      aria-label={label}
      style={{ height: `${100 + n * frameVh}vh` }}
    >
      <div className="op-stage">
        {kicker}
        {list.map((frame, i) => (
          <div key={i} className="op-frame" data-frame data-last={i === n - 1 ? "" : undefined}>
            {frame}
          </div>
        ))}
      </div>
    </section>
  );
}
