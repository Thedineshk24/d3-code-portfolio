import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  clampPointToBounds,
  computePointerInfluence,
  stepSpring,
} from "@/lib/schematic-math";

describe("schematic-math invariants", () => {
  it("clamps arbitrary finite points inside valid bounds", () => {
    fc.assert(
      fc.property(
        fc.double({ min: -1e5, max: 1e5, noNaN: true }),
        fc.double({ min: -1e5, max: 1e5, noNaN: true }),
        fc.double({ min: -500, max: 500, noNaN: true }),
        fc.double({ min: 0, max: 1000, noNaN: true }),
        fc.double({ min: -500, max: 500, noNaN: true }),
        fc.double({ min: 0, max: 1000, noNaN: true }),
        (x, y, minX, width, minY, height) => {
          const bounds = {
            minX,
            maxX: minX + width,
            minY,
            maxY: minY + height,
          };
          const clamped = clampPointToBounds({ x, y }, bounds);
          expect(clamped.x).toBeGreaterThanOrEqual(bounds.minX);
          expect(clamped.x).toBeLessThanOrEqual(bounds.maxX);
          expect(clamped.y).toBeGreaterThanOrEqual(bounds.minY);
          expect(clamped.y).toBeLessThanOrEqual(bounds.maxY);
        },
      ),
    );
  });

  it("handles non-finite coordinates safely without returning NaN", () => {
    const clamped = clampPointToBounds(
      { x: Number.NaN, y: Number.POSITIVE_INFINITY },
      { minX: 0, maxX: 100, minY: 0, maxY: 80 },
    );
    expect(Number.isFinite(clamped.x)).toBe(true);
    expect(Number.isFinite(clamped.y)).toBe(true);
    expect(clamped).toEqual({ x: 0, y: 80 });
  });

  it("produces finite damped spring transitions that converge toward target", () => {
    fc.assert(
      fc.property(
        fc.double({ min: -200, max: 200, noNaN: true }),
        fc.double({ min: -200, max: 200, noNaN: true }),
        fc.double({ min: 0.004, max: 0.032, noNaN: true }),
        (initialPos, target, dt) => {
          let state = { position: initialPos, velocity: 0 };
          for (let i = 0; i < 180; i += 1) {
            state = stepSpring(state, target, {
              stiffness: 140,
              damping: 22,
              dt,
            });
            expect(Number.isFinite(state.position)).toBe(true);
            expect(Number.isFinite(state.velocity)).toBe(true);
          }
          expect(Math.abs(state.position - target)).toBeLessThan(
            Math.max(1, Math.abs(initialPos - target) * 0.25),
          );
        },
      ),
    );
  });

  it("decays non-zero initial velocity under damping with zero target impulse", () => {
    fc.assert(
      fc.property(
        fc.double({ min: -500, max: 500, noNaN: true }).filter((v) => Math.abs(v) > 5),
        (initialVelocity) => {
          let state = { position: 0, velocity: initialVelocity };
          for (let i = 0; i < 240; i += 1) {
            state = stepSpring(state, 0, {
              stiffness: 130,
              damping: 20,
              dt: 1 / 60,
            });
            expect(Number.isFinite(state.position)).toBe(true);
            expect(Number.isFinite(state.velocity)).toBe(true);
          }
          expect(Math.abs(state.velocity)).toBeLessThan(
            Math.abs(initialVelocity) * 0.05,
          );
          expect(Math.abs(state.position)).toBeLessThan(1);
        },
      ),
    );
  });

  it("returns finite results from stepSpring and computePointerInfluence on extreme/NaN inputs", () => {
    const springOut = stepSpring(
      { position: Number.NaN, velocity: Number.POSITIVE_INFINITY },
      Number.NEGATIVE_INFINITY,
      { stiffness: 99999, damping: -10, dt: 5 },
    );
    expect(Number.isFinite(springOut.position)).toBe(true);
    expect(Number.isFinite(springOut.velocity)).toBe(true);

    expect(
      computePointerInfluence(
        { x: Number.NaN, y: 10 },
        { x: 0, y: 0 },
        100,
      ),
    ).toBe(0);
    expect(
      computePointerInfluence({ x: 0, y: 0 }, { x: 0, y: 0 }, -50),
    ).toBe(0);
  });

  it("normalizes pointer influence strictly within [0, 1]", () => {
    fc.assert(
      fc.property(
        fc.double({ min: -2000, max: 2000, noNaN: true }),
        fc.double({ min: -2000, max: 2000, noNaN: true }),
        fc.double({ min: -2000, max: 2000, noNaN: true }),
        fc.double({ min: -2000, max: 2000, noNaN: true }),
        fc.double({ min: 1, max: 600, noNaN: true }),
        (px, py, nx, ny, radius) => {
          const influence = computePointerInfluence(
            { x: px, y: py },
            { x: nx, y: ny },
            radius,
          );
          expect(influence).toBeGreaterThanOrEqual(0);
          expect(influence).toBeLessThanOrEqual(1);
        },
      ),
    );
  });
});
