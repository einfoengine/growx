"use client";

import { useActionState } from "react";
import { track } from "@/lib/analytics";
import { HAS_TRACKING, reopenCookieConsent } from "@/components/elements/Analytics";
import { subscribeToNewsletter } from "@/components/modules/Newsletter/actions";
import { INITIAL_NEWSLETTER_STATE } from "@/components/modules/Newsletter/state";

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
  const [state, formAction, pending] = useActionState(
    async (prev: Awaited<ReturnType<typeof subscribeToNewsletter>>, fd: FormData) => {
      const res = await subscribeToNewsletter(prev, fd);
      if (res.status === "success") track("generate_lead", { form: "newsletter_footer" });
      return res;
    },
    INITIAL_NEWSLETTER_STATE,
  );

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
            className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs text-white transition-colors placeholder:text-gray-500 hover:border-white/25 focus:border-brand focus:outline-hidden"
          />
          <button
            type="submit"
            disabled={pending}
            className="shrink-0 rounded-full border-2 border-[#03101d] bg-ghl-yellow px-5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-[#03101d] shadow-[0_12px_28px_rgba(255,188,0,0.25)] transition-[filter] hover:brightness-105 disabled:opacity-60"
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
