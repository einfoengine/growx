"use client";

import { useActionState, useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Calendar, CheckCircle2, Clock, Mail, PiggyBank, TrendingUp, UserX } from "lucide-react";
import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";
import { track } from "@/lib/analytics";
import { requestEstimate, type EstimateState } from "./actions";
import {
  PRICING_SERVICES,
  TIERS,
  breakEven,
  priceForTier,
  recommendedTier,
  type PricingService,
} from "@/lib/config/pricing";

/** One in-house specialist, per the comparison table ("$8,000+ in salary"). */
const IN_HOUSE_MONTHLY = 8000;
const DEFAULT_SLUG = "seo-aeo";
const INK = "#03101d";

const usd = (n: number) => `${n < 0 ? "-" : ""}$${Math.abs(Math.round(n)).toLocaleString("en-US")}`;

function unitLabel(s: PricingService) {
  if (s.unit === "per video") return "Videos a month";
  return s.billing === "one-off" ? "Projects a month" : "Clients on it";
}

/** Average resale margin across the catalog at typical market rates (Free tier). */
const AVG_MARGIN = Math.round(
  (PRICING_SERVICES.reduce((sum, s) => sum + (s.marketPrice - s.price) / s.marketPrice, 0) /
    PRICING_SERVICES.length) *
    100,
);
const MAX_DISCOUNT = Math.round(Math.max(...Object.values(TIERS).map((t) => t.discount)) * 100);

