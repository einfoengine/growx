import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { getPricing } from "@/lib/content";
import ScrollFadeIn from "@/components/elements/ScrollFadeIn";
import ModuleTitle from "@/components/elements/ModuleTitle";
import PlanButton from "./PlanButton";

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

        {/* Compact plan cards */}
        <ScrollFadeIn delay={0.2}>
        <div className={`mx-auto ${title || moduleTitle ? "mt-0" : "mt-10"} grid max-w-6xl items-stretch gap-6 lg:grid-cols-3`}>
          {data.tiers.map((tier) => {
            const featured = !!tier.highlighted;
            return (
              <div
                key={tier.id}
                className={`relative isolate flex h-full flex-col p-7 ${
                  featured
                    ? "rounded-xl border-2 border-[#03101d] bg-[radial-gradient(120%_90%_at_50%_0%,#1f56d6_0%,#0b2a7a_55%,#06205e_100%)] text-white shadow-[0_24px_60px_rgba(18,63,191,0.35)] lg:-translate-y-3"
                    : "card-ink"
                }`}
              >

                {/* Persona + tier pill, with a Popular tag on the featured plan. */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-heading text-xl font-bold tracking-tight">
                      {tier.persona ?? tier.name}
                    </h3>
                    <span className={featured ? "rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white" : "badge-brand"}>{tier.name}</span>
                  </div>
                  {featured && !hidePopularBadge && (
                    <span className="shrink-0 rotate-3 rounded-full border-2 border-[#03101d] bg-ghl-yellow px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wide text-[#03101d]">
                      Popular
                    </span>
                  )}
                </div>

                <p className={`mt-2.5 text-sm ${featured ? "text-white/60" : "text-muted"}`}>
                  {tier.description}
                </p>

                <div className="mt-6 flex items-end gap-3">
                  <span className="font-heading text-5xl font-bold leading-none tracking-tight">
                    {tier.price}
                  </span>
                  <div className="pb-1 text-sm leading-snug">
                    <div className={featured ? "text-white/70" : "text-foreground/70"}>
                      per month
                    </div>
                    <div className={featured ? "text-white/45" : "text-muted"}>
                      {tier.price === "$0" ? "free forever" : "billed monthly"}
                    </div>
                  </div>
                </div>

                {/* Feature list */}
                <ul
                  className={`mt-7 space-y-3 border-t pt-7 ${
                    featured ? "border-white/15" : "border-border"
                  }`}
                >
                  {tier.features.map((feature, i) => {
                    const isLead = i === 0 && feature.startsWith("Everything");
                    const leadColor = featured ? "text-background" : "text-foreground";
                    const bodyColor = featured
                      ? "text-background/80"
                      : "text-foreground/80";
                    return (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[#03101d] bg-ghl-green">
                          <Check size={11} strokeWidth={3.5} className="text-[#03101d]" aria-hidden="true" />
                        </span>
                        <span
                          className={`text-sm ${
                            isLead ? `font-semibold ${leadColor}` : bodyColor
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto pt-8">
                  {/* "#onboard-<plan>" opens the onboarding modal; anything else
                      (e.g. "#book") renders as a plain link. */}
                  <PlanButton
                    label={tier.cta.label}
                    planKey={
                      tier.cta.href.startsWith("#onboard-")
                        ? tier.cta.href.replace("#onboard-", "")
                        : undefined
                    }
                    href={
                      tier.cta.href.startsWith("#onboard-")
                        ? undefined
                        : tier.cta.href
                    }
                    className={`btn w-full ${
                      featured
                        ? "cta-attention border-2 border-[#03101d] bg-white px-8 py-4 text-base text-[#03101d] hover:bg-ghl-yellow"
                        : "btn-secondary"
                    }`}
                  />
                  <a
                    href="#book"
                    className={`mt-4 block text-center text-sm transition-colors ${
                      featured
                        ? "text-white/50 hover:text-white"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    Need higher limits?
                  </a>
                </div>
              </div>
            );
          })}
        </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
