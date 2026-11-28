# 03: Hero Section & 60fps Interactive Schematic Architecture Canvas

**What to build:** Build the above-the-fold Hero section presenting Dinesh Katariya's identity, primary CTAs, verified social links (`LinkedIn`, `GitHub`, `X`, `Email`), and the 60fps Canvas2D Architecture Schematic (`Next.js / Base UI → Web Workers / AI Agents → Edge SSR`) over a calibrated dot-grid with damped spring pointer physics, interactive node spec inspection, and a crisp static `prefers-reduced-motion: reduce` fallback.

**Blocked by:** 01, 02

**Status:** done

- [x] Hero presents Portfolio Owner summary, primary CTAs, and verified social links cleanly above the fold
- [x] Canvas2D Architecture Schematic runs off React's render loop using refs + spring math at 60fps
- [x] Hovering or clicking schematic nodes highlights connected signal paths and updates a compact spec readout
- [x] `prefers-reduced-motion: reduce` freezes movement and renders a clean static schematic
- [x] Playwright E2E verifies canvas mount, resize resilience, pointer interaction, and reduced-motion compliance
