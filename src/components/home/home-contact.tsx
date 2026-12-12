"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { INQUIRY_LIMITS, validateInquiry } from "@/lib/domain";
import type { InquiryDispatchMode, InquiryFieldErrors, InquiryInput } from "@/types/portfolio";

type Submission = { mode: InquiryDispatchMode; fallbackEmail: string; inquiry: InquiryInput };

const EMPTY: InquiryInput = { name: "", email: "", company: "", message: "" };

function noteText({ fallbackEmail, inquiry }: Submission) {
  return [
    fallbackEmail,
    "",
    `From: ${inquiry.name} (${inquiry.email})`,
    inquiry.company ? `Company: ${inquiry.company}` : null,
    "",
    inquiry.message,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

function mailtoFor({ fallbackEmail, inquiry }: Submission) {
  const subject = inquiry.company
    ? `Portfolio Inquiry (${inquiry.company}) from ${inquiry.name}`
    : `Portfolio Inquiry from ${inquiry.name}`;
  const body = [
    `From: ${inquiry.name} (${inquiry.email})`,
    inquiry.company ? `Company: ${inquiry.company}` : null,
    "",
    inquiry.message,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
  return `mailto:${fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Inquiry form posting to /api/contact; falls back to a pre-filled email when no mail provider is set. */
const FIELD_ORDER = ["name", "email", "company", "message"] as const;

export function HomeContact({ email }: { email: string }) {
  const [form, setForm] = useState<InquiryInput>(EMPTY);
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<Submission | null>(null);
  const [copied, setCopied] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);

  const set = (key: keyof InquiryInput) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((errs) => {
      if (!errs[key]) return errs;
      const next = { ...errs };
      delete next[key];
      return next;
    });
  };

  useEffect(() => {
    if (!done) return;
    doneRef.current?.focus();
  }, [done]);

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
      setSubmitError(`Could not copy automatically. The address is ${email}.`);
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);
    setCopied(false);
    const validation = validateInquiry(form);
    if (!validation.ok) {
      setErrors(validation.errors);
      const first = FIELD_ORDER.find((key) => validation.errors[key]);
      if (first) document.getElementById(`pf-${first}`)?.focus();
      return;
    }
    setErrors({});
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });
      const payload = (await res.json()) as {
        ok?: boolean;
        mode?: InquiryDispatchMode;
        fallbackEmail?: string;
        inquiry?: InquiryInput;
        errors?: InquiryFieldErrors;
        error?: string;
      };
      if (!res.ok || !payload.ok) {
        if (payload.errors) setErrors(payload.errors);
        setSubmitError(payload.error ?? `Couldn’t send automatically. You can email ${email} directly.`);
        return;
      }
      setDone({
        mode: payload.mode ?? "fallback",
        fallbackEmail: payload.fallbackEmail ?? email,
        inquiry: payload.inquiry ?? validation.data,
      });
    } catch {
      setSubmitError(`Network hiccup. Please email ${email} directly.`);
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="pf-form pf-form-done" role="status" tabIndex={-1} ref={doneRef}>
        <p className="pf-form-title">
          {done.mode === "sent" ? "Sent. Thank you!" : "Almost there."}
        </p>
        <p>
          {done.mode === "sent"
            ? "Your note is on its way. I usually reply within a couple of days."
            : "One last step: copy the note, or open your email app with it already written, and hit send."}
        </p>
        {done.mode === "fallback" ? (
          <div className="pf-form-actions">
            <button type="button" className="pf-button" onClick={() => void copyText(noteText(done))}>
              {copied ? "copied" : "copy the note"}
            </button>
            <a className="pf-button pf-button-ghost" href={mailtoFor(done)}>
              open in my email app
            </a>
          </div>
        ) : null}
        {submitError ? <p className="pf-error">{submitError}</p> : null}
        <p className="pf-form-hint">
          Or write to <span className="pf-mono">{done.fallbackEmail}</span>
        </p>
        <button
          type="button"
          className="pf-link-button"
          onClick={() => {
            setDone(null);
            setForm(EMPTY);
            setCopied(false);
          }}
        >
          write another
        </button>
      </div>
    );
  }

  const field = (
    key: keyof InquiryInput,
    label: string,
    props: { type?: string; autoComplete?: string; maxLength: number; optional?: boolean },
  ) => {
    const id = `pf-${key}`;
    const error = errors[key];
    return (
      <div className="pf-field">
        <label htmlFor={id}>
          {label} {props.optional ? <span className="pf-optional">optional</span> : null}
        </label>
        <input
          id={id}
          name={key}
          type={props.type ?? "text"}
          autoComplete={props.autoComplete}
          maxLength={props.maxLength}
          value={form[key] ?? ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => set(key)(e.target.value)}
        />
        {error ? (
          <p id={`${id}-error`} className="pf-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <form className="pf-form" onSubmit={onSubmit} noValidate>
      <p className="pf-form-title">write me a note</p>
      <div className="pf-form-row">
        {field("name", "your name", { autoComplete: "name", maxLength: INQUIRY_LIMITS.nameMax })}
        {field("email", "email", { type: "email", autoComplete: "email", maxLength: INQUIRY_LIMITS.emailMax })}
      </div>
      {field("company", "company", { autoComplete: "organization", maxLength: INQUIRY_LIMITS.companyMax, optional: true })}
      <div className="pf-field">
        <label htmlFor="pf-message">what are we building?</label>
        <textarea
          id="pf-message"
          name="message"
          rows={5}
          maxLength={INQUIRY_LIMITS.messageMax}
          value={form.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "pf-message-error" : undefined}
          onChange={(e) => set("message")(e.target.value)}
        />
        {errors.message ? (
          <p id="pf-message-error" className="pf-error" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>
      {submitError ? (
        <div className="pf-error-block" role="alert">
          <p className="pf-error">{submitError}</p>
          <button type="button" className="pf-link-button" onClick={() => void copyText(email)}>
            {copied ? "copied" : `copy ${email}`}
          </button>
        </div>
      ) : null}
      <button type="submit" className="pf-button" disabled={sending}>
        {sending ? "sending…" : "send it"}
      </button>
    </form>
  );
}
