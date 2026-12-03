import type { ReactNode } from "react";
import { getPricing } from "@/lib/content";
import ScrollFadeIn from "@/components/elements/ScrollFadeIn";
import ModuleTitle from "@/components/elements/ModuleTitle";
import PlanCards from "./PlanCards";
import { offerActive } from "@/lib/config/pricing";

/** Homepage pricing cards. Tiers come from data/modules/pricing.json — the same
 *  source the service-page <Pricing> module and the onboarding modal read, so
 *  names and prices cannot drift apart across the funnel. */
export default async function PricingPlans({
  noPaddingBottom,
  // On by default: a new program has no "popular" tier to point at yet.
  hidePopularBadge = true,
  moduleTitle,
  title,
}: {
  noPaddingBottom?: boolean;
  /** Suppress the "Popular" tag but keep the featured card's blue lift.
   *  Used on /pricing, where the savings calculator recommends a tier so the
   *  page never has to stamp a manufactured badge on a new program. */
  hidePopularBadge?: boolean;
  moduleTitle?: string;
  title?: ReactNode;
} = {}) {
  const data = await getPricing();

  return (
    <section
      id="gw-mod-pricing"
      // Surface, so the offer band separates from white SisterBrands above and
      // white Comparison below (the tier cards pop on the tinted ground).
      className="relative isolate overflow-hidden border-b border-border bg-surface text-foreground"
    >
      {/* Faint grid + soft brand glow backdrop. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(10,10,10,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,10,0.04)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_80%_55%_at_50%_15%,#000,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 left-1/2 -top-20 h-72 w-300 max-w-none -translate-x-1/2 bg-brand/8 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-ghl-yellow/25 blur-[120px]"
      />

      <div className={`container-1200 gw-section${noPaddingBottom ? " pb-0" : ""}`}>
        {title}
        {moduleTitle && <ModuleTitle id="gw-pricing-module-title">{moduleTitle}</ModuleTitle>}

        <ScrollFadeIn delay={0.2}>
          <div className={title || moduleTitle ? "mt-0" : "mt-10"}>
            <PlanCards tiers={data.tiers} hidePopularBadge={hidePopularBadge} offerAtBuild={offerActive()} />
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
