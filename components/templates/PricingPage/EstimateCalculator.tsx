"use client";

import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";
import { TIERS, TIER_ORDER, buildEstimate, breakEven, type TierKey } from "@/lib/config/pricing";
import { useCart } from "@/lib/cart/useCart";

export type PlanInfo = { key: TierKey; name: string; features: string[] };

function usd(n: number): string {
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

/** The estimate: pick a membership, pull in the services from the cart, and see
 *  the fixed cost with growX, any partner discount, and the benefits. All
 *  figures come from the shared pricing config. */
export default function EstimateCalculator({ plans }: { plans: PlanInfo[] }) {
  const { plan, services, setPlan, removeService } = useCart();
  const activePlan: TierKey = plan ?? "free";
  const est = buildEstimate(activePlan, services);
  const planInfo = plans.find((p) => p.key === activePlan);
  const hasServices = services.length > 0;
  const discountSaved = est.lines.reduce((t, l) => t + (l.service.price - l.ourPrice), 0);

  return (
    <section id="gw-pricing-estimate" className="relative isolate bg-background text-foreground">
      <div className="container-1200 px-6 sm:px-8 py-24 sm:py-28 lg:py-32">
        <SectionTitle
          eyebrow="Your estimate"
          headline={[
            { type: "text", value: "Build your plan, " },
            { type: "highlight", value: "see the math." },
          ]}
          sub="Choose a membership and your services. We show your fixed cost with growX. What you charge your client is up to you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
          {/* Left: build the order */}
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-widest text-muted">
              1. Choose your membership
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {TIER_ORDER.map((key) => {
                const tier = TIERS[key];
                const active = key === activePlan;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPlan(key)}
                    aria-pressed={active}
                    className={`card-ink card-lift flex flex-col items-start p-4 text-left hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)] ${
                      active ? "bg-gradient-brand text-white" : ""
                    }`}
                  >
                    <span className={`font-heading text-sm font-bold ${active ? "text-white" : "text-foreground"}`}>{tier.name}</span>
                    <span className={`mt-1 font-mono text-xs ${active ? "text-white/85" : "text-muted"}`}>
                      {tier.fee === 0 ? "$0" : `${usd(tier.fee)}/mo`}
                    </span>
                    {tier.discount > 0 && (
                      <span className={`mt-1 rounded-full border-2 border-[#03101d] px-2 text-[11px] font-bold text-[#03101d] ${active ? "bg-ghl-yellow" : "bg-ghl-green"}`}>
                        {Math.round(tier.discount * 100)}% off
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {/* Break-even, from the shared pricing math: the single line that
                answers "when does the fee pay for itself?" */}
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Standard pays for itself at {usd(breakEven("standard"))} a month of
              orders. VIP at {usd(breakEven("vip"))}.
            </p>

            <p className="mt-8 font-label text-xs font-semibold uppercase tracking-widest text-muted">
              2. Your services
            </p>
            {hasServices ? (
              <ul className="mt-4 card-ink divide-y divide-border overflow-hidden">
                {est.lines.map(({ service, ourPrice }) => (
                  <li key={service.slug} className="flex items-center justify-between gap-3 px-4 py-3">
                    <span className="min-w-0">
                      <span className="block truncate font-heading text-sm font-semibold text-foreground">{service.title}</span>
                      <span className="font-mono text-xs text-muted">
                        {usd(ourPrice)}
                        {service.billing === "monthly" ? "/mo" : " one-off"}
                        {est.discount > 0 && <span className="text-brand"> after {Math.round(est.discount * 100)}% off</span>}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeService(service.slug)}
                      aria-label={`Remove ${service.title}`}
                      className="shrink-0 rounded-full p-1.5 text-muted transition-colors hover:bg-red-500/10 hover:text-red-500"
                    >
                      <X size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4 rounded-xl border-2 border-dashed border-[#03101d] bg-surface px-4 py-8 text-center text-sm font-medium text-muted">
                No services yet. Add them from the catalog above.
              </div>
            )}
          </div>

          {/* Right: the verdict */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-xl border-2 border-[#03101d] bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,#123fbf_0%,#06205e_45%,#03101d_100%)] text-white shadow-[6px_6px_0_var(--ink)]">
              {hasServices ? (
                <>
                  <div className="bg-white/5 px-6 py-6 text-center">
                    <p className="font-label text-[11px] font-semibold uppercase tracking-widest text-white/80">
                      Your cost with growX
                    </p>
                    <p className="mt-2 inline-block -rotate-1 rounded-xl border-2 border-[#03101d] bg-ghl-yellow px-5 py-1 font-heading text-4xl font-bold text-[#03101d]">
                      {usd(est.monthlyWithUs)}
                      <span className="text-lg">/mo</span>
                    </p>
                    {est.oneOffWithUs > 0 && (
                      <p className="mt-2 font-mono text-sm font-semibold text-white">+ {usd(est.oneOffWithUs)} one-off</p>
                    )}
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {discountSaved > 0
                        ? `Your ${TIERS[activePlan].name} discount takes ${usd(discountSaved)} off these orders. `
                        : ""}
                      Fixed prices, confirmed before we start. No hires, no payroll.
                    </p>
                  </div>
                </>
              ) : (
                <div className="px-6 py-10 text-center">
                  <p className="font-heading text-lg font-bold">Your estimate appears here</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    Add a service from the catalog above to see your fixed monthly and one-off
                    cost with growX.
                  </p>
                  <a
                    href="#gw-pricing-services"
                    className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-cta px-5 py-2.5 font-heading text-sm font-semibold text-cta-fg"
                  >
                    Browse the catalog
                  </a>
                </div>
              )}

              <div className="px-6 py-6">
                <p className="font-label text-[11px] font-semibold uppercase tracking-widest text-white/50">
                  What you get
                </p>
                <ul className="mt-3 space-y-2">
                  {[
                    ...(planInfo?.features.filter((f) => !/white-label/i.test(f)).slice(0, 4) ?? []),
                    "100% white-label, full commercial rights",
                    "Fixed prices, cancel anytime",
                  ].map(
                    (b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-white/80">
                        <Check size={15} strokeWidth={3} className="mt-0.5 shrink-0 text-ghl-green" aria-hidden="true" />
                        {b}
                      </li>
                    ),
                  )}
                </ul>

                <Link
                  href="/checkout"
                  className="cta-attention mt-6 inline-flex w-full items-center justify-center rounded-full border-2 border-[#03101d] bg-white px-6 py-3 font-heading text-sm font-bold text-[#03101d]"
                  aria-disabled={!hasServices && activePlan === "free"}
                >
                  Proceed to checkout
                  <ArrowRight size={16} className="ml-1.5" aria-hidden="true" />
                </Link>
                <p className="mt-3 text-center text-xs text-white/45">
                  Figures are a guide. You confirm and pay for each order inside
                  the partner portal, never before.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
