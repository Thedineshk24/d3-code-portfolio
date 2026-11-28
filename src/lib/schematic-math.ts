import type { Bounds2D, Point2D, SpringState } from "@/types/portfolio";

export interface SpringOptions {
  readonly stiffness?: number;
  readonly damping?: number;
  readonly dt?: number;
}

function clampNumber(value: number, min: number, max: number): number {
  const low = Math.min(min, max);
  const high = Math.max(min, max);
  if (Number.isNaN(value)) {
    return low;
  }
  if (!Number.isFinite(value)) {
    return value > 0 ? high : low;
  }
  return Math.min(high, Math.max(low, value));
}

/**
 * Clamps a 2D point within rectangular bounds while guarding against NaN/Infinity.
 */
export function clampPointToBounds(point: Point2D, bounds: Bounds2D): Point2D {
  return {
    x: clampNumber(point.x, bounds.minX, bounds.maxX),
    y: clampNumber(point.y, bounds.minY, bounds.maxY),
  };
}

/**
 * Advances a 1D damped harmonic spring one frame via semi-implicit Euler integration.
 */
export function stepSpring(
  state: SpringState,
  target: number,
  options: SpringOptions = {},
): SpringState {
  const stiffness = clampNumber(options.stiffness ?? 150, 10, 600);
  const damping = clampNumber(options.damping ?? 20, 1, 100);
  const dt = clampNumber(options.dt ?? 1 / 60, 0.001, 0.033);

  const safeTarget = Number.isFinite(target) ? target : 0;
  const safePos = Number.isFinite(state.position) ? state.position : safeTarget;
  const safeVel = Number.isFinite(state.velocity) ? state.velocity : 0;

  const displacement = safePos - safeTarget;
  const acceleration = -stiffness * displacement - damping * safeVel;
  const nextVelocity = safeVel + acceleration * dt;
  const nextPosition = safePos + nextVelocity * dt;

  if (
    Math.abs(nextPosition - safeTarget) < 0.0005 &&
    Math.abs(nextVelocity) < 0.0005
  ) {
    return { position: safeTarget, velocity: 0 };
  }

  return {
    position: nextPosition,
    velocity: nextVelocity,
  };
}

/**
 * Computes normalized pointer proximity influence in [0, 1] using smoothstep falloff.
 */
export function computePointerInfluence(
  pointer: Point2D,
  node: Point2D,
  radius: number,
): number {
  if (!Number.isFinite(radius) || radius <= 0) {
    return 0;
  }
  if (
    !Number.isFinite(pointer.x) ||
    !Number.isFinite(pointer.y) ||
    !Number.isFinite(node.x) ||
    !Number.isFinite(node.y)
  ) {
    return 0;
  }

  const dx = pointer.x - node.x;
  const dy = pointer.y - node.y;
  const distance = Math.hypot(dx, dy);

  if (distance >= radius) {
    return 0;
  }

  const t = 1 - distance / radius;
  return clampNumber(t * t * (3 - 2 * t), 0, 1);
}
