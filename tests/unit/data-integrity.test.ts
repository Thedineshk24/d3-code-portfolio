import { describe, expect, it } from "vitest";
import {
  experienceEntries,
  featuredProjects,
  portfolioOwner,
  workflowStages,
} from "@/data";
import { toSlug } from "@/lib/domain";

describe("verified portfolio data integrity", () => {
  it("contains 8 featured projects with unique valid slugs and zero placeholder URLs", () => {
    expect(featuredProjects).toHaveLength(8);
    const slugs = new Set(featuredProjects.map((p) => p.slug));
    expect(slugs.size).toBe(8);

    for (const project of featuredProjects) {
      expect(toSlug(project.slug)).toBe(project.slug);
      expect(project.outcomes.length).toBeGreaterThan(0);
      expect(project.schematic.nodes.length).toBeGreaterThan(0);
      for (const optionalUrl of [
        project.liveUrl,
        project.repoUrl,
        project.articleUrl,
      ]) {
        if (optionalUrl) {
          expect(optionalUrl).toMatch(/^https:\/\//);
          expect(optionalUrl).not.toContain("[");
        }
      }
    }
  });

  it("reflects 5-member team size and verified personal Beyond Code context", () => {
    expect(portfolioOwner.teamSizeLabel).toBe("5-member frontend team");
    expect(portfolioOwner.about.currentBuildTitle).toContain("Relentless");
    expect(portfolioOwner.about.curiosities.length).toBeGreaterThanOrEqual(3);
  });

  it("contains verified social links without placeholder strings", () => {
    for (const social of portfolioOwner.socials) {
      expect(social.href).not.toContain("[");
      expect(social.href).not.toContain("YOUR_");
    }
    expect(portfolioOwner.email).toBe("thedineshk24@gmail.com");
  });

  it("consolidates Docthub roles into one Engineering Leadership entry", () => {
    const leadership = experienceEntries.filter(
      (entry) => entry.track === "Engineering Leadership",
    );
    expect(leadership).toHaveLength(1);
    expect(leadership[0]?.organization).toBe("Docthub");
    expect(leadership[0]?.roles).toHaveLength(4);
  });

  it("defines 3 AI-Native Engineering Workflow stages", () => {
    expect(workflowStages).toHaveLength(3);
  });
});
