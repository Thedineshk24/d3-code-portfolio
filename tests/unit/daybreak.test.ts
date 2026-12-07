import { describe, expect, it } from "vitest";
import { clockLabel, daybreakAt, mixHex } from "@/lib/daybreak";

describe("daybreakAt", () => {
  it("starts at night with stars and the sun below the horizon", () => {
    const night = daybreakAt(0);
    expect(night.tone).toBe("dark");
    expect(night.stars).toBe(1);
    expect(night.sunY).toBeLessThan(0);
  });

  it("puts the sun at its highest around midday with light-toned sky", () => {
    const noon = daybreakAt(0.54);
    expect(noon.tone).toBe("light");
    expect(noon.sunY).toBeGreaterThan(55);
    expect(noon.stars).toBe(0);
    expect(noon.clouds).toBe(1);
  });

  it("ends at dusk with the stars back out", () => {
    const dusk = daybreakAt(1);
    expect(dusk.tone).toBe("dark");
    expect(dusk.stars).toBe(1);
    expect(dusk.clouds).toBe(0);
  });

  it("clamps progress outside 0..1", () => {
    expect(daybreakAt(-1)).toEqual(daybreakAt(0));
    expect(daybreakAt(2)).toEqual(daybreakAt(1));
  });
});

describe("mixHex", () => {
  it("interpolates between two colours", () => {
    expect(mixHex("#000000", "#ffffff", 0)).toBe("#000000");
    expect(mixHex("#000000", "#ffffff", 1)).toBe("#ffffff");
    expect(mixHex("#000000", "#ffffff", 0.5)).toBe("#808080");
  });
});

describe("clockLabel", () => {
  it("formats the page's day as a 12-hour clock", () => {
    const start = 4 * 60 + 30;
    const length = 16 * 60;
    expect(clockLabel(0, start, length)).toBe("04:30 am");
    expect(clockLabel(0.5, start, length)).toBe("12:30 pm");
    expect(clockLabel(1, start, length)).toBe("08:30 pm");
  });
});
