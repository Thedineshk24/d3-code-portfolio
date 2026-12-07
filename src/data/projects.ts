import type { FeaturedProject } from "@/types/portfolio";

export const featuredProjects: readonly FeaturedProject[] = [
  {
    slug: "docthub-design-system-base-ui-migration",
    title: "In-House Design System & Base UI Migration",
    tagline:
      "Replaced stalled Radix UI with MUI team's Base UI (supported by shadcn/ui)—95% AI-migrated and 30% lighter bundle.",
    summary:
      "Built and scaled Docthub's shared in-house Design System powering job, course, event, branding, account, and content verticals. When Radix UI maintenance stalled and shadcn announced official Base UI support (maintained by the MUI creators team), led the migration from Radix to Base UI—automating 95% via AI agents with full backward compatibility and Vitest coverage, while rebuilding core web apps to eliminate SEO Core Web Vitals bottlenecks.",
    category: "Design Systems",
    access: "Proprietary Internal",
    organization: "Docthub",
    period: "2024 – Present",
    stack: [
      "Base UI (MUI Team)",
      "shadcn/ui",
      "TypeScript",
      "Tailwind CSS",
      "Vitest",
      "Private npm",
      "Cursor & Claude Code",
    ],
    outcomes: [
      "Moved from unmaintained Radix primitives to actively supported Base UI + shadcn/ui with 95% AI-automated migration.",
      "Reduced shared component bundle size by 30% and protected public APIs with Vitest suites via private npm versioning.",
      "Used the rebuilt component library to overhaul Jobs, Courses, Events & News apps—resolving SEO Core Web Vitals complaints.",
    ],
    schematic: {
      summary: "Stalled Radix API → AI Migration Pipeline → Base UI Private npm + CWV Rebuilds",
      nodes: [
        {
          id: "tokens",
          label: "Legacy Radix API",
          layer: "Client & UI",
          detail: "Existing multi-app component surface where upstream Radix maintenance had stalled.",
        },
        {
          id: "agents",
          label: "AI Migration Agents",
          layer: "Compute & AI",
          detail: "95% automated AST migration to Base UI preserving backward-compatible component contracts.",
        },
        {
          id: "vitest",
          label: "Vitest Compatibility Suite",
          layer: "Compute & AI",
          detail: "Regression tests verifying accessibility, keyboard navigation, and bundle weight.",
        },
        {
          id: "registry",
          label: "Base UI + 6 Web Apps",
          layer: "Edge & Infra",
          detail: "30% lighter bundles powering improved Core Web Vitals across Docthub.",
        },
      ],
      edges: [
        { from: "tokens", to: "agents", signalLabel: "Component Contracts" },
        { from: "agents", to: "vitest", signalLabel: "Migrated Primitives" },
        { from: "vitest", to: "registry", signalLabel: "Verified Release" },
      ],
    },
  },
  {
    slug: "docthub-enterprise-candidate-search-cwv",
    title: "Docthub Enterprise Candidate Search & Web Rebuilds",
    tagline:
      "Healthcare recruiter candidate search with SWR optimistic UI + greenfield CWV rebuilds for Jobs, Courses, Events & News.",
    summary:
      "Co-architected the Candidate Search workflow inside Docthub's Web Enterprise hiring platform for the healthcare fraternity—giving hospital & clinic recruiters fast filtering, instant optimistic shortlist interactions, and clean enterprise UX. Alongside this, led from-scratch rebuilds of Docthub's Jobs, Courses, Events, and News web apps with our new component library, Cursor, and Claude Code, turning Core Web Vitals from a recurring SEO pain point into a measurable strength.",
    category: "Design Systems",
    access: "Proprietary Internal",
    organization: "Docthub Enterprise",
    period: "2024 – Present",
    stack: [
      "Next.js",
      "TypeScript",
      "SWR Optimistic UI",
      "Base UI + shadcn/ui",
      "Core Web Vitals",
      "Cursor & Claude Code",
    ],
    outcomes: [
      "Delivered low-latency healthcare recruiter candidate discovery & shortlisting using SWR optimistic UI updates.",
      "Rebuilt Jobs, Courses, Events & News from scratch, improving Core Web Vitals across all key organic SEO funnels.",
      "Converted long-standing SEO performance complaints into sustained Core Web Vitals satisfaction.",
    ],
    schematic: {
      summary: "Recruiter Filters → SWR Optimistic Cache → Healthcare Talent Index & Fast SSR/ISR",
      nodes: [
        {
          id: "filters",
          label: "Enterprise Recruiter UI",
          layer: "Client & UI",
          detail: "Faceted healthcare candidate filtering built with Base UI and in-house design tokens.",
        },
        {
          id: "swr",
          label: "SWR Optimistic Layer",
          layer: "Compute & AI",
          detail: "Instant feedback on candidate actions with deterministic background revalidation.",
        },
        {
          id: "vitals",
          label: "CWV & ISR Pipeline",
          layer: "Edge & Infra",
          detail: "Rebuilt Jobs, Courses, Events & News routes tuned for Core Web Vitals.",
        },
      ],
      edges: [
        { from: "filters", to: "swr", signalLabel: "Search & Shortlist" },
        { from: "swr", to: "vitals", signalLabel: "Hydrated Views" },
      ],
    },
  },
  {
    slug: "internal-nextjs-scaffolding-cli",
    title: "Internal Next.js Template & Scaffolding CLI",
    tagline:
      "Batteries-included monorepo CLI cutting new Next.js app bootstrapping from hours to minutes.",
    summary:
      "Designed and built an internal CLI tool inspired by Create Next App to standardize frontend architecture across Docthub teams. Automatically provisions monorepo wiring, the in-house component library, Biome formatting/linting, Husky pre-commit hooks, and branch naming conventions.",
    category: "Design Systems",
    access: "Proprietary Internal",
    organization: "Docthub",
    period: "2025 – Present",
    stack: [
      "Node.js CLI",
      "Next.js",
      "TypeScript",
      "Monorepo",
      "Biome",
      "Husky",
      "In-House Design System",
    ],
    outcomes: [
      "Reduced new Next.js application scaffolding time from hours to minutes.",
      "Enforced uniform Biome, Husky, and branch-naming standards out of the box across a 5-engineer team.",
    ],
    schematic: {
      summary: "CLI Prompt → Monorepo Template & Design System → Guardrailed Repo",
      nodes: [
        {
          id: "cli",
          label: "CLI Prompt Engine",
          layer: "Client & UI",
          detail: "Captures app name, vertical scope, and shared package wiring.",
        },
        {
          id: "template",
          label: "Monorepo & UI Wiring",
          layer: "Compute & AI",
          detail: "Injects Next.js baseline and private in-house Design System.",
        },
        {
          id: "guards",
          label: "Biome + Husky Gates",
          layer: "Compute & AI",
          detail: "Pre-configures lint, formatting, and branch naming checks.",
        },
        {
          id: "ready",
          label: "Production App Scaffold",
          layer: "Edge & Infra",
          detail: "Ready-to-ship workspace generated in minutes instead of hours.",
        },
      ],
      edges: [
        { from: "cli", to: "template", signalLabel: "Scaffold Options" },
        { from: "template", to: "guards", signalLabel: "App Workspace" },
        { from: "guards", to: "ready", signalLabel: "Verified Repo" },
      ],
    },
  },
  {
    slug: "no-code-website-builder-platform",
    title: "No-Code Website Builder (R&D PoC)",
    tagline:
      "R&D proof-of-concept block builder built primarily with Claude Opus, IndexedDB, Web Workers, and Vite SSR.",
    summary:
      "Led R&D and built an internal no-code/low-code website builder proof-of-concept (PoC) at Docthub—not positioned as production-grade software—using Claude Opus for the majority of implementation. Explored drag-and-drop block composition on shadcn/ui and Base UI with an internal template engine, page-wise SEO controls, offline-resilient IndexedDB storage, Web Worker offloading, and Cloudflare Wrangler edge services.",
    category: "AI & R&D",
    access: "Proprietary Internal",
    organization: "Docthub R&D · PoC",
    period: "2025 – Present",
    stack: [
      "Claude Opus",
      "React",
      "shadcn/ui",
      "Base UI",
      "Web Workers",
      "IndexedDB",
      "Vite React SSR",
      "Cloudflare Wrangler",
    ],
    outcomes: [
      "Built as a rapid R&D proof-of-concept (PoC) primarily with Claude Opus to validate architecture feasibility rather than shipping full production software.",
      "Offloaded block-tree serialization and template computations to Web Workers to keep the drag-and-drop prototype responsive.",
      "Tested local draft persistence in IndexedDB and SSR publishing via Vite React SSR + Cloudflare Wrangler.",
    ],
    schematic: {
      summary: "Client Block Editor → Worker Compute & Local Cache → Edge SSR Output",
      nodes: [
        {
          id: "editor",
          label: "Block Editor UI",
          layer: "Client & UI",
          detail: "Drag-and-drop shadcn + Base UI primitives with page-wise SEO controls.",
        },
        {
          id: "worker",
          label: "Web Workers + IndexedDB",
          layer: "Compute & AI",
          detail: "Off-main-thread template compilation and local state persistence.",
        },
        {
          id: "wrangler",
          label: "Cloudflare Wrangler",
          layer: "Edge & Infra",
          detail: "Backend publishing and asset orchestration at the edge.",
        },
        {
          id: "ssr",
          label: "Vite React SSR",
          layer: "Edge & Infra",
          detail: "Pre-rendered SEO-ready published websites served globally.",
        },
      ],
      edges: [
        { from: "editor", to: "worker", signalLabel: "AST / Layout Ops" },
        { from: "worker", to: "wrangler", signalLabel: "Compiled Bundle" },
        { from: "wrangler", to: "ssr", signalLabel: "Hydrated SSR" },
      ],
    },
  },
  {
    slug: "swagger-lookup",
    title: "swagger-lookup",
    tagline:
      "Let coding agents look up one OpenAPI endpoint at a time—CLI, MCP server, and per-endpoint sync files.",
    summary:
      "Published @dinesh-katariya/swagger-lookup so agents stop dumping multi-megabyte Swagger / OpenAPI specs into context. Ships a terminal browser + search/show/audit CLI, a six-tool MCP server for Cursor, Claude Code, and VS Code, and a sync command that writes small per-endpoint and schema files into the repo. Supports OpenAPI 3.0 / 3.1 and Swagger 2.0 from raw JSON/YAML, local files, or discovered Swagger UI pages—reading the spec only, never calling the API.",
    category: "AI & R&D",
    access: "Public Live",
    organization: "Personal Open Source · npm",
    period: "December 2026",
    liveUrl: "https://www.npmjs.com/package/@dinesh-katariya/swagger-lookup",
    repoUrl: "https://github.com/Thedineshk24/swagger-lookup",
    stack: [
      "Node.js CLI",
      "MCP Server",
      "OpenAPI 3 / Swagger 2",
      "@modelcontextprotocol/sdk",
      "Zod",
      "js-yaml",
      "Vitest",
    ],
    outcomes: [
      "Published a global npm package that loads one endpoint or schema at a time instead of stuffing the full spec into agent context.",
      "Shipped six MCP tools (overview, search, list, get_endpoint, get_schema, reload_spec) with compact responses capped near a 40KB budget.",
      "Added sync-to-repo output and an audit command that surfaces documentation gaps for backend teams.",
    ],
    schematic: {
      summary: "Spec URL / Swagger UI → Lookup Engine → CLI · MCP Tools · Synced Endpoint Files",
      nodes: [
        {
          id: "source",
          label: "OpenAPI / Swagger Source",
          layer: "Edge & Infra",
          detail: "Raw JSON/YAML URL, local file, or auto-discovered Swagger UI page (ASP.NET, Spring, FastAPI, NestJS, and similar).",
        },
        {
          id: "engine",
          label: "Lookup & Compact Engine",
          layer: "Compute & AI",
          detail: "Parses OpenAPI 3 / Swagger 2, searches by words or tags, and keeps endpoint/schema payloads under a tight size budget.",
        },
        {
          id: "mcp",
          label: "MCP Server + CLI",
          layer: "Client & UI",
          detail: "Six agent tools plus interactive TUI, search, show, schema, audit, and init config for Cursor / Claude Code / VS Code.",
        },
        {
          id: "sync",
          label: "Synced Endpoint Files",
          layer: "Edge & Infra",
          detail: "Writes INDEX.md plus per-tag endpoint and schema JSON into the repo for any agent that can read files.",
        },
      ],
      edges: [
        { from: "source", to: "engine", signalLabel: "Fetched Spec" },
        { from: "engine", to: "mcp", signalLabel: "One Endpoint / Schema" },
        { from: "engine", to: "sync", signalLabel: "Per-File Dump" },
      ],
    },
  },
  {
    slug: "codebase-crypt",
    title: "Codebase Crypt (Kiroween Hackathon)",
    tagline:
      "Summon any public GitHub repo as a haunted crypt—scoring maintenance debt and exorcising hotspots into specs.",
    summary:
      "Built for the Kiroween hackathon (November 2026) and completed largely inside Cursor using spec-driven engineering. Visualizes public GitHub repositories with @xyflow/react as interactive crypt chambers where files receive a 0–100 Haunting Score from git churn, age, size, TODO density, and multi-language import-graph dead-code analysis—plus a 12-week Séance heat timeline and AI Exorcise spec export.",
    category: "Personal Products",
    access: "Public Live",
    organization: "Kiroween Hackathon · Personal",
    period: "November 2026",
    liveUrl: "https://codebase-crypt.vercel.app",
    repoUrl: "https://github.com/Thedineshk24/Codebase-Crypt",
    articleUrl:
      "https://medium.com/@thedineshk24/codebase-crypt-my-kiroween-build-and-why-i-finished-it-in-cursor-ebe75becbeef",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "@xyflow/react",
      "Vercel AI SDK",
      "shadcn/ui",
      "Zod",
      "JSZip",
      "Vitest",
    ],
    outcomes: [
      "Engineered deterministic 0–100 Haunting Score and multi-language import-graph detectors (TS/JS, Go, Rust, Python, PHP, Ruby, C/C++) to flag Cursed Relics, Ghosts, and Tombstones.",
      "Built an interactive Séance commit-heat timeline and AI Exorcise bundle exporter (requirements.md, design.md, tasks.md) with Gemini + offline fallback.",
      "Documented the Kiro-to-Cursor harness workflow and context lessons on Medium alongside the live Vercel deployment and open-source repo.",
    ],
    schematic: {
      summary: "GitHub Tree Summon → Haunting Score & Import Graph → Crypt Map & Exorcise Spec",
      nodes: [
        {
          id: "summon",
          label: "Repo Summon Engine",
          layer: "Client & UI",
          detail: "Loads public GitHub file trees and commit heat or instant offline story fixtures.",
        },
        {
          id: "scoring",
          label: "Haunting Score & Detectors",
          layer: "Compute & AI",
          detail: "Combines churn, file age, byte size, TODOs, and import graphs to avoid Ghost false positives.",
        },
        {
          id: "crypt",
          label: "@xyflow/react Crypt & Séance",
          layer: "Client & UI",
          detail: "Visualizes folders as chambers, files as lit relics, and scrubs a 12-week commit arc.",
        },
        {
          id: "exorcise",
          label: "Exorcise Spec Generator",
          layer: "Edge & Infra",
          detail: "Streams cleanup specs via Vercel AI SDK / Gemini or deterministic templates as zip bundles.",
        },
      ],
      edges: [
        { from: "summon", to: "scoring", signalLabel: "AST & Commit Heat" },
        { from: "scoring", to: "crypt", signalLabel: "Haunting Grades" },
        { from: "crypt", to: "exorcise", signalLabel: "Hotspot Spec Bundle" },
      ],
    },
  },
  {
    slug: "validateitnow",
    title: "Validateitnow",
    tagline:
      "Turn a one-line startup idea into an AI-scored viability report and shareable waitlist page in minutes.",
    summary:
      "Built Validateitnow so founders validate demand before spending months building something nobody wants. Accepts a one-line pitch across SaaS, apps, newsletters, marketplaces, or side projects and outputs an AI-scored viability breakdown alongside a live landing page ready to collect waitlist signups.",
    category: "Personal Products",
    access: "Public Live",
    organization: "Personal Product · Validateitnow",
    period: "May 2026 – June 2026",
    liveUrl: "https://validateitnow.xyz",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "AI Scoring Engine",
    ],
    outcomes: [
      "Compresses early idea validation from weeks of setup to minutes with structured viability scoring.",
      "Generates a shareable landing page with built-in waitlist capture from a single prompt.",
    ],
    schematic: {
      summary: "One-Line Idea → Viability Scoring Engine → Live Waitlist Page",
      nodes: [
        {
          id: "prompt",
          label: "One-Line Idea Input",
          layer: "Client & UI",
          detail: "Captures product category, target audience, and value hypothesis.",
        },
        {
          id: "scoring",
          label: "AI Viability Evaluator",
          layer: "Compute & AI",
          detail: "Scores positioning, market risk, and differentiation signals.",
        },
        {
          id: "generator",
          label: "Landing Page Builder",
          layer: "Compute & AI",
          detail: "Assembles structured copy and waitlist capture blocks.",
        },
        {
          id: "waitlist",
          label: "Shareable Live Page",
          layer: "Edge & Infra",
          detail: "Published waitlist URL collecting real demand signals.",
        },
      ],
      edges: [
        { from: "prompt", to: "scoring", signalLabel: "Structured Pitch" },
        { from: "scoring", to: "generator", signalLabel: "Viability Report" },
        { from: "generator", to: "waitlist", signalLabel: "Live Waitlist" },
      ],
    },
  },
  {
    slug: "getkavoo",
    title: "Getkavoo",
    tagline:
      "AI-native media and scraping platform combining Next.js + Vercel AI SDK with NestJS, BullMQ, and Lambda pipelines.",
    summary:
      "Founded and engineered Getkavoo end-to-end with an agent-driven workflow. Paired a Next.js, TypeScript, shadcn/ui, and Vercel AI SDK frontend with a distributed NestJS, PostgreSQL (Supabase), Redis, BullMQ, Playwright scraping, AWS Lambda, and Remotion Lambda backend hosted on Railway.",
    category: "Personal Products",
    access: "Architecture Case Study",
    organization: "Personal Product · Getkavoo",
    period: "June 2026 – July 2026",
    stack: [
      "Next.js",
      "TypeScript",
      "Vercel AI SDK",
      "shadcn/ui",
      "NestJS",
      "PostgreSQL (Supabase)",
      "Redis & BullMQ",
      "AWS & Remotion Lambda",
      "Playwright",
      "Railway",
    ],
    outcomes: [
      "Orchestrated asynchronous web scraping (Playwright) and serverless video rendering (Remotion Lambda) via Redis + BullMQ.",
      "Delivered streaming AI-assisted workflows using Vercel AI SDK and a custom shadcn/ui component layer.",
    ],
    schematic: {
      summary: "Next.js + AI SDK → NestJS + BullMQ Queue → Playwright & Remotion Lambda",
      nodes: [
        {
          id: "client",
          label: "Next.js + Vercel AI SDK",
          layer: "Client & UI",
          detail: "Custom component library with streaming AI product interfaces.",
        },
        {
          id: "api",
          label: "NestJS + Redis / BullMQ",
          layer: "Compute & AI",
          detail: "Job orchestration and state persisted in Supabase PostgreSQL.",
        },
        {
          id: "scraper",
          label: "Playwright Workers",
          layer: "Compute & AI",
          detail: "Headless extraction pipelines deployed on Railway.",
        },
        {
          id: "lambda",
          label: "AWS + Remotion Lambda",
          layer: "Edge & Infra",
          detail: "Distributed serverless rendering and media output.",
        },
      ],
      edges: [
        { from: "client", to: "api", signalLabel: "AI Job Request" },
        { from: "api", to: "scraper", signalLabel: "Queue Dispatch" },
        { from: "scraper", to: "lambda", signalLabel: "Render Payload" },
      ],
    },
  },
  {
    slug: "relentless",
    title: "Relentless",
    tagline:
      "Personal strength-training and health consistency tracker built end-to-end in React Native Web using Cursor.",
    summary:
      "Building Relentless around my own commitment to physical health and consistent strength training. Engineered full-stack with React Native Web and Cursor AI workflows to log progressive overload, track training habits, and keep workouts fast on mobile and desktop web.",
    category: "Personal Products",
    access: "Architecture Case Study",
    organization: "Personal Product · Active Build",
    period: "In Progress",
    stack: [
      "React Native Web",
      "TypeScript",
      "Cursor AI",
      "Strength Tracking",
      "Cross-Platform UI",
    ],
    outcomes: [
      "Translates personal health and strength-training discipline into a unified mobile + web workout log.",
      "Built 100% through AI-assisted engineering with fast gesture-friendly logging flows.",
    ],
    schematic: {
      summary: "Workout Input → Progressive Overload Log → Health & Consistency Trends",
      nodes: [
        {
          id: "session",
          label: "React Native Web UI",
          layer: "Client & UI",
          detail: "Shared mobile and web screens built for fast between-set logging.",
        },
        {
          id: "overload",
          label: "Strength & Progress Engine",
          layer: "Compute & AI",
          detail: "Tracks lifts, volume trends, and habit consistency streaks.",
        },
        {
          id: "storage",
          label: "Sync & Persistence",
          layer: "Edge & Infra",
          detail: "Keeps personal training history structured and accessible across devices.",
        },
      ],
      edges: [
        { from: "session", to: "overload", signalLabel: "Set & Rep Data" },
        { from: "overload", to: "storage", signalLabel: "Trend History" },
      ],
    },
  },
];
