"use client";

import { useState, type FormEvent } from "react";
import { SERVICE_TITLES, SITE, WHATSAPP_URL } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

const label = "mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-600";
const field =
  "w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-[15px] text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 focus:ring-4 focus:ring-neutral-900/5";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setStatus("error");
        setMessage(
          json.error ??
            "Something went wrong while sending your enquiry. Please try again or reach us on WhatsApp.",
        );
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("Network error — please check your connection or reach us on WhatsApp.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-3xl border border-neutral-200 bg-neutral-50 p-8 sm:p-10"
      >
        <div className="grid h-12 w-12 place-items-center rounded-full bg-emerald-600 text-white">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-neutral-950">
          Thank you — we’ve got it.
        </h2>
        <p className="mt-3 max-w-md text-neutral-600">
          Your enquiry is with the team. We’ll reply within one working day. In a hurry? Message us
          on{" "}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-neutral-950 underline underline-offset-4"
          >
            WhatsApp
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex h-11 items-center rounded-full border border-neutral-300 px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-900 transition hover:border-neutral-900"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.04)] sm:p-8 lg:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Name <span className="text-red-500">*</span>
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" maxLength={120} className={field} />
        </div>
        <div>
          <label htmlFor="company" className={label}>
            Company
          </label>
          <input id="company" name="company" type="text" autoComplete="organization" maxLength={160} className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email <span className="text-red-500">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className={label}>
            Service
          </label>
          <select id="service" name="service" defaultValue="" className={field}>
            <option value="">Select a service…</option>
            {SERVICE_TITLES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="details" className={label}>
            Project details <span className="text-red-500">*</span>
          </label>
          <textarea
            id="details"
            name="details"
            required
            rows={6}
            maxLength={4000}
            placeholder="Tell us about your project, timeline, goals…"
            className={`${field} resize-y`}
          />
        </div>

        {/* Honeypot — real visitors never see or fill this */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status === "error" ? (
        <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {message} You can also email{" "}
          <a href={`mailto:${SITE.email}`} className="font-semibold underline">
            {SITE.email}
          </a>
          .
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 inline-flex h-14 w-full items-center justify-center rounded-full bg-neutral-950 px-8 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
