/**
 * Narrative copy for the homepage (dinesh.md, Daybreak design system).
 * Facts — projects, roles, skills, workflow — come from the other data modules; this file only
 * holds the storytelling around them. Wrap a phrase in *asterisks* for the italic accent.
 */

import type { DaybreakChapterRef } from "@/lib/daybreak";

export const homeMeta = {
  file: "dinesh",
  kicker: "portfolio · ahmedabad, india",
  firstName: "dinesh",
  lastName: "katariya",
  tagline: "Frontend team lead building design systems, fast web platforms, and AI-native workflows.",
  chips: ["5+ years in frontend & AI", "leading 5 engineers at Docthub", "founder of Validateitnow & Getkavoo"],
};

export const homeChapters: DaybreakChapterRef[] = [
  { id: "hello", number: 1, title: "hello" },
  { id: "toolbox", number: 2, title: "the toolbox" },
  { id: "work", number: 3, title: "selected work" },
  { id: "path", number: 4, title: "the path so far" },
  { id: "practice", number: 5, title: "how I work" },
  { id: "beyond", number: 6, title: "beyond tickets" },
  { id: "contact", title: "say hello" },
];

export const homeCopy = {
  helloOpener: ["I build interfaces that are fast,", "*accessible*, and a little bit kind."],
  helloCloser: [
    "I lead a five-person frontend team at Docthub,",
    "moved our design system to *Base UI*,",
    "and ship my own products after hours.",
  ],
  toolboxTitle: "the *toolbox*",
  workIntro: ["Eight things I’m proud of.", "Some public, some *behind the firewall*."],
  pathIntro: ["Five years, one long-running team,", "and a few products of *my own*."],
  practiceIntro: ["Fast agents need *slow, boring* guardrails.", "Here’s the loop I run."],
  contactTitle: "Let’s build something *kind*.",
  contactBody:
    "Hiring a frontend lead, rebuilding a design system, or want to trade notes on AI-native workflows? Write to me — I read everything.",
  footer: "made at dawn in Ahmedabad",
};
