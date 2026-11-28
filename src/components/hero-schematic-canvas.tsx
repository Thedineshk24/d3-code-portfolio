"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Compass, Layers, Radio } from "lucide-react";
import {
  createStaticDotGridCanvas,
  drawHeroSchematicFrame,
  hitTestHeroNode,
  readSchematicPalette,
  type HeroSpringMap,
} from "@/lib/hero-canvas-renderer";
import type {
  HeroSchematicNodeSpec,
  HeroSkillNodeId,
  Point2D,
} from "@/types/portfolio";

interface HeroSchematicCanvasProps {
  readonly nodes: readonly HeroSchematicNodeSpec[];
  readonly edges: readonly [HeroSkillNodeId, HeroSkillNodeId][];
}

export function HeroSchematicCanvas({
  nodes,
  edges,
}: HeroSchematicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [selectedId, setSelectedId] = useState<HeroSkillNodeId>(
    nodes[0]?.id ?? "core",
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  const selectedIdRef = useRef<HeroSkillNodeId>(nodes[0]?.id ?? "core");
  const hoveredIdRef = useRef<HeroSkillNodeId | null>(null);
  const pointerRef = useRef<Point2D | null>(null);
  const springsRef = useRef<HeroSpringMap>({
    core: { x: { position: 0, velocity: 0 }, y: { position: 0, velocity: 0 } },
    "design-systems": {
      x: { position: 0, velocity: 0 },
      y: { position: 0, velocity: 0 },
    },
    nextjs: {
      x: { position: 0, velocity: 0 },
      y: { position: 0, velocity: 0 },
    },
    "ai-native": {
      x: { position: 0, velocity: 0 },
      y: { position: 0, velocity: 0 },
    },
    leadership: {
      x: { position: 0, velocity: 0 },
      y: { position: 0, velocity: 0 },
    },
  });

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isReduced = mediaQuery.matches;
    setReducedMotion(isReduced);

    let width = Math.max(280, container.clientWidth);
    let height = Math.max(240, container.clientHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId: number | null = null;
    let lastTime = performance.now();
    let isCanvasInView = true;
    let cachedIsDark = document.documentElement.classList.contains("dark");
    let cachedThemeId = document.documentElement.dataset.theme;
    let dotCacheCanvas: HTMLCanvasElement | null = null;

    function rebuildDotCache() {
      const palette = readSchematicPalette(cachedThemeId, cachedIsDark);
      dotCacheCanvas = createStaticDotGridCanvas({
        width,
        height,
        dpr,
        dotColor: palette.dot,
      });
    }

    function syncSize() {
      if (!canvas || !container || !ctx) {
        return;
      }
      width = Math.max(280, container.clientWidth);
      height = Math.max(240, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildDotCache();
    }

    function renderFrame(now: number) {
      if (!ctx) {
        return;
      }
      const dt = Math.min(0.033, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      drawHeroSchematicFrame({
        ctx,
        nodes,
        edges,
        springs: springsRef.current,
        width,
        height,
        pointer: pointerRef.current,
        selectedId: selectedIdRef.current,
        hoveredId: hoveredIdRef.current,
        isReduced,
        isDark: cachedIsDark,
        themeId: cachedThemeId,
        dotCacheCanvas,
        now,
        dt,
      });
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function loop(now: number) {
      if (isReduced || !isCanvasInView || document.hidden) {
        rafId = null;
        return;
      }
      renderFrame(now);
      rafId = window.requestAnimationFrame(loop);
    }

    function startOrSyncLoop() {
      stopLoop();
      if (isReduced || !isCanvasInView || document.hidden) {
        renderFrame(performance.now());
      } else {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function updatePointerHit(clientX: number, clientY: number) {
      if (!canvas) {
        return null;
      }
      const rect = canvas.getBoundingClientRect();
      const pointer = { x: clientX - rect.left, y: clientY - rect.top };
      pointerRef.current = pointer;
      return hitTestHeroNode({
        nodes,
        springs: springsRef.current,
        width,
        height,
        pointer,
      });
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") {
        return;
      }
      const hit = updatePointerHit(event.clientX, event.clientY);
      hoveredIdRef.current = hit;
      if (canvas) {
        canvas.style.cursor = hit ? "pointer" : "crosshair";
      }
      if (isReduced) {
        renderFrame(performance.now());
      }
    }

    function handlePointerLeave() {
      pointerRef.current = null;
      hoveredIdRef.current = null;
      if (canvas) {
        canvas.style.cursor = "crosshair";
      }
      if (isReduced) {
        renderFrame(performance.now());
      }
    }

    function handleClick(event: MouseEvent) {
      const hasFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)",
      ).matches;
      const hit = updatePointerHit(event.clientX, event.clientY);
      if (hit) {
        selectedIdRef.current = hit;
        setSelectedId(hit);
      }
      if (!hasFinePointer) {
        pointerRef.current = null;
        hoveredIdRef.current = null;
      }
      if (isReduced) {
        renderFrame(performance.now());
      }
    }

    function handleMotionChange(event: MediaQueryListEvent) {
      isReduced = event.matches;
      setReducedMotion(isReduced);
      startOrSyncLoop();
    }

    function handleVisibilityChange() {
      startOrSyncLoop();
    }

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      renderFrame(performance.now());
    });

    const themeObserver = new MutationObserver(() => {
      cachedIsDark = document.documentElement.classList.contains("dark");
      cachedThemeId = document.documentElement.dataset.theme;
      rebuildDotCache();
      renderFrame(performance.now());
    });

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries) => {
            const visible = entries.some((entry) => entry.isIntersecting);
            if (visible !== isCanvasInView) {
              isCanvasInView = visible;
              startOrSyncLoop();
            }
          })
        : null;

    syncSize();
    resizeObserver.observe(container);
    intersectionObserver?.observe(container);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    mediaQuery.addEventListener("change", handleMotionChange);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("click", handleClick);

    startOrSyncLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      mediaQuery.removeEventListener("change", handleMotionChange);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("click", handleClick);
    };
  }, [nodes, edges]);

  const activeNode =
    nodes.find((node) => node.id === selectedId) ?? nodes[0]!;

  return (
    <div
      data-testid="hero-schematic-frame"
      className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)]/80 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
          <Compass className="size-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
          <span>Interactive Skill &amp; Proof Map</span>
        </div>
        <span
          data-testid="hero-motion-mode"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-subtle)]"
        >
          <Radio className="size-3 text-[var(--accent)]" aria-hidden="true" />
          {reducedMotion ? "Static (Reduced Motion)" : "Interactive · 60fps"}
        </span>
      </div>

      <p className="border-b border-[var(--border)] bg-[var(--bg)]/40 px-4 py-1.5 text-[11px] text-[var(--text-subtle)]">
        Click any skill node below or in the map to inspect verified skills &amp; results.
      </p>

      <div
        ref={containerRef}
        className="relative h-[265px] w-full sm:h-[290px]"
      >
        <canvas
          ref={canvasRef}
          data-testid="hero-schematic-canvas"
          aria-label="Interactive skill map connecting Dinesh Katariya to Design Systems, Next.js and TypeScript, AI-Native Dev, and Team and Quality"
          className="block h-full w-full"
        />
      </div>

      <div className="border-t border-[var(--border)] bg-[var(--surface-elevated)]/40 p-4">
        <div
          role="tablist"
          aria-label="Core skill nodes"
          className="flex flex-wrap gap-1.5"
        >
          {nodes.map((node) => {
            const active = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(node.id)}
                className={`tactile-press rounded-md border px-2.5 py-1 font-mono text-[11px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  active
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                }`}
              >
                {node.shortLabel}
              </button>
            );
          })}
        </div>

        <div
          key={activeNode.id}
          data-testid="hero-node-readout"
          className="panel-swap mt-3 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text)]">
              <Layers
                className="size-3.5 text-[var(--accent)]"
                aria-hidden="true"
              />
              {activeNode.title}
            </span>
            <span className="font-mono text-[11px] text-[var(--accent)]">
              {activeNode.metric}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            {activeNode.detail}
          </p>
          <a
            href={activeNode.anchorHref}
            className="mt-2 inline-flex items-center gap-1 rounded font-mono text-[11px] text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <span>{activeNode.anchorLabel}</span>
            <ArrowDownRight className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
