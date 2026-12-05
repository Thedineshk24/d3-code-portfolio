# Canvas2D Schematic Hero Simulation

- **Status:** superseded by [0004](0004-daybreak-scroll-staged-site.md)

The Hero **Architecture Schematic** (`Next.js / Base UI → Web Workers / AI Agents → Edge SSR`) will be rendered with a Canvas2D simulation driven by refs and damped spring physics outside React's render cycle, rather than SVG DOM nodes or a heavy WebGL/Three.js bundle. This keeps pointer-driven updates at 60fps without React re-renders or main-thread layout thrash, supports crisp DPI-aware drawing over a calibrated dot-grid backdrop, and freezes cleanly to a static schematic under `prefers-reduced-motion: reduce`.