function Bar({ label, value, max, className }: { label: string; value: number; max: number; className: string }) {
  const pct = max > 0 ? Math.max(2, Math.min(100, (value / max) * 100)) : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between text-xs font-semibold text-[#03101d]/70">
        <span>{label}</span>
        <span className="font-mono text-[#03101d]">{usd(value)}</span>
      </div>
      <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-[#03101d]/8">
        <div className={`h-full rounded-full transition-[width] duration-500 ${className}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

const ESTIMATE_IDLE: EstimateState = { status: "idle", message: "" };

/** Soft conversion for visitors not ready to join: email the breakdown. */
function EstimateForm({ summary }: { summary: string }) {
  const uid = useId();
  const [state, action, pending] = useActionState(async (prev: EstimateState, fd: FormData) => {
    const res = await requestEstimate(prev, fd);
    if (res.status === "success") track("generate_lead", { form: "profit_estimate" });
    return res;
  }, ESTIMATE_IDLE);

  if (state.status === "success") {
    return (
      <p role="status" className="mt-5 flex items-center gap-2 text-sm font-medium text-[#03101d]">
        <CheckCircle2 size={16} aria-hidden="true" className="shrink-0 text-ghl-green" />
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} className="mt-5 border-t-2 border-dashed border-[#03101d]/15 pt-5">
      <label htmlFor={`${uid}-email`} className="flex items-center gap-1.5 text-xs font-semibold text-[#03101d]/70">
        <Mail size={13} aria-hidden="true" />
        Not ready yet? Email me this estimate.
      </label>
      <div className="mt-2 flex gap-2">
        <input type="hidden" name="summary" value={summary} />
        <div className="sr-only" aria-hidden="true">
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@youragency.com"
          aria-invalid={state.status === "error" || undefined}
          aria-describedby={state.status === "error" ? `${uid}-err` : undefined}
          className="min-w-0 flex-1 rounded-full border-2 border-[#03101d]/15 bg-white px-4 py-2 text-sm text-[#03101d] placeholder:text-[#03101d]/40 focus:border-[#155eef] focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-full border-2 border-[#03101d] px-4 py-2 font-heading text-sm font-semibold text-[#03101d] transition-colors hover:bg-ghl-yellow disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send"}
        </button>
      </div>
      {state.status === "error" && (
        <p id={`${uid}-err`} role="alert" className="mt-2 text-xs font-medium text-red-600">
          {state.message}
        </p>
      )}
    </form>
  );
}

/** "The math of white-label": pick a service, a volume and a resale price and
 *  see the monthly profit kept and the delivery hours handed back. Prices,
 *  tier discounts and fees come from lib/config/pricing. */
export default function ProfitMath() {
  const uid = useId();
  const [slug, setSlug] = useState(DEFAULT_SLUG);
  const service = PRICING_SERVICES.find((s) => s.slug === slug) ?? PRICING_SERVICES[0];
  const [count, setCount] = useState(5);
  const [retail, setRetail] = useState(service.marketPrice);

  const pick = (s: PricingService) => {
    setSlug(s.slug);
    setRetail(s.marketPrice);
  };

  const tier = recommendedTier(service.price * count);
  const unitCost = priceForTier(service.price, tier);
  const fee = TIERS[tier].fee;
  const revenue = retail * count;
  const cost = unitCost * count + fee;
  const profit = revenue - cost;
  const margin = revenue > 0 ? Math.round((profit / revenue) * 100) : 0;
  const hours = service.hours * count;
  const retailMin = Math.ceil(unitCost / 50) * 50;
  const retailMax = service.marketPrice * 2;
  const step = service.marketPrice >= 1000 ? 50 : 25;
  const nextTier = tier === "free" ? "standard" : tier === "standard" ? "vip" : null;

  const stats = [
    { icon: TrendingUp, value: `~${AVG_MARGIN}%`, label: "average margin reselling at typical market rates" },
    { icon: PiggyBank, value: `${MAX_DISCOUNT}%`, label: "off every order at the top partner tier" },
    { icon: UserX, value: "0", label: "hires, payroll or training to deliver it" },
  ];

  return (
    <section
      id="gw-mod-profit-math"
      data-band="dark"
      data-nav-theme="dark"
      className="relative isolate overflow-hidden border-b border-border bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,#123fbf_0%,#06205e_45%,#04162b_100%)] text-foreground gw-section"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-[10%] -z-10 h-72 w-72 rounded-full bg-ghl-yellow/25 blur-[110px]" />
      <div className="container-1200">
        <SectionTitle
          id="gw-mod-profit-math-title"
          eyebrow="The math of white-label"
          headline={[
            { type: "text", value: "More margin. More hours.\n" },
            { type: "highlight", value: "Zero new hires." },
          ]}
          sub="Pick a service, set your volume and your price. See what you keep each month, and the delivery hours you get back."
        />

        <div
          className="grid overflow-hidden rounded-2xl border-2 bg-white text-[#03101d] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
          style={{ borderColor: INK, boxShadow: "10px 10px 0 rgba(3,16,29,0.55)" }}
        >
          {/* Inputs */}
          <div className="flex flex-col border-b-2 border-[#03101d] p-6 sm:p-8 lg:border-r-2 lg:border-b-0">
            <p id={`${uid}-svc`} className="font-heading text-xs font-bold tracking-widest text-[#03101d]/60 uppercase">
              1 · The service you resell
            </p>
            <div role="radiogroup" aria-labelledby={`${uid}-svc`} className="-mx-6 mt-3 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
              {PRICING_SERVICES.map((s) => {
                const on = s.slug === service.slug;
                return (
                  <button
                    key={s.slug}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => pick(s)}
                    className={`shrink-0 rounded-full border-2 px-3.5 py-1.5 font-heading text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#155eef] ${
                      on ? "border-[#03101d] bg-ghl-yellow" : "border-[#03101d]/15 hover:border-[#03101d]/50"
                    }`}
                  >
                    {s.title}
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <div className="flex items-baseline justify-between">
                <label htmlFor={`${uid}-count`} className="font-heading text-xs font-bold tracking-widest text-[#03101d]/60 uppercase">
                  2 · {unitLabel(service)}
                </label>
                <span className="font-heading text-2xl font-bold">{count}</span>
              </div>
              <input
                id={`${uid}-count`}
                type="range"
                min={1}
                max={30}
                value={count}
                onChange={(e) => setCount(+e.target.value)}
                className="mt-3 w-full [accent-color:#155eef]"
              />
            </div>

            <div className="mt-8">
              <div className="flex items-baseline justify-between">
                <label htmlFor={`${uid}-retail`} className="font-heading text-xs font-bold tracking-widest text-[#03101d]/60 uppercase">
                  3 · You charge your client
                </label>
                <span className="font-heading text-2xl font-bold">
                  {usd(retail)}
                  <span className="text-sm font-semibold text-[#03101d]/55">
                    {service.unit ? ` ${service.unit}` : service.billing === "monthly" ? "/mo" : ""}
                  </span>
                </span>
              </div>
              <input
                id={`${uid}-retail`}
                type="range"
                min={retailMin}
                max={retailMax}
                step={step}
                value={Math.min(retailMax, Math.max(retailMin, retail))}
                onChange={(e) => setRetail(+e.target.value)}
                className="mt-3 w-full [accent-color:#155eef]"
              />
              <p className="mt-2 text-xs text-[#03101d]/60">
                Typical market rate: {usd(service.marketPrice)}. Your cost per order: {usd(unitCost)}.
              </p>
            </div>

            <div className="mt-8 flex gap-3 rounded-xl border-2 border-dashed border-[#03101d]/25 p-4 lg:mt-auto">
              <BadgeCheck size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-[#155eef]" />
              <p className="text-sm text-[#03101d]/75">
                <span className="font-heading font-bold text-[#03101d]">
                  {TIERS[tier].name} tier fits this volume
                </span>
                {" · "}
                {fee ? `${usd(fee)}/mo, ${Math.round(TIERS[tier].discount * 100)}% off every order.` : "$0/mo, standard prices."}
                {nextTier &&
                  ` ${TIERS[nextTier].name} pays for itself from ${usd(breakEven(nextTier))}/mo of orders.`}
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="bg-[linear-gradient(180deg,#fbfdf2_0%,#ffffff_70%)] p-6 sm:p-8">
            <p className="font-heading text-xs font-bold tracking-widest text-[#03101d]/60 uppercase">You keep every month</p>
            <p aria-live="polite" className="mt-1 flex flex-wrap items-baseline gap-x-3">
              <span className={`font-heading text-5xl font-extrabold tracking-tight sm:text-6xl ${profit < 0 ? "text-red-600" : ""}`}>
                {usd(profit)}
              </span>
              <span className="rounded-full border-2 border-[#03101d] bg-ghl-green px-2.5 py-0.5 font-heading text-xs font-bold">
                {margin}% margin
              </span>
            </p>
            <p className="mt-1 text-sm text-[#03101d]/65">
              {usd(profit * 12)} in year one, without adding a single person to payroll.
            </p>

            <div className="mt-6 space-y-3.5">
              <Bar label="Your client billing" value={revenue} max={revenue} className="bg-[#155eef]" />
              <Bar label={`growX cost${fee ? ` (incl. ${usd(fee)} ${TIERS[tier].name} fee)` : ""}`} value={cost} max={revenue} className="bg-[#03101d]/35" />
              <Bar label="Your profit" value={Math.max(0, profit)} max={revenue} className="bg-ghl-green" />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border-2 border-[#03101d] bg-ghl-yellow p-4">
                <Clock size={18} aria-hidden="true" />
                <p className="mt-2 font-heading text-2xl font-extrabold">~{hours.toLocaleString("en-US")} hrs</p>
                <p className="text-xs font-medium text-[#03101d]/75">
                  of delivery off your team each month, about {Math.max(1, Math.round(hours / 8))} working days.
                </p>
              </div>
              <div className="rounded-xl border-2 border-[#03101d]/15 p-4">
                <UserX size={18} aria-hidden="true" />
                <p className="mt-2 font-heading text-2xl font-extrabold">{usd(IN_HOUSE_MONTHLY)}+/mo</p>
                <p className="text-xs font-medium text-[#03101d]/65">
                  for one in-house specialist, before their first deliverable. Here you pay per order.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href="#onboard-free"
                className="cta-attention group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 font-heading text-sm font-semibold text-white transition-[filter] hover:brightness-110"
              >
                Join free
                <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="#book" className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-[#03101d]/75 underline-offset-4 hover:text-[#03101d] hover:underline">
                <Calendar size={15} aria-hidden="true" />
                Book a 30-min call
              </Link>
            </div>

            <EstimateForm
              summary={`${service.title}: ${count} x ${usd(retail)} billed = ${usd(revenue)}. growX cost ${usd(cost)} on the ${TIERS[tier].name} tier. Profit ${usd(profit)}/mo (${margin}% margin), ~${hours} hrs of delivery a month.`}
            />
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {stats.map(({ icon: Icon, value, label }) => (
            <li key={label} className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-[#03101d] bg-ghl-yellow text-[#03101d]">
                <Icon size={18} aria-hidden="true" />
              </span>
              <p className="text-sm text-foreground/80">
                <span className="block font-heading text-2xl font-extrabold text-foreground">{value}</span>
                {label}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-xs text-foreground/55">
          Estimates use our standard per-order prices, the partner tier that suits your volume, and typical in-house delivery hours. Every real order is quoted at a fixed price.
        </p>
      </div>
    </section>
  );
}
