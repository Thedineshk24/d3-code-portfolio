# Daybreak Scroll-Staged Site

- **Status:** accepted

The IDE-style workbench homepage is replaced by a scroll-staged story built on the **Daybreak** design system (Fraunces + Figtree, pill chips, paper cards, and a sky that runs night → dusk with page progress). Each chapter is a tall section with a sticky full-screen stage; `useScrollStages` (`src/lib/use-scroll-stages.ts`) writes `--p` / `--lp` CSS variables so reveals are pure CSS, and `daybreakAt` (`src/lib/daybreak.ts`) maps progress to sky colours, sun position and the HUD clock. The same engine also drives `/manifesto` and `/optimism`. Portfolio facts stay in the typed data modules (ADR 0002); only narrative copy lives in `src/data/home.ts`. Under `prefers-reduced-motion: reduce` every chapter falls back to normal document flow. This supersedes the Base UI component foundation (0001) and the Canvas2D schematic hero (0003), which were only used by the workbench.
