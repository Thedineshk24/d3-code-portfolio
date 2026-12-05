export interface IdeTreeFile {
  readonly id: string;
  readonly label: string;
  readonly name: string;
  readonly path: string;
  readonly badge?: string;
  readonly accent: "cyan" | "magenta" | "gold" | "mint" | "muted";
  readonly sectionHref?: string;
  readonly previewContent?: string;
}

export interface IdeTreeFolder {
  readonly id: string;
  readonly name: string;
  readonly defaultOpen: boolean;
  readonly files: readonly IdeTreeFile[];
}

export const IDE_TREE_FOLDERS: readonly IdeTreeFolder[] = [
  {
    id: "sections-dir",
    name: "portfolio",
    defaultOpen: true,
    files: [
      {
        id: "dinesh-tsx",
        label: "Overview & Skills",
        name: "dinesh.tsx",
        path: "portfolio/dinesh.tsx",
        badge: "Intro",
        accent: "cyan",
        sectionHref: "#top",
      },
      {
        id: "projects-ts",
        label: "Shipped Projects",
        name: "projects.ts",
        path: "portfolio/projects.ts",
        badge: "8",
        accent: "magenta",
        sectionHref: "#projects",
      },
      {
        id: "experience-json",
        label: "Career & Roles",
        name: "experience.json",
        path: "portfolio/experience.json",
        badge: "5+ yrs",
        accent: "gold",
        sectionHref: "#experience",
      },
      {
        id: "workflow-mdc",
        label: "How I Work",
        name: "workflow.md",
        path: "portfolio/workflow.md",
        badge: "3 steps",
        accent: "magenta",
        sectionHref: "#workflow",
      },
      {
        id: "about-md",
        label: "Beyond Code & Story",
        name: "about.md",
        path: "portfolio/about.md",
        badge: "D3",
        accent: "gold",
        sectionHref: "#about",
      },
      {
        id: "contact-ts",
        label: "Contact & Hire",
        name: "contact.ts",
        path: "portfolio/contact.ts",
        badge: "Email",
        accent: "mint",
        sectionHref: "#contact",
      },
    ],
  },
  {
    id: "workspace-dir",
    name: ".d3",
    defaultOpen: true,
    files: [
      {
        id: "stack-json",
        label: "Architecture Spec",
        name: "stack.config.json",
        path: ".d3/stack.config.json",
        badge: "Spec",
        accent: "cyan",
        previewContent: `{
  "ide": "D3 Code",
  "owner": "Dinesh Katariya",
  "role": "Frontend Team Lead @Docthub | AI-native developer",
  "designSystem": {
    "primitives": "@base-ui/react + shadcn/ui",
    "migrationResult": "95% AI-automated Radix -> Base UI (-30% bundle)"
  },
  "verification": ["TypeScript Strict", "Vitest + fast-check", "Playwright E2E"]
}`,
      },
    ],
  },
];

export const IDE_ROOT_FILES: readonly IdeTreeFile[] = [
  {
    id: "glossary-md",
    label: "Plain-English Guide",
    name: "GLOSSARY.md",
    path: "GLOSSARY.md",
    badge: "Doc",
    accent: "muted",
    previewContent: `# Dinesh Katariya Portfolio — Quick Guide

- Portfolio Owner: Dinesh Katariya (5+ yrs, Frontend Team Lead @Docthub, 5-member team)
- Interactive Skill Map: Click any skill node in the hero diagram to inspect proof
- Featured Work (8 Projects): Design System & Base UI Migration (#1), Enterprise Candidate Search & CWV Rebuilds, Template CLI, Website Builder R&D PoC, Codebase Crypt (Kiroween Hackathon), Validateitnow, Getkavoo, Relentless
- Beyond Code: Named "D3 Code" after Theo's T3 Code; building Relentless (strength tracker); fascinated by anime, AI/CS, consciousness & RSI/ASI`,
  },
  {
    id: "package-json",
    label: "Tech Stack",
    name: "package.json",
    path: "package.json",
    badge: "JSON",
    accent: "gold",
    previewContent: `{
  "name": "dinesh-katariya-portfolio",
  "owner": "Dinesh Katariya (thedineshk24@gmail.com)",
  "stack": {
    "framework": "Next.js 16.4.6 (App Router)",
    "language": "TypeScript 6.0.3",
    "ui": "shadcn/ui + @base-ui/react 1.9.0",
    "styling": "Tailwind CSS v4",
    "testing": ["Vitest + fast-check", "Playwright E2E"]
  },
  "scripts": ["dev", "build", "lint", "typecheck", "test", "test:e2e"]
}`,
  },
];
