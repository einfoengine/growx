import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";

/** Second door on the home and services pages: the founder's own presence,
 *  offered after the fulfillment story, never in the hero. */
export default function FounderPresenceBand() {
  return (
    <section id="gw-mod-founder-presence" className="border-b border-border bg-surface py-14 sm:py-16">
      <div className="container-1200">
        <div className="relative isolate grid items-center gap-6 overflow-hidden rounded-2xl border-2 border-[#03101d] bg-ghl-green p-6 text-[#03101d] shadow-[8px_8px_0_rgba(3,16,29,0.85)] sm:p-8 lg:grid-cols-[1.4fr_auto] lg:gap-10">
          <span aria-hidden="true" className="absolute -right-16 -bottom-20 -z-10 h-56 w-56 rounded-full bg-white/30 blur-2xl" />
          <div className="flex gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-[#03101d] bg-white">
              <Megaphone size={20} aria-hidden="true" />
            </span>
            <div>
              <p className="font-heading text-xs font-bold tracking-widest uppercase">For agency founders</p>
              <h2 className="mt-1 font-heading text-2xl leading-tight font-bold text-balance sm:text-3xl">
                Your clients know your work. Does the market know you?
              </h2>
              <p className="mt-2 text-sm text-[#03101d]/80">
                We build and run your personal brand and your agency&apos;s presence: profiles, website, proof,
                content and campaigns. About two hours a month of your time.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
            <Link
              href="/founder-presence"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#03101d] px-5 py-2.5 font-heading text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              See Founder Presence
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="#book"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#03101d] bg-white px-5 py-2 font-heading text-sm font-semibold text-[#03101d] transition-colors hover:bg-white/80"
            >
              Get a free presence audit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
