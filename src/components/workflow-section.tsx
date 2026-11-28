import { Check, Terminal } from "lucide-react";
import type { WorkflowStage } from "@/types/portfolio";

interface WorkflowSectionProps {
  readonly stages: readonly WorkflowStage[];
}

export function WorkflowSection({ stages }: WorkflowSectionProps) {
  return (
    <section
      id="workflow"
      className="dot-grid-backdrop border-b border-[var(--border)] bg-[var(--surface-elevated)]/30 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            <Terminal className="size-3.5" aria-hidden="true" />
            Engineering Process · 3-Stage Loop (workflow.md)
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
            How I Pair AI Agents with Design Systems &amp; Verification
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Speed only matters when reliability keeps pace. This is the exact
            loop used across my team leadership, internal codemod migrations,
            and founder builds.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {stages.map((stage) => (
            <article
              key={stage.id}
              data-testid={`workflow-stage-${stage.id}`}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    STAGE {stage.step}
                  </span>
                  <span
                    className="h-px flex-1 bg-[var(--border)]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text)]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {stage.summary}
                </p>
              </div>

              <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-4">
                {stage.practices.map((practice) => (
                  <li
                    key={practice}
                    className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]"
                  >
                    <Check
                      className="size-3.5 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
