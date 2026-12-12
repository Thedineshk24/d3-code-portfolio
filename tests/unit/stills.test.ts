import { describe, expect, it } from "vitest";

import { optimismChapters } from "@/data/optimism";
import { stillAspectRatio, stills, type Still } from "@/data/stills";

const printedInThePhoto = [/devfest/i, /ahmedabad/i, /techexpo/i, /gujarat/i, /\b2026\b/, /beacon/i, /google/i, /hikkim/i, /4[,.]?440/];

describe("story stills", () => {
  const records: Still[] = Object.values(stills);

  it("gives every still an alt, a shape, and two crop positions", () => {
    for (const still of records) {
      expect(still.alt.trim().length).toBeGreaterThan(0);
      expect(still.shape === "landscape" || still.shape === "portrait").toBe(true);
      expect(still.focus.wide.trim().length).toBeGreaterThan(0);
      expect(still.focus.tall.trim().length).toBeGreaterThan(0);
      expect(still.focus.wide).not.toBe(still.focus.tall);
    }
  });

  it("keeps captions from repeating words printed in the photographs", () => {
    for (const still of records) {
      for (const text of [still.caption, still.label]) {
        if (!text) continue;
        for (const pattern of printedInThePhoto) {
          expect(text, `${still.id} matches ${pattern}`).not.toMatch(pattern);
        }
      }
      if (still.caption && still.label) {
        expect(still.caption).not.toBe(still.label);
      }
    }
  });

  it("leaves every still lazy, since none sits above the fold", () => {
    for (const still of records) {
      expect(still).not.toHaveProperty("priority");
      expect(still).not.toHaveProperty("preload");
    }
  });

  it("maps shape to a non-zero aspect ratio the fill box can use", () => {
    expect(stillAspectRatio("landscape")).toBe("3 / 2");
    expect(stillAspectRatio("portrait")).toBe("3 / 4");
  });

  it("does not place the group photographs", () => {
    const ids = new Set(records.map((still) => still.id));
    expect(ids.has("jump")).toBe(false);
    expect(ids.has("hikkim")).toBe(false);
    const used = optimismChapters.flatMap((chapter) => chapter.frames.filter((frame) => frame.type === "still").map((frame) => frame.id));
    expect(used).toEqual(["river", "compound", "bench", "night"]);
  });
});
