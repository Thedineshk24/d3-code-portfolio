import type { ExperienceEntry } from "@/types/portfolio";

export const experienceEntries: readonly ExperienceEntry[] = [
  {
    id: "docthub",
    organization: "Docthub",
    track: "Engineering Leadership",
    location: "Ahmedabad, Gujarat, India",
    totalSpan: "4 years 3 months",
    summaryNote:
      "Sep 2021 – Sep 2022 break: Focused on health recovery while contributing to OneAuth (Solana frontend + light backend) and independent freelance projects before rejoining Docthub.",
    roles: [
      {
        id: "docthub-lead",
        title: "Frontend Team Lead & Development Team Lead",
        start: "January 2025",
        end: "Present",
        durationLabel: "1 year 11 months",
        highlights: [
          "Lead and mentor a 5-member frontend team across job, course, event, branding, account, and content verticals—encouraging product-level ownership and mentoring a teammate to become team-lead ready.",
          "Drove AI-assisted engineering adoption across the team back in 2023 (well before mainstream waves) and standardized Cursor / Claude Code context workflows.",
          "Migrated the shared Design System from stalled Radix primitives to MUI team's Base UI + shadcn/ui (95% AI-automated) with Vitest coverage and -30% bundle weight.",
          "Rebuilt Jobs, Courses, Events, and News web apps from scratch, turning Core Web Vitals from a long-standing SEO pain point into clean CWV compliance.",
          "Co-architected the healthcare-fraternity Candidate Search workflow inside Docthub Enterprise (SWR optimistic UI) plus an internal Next.js Template CLI (hours → minutes) and a Claude Opus-built No-Code Website Builder R&D PoC.",
        ],
      },
      {
        id: "docthub-senior",
        title: "Senior Frontend Developer",
        start: "September 2024",
        end: "January 2025",
        durationLabel: "5 months",
        highlights: [
          "Migrated all user-facing applications to Next.js 14 and converted SSR routes to ISR, cutting navigation latency from 2–3s to near-instant.",
          "Led a team of 5 engineers to modernize the component library and reduce bundle size by 30%, migrating distribution from .tgz files to private npm publishing.",
          "Integrated Razorpay and Cashfree payment gateways for paid events and enterprise dashboard subscriptions.",
        ],
      },
      {
        id: "docthub-fe",
        title: "Frontend Developer",
        start: "September 2022",
        end: "September 2024",
        durationLabel: "2 years 1 month",
        highlights: [
          "Optimized SEO serverless function time complexity from O(n²) to O(n) to resolve critical production bottlenecks.",
          "Implemented PWA support across user-facing web apps and migrated package tooling from npm to pnpm.",
          "Integrated Husky pre-commit hooks and built reusable hooks and components for enterprise payment flows.",
        ],
      },
      {
        id: "docthub-junior",
        title: "Junior Frontend Software Developer",
        start: "March 2021",
        end: "September 2021",
        durationLabel: "7 months",
        highlights: [
          "Delivered API integrations, bug fixes, and new product features using React.js, Next.js, TypeScript, Redux, and Redux-Saga.",
          "Made the jobs web application responsive across devices using CSS, Bootstrap, and Material UI.",
        ],
      },
    ],
  },
  {
    id: "getkavoo",
    organization: "Getkavoo",
    track: "Founder & Independent",
    location: "Ahmedabad, Gujarat, India",
    roles: [
      {
        id: "getkavoo-founder",
        title: "Founder",
        start: "June 2026",
        end: "July 2026",
        durationLabel: "2 months",
        highlights: [
          "Built frontend with Next.js, TypeScript, shadcn/ui, a custom component library, and Vercel AI SDK.",
          "Engineered backend services with NestJS, PostgreSQL (Supabase), Redis, BullMQ, AWS Lambda, Remotion Lambda, and Playwright deployed on Railway.",
        ],
      },
    ],
  },
  {
    id: "validateitnow",
    organization: "Validateitnow",
    track: "Founder & Independent",
    location: "Ahmedabad, Gujarat, India",
    url: "https://validateitnow.xyz",
    roles: [
      {
        id: "validateitnow-founder",
        title: "Founder",
        start: "May 2026",
        end: "June 2026",
        durationLabel: "2 months",
        highlights: [
          "Built a product that converts a one-line startup idea into an AI-scored viability report and a shareable waitlist landing page within minutes.",
          "Focused on helping founders validate market demand before committing months to engineering.",
        ],
      },
    ],
  },
  {
    id: "oneauth",
    organization: "OneAuth",
    track: "Founder & Independent",
    location: "Remote",
    roles: [
      {
        id: "oneauth-fe",
        title: "Frontend Developer & Freelance Web3 Developer",
        start: "February 2022",
        end: "Present",
        highlights: [
          "Delivered Solana Web3 frontend architecture and light backend support during the 2021–2022 period and beyond.",
          "Migrated React.js / JavaScript codebase to TypeScript with React.lazy code splitting, linting, and Husky pre/post-commit hooks.",
          "Built landing pages and Web3 integrations with React, TypeScript, Material UI, SCSS, and Solana Web3.js.",
        ],
      },
    ],
  },
  {
    id: "freelance",
    organization: "Independent Freelance",
    track: "Founder & Independent",
    location: "Gujarat, India (Remote)",
    roles: [
      {
        id: "freelance-fe",
        title: "Frontend Developer",
        start: "April 2022",
        end: "Present",
        highlights: [
          "Delivered end-to-end React and Next.js production applications focused on technical SEO, runtime performance, and Lighthouse scores.",
          "Built client web apps and small-business landing pages using React, JavaScript/TypeScript, and Material UI.",
        ],
      },
    ],
  },
];
