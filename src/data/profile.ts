import type { HeroSchematicNodeSpec, PortfolioOwner } from "@/types/portfolio";

export const portfolioOwner: PortfolioOwner = {
  name: "Dinesh Katariya",
  headline: "Frontend Team Lead @Docthub | AI-native developer",
  location: "Ahmedabad, Gujarat, India",
  email: "thedineshk24@gmail.com",
  experienceYears: "5+ years",
  teamSizeLabel: "5-member frontend team",
  summary:
    "Frontend Engineer & AI Application Developer with 5+ years of experience building high-performance web applications, in-house component libraries, scalable frontends, and AI-driven digital products. I lead and mentor a 5-member frontend team at Docthub—encouraging product-level ownership and early AI adoption since 2023—while shipping personal products like Validateitnow, Getkavoo, and Relentless.",
  about: {
    ideOriginTitle: "Why D3 Code?",
    ideOriginBody:
      "D3 Code is my personal portfolio workspace nickname—a playful nod to Theo's T3 Code paired with a custom VS Code / Cursor-inspired IDE layout.",
    currentBuildTitle: "Now Building: Relentless",
    currentBuildBadge: "React Native Web · In Progress",
    currentBuildBody:
      "Focusing on my own health and strength-training consistency, so I am building Relentless from scratch using Cursor to log workouts and track measurable progress.",
    curiositiesTitle: "What I Enjoy Beyond Tickets",
    curiosities: [
      "Experimenting with new AI tooling, computer science breakthroughs, and pushing web performance & Core Web Vitals",
      "Watching anime and listening to deep AI, engineering, and science podcasts",
      "Reading and reflecting on consciousness, the purpose of human life, and what happens once we reach RSI or ASI",
    ],
  },
  heroMetrics: [
    { value: "5+ yrs", label: "Frontend & AI" },
    { value: "5 Devs", label: "Team Lead" },
    { value: "95%", label: "Radix → Base UI" },
    { value: "-30%", label: "Bundle Size" },
  ],
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dinesh-katariya/",
      handle: "in/dinesh-katariya",
    },
    {
      label: "GitHub",
      href: "https://github.com/Thedineshk24",
      handle: "@Thedineshk24",
    },
    {
      label: "X",
      href: "https://x.com/thedineshk24",
      handle: "@thedineshk24",
    },
    {
      label: "Email",
      href: "mailto:thedineshk24@gmail.com",
      handle: "thedineshk24@gmail.com",
    },
  ],
  topSkills: [
    "Design Systems",
    "Next.js & React",
    "TypeScript",
    "Base UI & shadcn/ui",
    "Vitest & Cypress",
    "ESLint & Biome",
    "Tailwind CSS",
    "AI Workflows & Vercel AI SDK",
  ],
  languages: [
    { name: "English", proficiency: "Full Professional" },
    { name: "Hindi", proficiency: "Native or Bilingual" },
    { name: "Gujarati", proficiency: "Native or Bilingual" },
  ],
  certifications: [
    "Triplebyte Certified",
    "Start Writing Prompts like a Pro",
    "React Hooks",
    "Introduction To Project Management",
  ],
  education: [
    {
      institution: "Ganpat University",
      degree: "Master of Computer Applications, Computer Software Engineering",
      period: "2018 – 2020",
    },
    {
      institution: "Hemchandracharya North Gujarat University",
      degree: "BCA - Bachelor of Computer Application, Information Technology",
      period: "2015 – 2018",
    },
    {
      institution: "HNGU Study Point",
      degree: "Bachelor's Degree",
    },
  ],
};

export const heroSchematicNodes: readonly HeroSchematicNodeSpec[] = [
  {
    id: "core",
    shortLabel: "Dinesh Katariya",
    title: "Dinesh Katariya · Frontend Engineer & AI Developer",
    layer: "Core Profile",
    metric: "5+ yrs · Ahmedabad, India",
    detail:
      "Connecting UI craft, scalable frontend architecture, and AI-native workflows across Docthub's 7-engineer team and independent founder products.",
    anchorHref: "#experience",
    anchorLabel: "View career progression",
    nx: 0.5,
    ny: 0.5,
  },
  {
    id: "design-systems",
    shortLabel: "Design Systems",
    title: "Design Systems · Base UI & shadcn/ui",
    layer: "Core Skill",
    metric: "95% AI-migrated · 30% lighter bundle",
    detail:
      "Replaced stalled Radix primitives with Base UI (built by the MUI team & backed by shadcn/ui), cutting bundle size by 30% and fixing SEO Core Web Vitals across Docthub.",
    anchorHref: "#projects",
    anchorLabel: "Inspect Design System project",
    nx: 0.22,
    ny: 0.2,
  },
  {
    id: "nextjs",
    shortLabel: "Next.js & Perf",
    title: "Next.js, Enterprise Apps & Core Web Vitals",
    layer: "Core Skill",
    metric: "SEO CWV turnaround · ISR · Vite SSR",
    detail:
      "Rebuilt Jobs, Courses, Events & News to fix SEO Core Web Vitals, cut SSR→ISR latency from 2–3s to near-instant, and shipped Enterprise Candidate Search with SWR optimistic UI.",
    anchorHref: "#projects",
    anchorLabel: "See platform projects",
    nx: 0.78,
    ny: 0.2,
  },
  {
    id: "ai-native",
    shortLabel: "AI-Native Dev",
    title: "AI Tooling (2023+), Cursor & Claude Code",
    layer: "Core Skill",
    metric: "Codebase Crypt · Validateitnow · Relentless",
    detail:
      "Championed AI tooling in my team back in 2023 and ship full products using Cursor, Claude Code, and Vercel AI SDK—including Codebase Crypt, Validateitnow, and Relentless.",
    anchorHref: "#workflow",
    anchorLabel: "Explore AI workflow",
    nx: 0.22,
    ny: 0.8,
  },
  {
    id: "leadership",
    shortLabel: "Team & Culture",
    title: "5-Engineer Leadership · Product Mindset",
    layer: "Core Skill",
    metric: "Groomed Lead · Template CLI · QA Gates",
    detail:
      "Empower a 5-engineer team to think at product level, mentored a teammate to lead-level readiness, and enforce Biome, Husky, Vitest, and Playwright gates.",
    anchorHref: "#experience",
    anchorLabel: "See leadership impact",
    nx: 0.78,
    ny: 0.8,
  },
];

export const heroSchematicEdges: readonly [
  HeroSchematicNodeSpec["id"],
  HeroSchematicNodeSpec["id"],
][] = [
  ["core", "design-systems"],
  ["core", "nextjs"],
  ["core", "ai-native"],
  ["core", "leadership"],
  ["design-systems", "nextjs"],
  ["ai-native", "leadership"],
];
