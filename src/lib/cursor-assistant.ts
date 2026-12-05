import {
  experienceEntries,
  featuredProjects,
  portfolioOwner,
  workflowStages,
} from "@/data";

export interface AssistantCitation {
  readonly label: string;
  readonly href: string;
  readonly projectSlug?: string;
}

export interface AssistantReply {
  readonly answer: string;
  readonly toolTrace: readonly string[];
  readonly citations: readonly AssistantCitation[];
}

export const SUGGESTED_PROMPTS: readonly string[] = [
  "Why migrate Radix to Base UI & how did CWV improve?",
  "Tell me about your 5+ years & team leadership",
  "What is Validateitnow & Relentless?",
  "Why D3 Code & what do you enjoy outside tickets?",
];

/**
 * Answers Visitor questions strictly from verified portfolio data modules.
 */
export function answerVisitorQuestion(rawQuery: string): AssistantReply {
  const q = rawQuery.trim().toLowerCase();

  if (q.length === 0) {
    return {
      answer: `Ask me about ${portfolioOwner.name}'s 5+ years leading a ${portfolioOwner.teamSizeLabel} at Docthub, why he moved from Radix to Base UI, Enterprise Candidate Search & Core Web Vitals wins, Validateitnow, Getkavoo, Relentless, or D3 Code.`,
      toolTrace: ["Read(src/data/profile.ts)", "Read(GLOSSARY.md)"],
      citations: [
        { label: "Overview (dinesh.tsx)", href: "#top" },
        { label: "Projects (projects.ts)", href: "#projects" },
      ],
    };
  }

  if (
    q.includes("radix") ||
    q.includes("base ui") ||
    q.includes("design system") ||
    q.includes("cwv") ||
    q.includes("core web") ||
    q.includes("seo")
  ) {
    const ds = featuredProjects.find((p) =>
      p.slug.includes("design-system"),
    );
    return {
      answer:
        "Radix UI maintenance had stalled while the MUI team's Base UI went live with official shadcn/ui support. Dinesh led Docthub's Radix → Base UI migration (95% automated with AI agents, 30% smaller bundle, Vitest coverage) and used the new library + Cursor/Claude Code to rebuild Jobs, Courses, Events & News—fixing longstanding Core Web Vitals issues for the SEO team.",
      toolTrace: [
        "Grep('Base UI', src/data/projects.ts)",
        "Read(src/data/experience.ts)",
      ],
      citations: [
        {
          label: `Projects (${ds?.title ?? "Design System"})`,
          href: "#projects",
          projectSlug: ds?.slug,
        },
        { label: "Career (experience.json)", href: "#experience" },
      ],
    };
  }

  if (
    q.includes("candidate") ||
    q.includes("enterprise") ||
    q.includes("healthcare") ||
    q.includes("swr")
  ) {
    const proj = featuredProjects.find((p) => p.slug.includes("candidate-search"));
    return {
      answer:
        "Inside Docthub Web Enterprise (a healthcare-fraternity hiring platform), Dinesh co-architected the Candidate Search experience with SWR optimistic UI for fast filtering and instant recruiter feedback alongside Core Web Vitals web rebuilds.",
      toolTrace: [
        "Read(src/data/projects.ts#candidate-search)",
        "Read(src/data/experience.ts)",
      ],
      citations: [
        {
          label: `Projects (${proj?.title ?? "Candidate Search"})`,
          href: "#projects",
          projectSlug: proj?.slug,
        },
      ],
    };
  }

  if (q.includes("relentless") || q.includes("fitness") || q.includes("strength") || q.includes("react native")) {
    const proj = featuredProjects.find((p) => p.slug === "relentless");
    return {
      answer:
        "Relentless is Dinesh's active React Native Web build created end-to-end with Cursor to support his personal focus on health and consistent strength training across mobile and desktop web.",
      toolTrace: [
        "Read(src/data/projects.ts#relentless)",
        "Read(src/data/profile.ts#about)",
      ],
      citations: [
        {
          label: `Projects (${proj?.title ?? "Relentless"})`,
          href: "#projects",
          projectSlug: proj?.slug,
        },
        { label: "Beyond Code (about.md)", href: "#about" },
      ],
    };
  }

  if (
    q.includes("crypt") ||
    q.includes("kiroween") ||
    q.includes("hackathon") ||
    q.includes("exorcise") ||
    q.includes("haunting")
  ) {
    const proj = featuredProjects.find((p) => p.slug === "codebase-crypt");
    return {
      answer:
        "Codebase Crypt (https://codebase-crypt.vercel.app) is Dinesh's November 2026 Kiroween hackathon build—an interactive @xyflow/react + Next.js visualizer that turns any public GitHub repo into a haunted crypt scoring churn, age, size, and dead code (Cursed Relics, Ghosts, Tombstones), with a 12-week Séance scrub and Exorcise spec export. Built with Kiro specs and finished inside Cursor (documented on Medium).",
      toolTrace: [
        "Read(src/data/projects.ts#codebase-crypt)",
        "CheckURL(https://codebase-crypt.vercel.app)",
      ],
      citations: [
        {
          label: `Projects (${proj?.title ?? "Codebase Crypt"})`,
          href: "#projects",
          projectSlug: proj?.slug,
        },
      ],
    };
  }

  if (q.includes("validateitnow") || q.includes("waitlist")) {
    const proj = featuredProjects.find((p) => p.slug === "validateitnow");
    return {
      answer:
        "Validateitnow (https://validateitnow.xyz) is a personal product Dinesh built in May–June 2026. It takes a one-line startup idea and outputs an AI-scored viability report plus a shareable waitlist landing page in minutes so founders validate before building.",
      toolTrace: [
        "Read(src/data/projects.ts#validateitnow)",
        "CheckURL(https://validateitnow.xyz)",
      ],
      citations: [
        {
          label: `Projects (${proj?.title ?? "Validateitnow"})`,
          href: "#projects",
          projectSlug: proj?.slug,
        },
      ],
    };
  }

  if (q.includes("getkavoo") || q.includes("remotion") || q.includes("nestjs")) {
    const proj = featuredProjects.find((p) => p.slug === "getkavoo");
    return {
      answer:
        "Getkavoo (June–July 2026) is a personal product pairing Next.js, TypeScript, shadcn/ui, and Vercel AI SDK on the frontend with NestJS, Supabase PostgreSQL, Redis, BullMQ, Playwright scraping, AWS Lambda, and Remotion Lambda deployed on Railway.",
      toolTrace: [
        "Read(src/data/projects.ts#getkavoo)",
        "Inspect(architecture-schematic)",
      ],
      citations: [
        {
          label: `Projects (${proj?.title ?? "Getkavoo"})`,
          href: "#projects",
          projectSlug: proj?.slug,
        },
      ],
    };
  }

  if (q.includes("builder") || q.includes("worker") || q.includes("indexeddb")) {
    const proj = featuredProjects.find((p) =>
      p.slug.includes("website-builder"),
    );
    return {
      answer:
        "Dinesh led R&D on an internal no-code/low-code website builder proof-of-concept (PoC—not production-grade software) at Docthub, built mostly with Claude Opus using shadcn + Base UI drag-and-drop blocks, IndexedDB persistence, Web Workers, Cloudflare Wrangler, and Vite React SSR.",
      toolTrace: [
        "Read(src/data/projects.ts#no-code-website-builder)",
        "Inspect(workers-and-indexeddb)",
      ],
      citations: [
        {
          label: `Projects (${proj?.title ?? "Website Builder"})`,
          href: "#projects",
          projectSlug: proj?.slug,
        },
      ],
    };
  }

  if (
    q.includes("d3") ||
    q.includes("anime") ||
    q.includes("podcast") ||
    q.includes("rsi") ||
    q.includes("asi") ||
    q.includes("consciousness") ||
    q.includes("like") ||
    q.includes("hobby")
  ) {
    return {
      answer:
        "D3 Code is a playful nickname inspired by Theo's T3 Code for this custom IDE portfolio. Outside day-to-day delivery, Dinesh enjoys experimenting with AI tooling and computer science ideas, building Relentless (React Native Web), watching anime, listening to podcasts, and thinking about human purpose, consciousness, and RSI/ASI.",
      toolTrace: ["Read(src/data/profile.ts#about)", "Read(portfolio/about.md)"],
      citations: [{ label: "Beyond Code (about.md)", href: "#about" }],
    };
  }

  if (
    q.includes("workflow") ||
    q.includes("cursor") ||
    q.includes("claude") ||
    q.includes("opencode") ||
    q.includes("ai")
  ) {
    return {
      answer: `Dinesh encouraged his team to adopt AI workflows back in 2023 and encourages product-level thinking. His 3-stage engineering loop pairs ${workflowStages.map((s) => s.title).join(", ")} using Vitest, fast-check property tests, and Playwright E2E gates.`,
      toolTrace: [
        "Read(src/data/workflow.ts)",
        "Read(GLOSSARY.md)",
      ],
      citations: [
        { label: "Workflow (workflow.md)", href: "#workflow" },
        { label: "Projects (projects.ts)", href: "#projects" },
      ],
    };
  }

  if (
    q.includes("experience") ||
    q.includes("docthub") ||
    q.includes("team") ||
    q.includes("years") ||
    q.includes("5+") ||
    q.includes("break") ||
    q.includes("oneauth")
  ) {
    const docthub = experienceEntries.find((e) => e.id === "docthub");
    return {
      answer: `Dinesh has ${portfolioOwner.experienceYears} of experience, including ${docthub?.totalSpan ?? "4 years 3 months"} at Docthub progressing to Frontend & Development Team Lead of a ${portfolioOwner.teamSizeLabel} (mentoring a teammate to team-lead readiness). During a Sep 2021–Sep 2022 health break, he built OneAuth (Solana FE + light BE) and freelance projects before rejoining Docthub.`,
      toolTrace: [
        "Read(src/data/experience.ts)",
        "Read(src/data/profile.ts)",
      ],
      citations: [{ label: "Career (experience.json)", href: "#experience" }],
    };
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("hire") ||
    q.includes("freelance")
  ) {
    return {
      answer: `You can reach ${portfolioOwner.name} directly at ${portfolioOwner.email}, via LinkedIn (in/dinesh-katariya), GitHub (@Thedineshk24), or X (@thedineshk24), or submit a structured Inquiry in contact.ts below.`,
      toolTrace: ["Read(src/app/api/contact/route.ts)", "Read(src/data/profile.ts)"],
      citations: [{ label: "Contact (contact.ts)", href: "#contact" }],
    };
  }

  return {
    answer: `${portfolioOwner.name} is a ${portfolioOwner.headline} based in ${portfolioOwner.location} (${portfolioOwner.experienceYears}, leading a ${portfolioOwner.teamSizeLabel}). Explore his 8 shipped/active projects—from Docthub's Base UI migration & Core Web Vitals rebuilds to Codebase Crypt, Validateitnow, Getkavoo, and Relentless—or read Beyond Code.`,
    toolTrace: ["Read(src/data/profile.ts)", "List(src/data/projects.ts)"],
    citations: [
      { label: "Projects (projects.ts)", href: "#projects" },
      { label: "Career (experience.json)", href: "#experience" },
      { label: "Beyond Code (about.md)", href: "#about" },
    ],
  };
}
