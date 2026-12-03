import { ArrowRight, Check, Sparkles, X } from "lucide-react";
import ScrollFadeIn from "@/components/elements/ScrollFadeIn";
import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";

const GENERATED = [
  "A first draft that looks finished",
  "The same output their competitor got",
  "Nobody accountable when it underperforms",
];

const DELIVERED = [
  { title: "Industry judgment", body: "Built around what converts in your client's market, not what merely looks done." },
  { title: "Specialists, not prompts", body: "Made by people who have done this work every day since 2019, whatever tools speed it up." },
  { title: "Reviewed before your client sees it", body: "Every order passes internal QA, with revisions until it's right." },
];

/** Positioning for the AI era: anyone can generate, few can deliver work
 *  that wins and keeps clients. Sits right after the portfolio, which is the
 *  evidence for the claim. */
export default function AiEra() {
  return (
    <section
      id="gw-mod-ai-era"
      data-band="dark"
      data-nav-theme="dark"
      className="relative isolate overflow-hidden border-b border-border bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,#123fbf_0%,#06205e_45%,#04162b_100%)] text-foreground gw-section"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-[8%] -z-10 h-72 w-72 rounded-full bg-ghl-green/20 blur-[110px]" />
      <div className="container-1200">
        <SectionTitle
          id="gw-mod-ai-era-title"
          eyebrow="Delivery in the age of AI"
          headline={[
            { type: "text", value: "AI made average free.\nClients pay for " },
            { type: "highlight", value: "exceptional." },
          ]}
          sub="Your clients can generate a website, a post or an ad in seconds. What they can't generate is judgment: what converts in their market, what fits their brand, what's worth shipping. That gap is what your agency sells, and the one we fill."
        />

        <ScrollFadeIn delay={0.2}>
          <div className="relative grid gap-5 lg:grid-cols-[1fr_1.35fr] lg:items-stretch">
            {/* What AI alone hands the client. */}
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8">
              <p className="flex items-center gap-2 font-heading text-xs font-bold tracking-widest text-white/60 uppercase">
                <Sparkles size={14} aria-hidden="true" />
                Generated in seconds
              </p>
              <ul className="mt-5 space-y-4">
                {GENERATED.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-sm text-white/65 sm:text-base">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-500/15 text-red-300">
                      <X size={13} aria-hidden="true" />
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-sm text-white/55">
                Good enough to try. Not good enough to win, or keep, a client.
              </p>
            </div>

            <span
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-[#03101d] bg-ghl-yellow text-[#03101d] lg:grid lg:left-[42.5%]"
            >
              <ArrowRight size={20} />
            </span>

            {/* What the agency delivers with growX behind it. */}
            <div className="rounded-2xl border-2 border-[#03101d] bg-white p-6 text-[#03101d] shadow-[10px_10px_0_rgba(3,16,29,0.55)] sm:p-8">
              <p className="inline-flex -rotate-2 rounded-full border-2 border-[#03101d] bg-ghl-green px-3 py-1 font-heading text-xs font-bold">
                Delivered by your agency, with growX
              </p>
              <ul className="mt-5 space-y-5">
                {DELIVERED.map((d) => (
                  <li key={d.title} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-[#03101d] bg-ghl-yellow">
                      <Check size={14} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-heading text-base font-bold sm:text-lg">{d.title}</span>
                      <span className="mt-0.5 block text-sm text-[#03101d]/70">{d.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollFadeIn>

        <p className="mt-10 text-center font-heading text-lg font-semibold text-balance text-foreground sm:text-xl">
          The agencies that stay ahead won&apos;t be the ones using AI. Everyone will.{" "}
          <span className="text-ghl-yellow">They&apos;ll be the ones delivering what AI can&apos;t.</span>
        </p>
      </div>
    </section>
  );
}
