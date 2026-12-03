"use client";

import { useState } from "react";
import { ArrowRight, Calendar, Check, PartyPopper, PiggyBank } from "lucide-react";
import PlanButton from "./PlanButton";
import {
  BILLING,
  BILLING_ORDER,
  NEW_YEAR_OFFER,
  membershipPrice,
  type BillingPeriod,
  type TierKey,
} from "@/lib/config/pricing";
import { useNewYearOffer } from "@/lib/hooks/useNewYearOffer";

export type PlanTier = {
  id: string;
  name: string;
  persona?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: { label: string; href: string };
};

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const pct = (n: number) => `${Math.round(n * 100)}%`;

function BillingToggle({ value, onChange }: { value: BillingPeriod; onChange: (p: BillingPeriod) => void }) {
  return (
    <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-full border-2 border-ink bg-background p-1">
      {BILLING_ORDER.map((key) => {
        const b = BILLING[key];
        const on = key === value;
        return (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(key)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-heading text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
              on ? "bg-[#03101d] text-white dark:bg-white dark:text-[#03101d]" : "text-foreground/70 hover:text-foreground"
            }`}
          >
            {b.label}
            {b.saving > 0 && (
              <span className="rounded-full bg-ghl-green px-1.5 py-0.5 text-[10px] font-bold text-[#03101d]">
                −{pct(b.saving)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function Price({ tier, period, offer, featured }: { tier: TierKey; period: BillingPeriod; offer: boolean; featured: boolean }) {
  const sub = featured ? "text-white/70" : "text-foreground/70";
  const faint = featured ? "text-white/55" : "text-muted";

  if (tier === "free") {
    return (
      <div className="mt-6 flex items-end gap-3">
        <span className="font-heading text-5xl leading-none font-bold tracking-tight">$0</span>
        <div className="pb-1 text-sm leading-snug">
          <div className={sub}>per month</div>
          <div className={faint}>free forever</div>
        </div>
      </div>
    );
  }

  const b = BILLING[period];
  const p = membershipPrice(tier, period);
  const billed = b.months === 1 ? "billed monthly" : `billed ${b.label.toLowerCase()}, ${usd(p.perTerm)}/${b.term}`;

  return (
    <div className="mt-6">
      <div className="flex items-end gap-3">
        <span className="font-heading text-5xl leading-none font-bold tracking-tight">
          {usd(offer ? p.offerPerMonth : p.perMonth)}
        </span>
        <div className="pb-1 text-sm leading-snug">
          <div className={sub}>per month</div>
          <div className={faint}>{offer ? `for your first ${b.term}` : billed}</div>
        </div>
      </div>
      {offer && (
        <p className={`mt-3 text-xs leading-relaxed ${faint}`}>
          New Year price: {usd(p.offerPerTerm)} for the first {b.term}. Then {usd(p.perMonth)}/mo, {billed}.
        </p>
      )}
      <Savings tier={tier} period={period} offer={offer} />
    </div>
  );
}

/** The saving in dollars, broken down, so nobody has to do the maths. */
function Savings({ tier, period, offer }: { tier: TierKey; period: BillingPeriod; offer: boolean }) {
  const b = BILLING[period];
  const p = membershipPrice(tier, period);
  const total = p.periodSaving + (offer ? p.offerSaving : 0);

  if (total === 0) {
    const yearly = membershipPrice(tier, "yearly");
    return (
      <p className="mt-4 flex items-center gap-2 rounded-xl border-2 border-dashed border-current/25 px-3 py-2 text-xs font-semibold opacity-80">
        <PiggyBank size={15} aria-hidden="true" className="shrink-0" />
        Switch to yearly and save {usd(yearly.periodSaving)} a year.
      </p>
    );
  }

  const rows = [
    p.periodSaving > 0 && { label: `${b.label} billing (−${pct(b.saving)})`, value: p.periodSaving },
    offer && { label: `New Year offer (−${pct(NEW_YEAR_OFFER.discount)})`, value: p.offerSaving },
  ].filter(Boolean) as { label: string; value: number }[];

  return (
    <div className="mt-4 rounded-xl border-2 border-[#03101d] bg-ghl-green p-3 text-[#03101d]">
      <p className="flex items-center gap-2 font-heading text-sm font-bold">
        <PiggyBank size={16} aria-hidden="true" className="shrink-0" />
        You save {usd(total)} {offer ? `on your first ${b.term}` : `every ${b.term}`}
      </p>
      {rows.length > 1 && (
        <ul className="mt-1.5 space-y-0.5 text-xs font-medium text-[#03101d]/80">
          {rows.map((r) => (
            <li key={r.label} className="flex justify-between gap-3">
              <span>{r.label}</span>
              <span className="font-mono">{usd(r.value)}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-1.5 text-[11px] text-[#03101d]/70">
        Compared with {usd(p.monthlyRateTerm)} at the monthly rate{b.months > 1 ? ` for a ${b.term}` : ""}.
      </p>
    </div>
  );
}

/** Closing argument under the packages: the reason agencies stall. */
function SplitFocus() {
  const today = ["Sales", "Delivery", "Revisions", "Client updates"];
  const withUs = ["Sales", "Sales", "Sales", "Review"];
  return (
    <div className="mx-auto mt-14 grid max-w-6xl items-center gap-8 rounded-2xl border-2 border-[#03101d] bg-white p-6 text-[#03101d] shadow-[8px_8px_0_rgba(3,16,29,0.85)] sm:p-8 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <p className="font-heading text-xs font-bold tracking-widest text-[#03101d]/60 uppercase">Why agencies stall</p>
        <h3 className="mt-2 font-heading text-2xl leading-tight font-bold text-balance sm:text-3xl">
          Closing less than you should? It&apos;s not your pitch. It&apos;s your calendar.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#03101d]/75 sm:text-base">
          Nobody sells at full speed while also building, fixing and reporting. Every hour spent on delivery is an hour
          not spent closing. Hand the delivery to growX and put your week back where the revenue is.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href="#onboard-free"
            className="cta-attention group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 font-heading text-sm font-semibold text-white transition-[filter] hover:brightness-110"
          >
            Join free
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#book" className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-[#03101d]/75 hover:text-[#03101d]">
            <Calendar size={15} aria-hidden="true" />
            Book a 30-min call
          </a>
        </div>
      </div>

      <div className="space-y-4" aria-label="How your week changes">
        {[
          { label: "Your week today", items: today, tone: "bg-[#03101d]/6" },
          { label: "Your week with growX", items: withUs, tone: "bg-ghl-yellow/35" },
        ].map((row) => (
          <div key={row.label} className={`rounded-xl p-4 ${row.tone}`}>
            <p className="font-heading text-xs font-bold tracking-wide uppercase">{row.label}</p>
            <ul className="mt-2.5 grid grid-cols-4 gap-2">
              {row.items.map((item, i) => (
                <li
                  key={`${item}-${i}`}
                  className={`rounded-lg border-2 px-1 py-2 text-center font-heading text-[11px] font-bold sm:text-xs ${
                    item === "Sales"
                      ? "border-[#03101d] bg-ghl-green"
                      : item === "Review"
                        ? "border-[#03101d] bg-white"
                        : "border-[#03101d]/20 bg-white/70 text-[#03101d]/60"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Tier cards with a Monthly / Quarterly / Yearly switch and the New Year
 *  offer. Prices come from lib/config/pricing; copy and features from
 *  data/modules/pricing.json. */
export default function PlanCards({
  tiers,
  hidePopularBadge,
  offerAtBuild,
}: {
  tiers: PlanTier[];
  hidePopularBadge: boolean;
  offerAtBuild: boolean;
}) {
  const [period, setPeriod] = useState<BillingPeriod>("yearly");
  const { active: offer, daysLeft } = useNewYearOffer(offerAtBuild);

  return (
    <div>
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4">
        {offer && (
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border-2 border-[#03101d] bg-ghl-yellow px-4 py-2 text-center font-heading text-sm font-semibold text-[#03101d] shadow-[4px_4px_0_rgba(3,16,29,0.85)]">
            <PartyPopper size={16} aria-hidden="true" />
            {NEW_YEAR_OFFER.name}: {pct(NEW_YEAR_OFFER.discount)} off your first payment on Standard and VIP, any billing period.
            <span className="font-bold">
              Ends {NEW_YEAR_OFFER.endsLabel}
              {daysLeft !== null && daysLeft <= 60 ? ` · ${daysLeft} day${daysLeft === 1 ? "" : "s"} left` : ""}
            </span>
          </p>
        )}
        <BillingToggle value={period} onChange={setPeriod} />
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl items-stretch gap-6 lg:grid-cols-3">
        {tiers.map((tier) => {
          const featured = !!tier.highlighted;
          const key = tier.name.toLowerCase() as TierKey;
          const paid = key !== "free";
          const planKey = tier.cta.href.startsWith("#onboard-") ? tier.cta.href.replace("#onboard-", "") : undefined;
          return (
            <div
              key={tier.id}
              className={`relative isolate flex h-full flex-col p-7 ${
                featured
                  ? "rounded-xl border-2 border-[#03101d] bg-[radial-gradient(120%_90%_at_50%_0%,#1f56d6_0%,#0b2a7a_55%,#06205e_100%)] text-white shadow-[0_24px_60px_rgba(18,63,191,0.35)] lg:-translate-y-3"
                  : "card-ink"
              }`}
            >
              {paid && offer && (
                <span className="absolute -top-3 right-5 rotate-3 rounded-full border-2 border-[#03101d] bg-ghl-yellow px-3 py-1 font-heading text-[11px] font-bold tracking-wide text-[#03101d] uppercase">
                  −{pct(NEW_YEAR_OFFER.discount)} New Year
                </span>
              )}

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <h3 className="font-heading text-xl font-bold tracking-tight">{tier.persona ?? tier.name}</h3>
                  <span className={featured ? "rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white" : "badge-brand"}>
                    {tier.name}
                  </span>
                </div>
                {featured && !hidePopularBadge && (
                  <span className="shrink-0 rotate-3 rounded-full border-2 border-[#03101d] bg-ghl-yellow px-3 py-1 font-heading text-[11px] font-bold tracking-wide text-[#03101d] uppercase">
                    Popular
                  </span>
                )}
              </div>

              <p className={`mt-2.5 text-sm ${featured ? "text-white/60" : "text-muted"}`}>{tier.description}</p>

              <Price tier={key} period={period} offer={paid && offer} featured={featured} />

              <ul className={`mt-7 space-y-3 border-t pt-7 ${featured ? "border-white/15" : "border-border"}`}>
                {tier.features.map((feature, i) => {
                  const isLead = i === 0 && feature.startsWith("Everything");
                  const leadColor = featured ? "text-background" : "text-foreground";
                  const bodyColor = featured ? "text-background/80" : "text-foreground/80";
                  return (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[#03101d] bg-ghl-green">
                        <Check size={11} strokeWidth={3.5} className="text-[#03101d]" aria-hidden="true" />
                      </span>
                      <span className={`text-sm ${isLead ? `font-semibold ${leadColor}` : bodyColor}`}>{feature}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-8">
                <PlanButton
                  label={tier.cta.label}
                  planKey={planKey}
                  billing={paid ? period : undefined}
                  href={planKey ? undefined : tier.cta.href}
                  className={`btn w-full ${
                    featured
                      ? "cta-attention border-2 border-[#03101d] bg-white px-8 py-4 text-base text-[#03101d] hover:bg-ghl-yellow"
                      : "btn-secondary"
                  }`}
                />
                <a
                  href="#book"
                  className={`mt-4 block text-center text-sm transition-colors ${
                    featured ? "text-white/50 hover:text-white" : "text-muted hover:text-foreground"
                  }`}
                >
                  Need higher limits?
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <SplitFocus />
    </div>
  );
}
