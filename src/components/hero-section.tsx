import { HeroWebGlStage } from "@/components/hero-webgl-stage";
import type { HeroSchematicNodeSpec, PortfolioOwner } from "@/types/portfolio";

interface HeroSectionProps {
  readonly owner: PortfolioOwner;
  readonly schematicNodes: readonly HeroSchematicNodeSpec[];
  readonly schematicEdges: readonly [
    HeroSchematicNodeSpec["id"],
    HeroSchematicNodeSpec["id"],
  ][];
}

export function HeroSection({ owner, schematicNodes }: HeroSectionProps) {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative isolate min-h-[min(92vh,780px)] overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <HeroWebGlStage nodes={schematicNodes} />

      <div className="relative z-10 mx-auto flex min-h-[min(92vh,780px)] max-w-6xl flex-col justify-end px-4 pb-10 pt-20 sm:px-6 sm:pb-14 lg:justify-center lg:pb-16 lg:pt-20">
        <div className="max-w-xl rounded-2xl bg-[color-mix(in_oklab,var(--bg)_72%,transparent)] p-4 backdrop-blur-[2px] sm:p-5 lg:max-w-[30rem] lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <p className="font-mono text-xs tracking-wide text-[var(--text-subtle)]">
            {owner.name}
            <span className="mx-2 text-[var(--accent)]" aria-hidden="true">
              ·
            </span>
            {owner.headline}
          </p>

          <h1 className="mt-5 text-[2.35rem] leading-[1.05] font-semibold tracking-[-0.03em] text-[var(--text)] sm:text-5xl lg:text-[3.4rem]">
            systems
            <span className="font-serif text-[0.92em] font-normal italic text-[var(--accent)]">
              .md
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            Building web platforms, design systems &amp; AI-native products —
            leading a {owner.teamSizeLabel} at Docthub and shipping founder
            tools with verification in the loop.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="#projects"
              className="tactile-press font-mono text-sm text-[var(--accent)] underline decoration-[var(--accent-border)] underline-offset-[5px] hover:decoration-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              Explore projects
            </a>
            <a
              href="#contact"
              className="tactile-press font-mono text-sm text-[var(--text-muted)] underline decoration-[var(--border)] underline-offset-[5px] hover:text-[var(--text)] hover:decoration-[var(--text-subtle)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              Start an inquiry
            </a>
          </div>

          <p className="mt-8 space-y-1 font-mono text-[12px] leading-relaxed text-[var(--text-subtle)] sm:text-[13px]">
            <span className="block">
              <span className="text-[var(--accent)]">&gt;</span> frontend
              platforms. design systems. AI-native craft.
            </span>
            <span className="block">
              <span className="text-[var(--accent)]">&gt;</span> {owner.experienceYears}{" "}
              · {owner.location}
            </span>
            <span className="block">
              <span className="text-[var(--accent)]">&gt;</span>{" "}
              {owner.heroMetrics.map((metric) => metric.value).join(" · ")}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
