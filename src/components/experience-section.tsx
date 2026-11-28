"use client";

import { useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { ArrowUpRight, Award, Building2, GraduationCap, Languages } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDateRange, getExperienceByTrack } from "@/lib/domain";
import type {
  ExperienceEntry,
  ExperienceTrack,
  PortfolioOwner,
} from "@/types/portfolio";

interface ExperienceSectionProps {
  readonly entries: readonly ExperienceEntry[];
  readonly owner: PortfolioOwner;
}

const TRACKS: readonly ExperienceTrack[] = [
  "Engineering Leadership",
  "Founder & Independent",
];

export function ExperienceSection({ entries, owner }: ExperienceSectionProps) {
  const [activeTrack, setActiveTrack] = useState<ExperienceTrack>(
    "Engineering Leadership",
  );

  return (
    <section
      id="experience"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Tabs.Root
          value={activeTrack}
          onValueChange={(value) => setActiveTrack(value as ExperienceTrack)}
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-gold)]">
                Career Timeline · 5+ Years Experience
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
                Engineering Leadership &amp; Independent Shipping
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Switch tracks to explore multi-year leadership progression at
                Docthub or independent founder and freelance products.
              </p>
            </div>

            <Tabs.List
              aria-label="Experience tracks"
              className="grid w-full grid-cols-1 gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 sm:inline-flex sm:w-auto"
            >
              {TRACKS.map((track) => (
                <Tabs.Tab
                  key={track}
                  value={track}
                  data-testid={`track-tab-${track}`}
                  className="tactile-press flex-1 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap text-[var(--text-muted)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] data-[active]:bg-[var(--surface-elevated)] data-[active]:text-[var(--text)] data-[active]:shadow-xs sm:flex-initial"
                >
                  {track}
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </div>

          {TRACKS.map((track) => {
            const trackEntries = getExperienceByTrack(entries, track);
            return (
              <Tabs.Panel key={track} value={track} className="panel-swap mt-8 space-y-6">
                {trackEntries.map((entry) => (
                  <article
                    key={entry.id}
                    data-testid={`experience-entry-${entry.id}`}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--accent)]">
                            <Building2 className="size-4" aria-hidden="true" />
                          </span>
                          <h3 className="text-lg font-semibold tracking-tight text-[var(--text)] sm:text-xl">
                            {entry.organization}
                          </h3>
                          {entry.totalSpan && (
                            <Badge variant="accent">{entry.totalSpan}</Badge>
                          )}
                        </div>
                        <p className="mt-1.5 font-mono text-xs text-[var(--text-subtle)]">
                          {entry.location}
                        </p>
                      </div>

                      {entry.url && (
                        <a
                          href={entry.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded font-mono text-xs text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        >
                          <span>{entry.url.replace(/^https?:\/\//, "")}</span>
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    {entry.summaryNote && (
                      <p className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                        {entry.summaryNote}
                      </p>
                    )}

                    <div className="mt-6 space-y-6">
                      {entry.roles.map((role, roleIdx) => (
                        <div
                          key={role.id}
                          className="relative pl-6 before:absolute before:top-2 before:bottom-0 before:left-[7px] before:w-px before:bg-[var(--border)] last:before:hidden"
                        >
                          <span
                            className={`absolute top-1.5 left-0 size-3.5 rounded-full border-2 ${
                              roleIdx === 0
                                ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                                : "border-[var(--border-strong)] bg-[var(--surface)]"
                            }`}
                            aria-hidden="true"
                          />

                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-base font-semibold text-[var(--text)]">
                              {role.title}
                            </h4>
                            <span className="tabular-nums font-mono text-xs text-[var(--text-subtle)]">
                              {formatDateRange(role.start, role.end)}
                              {role.durationLabel ? ` · ${role.durationLabel}` : ""}
                            </span>
                          </div>

                          <ul className="mt-3 space-y-2">
                            {role.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="text-sm leading-relaxed text-[var(--text-muted)]"
                              >
                                <span
                                  className="mr-2 font-mono text-[var(--accent)]"
                                  aria-hidden="true"
                                >
                                  ›
                                </span>
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </Tabs.Panel>
            );
          })}
        </Tabs.Root>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-subtle)]">
              <GraduationCap className="size-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Education</span>
            </div>
            <ul className="mt-4 space-y-3">
              {owner.education.map((edu) => (
                <li key={`${edu.institution}-${edu.degree}`} className="min-w-0">
                  <p className="text-sm font-medium text-[var(--text)]">
                    {edu.institution}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {edu.degree}
                    {edu.period ? ` · ${edu.period}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-subtle)]">
              <Award className="size-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Certifications</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {owner.certifications.map((cert) => (
                <li
                  key={cert}
                  className="flex items-start gap-2 text-sm text-[var(--text-muted)]"
                >
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-subtle)]">
              <Languages className="size-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Languages</span>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-[var(--text-muted)]">
              {owner.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="font-medium text-[var(--text)]">
                    {lang.name}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-subtle)]">
                    {lang.proficiency}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
