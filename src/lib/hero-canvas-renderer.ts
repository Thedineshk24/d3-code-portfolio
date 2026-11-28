import { getIdeTheme } from "@/data/themes";
import {
  clampPointToBounds,
  computePointerInfluence,
  stepSpring,
} from "@/lib/schematic-math";
import type {
  HeroSchematicNodeSpec,
  HeroSkillNodeId,
  Point2D,
  SpringState,
} from "@/types/portfolio";

export interface NodeSpringOffset {
  x: SpringState;
  y: SpringState;
}

export type HeroSpringMap = Record<HeroSkillNodeId, NodeSpringOffset>;

export function getNodePillWidth(canvasWidth: number, isCore = false): number {
  if (canvasWidth < 420) {
    return isCore ? 130 : 106;
  }
  return isCore ? 158 : 148;
}

export function readSchematicPalette(themeId: string | undefined, isDark: boolean) {
  if (!isDark) {
    return getIdeTheme("daylight").canvas;
  }
  return getIdeTheme(themeId).canvas;
}

export function computeHeroNodePositions(params: {
  nodes: readonly HeroSchematicNodeSpec[];
  springs: HeroSpringMap;
  width: number;
  height: number;
  pointer: Point2D | null;
  advancePhysics: boolean;
  resetSprings: boolean;
  dt: number;
}): Map<HeroSkillNodeId, Point2D> {
  const {
    nodes,
    springs,
    width,
    height,
    pointer,
    advancePhysics,
    resetSprings,
    dt,
  } = params;
  const maxPillWidth = getNodePillWidth(width, false);
  const padX = Math.max(maxPillWidth / 2 + 8, Math.min(82, width * 0.16));
  const padY = 34;
  const bounds = {
    minX: padX,
    maxX: width - padX,
    minY: padY,
    maxY: height - padY,
  };

  const positions = new Map<HeroSkillNodeId, Point2D>();

  for (const node of nodes) {
    const baseX = node.nx * width;
    const baseY = node.ny * height;
    const currentSpring = springs[node.id];

    let nextX = currentSpring.x;
    let nextY = currentSpring.y;

    if (resetSprings) {
      nextX = { position: 0, velocity: 0 };
      nextY = { position: 0, velocity: 0 };
      springs[node.id] = { x: nextX, y: nextY };
    } else if (advancePhysics) {
      let targetOffsetX = 0;
      let targetOffsetY = 0;

      if (pointer) {
        const influence = computePointerInfluence(
          pointer,
          { x: baseX, y: baseY },
          145,
        );
        if (influence > 0) {
          const dx = pointer.x - baseX;
          const dy = pointer.y - baseY;
          const dist = Math.hypot(dx, dy) || 1;
          const maxPull = node.id === "core" ? 5 : 8;
          targetOffsetX = (dx / dist) * influence * maxPull;
          targetOffsetY = (dy / dist) * influence * maxPull;
        }
      }

      nextX = stepSpring(currentSpring.x, targetOffsetX, {
        stiffness: 130,
        damping: 18,
        dt,
      });
      nextY = stepSpring(currentSpring.y, targetOffsetY, {
        stiffness: 130,
        damping: 18,
        dt,
      });
      springs[node.id] = { x: nextX, y: nextY };
    }

    const clamped = clampPointToBounds(
      { x: baseX + nextX.position, y: baseY + nextY.position },
      bounds,
    );
    positions.set(node.id, clamped);
  }

  return positions;
}

export function hitTestHeroNode(params: {
  nodes: readonly HeroSchematicNodeSpec[];
  springs: HeroSpringMap;
  width: number;
  height: number;
  pointer: Point2D;
}): HeroSkillNodeId | null {
  const { nodes, springs, width, height, pointer } = params;
  const positions = computeHeroNodePositions({
    nodes,
    springs,
    width,
    height,
    pointer,
    advancePhysics: false,
    resetSprings: false,
    dt: 1 / 60,
  });

  const halfH = 19;

  for (const node of nodes) {
    const pos = positions.get(node.id);
    if (!pos) {
      continue;
    }
    const halfW = getNodePillWidth(width, node.id === "core") / 2;
    if (
      Math.abs(pointer.x - pos.x) <= halfW &&
      Math.abs(pointer.y - pos.y) <= halfH
    ) {
      return node.id;
    }
  }

  return null;
}

export function createStaticDotGridCanvas(params: {
  width: number;
  height: number;
  dpr: number;
  dotColor: string;
}): HTMLCanvasElement | null {
  if (typeof document === "undefined") {
    return null;
  }
  const offscreen = document.createElement("canvas");
  offscreen.width = Math.max(1, Math.floor(params.width * params.dpr));
  offscreen.height = Math.max(1, Math.floor(params.height * params.dpr));
  const offCtx = offscreen.getContext("2d");
  if (!offCtx) {
    return null;
  }
  offCtx.setTransform(params.dpr, 0, 0, params.dpr, 0, 0);
  offCtx.fillStyle = params.dotColor;

  const spacing = 22;
  for (let gx = spacing / 2; gx < params.width; gx += spacing) {
    for (let gy = spacing / 2; gy < params.height; gy += spacing) {
      offCtx.beginPath();
      offCtx.arc(gx, gy, 1, 0, Math.PI * 2);
      offCtx.fill();
    }
  }
  return offscreen;
}

