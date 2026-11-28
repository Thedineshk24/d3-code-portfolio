import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  filterProjects,
  formatDateRange,
  getExperienceByTrack,
  INQUIRY_LIMITS,
  toSlug,
  validateInquiry,
} from "@/lib/domain";
import type {
  ExperienceEntry,
  FeaturedProject,
  ProjectCategory,
  ProjectFilterCategory,
} from "@/types/portfolio";

const sampleProjects: readonly FeaturedProject[] = [
  {
    slug: "website-builder",
    title: "No-Code Website Builder Platform",
    tagline: "Drag-and-drop block builder with Vite SSR",
    summary: "Built with shadcn, Base UI, IndexedDB, and Web Workers.",
    category: "AI & R&D",
    access: "Proprietary Internal",
    organization: "Docthub",
    period: "2025 – Present",
    stack: ["Base UI", "shadcn/ui", "Web Workers", "IndexedDB", "Vite SSR"],
    outcomes: ["Page-wise SEO", "Cloudflare Wrangler backend"],
    schematic: {
      summary: "Builder pipeline",
      nodes: [],
      edges: [],
    },
  },
  {
    slug: "design-system",
    title: "In-House Design System",
    tagline: "Radix to Base UI migration",
    summary: "95% automated via Cursor AI agents with Vitest coverage.",
    category: "Design Systems",
    access: "Proprietary Internal",
    organization: "Docthub",
    period: "2024 – Present",
    stack: ["Base UI", "Tailwind CSS", "Vitest"],
    outcomes: ["30% smaller bundle"],
    schematic: {
      summary: "Component system",
      nodes: [],
      edges: [],
    },
  },
  {
    slug: "validateitnow",
    title: "Validateitnow",
    tagline: "Validate before you build",
    summary: "AI-scored viability report and waitlist landing page.",
    category: "Personal Products",
    access: "Public Live",
    organization: "Validateitnow",
    period: "May 2026 – June 2026",
    liveUrl: "https://validateitnow.xyz",
    stack: ["Next.js", "TypeScript", "AI"],
    outcomes: ["Live waitlist generator"],
    schematic: {
      summary: "Viability flow",
      nodes: [],
      edges: [],
    },
  },
];

const sampleExperience: readonly ExperienceEntry[] = [
  {
    id: "docthub",
    organization: "Docthub",
    track: "Engineering Leadership",
    location: "Ahmedabad, India",
    roles: [],
  },
  {
    id: "validateitnow",
    organization: "Validateitnow",
    track: "Founder & Independent",
    location: "Ahmedabad, India",
    roles: [],
  },
];

describe("toSlug", () => {
  it("produces lowercase ASCII slugs with no leading, trailing, or repeated hyphens", () => {
    fc.assert(
      fc.property(fc.string(), (raw) => {
        const slug = toSlug(raw);
        expect(slug.length).toBeGreaterThan(0);
        expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      }),
    );
  });

  it("is idempotent across arbitrary strings", () => {
    fc.assert(
      fc.property(fc.string(), (raw) => {
        const once = toSlug(raw);
        expect(toSlug(once)).toBe(once);
      }),
    );
  });

  it("formats real project titles predictably", () => {
    expect(toSlug("Radix → Base UI Migration!")).toBe("radix-base-ui-migration");
  });
});

describe("filterProjects", () => {
  const categoryArb = fc.constantFrom<ProjectFilterCategory>(
    "All",
    "Design Systems",
    "AI & R&D",
    "Personal Products",
  );

  it("always returns a subset of the source projects matching the selected category", () => {
    fc.assert(
      fc.property(categoryArb, fc.string(), (category, query) => {
        const result = filterProjects(sampleProjects, category, query);
        expect(result.length).toBeLessThanOrEqual(sampleProjects.length);
        for (const item of result) {
          expect(sampleProjects.some((p) => p.slug === item.slug)).toBe(true);
          if (category !== "All") {
            expect(item.category).toBe(category satisfies ProjectCategory);
          }
        }
      }),
    );
  });

  it("is case-insensitive and whitespace-trimming invariant", () => {
    fc.assert(
      fc.property(
        categoryArb,
        fc.constantFrom("base", "Vite", "validate", "cursor", "xyz", ""),
        (category, token) => {
          const lower = filterProjects(sampleProjects, category, token.toLowerCase());
          const upper = filterProjects(sampleProjects, category, token.toUpperCase());
          const padded = filterProjects(sampleProjects, category, `  ${token}  `);
          expect(upper.map((p) => p.slug)).toEqual(lower.map((p) => p.slug));
          expect(padded.map((p) => p.slug)).toEqual(lower.map((p) => p.slug));
        },
      ),
    );
  });

  it("returns all projects when category is All and query is blank", () => {
    expect(filterProjects(sampleProjects, "All", "   ")).toHaveLength(
      sampleProjects.length,
    );
  });
});

