import type { WorkflowStage } from "@/types/portfolio";

export const workflowStages: readonly WorkflowStage[] = [
  {
    id: "context-specs",
    step: "01",
    title: "Domain Modeling & Context Engineering",
    summary:
      "Every initiative starts by locking shared glossary terms, architecture boundaries, and vertical tracer-bullet specs so both humans and AI agents operate from one source of truth.",
    practices: [
      "GLOSSARY.md + ADRs",
      "Vertical tracer-bullet tickets",
      "Cursor AI context rules",
    ],
  },
  {
    id: "design-system-primitives",
    step: "02",
    title: "Composable Design Systems & AI Codemods",
    summary:
      "Headless accessibility and crisp motion tokens live inside a shared component platform—proven in production by automating 95% of Docthub's Radix-to-Base UI migration.",
    practices: [
      "Base UI + shadcn/ui primitives",
      "30% bundle reduction discipline",
      "Origin-aware & GPU-only motion",
    ],
  },
  {
    id: "verification-loop",
    step: "03",
    title: "Property Testing & Automated UI QA",
    summary:
      "High agent velocity only ships safely when paired with hard verification gates: property-based invariants, Playwright E2E checks, and worst-case stress sweeps.",
    practices: [
      "Vitest + fast-check invariants",
      "Playwright desktop/mobile E2E",
      "Reduced-motion & overflow audits",
    ],
  },
];
