"use client";

import { useState } from "react";
import { ArrowRight, GitBranch } from "lucide-react";
import type { ArchitectureSchematic } from "@/types/portfolio";

interface ProjectSchematicDiagramProps {
  readonly schematic: ArchitectureSchematic;
}

export function ProjectSchematicDiagram({
  schematic,
}: ProjectSchematicDiagramProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    schematic.nodes[0]?.id ?? "",
  );

  const activeNode =
    schematic.nodes.find((node) => node.id === selectedNodeId) ??
    schematic.nodes[0];

  const connectedEdges = schematic.edges.filter(
    (edge) =>
      edge.from === activeNode?.id || edge.to === activeNode?.id,
  );

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
          <GitBranch className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
          Architecture Schematic
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Select a node to inspect
        </span>
      </div>

      <p className="mt-3 font-mono text-xs text-[var(--text-muted)]">
        {schematic.summary}
      </p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {schematic.nodes.map((node) => {
          const isSelected = node.id === activeNode?.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              aria-pressed={isSelected}
              className={`tactile-press flex min-w-0 flex-col items-start rounded-lg border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                isSelected
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                {node.layer}
              </span>
              <span className="mt-1 text-xs font-semibold text-[var(--text)]">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {activeNode && (
        <div className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--text)]">
              {activeNode.label}
            </span>
            <span className="font-mono text-[11px] text-[var(--accent)]">
              {activeNode.layer}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            {activeNode.detail}
          </p>
          {connectedEdges.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-2.5">
              {connectedEdges.map((edge) => (
                <span
                  key={`${edge.from}-${edge.to}`}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                >
                  <span>{edge.from}</span>
                  <ArrowRight className="size-2.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{edge.to}</span>
                  <span className="text-[var(--text-subtle)]">
                    ({edge.signalLabel})
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
