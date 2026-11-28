# 01: App Shell, Design Tokens & Dark-First Theme Foundation

**What to build:** Initialize the Next.js 16.4 (App Router) + TypeScript 6.0 + Tailwind CSS + `shadcn/ui` (Base UI) + Vitest + Playwright repository foundation with `pnpm test`, `pnpm test:e2e`, `pnpm typecheck`, and `pnpm lint` scripts, editorial typography, custom motion/easing CSS tokens, a flash-free dark-first theme toggle with `localStorage` persistence, and an initial Playwright smoke + theme persistence test.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Next.js 16.4, React 19, TypeScript 6.0, Tailwind CSS, Motion, Vitest + fast-check, and Playwright installed and configured
- [x] `shadcn/ui` initialized with Base UI primitives (`@base-ui/react`)
- [x] Custom CSS motion tokens (`--ease-out`, `--ease-in-out`, `--ease-drawer`), reduced-motion rules, and dark/light theme tokens configured
- [x] Pre-hydration theme script prevents theme flash and persists Visitor preference in `localStorage`
- [x] `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm test:e2e` execute cleanly
