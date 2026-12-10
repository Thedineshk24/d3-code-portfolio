/**
 * Content for the /optimism route (optimist.md).
 *
 * The page is one long day: it opens at night, the sun rises as you scroll, and it ends at dusk.
 * Text markup: wrap a phrase in *asterisks* for the italic, sun-highlighted accent.
 */

import type { StillId } from "@/data/stills";

export type OptimismFrame =
  | { type: "rise"; lines: string[]; size?: "md" | "lg" | "xl"; align?: "left" | "right" | "center" }
  | { type: "word"; text: string }
  | { type: "turns"; title: string; items: Array<[from: string, to: string]> }
  | { type: "growth"; caption: string; aside: string }
  | { type: "checklist"; title: string; items: string[] }
  | { type: "bloom"; title: string; items: string[] }
  | { type: "signoff"; lines: string[]; sign: string; note: string }
  | { type: "still"; id: StillId };

export type OptimismChapter = {
  id: string;
  /** Short title for the chapters sheet and the HUD. */
  title: string;
  /** Number shown in the chapters sheet; omit for unnumbered chapters. */
  number?: number;
  frames: OptimismFrame[];
};

export const optimismMeta = {
  file: "optimist",
  author: "Dinesh Katariya",
  place: "Ahmedabad",
  chips: ["a field guide to building like tomorrow is worth it", "written before sunrise", "revised at noon"],
  /** Clock shown in the HUD: the page spans this many hours of one day. */
  dayStartMinutes: 4 * 60 + 30,
  dayLengthMinutes: 16 * 60,
};

export const optimismChapters: OptimismChapter[] = [
  {
    id: "why",
    title: "why this file exists",
    frames: [
      { type: "still", id: "river" },
      { type: "rise", size: "lg", lines: ["Cynicism looks smart.", "It costs nothing", "and builds nothing."] },
      { type: "rise", size: "lg", align: "right", lines: ["Optimism isn’t a mood.", "It’s a *direction*", "you pick every morning."] },
      { type: "word", text: "Anyway." },
    ],
  },
  {
    id: "verb",
    number: 1,
    title: "the future is a verb",
    frames: [
      { type: "rise", size: "xl", lines: ["Nobody hands you", "the future.", "Someone *ships* it."] },
      {
        type: "rise",
        size: "md",
        lines: [
          "Every good thing you use today",
          "was once a weird first draft",
          "that someone refused to abandon.",
        ],
      },
    ],
  },
  {
    id: "invitations",
    number: 2,
    title: "problems are invitations",
    frames: [
      { type: "rise", size: "lg", lines: ["Same facts.", "Different *frame*."] },
      {
        type: "turns",
        title: "a small translation table",
        items: [
          ["bug", "lesson"],
          ["outage", "runbook"],
          ["“no”", "“not yet”"],
          ["legacy code", "archaeology"],
          ["deadline", "focus"],
          ["I don’t know", "let’s find out"],
        ],
      },
    ],
  },
  {
    id: "compound",
    number: 3,
    title: "compound small wins",
    frames: [
      {
        type: "growth",
        caption: "1% better, every day, for a year.",
        aside: "0.99 ^ 365 = 0.03. Same effort, other direction.",
      },
      { type: "still", id: "compound" },
      { type: "rise", size: "lg", align: "right", lines: ["Don’t wait for the big leap.", "Stack *boring wins*", "until they aren’t boring."] },
    ],
  },
  {
    id: "machines",
    number: 4,
    title: "the machines are on our side, if we are",
    frames: [
      { type: "rise", size: "lg", lines: ["Calculators didn’t end math.", "Compilers didn’t end programming."] },
      { type: "rise", size: "lg", align: "right", lines: ["Every tool that scared us", "also gave us back *time*."] },
      {
        type: "rise",
        size: "md",
        lines: [
          "The model is the most patient pair",
          "I have ever worked with.",
          "So let’s spend what it saves us",
          "on the *humans*.",
        ],
      },
    ],
  },
  {
    id: "better",
    number: 5,
    title: "leave it better than you found it",
    frames: [
      {
        type: "checklist",
        title: "today’s campsite rule",
        items: [
          "rename the confusing variable",
          "add the missing alt text",
          "answer the question in the channel",
          "write the doc I wish I’d had",
          "say thank you in the code review",
        ],
      },
      { type: "rise", size: "lg", lines: ["Nobody will notice.", "That’s the *point*."] },
    ],
  },
  {
    id: "practice",
    number: 6,
    title: "hope is a practice",
    frames: [
      { type: "rise", size: "lg", lines: ["Hope isn’t waiting", "for things to get better."] },
      { type: "still", id: "bench" },
      { type: "rise", size: "xl", align: "right", lines: ["It’s *rehearsing* better", "until it’s real."] },
    ],
  },
  {
    id: "after",
    number: 7,
    title: "build for whoever comes next",
    frames: [
      { type: "rise", size: "lg", lines: ["The junior who reads this code in two years.", "The user on a cheap phone and slow data."] },
      { type: "rise", size: "lg", align: "right", lines: ["Future me, at 2 a.m.,", "very grateful for *that comment*."] },
    ],
  },
  {
    id: "hopeful",
    title: "things that keep me hopeful",
    frames: [
      {
        type: "bloom",
        title: "things that keep me hopeful",
        items: [
          "open-source maintainers at 2 a.m.",
          "a junior’s first merged PR",
          "accessibility fixes nobody asked for",
          "people teaching for free on the internet",
          "the green CI check",
          "chai with the team",
          "a bug report with steps to reproduce",
          "kids who think coding is magic",
        ],
      },
    ],
  },
  {
    id: "dusk",
    title: "see you tomorrow",
    frames: [
      { type: "still", id: "night" },
      {
        type: "signoff",
        lines: ["The sun sets.", "It also, reliably, *rises*."],
        sign: "— d.",
        note: "see you tomorrow. let’s build something kind.",
      },
    ],
  },
];
