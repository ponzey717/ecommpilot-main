"use client";

import { useState } from "react";

export function NewsletterBox() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "limited">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState("sending");
    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), website: form.get("website") }),
      });
      setState(response.ok ? "sent" : response.status === 429 ? "limited" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-2" aria-labelledby="newsletter-heading">
      <p id="newsletter-heading" className="footer-heading">Weekly eBay seller newsletter</p>
      <p className="text-sm leading-6 text-[var(--muted)]">Fee changes and one practical tip each week. Unsubscribe any time.</p>
      {state === "sent" ? (
        <p role="status" className="text-sm font-bold text-[var(--navy)]">Check your inbox and click the link to confirm.</p>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input id="newsletter-email" name="email" type="email" required autoComplete="email" maxLength={254} placeholder="you@example.com" className="tool-control min-w-0 flex-1" />
            <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <button type="submit" className="button button-primary" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Subscribe"}</button>
          </div>
          {state === "error" ? <p role="alert" className="text-sm text-[var(--muted)]">We could not sign you up just now. Please try again soon.</p> : null}
          {state === "limited" ? <p role="alert" className="text-sm text-[var(--muted)]">Too many tries. Please wait a few minutes.</p> : null}
        </>
      )}
    </form>
  );
}