export function drawHeroSchematicFrame(params: {
  ctx: CanvasRenderingContext2D;
  nodes: readonly HeroSchematicNodeSpec[];
  edges: readonly [HeroSkillNodeId, HeroSkillNodeId][];
  springs: HeroSpringMap;
  width: number;
  height: number;
  pointer: Point2D | null;
  selectedId: HeroSkillNodeId;
  hoveredId: HeroSkillNodeId | null;
  isReduced: boolean;
  isDark: boolean;
  themeId: string | undefined;
  dotCacheCanvas?: HTMLCanvasElement | null;
  now: number;
  dt: number;
}): void {
  const {
    ctx,
    nodes,
    edges,
    springs,
    width,
    height,
    pointer,
    selectedId,
    hoveredId,
    isReduced,
    isDark,
    themeId,
    dotCacheCanvas,
    now,
    dt,
  } = params;

  const colors = readSchematicPalette(themeId, isDark);
  ctx.clearRect(0, 0, width, height);

  const spacing = 22;
  if (dotCacheCanvas) {
    ctx.drawImage(dotCacheCanvas, 0, 0, width, height);
    if (!isReduced && pointer) {
      ctx.fillStyle = colors.dotActive;
      for (let gx = spacing / 2; gx < width; gx += spacing) {
        if (Math.abs(gx - pointer.x) > 110) continue;
        for (let gy = spacing / 2; gy < height; gy += spacing) {
          if (Math.abs(gy - pointer.y) > 110) continue;
          const inf = computePointerInfluence(pointer, { x: gx, y: gy }, 110);
          if (inf > 0.2) {
            ctx.beginPath();
            ctx.arc(gx, gy, 1 + inf * 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  } else {
    for (let gx = spacing / 2; gx < width; gx += spacing) {
      for (let gy = spacing / 2; gy < height; gy += spacing) {
        const inf =
          !isReduced && pointer
            ? computePointerInfluence(pointer, { x: gx, y: gy }, 110)
            : 0;
        ctx.fillStyle = inf > 0.2 ? colors.dotActive : colors.dot;
        ctx.beginPath();
        ctx.arc(gx, gy, inf > 0 ? 1 + inf * 1.1 : 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const positions = computeHeroNodePositions({
    nodes,
    springs,
    width,
    height,
    pointer,
    advancePhysics: !isReduced,
    resetSprings: isReduced,
    dt,
  });

  const activeId = hoveredId ?? selectedId;

  edges.forEach(([fromId, toId], edgeIndex) => {
    const from = positions.get(fromId);
    const to = positions.get(toId);
    if (!from || !to) {
      return;
    }

    const isHighlighted =
      activeId === "core"
        ? fromId === "core" || toId === "core"
        : fromId === activeId || toId === activeId;
    const midX = (from.x + to.x) / 2;

    ctx.strokeStyle = isHighlighted ? colors.traceActive : colors.trace;
    ctx.lineWidth = isHighlighted ? 1.85 : 1.05;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.bezierCurveTo(midX, from.y, midX, to.y, to.x, to.y);
    ctx.stroke();

    if (!isReduced) {
      const t = ((now * 0.00038 + edgeIndex * 0.19) % 1 + 1) % 1;
      const inv = 1 - t;
      const px =
        inv * inv * inv * from.x +
        3 * inv * inv * t * midX +
        3 * inv * t * t * midX +
        t * t * t * to.x;
      const py =
        inv * inv * inv * from.y +
        3 * inv * inv * t * from.y +
        3 * inv * t * t * to.y +
        t * t * t * to.y;

      ctx.fillStyle =
        fromId === "core" || toId === "core" ? colors.pulseCore : colors.pulse;
      ctx.beginPath();
      ctx.arc(px, py, isHighlighted ? 3.2 : 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const pillHeight = 36;

  for (const node of nodes) {
    const pos = positions.get(node.id);
    if (!pos) {
      continue;
    }
    const isCore = node.id === "core";
    const isActive = node.id === selectedId || node.id === hoveredId;
    const pillWidth = getNodePillWidth(width, isCore);
    const x = pos.x - pillWidth / 2;
    const y = pos.y - pillHeight / 2;

    ctx.fillStyle = isCore
      ? colors.coreFill
      : isActive
        ? colors.nodeFillActive
        : colors.nodeFill;
    ctx.strokeStyle = isActive
      ? colors.nodeStrokeActive
      : isCore
        ? colors.coreStroke
        : colors.nodeStroke;
    ctx.lineWidth = isActive || isCore ? 1.7 : 1;

    ctx.beginPath();
    ctx.roundRect(x, y, pillWidth, pillHeight, isCore ? 18 : 9);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isCore
      ? colors.pulseCore
      : isActive
        ? colors.pulse
        : colors.textMuted;
    ctx.beginPath();
    ctx.arc(x + 12, pos.y, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = colors.text;
    ctx.font =
      width < 420
        ? "500 10.5px ui-monospace, SFMono-Regular, monospace"
        : "500 11.5px ui-monospace, SFMono-Regular, monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(node.shortLabel, x + 21, pos.y + 0.5, pillWidth - 28);
  }
}
