# Personal Portfolio Website Specification

**Status:** ready-for-agent

## Problem Statement

Engineering leaders, founders, and collaborators evaluating the **Portfolio Owner** (Dinesh Katariya) need an accurate, high-craft view of his 4.6+ years of frontend platform leadership, design-system engineering, AI-native workflows, and founder products—without fabricated claims, overlapping timeline clutter, or generic visual templates.

## Solution

Build a dark-first, editorial-precision Next.js 16.4 (App Router) portfolio backed by verified typed modules (`src/data/`), `shadcn/ui` on Base UI primitives, a 60fps interactive Hero **Architecture Schematic** canvas, filterable **Featured Projects** with interactive inspection drawers, a two-track **Experience Track** timeline, an AI-Native Engineering Workflow showcase, and a schema-validated **Inquiry** flow with provider + fallback dispatch.

## User Stories

1. As a **Visitor**, I want the page to load immediately in a refined dark-first theme without flashing, and allow me to switch to light mode with persistence across reloads, so that I can read comfortably in my preferred environment.
2. As a **Visitor**, I want to see the **Portfolio Owner**'s core identity, role (`Frontend Team Lead @Docthub | AI-native developer`), location, and primary actions immediately above the fold, so that I understand who he is within seconds.
3. As a **Visitor**, I want to hover or click nodes in the Hero **Architecture Schematic** (`Next.js / Base UI → Web Workers / AI Agents → Edge SSR`), so that I can inspect how his stack layers connect while experiencing fluid 60fps pointer feedback.
4. As a **Visitor** with `prefers-reduced-motion: reduce` enabled, I want the Hero **Architecture Schematic** and UI transitions to freeze motion/movement and use gentle opacity cues, so that browsing never causes discomfort.
5. As a **Visitor**, I want to filter **Featured Projects** by category (`All`, `Design Systems`, `AI & R&D`, `Founder Products`) and search by keyword or technology, so that I can quickly find relevant engineering work.
6. As a **Visitor**, I want to click any **Featured Project** to open an accessible detail drawer containing its **Project Access Classification** (`Public Live`, `Architecture Case Study`, or `Proprietary Internal`), verified outcomes, tech stack, and interactive **Architecture Schematic**, so that I can evaluate system depth even for internal proprietary platforms.
7. As a **Visitor**, I want clear, honest external links (`https://validateitnow.xyz`, LinkedIn, GitHub, X, Email) with zero placeholder URLs, so that every link works reliably.
8. As a **Visitor**, I want to switch between `Engineering Leadership` (showing Docthub's **Role Progression** cleanly consolidated) and `Founder & Independent` (showing Validateitnow, Getkavoo, OneAuth, and Freelance) on the **Experience Track** timeline, so that concurrent roles remain legible.
9. As a **Visitor**, I want to inspect the **Portfolio Owner**'s verified education, certifications, and languages without cluttering the hero or project flow.
10. As a **Visitor**, I want to understand the **Portfolio Owner**'s **Workflow Stages** (AI agents, design systems, automated UI/animation QA, and property-based testing), so that I see how velocity and reliability coexist.
11. As a **Visitor**, I want to submit an **Inquiry** with instant client-side validation and receive clear confirmation—either direct delivery or a graceful fallback with one-click copy of `thedineshk24@gmail.com` and my structured message—so that I can always reach him even in local/unconfigured environments.
12. As a keyboard-only **Visitor**, I want full Tab navigation, visible focus rings, Escape-to-close on drawers, and zero animation delay on keyboard-triggered state changes, so that the site feels fast and accessible.

## Implementation Decisions

- **Framework & Toolchain:** Next.js 16.4 (App Router), React 19, TypeScript 6.0 (strict mode), Tailwind CSS v4, `shadcn/ui` with Base UI (`@base-ui/react`), Motion (`motion/react` >= 14.2), Lucide icons, Vitest + `fast-check`, and Playwright (`@playwright/test`).
- **Typed Domain Data (`src/data/`):** Strongly typed read-only records generated strictly from the verified 5-page LinkedIn PDF and user-confirmed URLs (`validateitnow.xyz`, `github.com/Thedineshk24`, `x.com/thedineshk24`, `linkedin.com/in/dinesh-katariya`, `thedineshk24@gmail.com`). Consolidates Docthub's two 2025–Present lead titles into a single lead entry inside the Docthub **Role Progression**.
- **Pure Domain & Math Layer (`src/lib/`):**
  - Slug generation (`toSlug`) with normalization, punctuation stripping, and deterministic fallbacks.
  - Project filtering and search (`filterProjects`) supporting category matching and case-insensitive token search across title, summary, tags, and outcomes.
  - Timeline grouping and date-span formatting (`formatDateRange`, `getExperienceByTrack`).
  - Shared Zod/Valibot or pure TypeScript **Inquiry** validation schema (`validateInquiry`) used identically by client form and Route Handler.
  - Damped spring & boundary clamping math (`stepSpring`, `clampPointToBounds`, `computePointerInfluence`) shared with the Hero Canvas2D simulation.
- **Theme Management:** Pre-hydration inline script in root layout + accessible theme toggle component updating `data-theme` / `class="dark"` and `localStorage` with zero flash of unstyled/wrong theme.
- **Motion & Design Engineering Craft:**
  - Custom CSS easing tokens (`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`).
  - Sub-300ms UI transitions (drawers up to 350–400ms), `:active { transform: scale(0.97) }` press feedback, `scale(0.95)`+opacity entrances (never `scale(0)`), `@media (hover: hover) and (pointer: fine)` hover gating, and zero animations on keyboard-initiated actions.
  - Hero choreography limited to one cohesive entrance with non-uniform delays and reduced-motion collapse.
- **Contact Route (`POST /api/contact`):** Validates **Inquiry** payload using the shared schema. If `RESEND_API_KEY` (and optional `CONTACT_TO_EMAIL`) is set, dispatches via Resend REST API; otherwise returns HTTP 200 with `{ ok: true, mode: "fallback", fallbackEmail: "thedineshk24@gmail.com" }` so the UI shows a structured copy-to-clipboard + `mailto:` confirmation without failing.

## Testing Decisions

Tests observe behavior exclusively at three pre-agreed external seams without mocking internals or testing implementation details:

1. **Pure Domain & Math Seam (`src/lib/` & `src/data/`):**
   - Property-based tests (`vitest` + `fast-check`) verifying:
     - `filterProjects` invariants (All + empty query returns full list; result is always a subset; category invariance; case-insensitive search invariance; whitespace trimming).
     - `toSlug` invariants (lowercase ASCII, no leading/trailing/consecutive hyphens, idempotence).
     - Timeline formatting invariants (`Present` handling, non-empty labels, valid chronological track partitioning).
     - **Inquiry** validation invariants (rejects invalid emails/empty/oversized fields, accepts valid trimmed inputs, boundary lengths).
     - Spring/canvas math invariants (clamped coordinates never escape viewport bounds; velocity decays under damping with zero target impulse; finite outputs for extreme inputs).
2. **Contact Route Seam (`POST /api/contact`):**
   - Vitest route tests verifying 400 on malformed/invalid **Inquiry** payloads, 200 `mode: "fallback"` when `RESEND_API_KEY` is unset, and 200 `mode: "sent"` / 502 error handling when mocked provider fetch succeeds/fails.
3. **Browser E2E Seam (`@playwright/test`):**
   - Desktop (`1440×900`) and Mobile (`375×812`) viewports with zero `console.error` or `pageerror`, and zero horizontal overflow.
   - Keyboard accessibility (Tab traversal, Enter/Space opens drawer, Escape closes drawer, focus returns cleanly).
   - Project category filter + search + detail drawer open/close and link integrity.
   - Theme toggle persistence across page reload.
   - `prefers-reduced-motion: reduce` emulation compliance.
   - Hero Canvas2D mount, non-zero bounding box, pointer interaction without errors, and viewport resize resilience.
   - Contact form validation errors + successful fallback submission flow.

## Out of Scope

- Blog / CMS / database persistence or admin authentication.
- Fabricated project metrics, testimonials, or unverified third-party URLs.
- Heavy 3D WebGL shaders or multi-page routing beyond the core portfolio + `/api/contact`.

## Further Notes

- Before marking UI milestones complete, run `Break UI` (worst-case strings, narrow 320px/375px viewports, rapid clicks) and `Review Animations` (Before / After / Why table).
- Required scripts in `package.json`: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:e2e`.
