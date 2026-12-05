"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  createHeroWebGlStage,
  readHeroWebGlPalette,
  type HeroWebGlStageHandle,
} from "@/lib/hero-webgl-stage";
import type { HeroSchematicNodeSpec } from "@/types/portfolio";

interface HeroWebGlStageProps {
  readonly nodes: readonly HeroSchematicNodeSpec[];
  readonly scrollProgress: number;
}

function subscribeReducedMotion(onChange: () => void): () => void {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function HeroWebGlStage({
  nodes,
  scrollProgress,
}: HeroWebGlStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HeroWebGlStageHandle | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) {
      return;
    }

    let stage: HeroWebGlStageHandle;
    try {
      stage = createHeroWebGlStage({
        canvas,
        nodes,
        palette: readHeroWebGlPalette(),
      });
    } catch {
      return;
    }

    stageRef.current = stage;
    stage.setReducedMotion(reducedMotion);
    stage.setScrollProgress(scrollProgress);

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      stage.resize(Math.max(1, rect.width), Math.max(1, rect.height));
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      stage.setPointer(nx, ny);
    };

    const handlePointerLeave = () => {
      stage.setPointer(0, 0);
    };

    const handleVisibility = () => {
      if (document.hidden || reducedMotion) {
        stage.stop();
        stage.renderStatic();
      } else {
        stage.start();
      }
    };

    const themeObserver = new MutationObserver(() => {
      stage.setPalette(readHeroWebGlPalette());
      stage.renderStatic();
    });

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
    });

    syncSize();
    resizeObserver.observe(container);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    document.addEventListener("visibilitychange", handleVisibility);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    if (reducedMotion) {
      stage.renderStatic();
    } else {
      stage.start();
    }

    return () => {
      resizeObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      stage.dispose();
      stageRef.current = null;
    };
  }, [nodes, reducedMotion]);

  useEffect(() => {
    stageRef.current?.setScrollProgress(scrollProgress);
  }, [scrollProgress]);

  return (
    <div
      ref={containerRef}
      data-testid="hero-webgl-stage"
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        data-testid="hero-webgl-canvas"
        className="block h-full w-full"
      />
      <span data-testid="hero-motion-mode" className="sr-only">
        {reducedMotion
          ? "Static (Reduced Motion)"
          : "Interactive WebGL Stage"}
      </span>
    </div>
  );
}
