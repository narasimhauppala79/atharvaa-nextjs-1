"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitContactForm, type ContactFormState } from "@/app/actions";

const INTEREST_OPTIONS = [
  "Technology Consulting",
  "AI & Innovation",
  "Talent Solutions",
  "Cost Intelligence",
  "Partnership",
  "Other",
];

const SUBJECT_MAP: Record<string, string> = {
  "cost intelligence": "Cost Intelligence",
  consulting: "Technology Consulting",
  "technology consulting": "Technology Consulting",
  ai: "AI & Innovation",
  "ai innovation": "AI & Innovation",
  talent: "Talent Solutions",
  "talent solutions": "Talent Solutions",
  partnership: "Partnership",
  other: "Other",
};

export default function ContactForm({ subject }: { subject?: string }) {
  const initialState: ContactFormState = { status: "idle", message: "" };
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);
  const successRef = useRef<HTMLDivElement>(null);

  // Preselect Area of Interest from the subject prop
  const resolvedInterest = (() => {
    if (!subject) return "";
    const normalized = decodeURIComponent(subject).toLowerCase().replace(/[-_]/g, " ").trim();
    const label = (SUBJECT_MAP[normalized] ?? normalized).toLowerCase();
    for (const opt of INTEREST_OPTIONS) {
      if (opt.toLowerCase() === label || opt.toLowerCase().includes(label)) {
        return opt;
      }
    }
    return "";
  })();

  const [interest, setInterest] = useState(resolvedInterest);

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div className="contact-form">
        <div className="form-success is-visible" role="status" tabIndex={-1} ref={successRef}>
          {state.message}
        </div>
      </div>
    );
  }

  return (
    <div className="contact-form">
      <form action={formAction}>
        {state.status === "error" && (
          <div className="form-error" role="alert">
            {state.message}
          </div>
        )}
        <div className="form-honeypot" inert>
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
        </div>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            className={`form-control${state.fieldErrors?.name ? " input-error" : ""}`}
            autoComplete="name"
            required
            aria-invalid={state.fieldErrors?.name ? true : undefined}
            aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
          />
          {state.fieldErrors?.name && <p className="form-field-error" id="name-error">{state.fieldErrors.name}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="email">Business Email</label>
          <input
            type="email"
            id="email"
            name="email"
            className={`form-control${state.fieldErrors?.email ? " input-error" : ""}`}
            autoComplete="email"
            required
            aria-invalid={state.fieldErrors?.email ? true : undefined}
            aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
          />
          {state.fieldErrors?.email && <p className="form-field-error" id="email-error">{state.fieldErrors.email}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="company">Company</label>
          <input
            type="text"
            id="company"
            name="company"
            className="form-control"
            autoComplete="organization"
          />
        </div>
        <div className="form-group">
          <label htmlFor="interest">Area of Interest</label>
          <select
            id="interest"
            name="areaOfInterest"
            className={`form-control${state.fieldErrors?.interest ? " input-error" : ""}`}
            required
            aria-invalid={state.fieldErrors?.interest ? true : undefined}
            aria-describedby={state.fieldErrors?.interest ? "interest-error" : undefined}
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
          >
            <option value="">Select an area...</option>
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          {state.fieldErrors?.interest && <p className="form-field-error" id="interest-error">{state.fieldErrors.interest}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className={`form-control${state.fieldErrors?.message ? " input-error" : ""}`}
            required
            aria-invalid={state.fieldErrors?.message ? true : undefined}
            aria-describedby={state.fieldErrors?.message ? "message-error" : undefined}
          />
          {state.fieldErrors?.message && <p className="form-field-error" id="message-error">{state.fieldErrors.message}</p>}
        </div>
        <button
          type="submit"
          className="btn btn--primary"
          style={{ width: "100%" }}
          disabled={pending}
        >
          {pending ? "Sending..." : "Start a Conversation"}
        </button>
      </form>
    </div>
  );
}
