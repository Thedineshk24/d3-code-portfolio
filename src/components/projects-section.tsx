"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Layers, Search, X } from "lucide-react";
import { ProjectAccessBadge } from "@/components/project-access-badge";
import { ProjectDetailDrawer } from "@/components/project-detail-drawer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { filterProjects } from "@/lib/domain";
import type {
  FeaturedProject,
  ProjectFilterCategory,
} from "@/types/portfolio";

interface ProjectsSectionProps {
  readonly projects: readonly FeaturedProject[];
  readonly selectedSlug?: string | null;
  readonly onSelectSlug?: (slug: string | null) => void;
}

const CATEGORIES: readonly ProjectFilterCategory[] = [
  "All",
  "Design Systems",
  "AI & R&D",
  "Personal Products",
];

function formatLiveHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function ProjectsSection({
  projects,
  selectedSlug: controlledSlug,
  onSelectSlug: onControlledSelectSlug,
}: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectFilterCategory>("All");
  const [query, setQuery] = useState("");
  const [internalSlug, setInternalSlug] = useState<string | null>(null);

  const selectedSlug =
    controlledSlug !== undefined ? controlledSlug : internalSlug;
  const setSelectedSlug = (slug: string | null) => {
    if (onControlledSelectSlug) {
      onControlledSelectSlug(slug);
    } else {
      setInternalSlug(slug);
    }
  };

  const visibleProjects = filterProjects(projects, category, query);
  const selectedProject =
    projects.find((project) => project.slug === selectedSlug) ?? null;

  return (
    <section
      id="projects"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-cyan)]">
              Selected Work · {projects.length} Shipped &amp; Active Systems
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
              Platforms, Design Systems &amp; Personal Products
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Click <strong className="font-medium text-[var(--text)]">Inspect Architecture</strong> on any card to explore how the system works, measurable outcomes, and live links.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--text-subtle)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by stack or keyword…"
              aria-label="Search featured projects"
              data-testid="project-search-input"
              className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] pr-9 pl-9 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--accent)] focus-visible:outline-none"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear project search"
                className="tactile-press absolute top-1/2 right-2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded text-[var(--text-subtle)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((categoryOption) => {
            const active = categoryOption === category;
            return (
              <button
                key={categoryOption}
                type="button"
                aria-pressed={active}
                data-testid={`filter-pill-${categoryOption}`}
                onClick={() => setCategory(categoryOption)}
                className={`tactile-press rounded-full border px-3.5 py-1.5 font-mono text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  active
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                }`}
              >
                {categoryOption}
              </button>
            );
          })}
          <span
            data-testid="project-count"
            className="tabular-nums ml-auto font-mono text-xs text-[var(--text-subtle)]"
          >
            {visibleProjects.length} of {projects.length} shown
          </span>
        </div>

        {visibleProjects.length === 0 ? (
          <div
            data-testid="projects-empty-state"
            className="surface-reveal mt-8 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-8 text-center"
          >
            <p className="text-sm font-medium text-[var(--text)]">
              No featured projects match &ldquo;{query.trim() || category}&rdquo;.
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Try clearing your search query or switching back to All.
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
            >
              Reset filters
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {visibleProjects.map((project, index) => {
              const isWide = index === 0 && visibleProjects.length % 2 === 1;
              return (
                <article
                  key={`${category}-${project.slug}`}
                  data-testid={`featured-project-${project.slug}`}
                  style={{ "--card-delay": `${Math.min(index, 4) * 35}ms` } as CSSProperties}
                  className={`hover-surface-card card-stagger-item flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] ${
                    isWide ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-elevated)]/70 px-4 py-2 font-mono text-[11px] text-[var(--text-subtle)]">
                    <span className="truncate text-[var(--accent-cyan)]">
                      {project.slug}.ts
                    </span>
                    <span className="shrink-0">{project.period}</span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <ProjectAccessBadge access={project.access} />
                      <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                        {project.organization}
                      </span>
                    </div>

                    <h3 className="mt-4 break-words text-lg font-semibold tracking-tight text-[var(--text)] sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.tagline}
                    </p>

                    <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-3">
                      <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                        <Layers className="size-3 text-[var(--accent)]" aria-hidden="true" />
                        <span>How It Works · Flow</span>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {project.schematic.nodes.map((node, nodeIdx) => (
                          <span
                            key={node.id}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]"
                          >
                            <span className="max-w-full break-words rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5">
                              {node.label}
                            </span>
                            {nodeIdx < project.schematic.nodes.length - 1 && (
                              <span className="text-[var(--accent)]" aria-hidden="true">
                                →
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="neutral">
                          {tech}
                        </Badge>
                      ))}
                      {project.stack.length > 4 && (
                        <Badge variant="outline">
                          +{project.stack.length - 4}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      data-testid={`inspect-project-${project.slug}`}
                      onClick={() => setSelectedSlug(project.slug)}
                      className="hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                    >
                      Inspect Architecture
                    </Button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded font-mono text-xs text-[var(--accent-cyan)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
                      >
                        <span>{formatLiveHostname(project.liveUrl)}</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectDetailDrawer
        project={selectedProject}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedSlug(null);
          }
        }}
      />
    </section>
  );
}
