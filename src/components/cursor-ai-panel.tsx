"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Send, X } from "lucide-react";
import { IdeBrandMark } from "@/components/ide-logo";
import {
  answerVisitorQuestion,
  SUGGESTED_PROMPTS,
  type AssistantCitation,
} from "@/lib/cursor-assistant";

interface ChatMessage {
  readonly id: string;
  readonly role: "user" | "assistant";
  readonly toolTrace?: readonly string[];
  readonly text: string;
  readonly citations?: readonly AssistantCitation[];
}

interface CursorAiPanelProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onOpenProject: (slug: string) => void;
}

export function CursorAiPanel({
  open,
  onClose,
  onOpenProject,
}: CursorAiPanelProps) {
  const [input, setInput] = useState("");
  const nextIdRef = useRef(0);

  const [messages, setMessages] = useState<readonly ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      toolTrace: ["Read(portfolio/dinesh.tsx)", "Read(GLOSSARY.md)"],
      text: "Welcome! Ask anything about Dinesh Katariya's 5+ years of frontend leadership, Design Systems, Radix → Base UI migration, or shipped founder products.",
      citations: [
        { label: "Projects (projects.ts)", href: "#projects" },
        { label: "Career (experience.json)", href: "#experience" },
      ],
    },
  ]);

  if (!open) {
    return null;
  }

  function submitQuestion(rawText: string) {
    const trimmed = rawText.trim();
    if (trimmed.length === 0) {
      return;
    }

    const reply = answerVisitorQuestion(trimmed);
    nextIdRef.current += 1;
    const stamp = `msg-${nextIdRef.current}`;

    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, role: "user", text: trimmed },
      {
        id: `a-${stamp}`,
        role: "assistant",
        toolTrace: reply.toolTrace,
        text: reply.answer,
        citations: reply.citations,
      },
    ]);
    setInput("");
  }

  function handleCitationClick(citation: AssistantCitation) {
    if (citation.projectSlug) {
      onOpenProject(citation.projectSlug);
      return;
    }
    const target = document.querySelector(citation.href);
    target?.scrollIntoView({ behavior: "auto" });
  }

  return (
    <aside
      data-testid="cursor-ai-panel"
      aria-label="Portfolio AI Guide"
      className="ai-panel-reveal fixed inset-y-0 right-0 z-40 flex w-full max-w-sm flex-col border-l border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl xl:sticky xl:top-[89px] xl:z-20 xl:h-[calc(100vh-89px)] xl:w-80 xl:shrink-0 xl:shadow-none"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)]/80 px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2 font-mono text-xs font-medium text-[var(--text)]">
          <IdeBrandMark className="size-4 shrink-0 text-[var(--accent)]" />
          <span className="truncate">D3 AI · Portfolio Guide</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close AI Portfolio Guide"
          data-testid="close-ai-panel"
          className="tactile-press inline-flex size-7 items-center justify-center rounded text-[var(--text-subtle)] hover:bg-[var(--surface)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Grounded context summary for visitors */}
      <div className="space-y-1.5 border-b border-[var(--border)] bg-[var(--bg)]/50 px-3 py-2.5">
        <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
          <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[var(--accent-cyan)]">
            Overview
          </span>
          <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[var(--accent)]">
            7 Projects
          </span>
          <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[var(--accent-gold)]">
            5+ Yrs Career
          </span>
        </div>
        <p className="text-[11px] leading-snug text-[var(--text-subtle)]">
          Instant answers grounded in Dinesh&apos;s verified resume &amp; shipped case studies. Click a link pill to jump directly to proof.
        </p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`surface-reveal rounded-lg border p-3 text-xs leading-relaxed ${
              msg.role === "user"
                ? "ml-4 border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text)]"
                : "border-[var(--border)] bg-[var(--bg)]/70 text-[var(--text-muted)]"
            }`}
          >
            <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
              {msg.role === "user" ? "You" : "D3 AI Guide"}
            </p>
            {msg.toolTrace && msg.toolTrace.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-1 font-mono text-[10px] text-[var(--signal-live)]">
                {msg.toolTrace.map((trace) => (
                  <span
                    key={`${msg.id}-${trace}`}
                    className="rounded bg-[var(--signal-live-soft)] px-1.5 py-0.5"
                  >
                    &gt; {trace}
                  </span>
                ))}
              </div>
            )}
            <p>{msg.text}</p>
            {msg.citations && msg.citations.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {msg.citations.map((c) => (
                  <button
                    key={`${msg.id}-${c.label}`}
                    type="button"
                    onClick={() => handleCitationClick(c)}
                    className="tactile-press inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent-cyan)] hover:border-[var(--border-strong)]"
                  >
                    <span>{c.label}</span>
                    <ArrowUpRight className="size-2.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="border-t border-[var(--border)] bg-[var(--surface-elevated)]/40 p-3">
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
          Quick Questions
        </p>
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => submitQuestion(prompt)}
              className="tactile-press rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-left font-mono text-[10px] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            submitQuestion(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about Dinesh's stack or experience…"
            aria-label="Ask Portfolio AI about Dinesh"
            data-testid="ai-panel-input"
            className="h-9 min-w-0 flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 font-mono text-xs text-[var(--text)] placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--accent-cyan)] focus-visible:outline-none"
          />
          <button
            type="submit"
            aria-label="Send prompt"
            data-testid="ai-panel-submit"
            className="tactile-press inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] hover:opacity-90"
          >
            <Send className="size-3.5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </aside>
  );
}