describe("experience timeline helpers", () => {
  it("formats non-empty date ranges and preserves Present", () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 24 }).filter((s) => s.trim().length > 0),
        fc.option(
          fc.string({ minLength: 1, maxLength: 24 }).filter((s) => s.trim().length > 0),
          { nil: undefined },
        ),
        (start, end) => {
          const formatted = formatDateRange(start, end ?? "Present");
          expect(formatted.trim().length).toBeGreaterThan(0);
          expect(formatted).toContain("–");
          if (!end) {
            expect(formatted).toContain("Present");
          }
        },
      ),
    );
  });

  it("partitions experience entries cleanly by track", () => {
    const leadership = getExperienceByTrack(
      sampleExperience,
      "Engineering Leadership",
    );
    const founder = getExperienceByTrack(
      sampleExperience,
      "Founder & Independent",
    );
    expect(leadership.map((e) => e.id)).toEqual(["docthub"]);
    expect(founder.map((e) => e.id)).toEqual(["validateitnow"]);
  });
});

describe("validateInquiry", () => {
  const validNameArb = fc
    .string({ minLength: 2, maxLength: INQUIRY_LIMITS.nameMax })
    .filter((s) => s.trim().length >= 2);

  const validMessageArb = fc
    .string({ minLength: 10, maxLength: INQUIRY_LIMITS.messageMax })
    .filter((s) => s.trim().length >= 10);

  const validEmailArb = fc
    .tuple(
      fc.stringMatching(/^[a-z0-9]{1,12}$/),
      fc.stringMatching(/^[a-z0-9]{1,10}$/),
      fc.constantFrom("com", "xyz", "dev", "io"),
    )
    .map(([user, domain, tld]) => `${user}@${domain}.${tld}`);

  it("accepts and trims valid inquiries within boundary lengths", () => {
    fc.assert(
      fc.property(
        validNameArb,
        validEmailArb,
        validMessageArb,
        (name, email, message) => {
          const result = validateInquiry({
            name: ` ${name} `,
            email: ` ${email} `,
            company: "  Docthub ",
            message: ` ${message} `,
          });
          expect(result.ok).toBe(true);
          if (result.ok) {
            expect(result.data.name).toBe(name.trim());
            expect(result.data.email).toBe(email.trim());
            expect(result.data.company).toBe("Docthub");
            expect(result.data.message).toBe(message.trim());
          }
        },
      ),
    );
  });

  it("rejects strings lacking an @ or domain as invalid emails", () => {
    fc.assert(
      fc.property(
        fc.string().filter((s) => !s.includes("@")),
        (badEmail) => {
          const result = validateInquiry({
            name: "Dinesh",
            email: badEmail,
            message: "Let us collaborate on a design system.",
          });
          expect(result.ok).toBe(false);
          if (!result.ok) {
            expect(result.errors.email).toBeTruthy();
          }
        },
      ),
    );
  });

  it("rejects oversized fields past schema limits", () => {
    const result = validateInquiry({
      name: "A".repeat(INQUIRY_LIMITS.nameMax + 1),
      email: "dinesh@example.com",
      company: "C".repeat(INQUIRY_LIMITS.companyMax + 1),
      message: "M".repeat(INQUIRY_LIMITS.messageMax + 1),
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.name).toBeTruthy();
      expect(result.errors.company).toBeTruthy();
      expect(result.errors.message).toBeTruthy();
    }
  });
});
