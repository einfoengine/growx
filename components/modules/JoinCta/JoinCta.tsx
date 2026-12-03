import type { ReactNode } from "react";
import { Check } from "lucide-react";
import ModuleTitle from "@/components/elements/ModuleTitle";
import PlanButton from "@/components/modules/Pricing/PlanButton";

const REASONS = [
  "Founding-partner pricing before public rates settle",
  "Every deliverable ships 100% white-label",
  "Fixed prices with clear SLAs, never a quote",
  "Cancel anytime, no lock-in, no card to start",
];

/** Closing section: the reasons not to wait, plus the free-signup handoff. */
export default function JoinCta({ title, moduleTitle }: { title?: ReactNode; moduleTitle?: string } = {}) {
  return (
    <section
      id="gw-pricing-join"
      className="relative isolate overflow-hidden bg-background text-foreground"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[560px] -translate-x-1/2 rounded-full bg-ghl-yellow/30 blur-[120px]" />
      <div className="container-1200 text-center gw-section">
        {title}
        {moduleTitle && <ModuleTitle id="gw-join-cta-module-title">{moduleTitle}</ModuleTitle>}

        <ul className={`mx-auto grid max-w-2xl grid-cols-1 gap-3 text-left sm:grid-cols-2 ${title || moduleTitle ? "mt-0" : "mt-10"}`}>
          {REASONS.map((r) => (
            <li key={r} className="card-ink flex items-start gap-3 px-4 py-3">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-[#03101d] bg-ghl-green">
                <Check size={11} strokeWidth={3.5} className="text-[#03101d]" aria-hidden="true" />
              </span>
              <span className="font-heading text-sm font-medium">{r}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PlanButton label="Join free" planKey="free" id="gw-plan-button-free-join" className="btn btn-brand cta-attention" />
          <PlanButton label="Book a call" href="#book" className="btn btn-secondary" />
        </div>
      </div>
    </section>
  );
}
