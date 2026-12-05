"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ArrowUpRight, CheckCircle2, Lock, X } from "lucide-react";
import { ProjectAccessBadge } from "@/components/project-access-badge";
import { ProjectSchematicDiagram } from "@/components/project-schematic-diagram";
import { Badge } from "@/components/ui/badge";
import { useDrawerDrag } from "@/lib/use-drawer-drag";
import type { FeaturedProject } from "@/types/portfolio";

interface ProjectDetailDrawerProps {
  readonly project: FeaturedProject | null;
  readonly onOpenChange: (open: boolean) => void;
}

export function ProjectDetailDrawer({
  project,
  onOpenChange,
}: ProjectDetailDrawerProps) {
  const { elementRef, dragHandleProps } = useDrawerDrag<HTMLDivElement>({
    axis: "y",
    dismissDirection: 1,
    onDismiss: () => onOpenChange(false),
  });

  return (
    <Dialog.Root
      open={project !== null}
      onOpenChange={(open) => onOpenChange(open)}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="drawer-backdrop fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px]" />
        <Dialog.Popup
          ref={elementRef}
          data-testid="project-detail-drawer"
          className="drawer-panel fixed right-0 bottom-0 z-50 flex max-h-[90vh] w-full flex-col overflow-hidden border-t border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-2xl sm:top-0 sm:max-h-none sm:max-w-xl sm:border-t-0 sm:border-l max-sm:rounded-t-2xl"
        >
          {project && (
            <>
              <div
                {...dragHandleProps}
                className="flex flex-col border-b border-[var(--border)] px-5 py-4 max-sm:touch-none sm:px-6"
              >
                <div
                  className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--border-strong)] sm:hidden"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <ProjectAccessBadge access={project.access} />
                    <span className="font-mono text-xs text-[var(--text-subtle)]">
                      {project.organization} · {project.period}
                    </span>
                  </div>
                  <Dialog.Title className="mt-2 break-words text-lg font-semibold tracking-tight text-[var(--text)] sm:text-xl">
                    {project.title}
                  </Dialog.Title>
                </div>

                <Dialog.Close
                  aria-label="Close project details"
                  data-testid="close-project-drawer"
                  className="tactile-press inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <X className="size-4" aria-hidden="true" />
                </Dialog.Close>
                </div>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
                <Dialog.Description className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.summary}
                </Dialog.Description>

                <ProjectSchematicDiagram
                  key={project.slug}
                  schematic={project.schematic}
                />

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                    Verified Outcomes
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                    Technical Stack
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="neutral">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface-elevated)]/50 px-5 py-4 sm:px-6">
                {project.liveUrl || project.repoUrl || project.articleUrl ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-press inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--text)] px-4 text-sm font-medium text-[var(--bg)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        <span>Visit Live Product</span>
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-press inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-xs font-mono font-medium text-[var(--text)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.articleUrl && (
                      <a
                        href={project.articleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile-press inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 text-xs font-mono font-medium text-[var(--accent)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        <span>Medium Story</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-subtle)]">
                    <Lock className="size-3.5" aria-hidden="true" />
                    {project.access === "Architecture Case Study"
                      ? "Architecture Case Study — walkthrough available on request"
                      : `Internal proprietary platform at ${project.organization}`}
                  </span>
                )}

                <Dialog.Close className="tactile-press inline-flex h-10 items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--text)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                  Done
                </Dialog.Close>
              </div>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
