"use client";

import { useActionState } from "react";
import { track } from "@/lib/analytics";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { submitContact, type ContactState } from "./actions";

const INITIAL: ContactState = { status: "idle", message: "" };

const NEEDS = [
  "Websites & Funnels",
  "SEO & AEO",
  "Meta Ads & PPC",
  "Content & Social",
  "Video",
  "HighLevel Services",
  "Not sure yet",
];

const INPUT =
  "w-full rounded-lg border-2 border-foreground/15 bg-background px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted hover:border-foreground/30 focus:border-brand focus:outline-none aria-invalid:border-red-500";
const LABEL = "mb-1.5 block font-heading text-xs font-semibold text-foreground";

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
      {text}
    </p>
  );
}

export default function ContactForm() {
  const [state, action, pending] = useActionState(
    async (prev: Awaited<ReturnType<typeof submitContact>>, fd: FormData) => {
      const res = await submitContact(prev, fd);
      if (res.status === "success") track("generate_lead", { form: "contact" });
      return res;
    },
    INITIAL,
  );
  const err = state.fieldErrors ?? {};

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-4 py-10 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-[#03101d] bg-ghl-green">
          <CheckCircle2 size={26} className="text-[#03101d]" aria-hidden="true" />
        </span>
        <p className="font-heading text-xl font-bold text-foreground">Message sent</p>
        <p className="max-w-sm text-sm text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="contact-name" className={LABEL}>Your name *</label>
        <input
          id="contact-name"
          name="name"
          required
          autoComplete="name"
          className={INPUT}
          aria-invalid={!!err.name}
          aria-describedby={err.name ? "contact-name-error" : undefined}
        />
        <FieldError id="contact-name-error" text={err.name} />
      </div>
      <div>
        <label htmlFor="contact-email" className={LABEL}>Work email *</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={INPUT}
          aria-invalid={!!err.email}
          aria-describedby={err.email ? "contact-email-error" : undefined}
        />
        <FieldError id="contact-email-error" text={err.email} />
      </div>
      <div>
        <label htmlFor="contact-company" className={LABEL}>Agency name</label>
        <input id="contact-company" name="company" autoComplete="organization" className={INPUT} />
      </div>
      <div>
        <label htmlFor="contact-phone" className={LABEL}>Phone</label>
        <input id="contact-phone" name="phone" type="tel" autoComplete="tel" className={INPUT} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="contact-need" className={LABEL}>What do you need help with?</label>
        <select id="contact-need" name="need" defaultValue="" className={INPUT}>
          <option value="" disabled>
            Pick one
          </option>
          {NEEDS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="contact-message" className={LABEL}>Tell us what you sell and where delivery hurts *</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          className={`${INPUT} resize-y`}
          aria-invalid={!!err.message}
          aria-describedby={err.message ? "contact-message-error" : undefined}
        />
        <FieldError id="contact-message-error" text={err.message} />
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">We reply within one business day. No spam, no list.</p>
        <button
          type="submit"
          disabled={pending}
          className="cta-attention inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3 font-heading text-sm font-semibold text-white transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>

      {state.status === "error" && (
        <p role="alert" className="rounded-lg border-2 border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-400/40 dark:bg-red-500/10 dark:text-red-300 sm:col-span-2">
          {state.message}
        </p>
      )}
    </form>
  );
}
