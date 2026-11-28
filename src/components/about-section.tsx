import { Compass, Dumbbell, Sparkles } from "lucide-react";
import { IdeBrandMark } from "@/components/ide-logo";
import { Badge } from "@/components/ui/badge";
import type { PortfolioOwner } from "@/types/portfolio";

interface AboutSectionProps {
  readonly owner: PortfolioOwner;
}

export function AboutSection({ owner }: AboutSectionProps) {
  const { about } = owner;

  return (
    <section
      id="about"
      data-testid="about-section"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--accent-gold)]">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Beyond Code · What Drives Me (about.md)
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
            Curiosity, Craft &amp; What I&apos;m Building Now
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            The mindset behind the code—why this portfolio is nicknamed{" "}
            <strong className="font-medium text-[var(--text)]">D3 Code</strong>,
            what I&apos;m building for my own health, and the questions I think
            about after closing the laptop.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <article className="hover-surface-card flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)]">
                <IdeBrandMark className="size-4" />
                <span>{about.ideOriginTitle}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {about.ideOriginBody}
              </p>
            </div>
            <p className="mt-4 font-mono text-[11px] text-[var(--text-subtle)]">
              workspace: D3 Code · dark-first craft
            </p>
          </article>

          <article className="hover-surface-card flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-cyan)]">
                  <Dumbbell className="size-4" aria-hidden="true" />
                  <span>{about.currentBuildTitle}</span>
                </span>
                <Badge variant="live">{about.currentBuildBadge}</Badge>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {about.currentBuildBody}
              </p>
            </div>
            <p className="mt-4 font-mono text-[11px] text-[var(--text-subtle)]">
              built with: React Native Web + Cursor AI
            </p>
          </article>

          <article className="hover-surface-card flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-gold)]">
                <Compass className="size-4" aria-hidden="true" />
                <span>{about.curiositiesTitle}</span>
              </div>
              <ul className="mt-3 space-y-2">
                {about.curiosities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm"
                  >
                    <span
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
