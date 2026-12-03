"use client";

import { useActionState } from "react";
import { HAS_TRACKING, reopenCookieConsent } from "@/components/elements/Analytics";
import {
  INITIAL_NEWSLETTER_STATE,
  subscribeToNewsletter,
} from "@/components/modules/Newsletter/actions";

const LINK_CLASS =
  "inline-block text-xs text-gray-500 transition-all duration-300 hover:pl-1 hover:text-white";

export function CookieSettingsButton() {
  if (!HAS_TRACKING) return null;
  return (
    <li>
      <button type="button" onClick={reopenCookieConsent} className={`${LINK_CLASS} text-left`}>
        Cookie settings
      </button>
    </li>
  );
}

type NewsletterCopy = { heading: string; body: string; placeholder: string; cta: string };

export function FooterNewsletter({ copy }: { copy: NewsletterCopy }) {
  const [state, formAction, pending] = useActionState(subscribeToNewsletter, INITIAL_NEWSLETTER_STATE);

  return (
    <div className="w-full lg:max-w-md">
      <h2 className="mb-2 font-heading text-[14px] font-bold uppercase tracking-[0.5px] text-white">
        {copy.heading}
      </h2>
      <p className="mb-4 text-xs text-gray-500">{copy.body}</p>
      {state.status === "success" ? (
        <p role="status" className="text-xs text-white">{state.message}</p>
      ) : (
        <form action={formAction} className="flex gap-2">
          <label htmlFor="footer-newsletter-email" className="sr-only">
            Your agency email
          </label>
          <input
            id="footer-newsletter-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={copy.placeholder}
            aria-invalid={state.status === "error"}
            aria-describedby={state.status === "error" ? "footer-newsletter-error" : undefined}
            className="min-w-0 flex-1 border border-white/10 bg-white/2 px-4 py-2 text-xs text-white transition-colors placeholder:text-gray-600 hover:border-white/20 focus:border-brand/50 focus:outline-hidden"
          />
          <button
            type="submit"
            disabled={pending}
            className="shrink-0 bg-[#3d4aff] px-5 py-2 font-heading text-xs font-semibold uppercase tracking-wider text-white shadow-[0_12px_28px_rgba(61,74,255,0.42)] transition-[filter] hover:brightness-110 disabled:opacity-60"
          >
            {copy.cta}
          </button>
        </form>
      )}
      {state.status === "error" && (
        <p id="footer-newsletter-error" role="alert" className="mt-2 text-[11px] text-red-400">
          {state.message}
        </p>
      )}
      <p className="mt-3 text-[11px] leading-relaxed text-gray-600">
        No spam. Unsubscribe anytime. We never share your email. See the{" "}
        <a href="/privacy" className="text-gray-500 underline underline-offset-2 hover:text-white">
          privacy policy
        </a>
        .
      </p>
    </div>
  );
}
