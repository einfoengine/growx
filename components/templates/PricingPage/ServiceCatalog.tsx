"use client";

import { Check, Plus, ArrowDown } from "lucide-react";
import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";
import { accentTile } from "@/lib/ui/accents";
import { PRICING_SERVICES, type PricingService } from "@/lib/config/pricing";
import { useCart } from "@/lib/cart/useCart";

function usd(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}

function priceLabel(s: PricingService): string {
  const unit = s.unit ? ` ${s.unit}` : "";
  return s.billing === "monthly" ? `${usd(s.price)}${unit} / mo` : `${usd(s.price)}${unit}`;
}

/** The catalog: every service as a card with its fixed price and a one-click
 *  add to cart. The cart total and estimate update live in the calculator and
 *  the header cart. */
export default function ServiceCatalog() {
  const { hasService, addService, removeService } = useCart();

  return (
    <section id="gw-pricing-services" className="relative isolate bg-surface text-foreground">
      <div className="container-1200 px-6 sm:px-8 py-24 sm:py-28 lg:py-32">
        <SectionTitle
          eyebrow="The catalog"
          headline={[
            { type: "text", value: "Add the " },
            { type: "highlight", value: "services you sell." },
          ]}
          sub="Every service carries one fixed price. Add what you need to your cart and the calculator below shows your total."
        />

        <ul className="mt-14 flex flex-wrap justify-center gap-5 [&>*]:w-full sm:[&>*]:w-[calc(50%-0.625rem)] lg:[&>*]:w-[calc(33.333%-0.834rem)]">
          {PRICING_SERVICES.map((s, i) => {
            const inCart = hasService(s.slug);
            return (
              <li
                key={s.slug}
                className={`card-ink card-lift flex flex-col p-6 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)] ${
                  inCart ? "ring-4 ring-brand/30" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex size-12 shrink-0 items-center justify-center rounded-xl font-heading text-xl font-bold ${accentTile(i)}`}
                  >
                    {s.title.charAt(0)}
                  </span>
                  <span className="rounded-full border-2 border-[#03101d] bg-ghl-yellow px-3 py-1 font-heading text-sm font-bold text-[#03101d]">
                    {priceLabel(s)}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold tracking-tight text-foreground">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.intro}</p>

                <ul className="mb-6 mt-4 space-y-2">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[13px] leading-snug text-foreground/75">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-ghl-green text-[#03101d]">
                        <Check size={10} strokeWidth={4} aria-hidden="true" />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => (inCart ? removeService(s.slug) : addService(s.slug))}
                  aria-pressed={inCart}
                  className={`mt-auto inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-2.5 font-heading text-sm font-semibold transition ${
                    inCart
                      ? "border-2 border-[#03101d] bg-ghl-green text-[#03101d] hover:opacity-90"
                      : "bg-gradient-cta text-cta-fg hover:opacity-90"
                  }`}
                >
                  {inCart ? (
                    <>
                      <Check size={16} aria-hidden="true" /> Added
                    </>
                  ) : (
                    <>
                      <Plus size={16} aria-hidden="true" /> Add to cart
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 flex items-center justify-center gap-2 text-sm text-muted">
          <ArrowDown size={15} className="text-brand" aria-hidden="true" />
          See your estimate below
        </p>
      </div>
    </section>
  );
}
