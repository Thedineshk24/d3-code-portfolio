/**
 * Content for the /manifesto route (DINESH.md).
 *
 * Painted with the shared Daybreak shell, the same type, sky, and chapters HUD as
 * / and /optimism. Per-chapter bg, fg, accent, tone, floor, and paper stay with the
 * copy and are not applied, so the day stays one continuous sky.
 *
 * Text markup: wrap a phrase in *asterisks* to render it in the italic accent.
 * Every chapter is a sticky full-screen stage; each frame takes roughly one viewport
 * of scroll and is revealed by scroll progress.
 */

export type ManifestoFrame =
  | { type: "line"; text: string; size?: "md" | "lg" | "xl"; align?: "left" | "right" | "center" }
  | { type: "word"; text: string }
  | { type: "rules"; items: string[]; verdict: string }
  | { type: "cards"; intro: string; items: string[] }
  | { type: "stickers"; text: string }
  | { type: "tally"; to: number; lines: string[] }
  | { type: "terminal"; lines: string[] }
  | { type: "list"; style: "strike" | "highlight"; title: string; items: string[] }
  | { type: "signoff"; lines: string[]; sign: string; note: string };

export type ManifestoChapter = {
  id: string;
  /** Original markdown heading. The visible title is `label`. */
  heading: string;
  /** Short label for the chapters sheet and the HUD. */
  label: string;
  bg: string;
  fg: string;
  accent: string;
  /** Lightness of the background, used to pick HUD colors. */
  tone: "light" | "dark";
  /** Optional floor band at the bottom of the stage. */
  floor?: string;
  /** Optional paper style for the stage. */
  paper?: "notebook";
  frames: ManifestoFrame[];
};

export const manifestoMeta = {
  file: "DINESH",
  author: "Dinesh Katariya",
  place: "Ahmedabad",
  date: "DEC 05, 2026",
  taglines: [
    "a working manifesto. notes for future me.",
    "not a blog post. not a thread. not a conference talk.",
    "last edited between two deploys, chai #3.",
  ],
};

const ink = "#201e1f";
const cream = "#f4efe8";
const orange = "#ec4f24";

