"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  createHeroWebGlStage,
  readHeroWebGlPalette,
} from "@/lib/hero-webgl-stage";
import type { HeroSchematicNodeSpec } from "@/types/portfolio";

interface HeroWebGlStageProps {
  readonly nodes: readonly HeroSchematicNodeSpec[];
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

export function HeroWebGlStage({ nodes }: HeroWebGlStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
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

    let stage;
    try {
      stage = createHeroWebGlStage({
        canvas,
        nodes,
        palette: readHeroWebGlPalette(),
      });
    } catch {
      return;
    }

    stage.setReducedMotion(reducedMotion);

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
    };
  }, [nodes, reducedMotion]);

  return (
    <div
      ref={containerRef}
      data-testid="hero-webgl-stage"
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_40%,var(--hero-glow-b),transparent_70%),radial-gradient(50%_45%_at_20%_70%,var(--hero-glow-a),transparent_70%),var(--bg)]" />
      <canvas
        ref={canvasRef}
        data-testid="hero-webgl-canvas"
        className="relative block h-full w-full"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(10,8,16,0.82)_0%,rgba(10,8,16,0.55)_38%,rgba(10,8,16,0.12)_68%,transparent_100%),linear-gradient(180deg,rgba(0,0,0,0.22)_0%,transparent_30%,transparent_68%,rgba(0,0,0,0.45)_100%)]" />
      <span data-testid="hero-motion-mode" className="sr-only">
        {reducedMotion
          ? "Static (Reduced Motion)"
          : "Interactive WebGL Stage"}
      </span>
    </div>
  );
}
