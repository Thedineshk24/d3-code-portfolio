"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INQUIRY_LIMITS, validateInquiry } from "@/lib/domain";
import type {
  InquiryDispatchMode,
  InquiryFieldErrors,
  InquiryInput,
  PortfolioOwner,
} from "@/types/portfolio";

interface ContactSectionProps {
  readonly owner: PortfolioOwner;
}

interface SubmissionSuccess {
  readonly mode: InquiryDispatchMode;
  readonly fallbackEmail: string;
  readonly inquiry: InquiryInput;
}

const INITIAL_FORM: InquiryInput = {
  name: "",
  email: "",
  company: "",
  message: "",
};

function formatInquirySummary(submission: SubmissionSuccess): string {
  return [
    `To: ${submission.fallbackEmail}`,
    `From: ${submission.inquiry.name} (${submission.inquiry.email})`,
    submission.inquiry.company ? `Company: ${submission.inquiry.company}` : null,
    "",
    submission.inquiry.message,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

export function ContactSection({ owner }: ContactSectionProps) {
  const [form, setForm] = useState<InquiryInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  async function copyText(value: string, target: "email" | "brief") {
    try {
      await navigator.clipboard.writeText(value);
      if (target === "email") {
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 1800);
      } else {
        setCopiedBrief(true);
        window.setTimeout(() => setCopiedBrief(false), 1800);
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const validation = validateInquiry(form);
    if (!validation.ok) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        mode?: InquiryDispatchMode;
        fallbackEmail?: string;
        inquiry?: InquiryInput;
        errors?: InquiryFieldErrors;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setSubmitError(
          payload.error ??
            `Unable to send automatically. You can email ${owner.email} directly.`,
        );
        return;
      }

      setSubmitted({
        mode: payload.mode ?? "fallback",
        fallbackEmail: payload.fallbackEmail ?? owner.email,
        inquiry: payload.inquiry ?? validation.data,
      });
    } catch {
      setSubmitError(
        `Network error while sending. Please email ${owner.email} directly.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const mailtoHref = submitted
    ? `mailto:${submitted.fallbackEmail}?subject=${encodeURIComponent(
        submitted.inquiry.company
          ? `Portfolio Inquiry (${submitted.inquiry.company}) from ${submitted.inquiry.name}`
          : `Portfolio Inquiry from ${submitted.inquiry.name}`,
      )}&body=${encodeURIComponent(formatInquirySummary(submitted))}`
    : `mailto:${owner.email}`;

  return (
    <section
      id="contact"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div className="min-w-0">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--signal-live)]">
            Get in Touch · Direct Contact &amp; Inquiry
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
            Start an Inquiry
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Open to high-impact frontend architecture, engineering leadership,
            design-system craft, and AI-native product collaborations.
          </p>

          <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
              Direct Address
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${owner.email}`}
                className="inline-flex min-w-0 items-center gap-2 rounded font-mono text-sm text-[var(--text)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                style={{ overflowWrap: "anywhere" }}
              >
                <Mail className="size-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{owner.email}</span>
              </a>

              <Button
                type="button"
                variant="secondary"
                size="sm"
                data-testid="copy-email-button"
                onClick={() => copyText(owner.email, "email")}
                className="font-mono text-xs"
              >
                <span key={copiedEmail ? "copied" : "copy"} className="panel-swap inline-flex items-center gap-1.5">
                  {copiedEmail ? (
                    <>
                      <Check className="size-3.5 text-[var(--signal-live)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </span>
              </Button>
            </div>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
          {submitted ? (
            <div data-testid="contact-confirmation" className="surface-reveal space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--signal-live)]">
                <Check className="size-4" aria-hidden="true" />
                <span>
                  {submitted.mode === "sent"
                    ? "Inquiry Delivered"
                    : "Inquiry Validated · Ready to Send"}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-[var(--text)]">
                {submitted.mode === "sent"
                  ? "Thanks — your message is on its way."
                  : "Email provider is not configured locally — send via your mail app or copy below."}
              </h3>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 p-4 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                <p>To: {submitted.fallbackEmail}</p>
                <p>
                  From: {submitted.inquiry.name} ({submitted.inquiry.email})
                </p>
                {submitted.inquiry.company && (
                  <p>Company: {submitted.inquiry.company}</p>
                )}
                <p className="mt-2 whitespace-pre-wrap text-[var(--text)]">
                  {submitted.inquiry.message}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="tactile-press inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--text)] px-4 text-sm font-medium text-[var(--bg)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>Open Email App</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>

                <Button
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    copyText(formatInquirySummary(submitted), "brief")
                  }
                >
                  <span key={copiedBrief ? "copied-brief" : "copy-brief"} className="panel-swap inline-flex items-center gap-2">
                    {copiedBrief ? (
                      <>
                        <Check className="size-4 text-[var(--signal-live)]" aria-hidden="true" />
                        <span>Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-4" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </span>
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    setSubmitted(null);
                    setForm(INITIAL_FORM);
                  }}
                >
                  Send another
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              data-testid="contact-form"
              className="space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block font-mono text-xs text-[var(--text-muted)]"
                  >
                    Name *
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    required
                    maxLength={INQUIRY_LIMITS.nameMax}
                    value={form.name}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--accent)] focus-visible:outline-none"
                  />
                  {errors.name && (
                    <p
                      data-testid="error-name"
                      className="mt-1 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block font-mono text-xs text-[var(--text-muted)]"
                  >
                    Email *
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    required
                    maxLength={INQUIRY_LIMITS.emailMax}
                    value={form.email}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--accent)] focus-visible:outline-none"
                  />
                  {errors.email && (
                    <p
                      data-testid="error-email"
                      className="mt-1 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-company"
                  className="block font-mono text-xs text-[var(--text-muted)]"
                >
                  Company / Team (optional)
                </label>
                <input
                  id="inquiry-company"
                  name="company"
                  type="text"
                  maxLength={INQUIRY_LIMITS.companyMax}
                  value={form.company ?? ""}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, company: event.target.value }))
                  }
                  placeholder="Organization or project"
                  aria-invalid={Boolean(errors.company)}
                  className="mt-1.5 h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--accent)] focus-visible:outline-none"
                />
                {errors.company && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.company}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="inquiry-message"
                    className="block font-mono text-xs text-[var(--text-muted)]"
                  >
                    Message *
                  </label>
                  <span className="tabular-nums font-mono text-[11px] text-[var(--text-subtle)]">
                    {form.message.length}/{INQUIRY_LIMITS.messageMax}
                  </span>
                </div>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={4}
                  required
                  maxLength={INQUIRY_LIMITS.messageMax}
                  value={form.message}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, message: event.target.value }))
                  }
                  placeholder="Share context on your team, architecture challenge, or product timeline…"
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--accent)] focus-visible:outline-none"
                />
                {errors.message && (
                  <p
                    data-testid="error-message"
                    className="mt-1 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300"
                >
                  {submitError}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                data-testid="submit-inquiry-button"
                className="w-full sm:w-auto"
              >
                <Send className="size-4" aria-hidden="true" />
                <span>{isSubmitting ? "Sending…" : "Send Inquiry"}</span>
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