export const manifestoChapters: ManifestoChapter[] = [
  {
    id: "what",
    heading: "## what this file is",
    label: "what this file is",
    bg: "#f3c6d6",
    fg: ink,
    accent: orange,
    tone: "light",
    frames: [
      { type: "line", size: "lg", text: "A plain-text reminder of what I think *humans* still bring to the work" },
      { type: "line", size: "lg", text: "now that the machines write very good code" },
      { type: "line", size: "lg", align: "right", text: "and get better at it every single week." },
      { type: "line", size: "lg", text: "Speed is the surface. Underneath it there is an engine called *judgment*." },
      { type: "word", text: "Still." },
    ],
  },
  {
    id: "default",
    heading: "### 1. know the default, then leave it",
    label: "know the default, then leave it",
    bg: "#79a3c9",
    fg: ink,
    accent: "#fff6e8",
    tone: "light",
    frames: [
      { type: "line", size: "lg", text: "Models are trained on the average." },
      { type: "line", size: "xl", align: "right", text: "The average is the *floor*," },
      { type: "line", size: "xl", align: "right", text: "not the ceiling." },
      {
        type: "rules",
        items: [
          "Twelve columns is a rule.",
          "Hero, features, footer is a rule.",
          "A blue primary button is a rule.",
          "“Never animate layout” is a rule.",
        ],
        verdict: "Leave it.",
      },
      { type: "line", size: "lg", text: "If you can’t say why you left it, you didn’t leave it. You just *missed*." },
    ],
  },
  {
    id: "source",
    heading: "### 2. read the source, not the summary",
    label: "read the source, not the summary",
    bg: ink,
    fg: cream,
    accent: "#f6a1c4",
    tone: "dark",
    frames: [
      { type: "line", size: "lg", text: "Good ideas don’t live on the first page of results." },
      {
        type: "cards",
        intro: "They live in:",
        items: [
          "a 1998 Win32 manual",
          "a commit message written at 2 a.m.",
          "the ticket machine at a bus depot",
          "the way a tabla player counts time",
          "the changelog nobody reads",
          "an issue thread from 2014, closed as won’t-fix",
        ],
      },
      { type: "line", size: "lg", text: "A model averages the internet." },
      { type: "line", size: "lg", align: "right", text: "A human wanders somewhere odd and comes back with something *unexpected*." },
    ],
  },
  {
    id: "person",
    heading: "### 3. speak for the person on the other end",
    label: "speak for the person on the other end",
    bg: "#ec4f24",
    fg: cream,
    accent: ink,
    tone: "dark",
    frames: [
      { type: "line", size: "lg", text: "Every ticket has an invisible user sitting at the table." },
      { type: "line", size: "lg", text: "Someone has to ask: *how does this feel* on 3G, one-handed, on a bad day?" },
      { type: "line", size: "lg", align: "right", text: "Not “is it on spec.” Not “does it convert.”" },
      { type: "line", size: "xl", text: "If I don’t say it in review, *nobody will.*" },
    ],
  },
  {
    id: "feel",
    heading: "### 4. feel beats correct",
    label: "feel beats correct",
    bg: "#1f3fd1",
    fg: cream,
    accent: "#f6a1c4",
    tone: "dark",
    frames: [
      { type: "word", text: "Feel." },
      { type: "line", size: "lg", text: "The easing curve. The empty state. The ninety-millisecond press." },
      { type: "line", size: "lg", text: "The skeleton that doesn’t jump when the data lands." },
      { type: "line", size: "lg", align: "right", text: "These aren’t polish. They’re the *whole reason* anyone comes back." },
      { type: "line", size: "xl", text: "Correct is the lowest bar in the building." },
    ],
  },
  {
    id: "fun",
    heading: "### 5. delight is a feature",
    label: "delight is a feature",
    bg: "#2440d6",
    fg: cream,
    accent: "#ffb38f",
    tone: "dark",
    frames: [
      { type: "line", size: "lg", text: "I’d rather ship one thing that makes someone grin on a slow Monday" },
      { type: "line", size: "lg", align: "right", text: "than ten things that technically *close the ticket*." },
      { type: "stickers", text: "Delight is a feature, not a garnish." },
    ],
  },
  {
    id: "prototype",
    heading: "### 6. prototype more than you post",
    label: "prototype more than you post",
    bg: "#8fbf9a",
    fg: ink,
    accent: orange,
    tone: "light",
    floor: "#d8493a",
    frames: [
      { type: "tally", to: 50, lines: ["Build 50.", "Delete 47.", "Demo the *3.*"] },
      { type: "line", size: "lg", text: "A working prototype beats a confident take." },
      { type: "line", size: "xl", align: "right", text: "*Every. Time.*" },
      { type: "line", size: "lg", text: "Don’t become someone who mostly posts opinions about other people’s pull requests." },
    ],
  },
  {
    id: "own",
    heading: "### 7. own the diff. fully.",
    label: "own the diff. fully.",
    bg: ink,
    fg: cream,
    accent: orange,
    tone: "dark",
    frames: [
      { type: "line", size: "lg", text: "If the AI opened a bad PR, it didn’t fail you." },
      { type: "line", size: "lg", text: "You picked the tool. You wrote the prompt. You hit *merge*." },
      { type: "line", size: "lg", align: "right", text: "The fix isn’t a bigger model. The fix is a sharper you." },
      { type: "line", size: "xl", text: "It’s a lever. It multiplies whatever you bring, *including the mess*." },
    ],
  },
  {
    id: "pair",
    heading: "### 8. pair with it, don’t watch it",
    label: "pair with it, don’t watch it",
    bg: "#f0e3c4",
    fg: ink,
    accent: orange,
    tone: "light",
    frames: [
      { type: "line", size: "lg", text: "Watching tokens stream is not the work." },
      {
        type: "terminal",
        lines: [
          "> build the settings page",
          "> again, but with less JavaScript",
          "> again, but keep the focus ring",
          "> again, the spacing feels nervous",
          "> again… ok. that’s the one.",
        ],
      },
      { type: "line", size: "lg", align: "right", text: "If you’re a spectator to your own output, you’re not its *author*." },
    ],
  },
  {
    id: "halves",
    heading: "### 9. be both halves",
    label: "be both halves",
    bg: "#f6a1c4",
    fg: ink,
    accent: "#1f3fd1",
    tone: "light",
    frames: [
      { type: "line", size: "lg", text: "Designer or engineer. Ideas or execution. Product or platform." },
      { type: "line", size: "xl", align: "right", text: "The split was always *fake*." },
      { type: "line", size: "lg", text: "Learn the other half. It has never been cheaper to learn it." },
    ],
  },
  {
    id: "stop",
    heading: "## things I am trying to stop doing",
    label: "things I am trying to stop doing",
    bg: cream,
    fg: ink,
    accent: orange,
    tone: "light",
    frames: [
      {
        type: "list",
        style: "strike",
        title: "things I am trying to stop doing",
        items: [
          "waiting until it’s “ready”",
          "refactoring in my head instead of in a branch",
          "building in private for months",
          "treating the model like an oracle instead of a pair",
          "saying “it depends” without saying on what",
        ],
      },
    ],
  },
  {
    id: "more",
    heading: "## things I am trying to do more",
    label: "things I am trying to do more",
    bg: "#fbf8f1",
    fg: ink,
    accent: "#f6a1c4",
    tone: "light",
    paper: "notebook",
    frames: [
      {
        type: "list",
        style: "highlight",
        title: "things I am trying to do more",
        items: [
          "ship the ugly version first",
          "show the work-in-progress, not just the launch",
          "write the README I’d want to read",
          "ask the dumb question in standup",
          "delete more code than I add",
          "say the specific thing",
        ],
      },
    ],
  },
  {
    id: "end",
    heading: "— d.",
    label: "sign-off",
    bg: ink,
    fg: cream,
    accent: orange,
    tone: "dark",
    frames: [
      {
        type: "signoff",
        lines: [
          "This file will be wrong in six months. *Good.*",
          "I’ll update it like any other file: small commits, honest messages.",
        ],
        sign: "— d.",
        note: "last commit: between deploys, late.",
      },
    ],
  },
];
