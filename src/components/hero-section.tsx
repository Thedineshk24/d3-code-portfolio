"use client";

import { useEffect, useRef, useState } from "react";
import { HeroWebGlStage } from "@/components/hero-webgl-stage";
import type { HeroSchematicNodeSpec, PortfolioOwner } from "@/types/portfolio";

interface HeroSectionProps {
  readonly owner: PortfolioOwner;
  readonly schematicNodes: readonly HeroSchematicNodeSpec[];
  readonly schematicEdges: readonly [
    HeroSchematicNodeSpec["id"],
    HeroSchematicNodeSpec["id"],
  ][];
  readonly onOpenCommandPalette?: () => void;
}

export function HeroSection({
  owner,
  schematicNodes,
  onOpenCommandPalette,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, section.offsetHeight - window.innerHeight);
      const traveled = Math.min(Math.max(-rect.top, 0), total);
      setScrollProgress(traveled / total);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const wordmarkOpacity = 1 - Math.min(scrollProgress * 1.15, 0.85);
  const wordmarkScale = 1 - scrollProgress * 0.08;

  return (
    <section
      ref={sectionRef}
      id="top"
      data-testid="hero-section"
      className="relative h-[220vh] bg-[#1a1030]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <HeroWebGlStage
          nodes={schematicNodes}
          scrollProgress={scrollProgress}
        />

        {/* Minimal corner chrome — human-md method, own labels */}
        <div className="pointer-events-none absolute inset-0 z-20 p-4 sm:p-6 lg:p-8">
          <div className="pointer-events-auto absolute top-4 right-4 left-4 flex items-start justify-between gap-4 sm:top-6 sm:right-6 sm:left-6 lg:top-8 lg:right-8 lg:left-8">
            <a
              href="#top"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wide text-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <span>systems.md</span>
              <span
                className="size-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
            </a>
            <div className="flex items-center gap-3">
              {onOpenCommandPalette ? (
                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  className="tactile-press font-mono text-[11px] text-white/70 underline decoration-white/20 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  jump
                </button>
              ) : null}
              <a
                href="#projects"
                className="tactile-press inline-flex items-center rounded-full bg-[var(--accent)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent-fg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                index
              </a>
            </div>
          </div>

          {/* Wordmark sits high on the wall plane — objects own the floor below */}
          <div
            className="pointer-events-none absolute top-[14%] right-4 left-4 mx-auto flex max-w-5xl flex-col items-center text-center sm:top-[16%] sm:right-6 sm:left-6 lg:right-8 lg:left-8"
            style={{
              opacity: wordmarkOpacity,
              transform: `scale(${wordmarkScale})`,
            }}
          >
            <h1 className="text-[clamp(3.4rem,12vw,8.5rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-white">
              systems
              <span className="font-serif text-[0.86em] font-normal italic text-white">
                .md
              </span>
              <span
                className="ml-2 inline-block size-[0.18em] translate-y-[-0.35em] rounded-full bg-[var(--accent)] align-middle"
                aria-hidden="true"
              />
            </h1>
            <p className="mt-4 max-w-xl font-mono text-[12px] leading-relaxed text-white/75 sm:text-sm">
              a working studio for design systems, platforms &amp; AI-native craft.
            </p>
          </div>

          <div className="pointer-events-auto absolute right-4 bottom-4 left-4 grid grid-cols-[1fr_auto_1fr] items-end gap-3 sm:right-6 sm:bottom-6 sm:left-6 lg:right-8 lg:bottom-8 lg:left-8">
            <p className="font-mono text-[10px] tracking-[0.14em] text-white/80 uppercase sm:text-[11px]">
              {owner.name}
            </p>
            <div className="space-y-1 text-center font-mono text-[11px] leading-relaxed text-white/85 sm:text-xs">
              <p>
                <span className="text-[var(--accent)]">&gt;</span> not a dashboard.
                not a template. a stage.
              </p>
              <p>
                <span className="text-[var(--accent)]">&gt;</span>{" "}
                {owner.headline}
              </p>
              <p>
                <span className="text-[var(--accent)]">&gt;</span>{" "}
                {owner.experienceYears} · {owner.location}
              </p>
            </div>
            <div className="justify-self-end text-right">
              <p className="font-mono text-[10px] tracking-[0.16em] text-white/80 uppercase sm:text-[11px]">
                scroll
              </p>
              <span
                className="ml-auto mt-2 block h-8 w-px bg-white/45 sm:h-10"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
