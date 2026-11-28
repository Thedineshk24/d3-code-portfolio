import type { CSSProperties } from "react";
import { ArrowDownRight, Mail, MapPin } from "lucide-react";
import { HeroSchematicCanvas } from "@/components/hero-schematic-canvas";
import { HeroTypewriterLine } from "@/components/hero-typewriter-line";
import { SocialLinksList } from "@/components/social-links";
import { Badge } from "@/components/ui/badge";
import type { HeroSchematicNodeSpec, PortfolioOwner } from "@/types/portfolio";

interface HeroSectionProps {
  readonly owner: PortfolioOwner;
  readonly schematicNodes: readonly HeroSchematicNodeSpec[];
  readonly schematicEdges: readonly [
    HeroSchematicNodeSpec["id"],
    HeroSchematicNodeSpec["id"],
  ][];
}

export function HeroSection({
  owner,
  schematicNodes,
  schematicEdges,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="synthwave-hero-glow relative border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-10 lg:py-16">
        <div className="min-w-0">
          <div
            className="hero-stagger-item flex flex-wrap items-center gap-2.5"
            style={{ "--enter-delay": "0ms" } as CSSProperties}
          >
            <Badge variant="live" className="max-w-full whitespace-normal">
              <span
                className="size-1.5 shrink-0 rounded-full bg-[var(--signal-live)]"
                aria-hidden="true"
              />
              <span>{owner.headline}</span>
            </Badge>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-subtle)]">
              <MapPin className="size-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
              {owner.location}
            </span>
          </div>

          <p
            className="hero-stagger-item mt-4 font-mono text-xs text-[var(--text-subtle)]"
            style={{ "--enter-delay": "35ms" } as CSSProperties}
          >
            Overview &amp; Core Skills · <span className="text-[var(--accent-cyan)]">portfolio/dinesh.tsx</span>
          </p>

          <h1
            className="hero-stagger-item mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.15rem] lg:leading-[1.08]"
            style={{ "--enter-delay": "60ms" } as CSSProperties}
          >
            Building web platforms, design systems &amp;{" "}
            <span className="synthwave-title-gradient font-serif italic font-normal">
              AI-native
            </span>{" "}
            products.
          </h1>

          <HeroTypewriterLine />

          <div
            className="hero-stagger-item mt-5 min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 p-3.5 font-mono text-[11px] leading-relaxed text-[var(--text-muted)] sm:p-4 sm:text-xs"
            style={{ "--enter-delay": "100ms" } as CSSProperties}
          >
            <div className="flex min-w-0 gap-3">
              <span className="shrink-0 select-none text-[var(--text-subtle)]" aria-hidden="true">
                01
              </span>
              <span className="min-w-0 break-words">
                <span className="text-[var(--accent)]">const</span>{" "}
                <span className="text-[var(--accent-cyan)]">engineer</span> ={" "}
                {`{`}
              </span>
            </div>
            <div className="flex min-w-0 gap-3">
              <span className="shrink-0 select-none text-[var(--text-subtle)]" aria-hidden="true">
                02
              </span>
              <span className="min-w-0 break-words pl-2 sm:pl-3">
                name: <span className="text-[var(--accent-gold)]">&quot;{owner.name}&quot;</span>,{" "}
                experience: <span className="text-[var(--accent-gold)]">&quot;{owner.experienceYears}&quot;</span>,
              </span>
            </div>
            <div className="flex min-w-0 gap-3">
              <span className="shrink-0 select-none text-[var(--text-subtle)]" aria-hidden="true">
                03
              </span>
              <span className="min-w-0 break-words pl-2 sm:pl-3">
                focus: <span className="text-[var(--signal-live)]">&quot;Frontend Platform @Docthub · 5-member team · Base UI &amp; AI&quot;</span>
              </span>
            </div>
            <div className="flex min-w-0 gap-3">
              <span className="shrink-0 select-none text-[var(--text-subtle)]" aria-hidden="true">
                04
              </span>
              <span>{`};`}</span>
            </div>
          </div>

          <p
            className="hero-stagger-item mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base"
            style={{ "--enter-delay": "125ms" } as CSSProperties}
          >
            I&apos;m <strong className="font-semibold text-[var(--text)]">{owner.name}</strong>
            —Frontend Engineer &amp; AI Application Developer with{" "}
            {owner.experienceYears} of experience leading a{" "}
            {owner.teamSizeLabel} at Docthub (championing product mindset &amp;
            AI tooling since 2023), rebuilding web apps for Core Web Vitals, and
            shipping personal products—Validateitnow, Getkavoo &amp; Relentless.
          </p>

          <div
            className="hero-stagger-item mt-6 flex flex-wrap items-center gap-3"
            style={{ "--enter-delay": "155ms" } as CSSProperties}
          >
            <a
              href="#projects"
              className="tactile-press inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent)] px-4 font-mono text-xs font-semibold text-[var(--accent-fg)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
            >
              <span>Explore Featured Projects</span>
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="tactile-press inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 font-mono text-xs font-medium text-[var(--text)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
            >
              <Mail className="size-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
              <span>Start an Inquiry</span>
            </a>
          </div>

          <div
            className="hero-stagger-item mt-6"
            style={{ "--enter-delay": "190ms" } as CSSProperties}
          >
            <SocialLinksList socials={owner.socials} variant="pill" />
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-5 sm:grid-cols-4">
            {owner.heroMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex min-w-0 flex-col justify-between gap-1.5"
              >
                <dt className="font-mono text-[10px] leading-tight uppercase tracking-wider text-[var(--text-subtle)]">
                  {metric.label}
                </dt>
                <dd className="tabular-nums font-mono text-base font-semibold whitespace-nowrap text-[var(--accent-cyan)] sm:text-lg">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0">
          <HeroSchematicCanvas
            nodes={schematicNodes}
            edges={schematicEdges}
          />
        </div>
      </div>
    </section>
  );
}
