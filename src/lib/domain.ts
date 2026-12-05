import { z } from "zod";
import type {
  ExperienceEntry,
  ExperienceTrack,
  FeaturedProject,
  InquiryFieldErrors,
  InquiryInput,
  InquiryValidationResult,
  ProjectFilterCategory,
} from "@/types/portfolio";

export const INQUIRY_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  companyMax: 120,
  messageMin: 10,
  messageMax: 2000,
} as const;

const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(
      INQUIRY_LIMITS.nameMin,
      `Name must be at least ${INQUIRY_LIMITS.nameMin} characters.`,
    )
    .max(
      INQUIRY_LIMITS.nameMax,
      `Name must be at most ${INQUIRY_LIMITS.nameMax} characters.`,
    ),
  email: z
    .string()
    .trim()
    .max(
      INQUIRY_LIMITS.emailMax,
      `Email must be at most ${INQUIRY_LIMITS.emailMax} characters.`,
    )
    .pipe(z.email("Please enter a valid email address.")),
  company: z
    .string()
    .trim()
    .max(
      INQUIRY_LIMITS.companyMax,
      `Company must be at most ${INQUIRY_LIMITS.companyMax} characters.`,
    )
    .optional(),
  message: z
    .string()
    .trim()
    .min(
      INQUIRY_LIMITS.messageMin,
      `Message must be at least ${INQUIRY_LIMITS.messageMin} characters.`,
    )
    .max(
      INQUIRY_LIMITS.messageMax,
      `Message must be at most ${INQUIRY_LIMITS.messageMax} characters.`,
    ),
});

/**
 * Normalizes arbitrary text into a clean lowercase ASCII URL slug.
 */
export function toSlug(input: string, fallback = "item"): string {
  const normalized = input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (normalized.length > 0) {
    return normalized;
  }

  const safeFallback = fallback
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return safeFallback.length > 0 ? safeFallback : "item";
}

/**
 * Filters Featured Projects by category and case-insensitive search tokens.
 */
export function filterProjects(
  projects: readonly FeaturedProject[],
  category: ProjectFilterCategory,
  query: string,
): readonly FeaturedProject[] {
  const normalizedQuery = query.trim().toLowerCase();
  const tokens = normalizedQuery.length > 0 ? normalizedQuery.split(/\s+/) : [];

  return projects.filter((project) => {
    if (category !== "All" && project.category !== category) {
      return false;
    }

    if (tokens.length === 0) {
      return true;
    }

    const haystack = [
      project.title,
      project.tagline,
      project.summary,
      project.organization,
      project.category,
      project.access,
      ...project.stack,
      ...project.outcomes,
    ]
      .join(" ")
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
}

/**
 * Formats a role or project date span with a consistent en-dash separator.
 */
export function formatDateRange(start: string, end = "Present"): string {
  const cleanStart = start.trim();
  const cleanEnd = end.trim() || "Present";
  return `${cleanStart} – ${cleanEnd}`;
}

/**
 * Returns Experience entries matching a given Experience Track in display order.
 */
export function getExperienceByTrack(
  entries: readonly ExperienceEntry[],
  track: ExperienceTrack,
): readonly ExperienceEntry[] {
  return entries.filter((entry) => entry.track === track);
}

/**
 * Validates and trims an Inquiry payload shared across client UI and API route.
 */
export function validateInquiry(input: InquiryInput): InquiryValidationResult {
  const parsed = inquirySchema.safeParse({
    name: input.name ?? "",
    email: input.email ?? "",
    company:
      typeof input.company === "string" && input.company.trim().length > 0
        ? input.company
        : undefined,
    message: input.message ?? "",
  });

  if (parsed.success) {
    return {
      ok: true,
      data: parsed.data,
    };
  }

  const fieldErrors = z.flattenError(parsed.error).fieldErrors;
  const errors: InquiryFieldErrors = {
    name: fieldErrors.name?.[0],
    email: fieldErrors.email?.[0],
    company: fieldErrors.company?.[0],
    message: fieldErrors.message?.[0],
  };

  return {
    ok: false,
    errors,
  };
}
