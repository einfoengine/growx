"use client";

import { useActionState, useId } from "react";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { track } from "@/lib/analytics";
import { subscribeToNewsletter } from "./actions";
import { INITIAL_NEWSLETTER_STATE } from "./state";

/** Mid-page soft conversion for visitors who are interested but not ready to
 *  join: the same free playbooks the footer offers, placed where intent peaks
 *  (right after the work). */
export default function PlaybookBand() {
  const uid = useId();
  const [state, action, pending] = useActionState(
    async (prev: Awaited<ReturnType<typeof subscribeToNewsletter>>, fd: FormData) => {
      const res = await subscribeToNewsletter(prev, fd);
      if (res.status === "success") track("generate_lead", { form: "playbooks_band" });
      return res;
    },
    INITIAL_NEWSLETTER_STATE,
  );

  return (
    <section id="gw-mod-playbooks" className="border-b border-border bg-surface py-14 sm:py-16">
      <div className="container-1200">
        <div className="relative isolate grid items-center gap-6 overflow-hidden rounded-2xl border-2 border-[#03101d] bg-ghl-yellow p-6 text-[#03101d] shadow-[8px_8px_0_rgba(3,16,29,0.85)] sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          <span aria-hidden="true" className="absolute -right-16 -bottom-20 -z-10 h-56 w-56 rounded-full bg-white/35 blur-2xl" />
          <div className="flex gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-[#03101d] bg-white">
              <BookOpen size={20} aria-hidden="true" />
            </span>
            <div>
              <p className="font-heading text-xs font-bold tracking-widest uppercase">Free for agencies</p>
              <h2 className="mt-1 font-heading text-2xl leading-tight font-bold text-balance sm:text-3xl">
                Not ready to hand work off yet? Take the playbooks.
              </h2>
              <p className="mt-2 text-sm text-[#03101d]/80">
                White-label SOPs, pricing sheets and HighLevel snapshots, straight to your inbox.
              </p>
            </div>
          </div>

          {state.status === "success" ? (
            <p role="status" className="flex items-center gap-2 rounded-xl border-2 border-[#03101d] bg-white p-4 text-sm font-semibold">
              <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 text-ghl-green" />
              {state.message}
            </p>
          ) : (
            <form action={action}>
              <label htmlFor={`${uid}-email`} className="sr-only">
                Your agency email
              </label>
              <div className="sr-only" aria-hidden="true">
                <input name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="flex flex-col gap-2 rounded-2xl border-2 border-[#03101d] bg-white p-1.5 sm:flex-row sm:rounded-full">
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Your agency email"
                  aria-invalid={state.status === "error" || undefined}
                  aria-describedby={state.status === "error" ? `${uid}-err` : undefined}
                  className="min-w-0 flex-1 rounded-full bg-transparent px-4 py-2.5 text-sm text-[#03101d] placeholder:text-[#03101d]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#03101d] px-5 py-2.5 font-heading text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {pending ? "Sending…" : "Send me the playbooks"}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
              {state.status === "error" ? (
                <p id={`${uid}-err`} role="alert" className="mt-2 text-xs font-semibold text-red-700">
                  {state.message}
                </p>
              ) : (
                <p className="mt-2 text-xs text-[#03101d]/70">No spam. Unsubscribe anytime.</p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
