/** Single source of truth for the pricing page's math.
 *
 *  Membership tiers (Free / Standard / VIP at $0 / $197 / $497) and every
 *  per-unit service price live here. Quarterly and yearly billing and the New
 *  Year offer are derived from them below. The service calculators read
 *  UNIT_PRICES through the content loader, so data/pages/pricing.json never
 *  carries a price of its own.
 *
 *  Every pricing component (SavingsCalculator, TierMatrix, ServicePreview)
 *  reads from here, so the day a number changes it changes in exactly one
 *  place and every component updates at once.
 */
export type TierKey = "free" | "standard" | "vip";

export type TierConfig = {
  key: TierKey;
  name: string;
  /** Relationship the tier names, per the Vendor to Department ladder. */
  persona: string;
  /** Monthly membership fee in USD. */
  fee: number;
  /** Standing discount applied to every per-service order. */
  discount: number;
};

export const TIERS: Record<TierKey, TierConfig> = {
  free: { key: "free", name: "Free", persona: "The Vendor", fee: 0, discount: 0 },
  standard: { key: "standard", name: "Standard", persona: "The Team Member", fee: 197, discount: 0.1 },
  vip: { key: "vip", name: "VIP", persona: "The Department", fee: 497, discount: 0.15 },
};

export const TIER_ORDER: TierKey[] = ["free", "standard", "vip"];

// ── Billing periods and the launch offer ─────────────────────────────────────

export type BillingPeriod = "monthly" | "quarterly" | "yearly";

export const BILLING: Record<
  BillingPeriod,
  { key: BillingPeriod; label: string; months: number; saving: number; term: string }
> = {
  monthly: { key: "monthly", label: "Monthly", months: 1, saving: 0, term: "month" },
  quarterly: { key: "quarterly", label: "Quarterly", months: 3, saving: 0.1, term: "quarter" },
  yearly: { key: "yearly", label: "Yearly", months: 12, saving: 0.2, term: "year" },
};

export const BILLING_ORDER: BillingPeriod[] = ["monthly", "quarterly", "yearly"];

/** New Year offer: 25% off the first payment of a paid membership, on any
 *  billing period. Ends 23:59 Pacific on Jan 31, 2027; after that the cards
 *  show regular prices on their own. */
export const NEW_YEAR_OFFER = {
  name: "New Year offer",
  discount: 0.25,
  endsAt: Date.parse("2027-02-01T07:59:59Z"),
  endsLabel: "Jan 31, 2027",
  tag: "offer:new-year-2027",
} as const;

export function offerActive(now: number = Date.now()): boolean {
  return now < NEW_YEAR_OFFER.endsAt;
}

export type MembershipPrice = {
  /** Regular per-month price on this billing period. */
  perMonth: number;
  /** Regular amount charged each term. */
  perTerm: number;
  /** First-term per-month price with the offer applied. */
  offerPerMonth: number;
  /** First-term charge with the offer applied. */
  offerPerTerm: number;
  /** What the same term costs at the monthly rate. */
  monthlyRateTerm: number;
  /** Saved each term by this billing period versus paying monthly. */
  periodSaving: number;
  /** Extra saved on the first term by the New Year offer. */
  offerSaving: number;
};

/** Membership price for a tier on a billing period. Per-month figures round
 *  to whole dollars and the term total is built from them, so the two always
 *  agree on screen. */
export function membershipPrice(tier: TierKey, period: BillingPeriod): MembershipPrice {
  const { months, saving } = BILLING[period];
  const perMonth = Math.round(TIERS[tier].fee * (1 - saving));
  const offerPerMonth = Math.round(perMonth * (1 - NEW_YEAR_OFFER.discount));
  const perTerm = perMonth * months;
  const offerPerTerm = offerPerMonth * months;
  const monthlyRateTerm = TIERS[tier].fee * months;
  return {
    perMonth,
    perTerm,
    offerPerMonth,
    offerPerTerm,
    monthlyRateTerm,
    periodSaving: monthlyRateTerm - perTerm,
    offerSaving: perTerm - offerPerTerm,
  };
}

/** What a service costs on a given tier once its standing discount applies. */
export function priceForTier(basePrice: number, tier: TierKey): number {
  return Math.round(basePrice * (1 - TIERS[tier].discount));
}

/** Monthly service spend at which a paid tier's discount exactly repays its
 *  fee. Free has no fee, so it has no break-even (returns 0). */
export function breakEven(tier: TierKey): number {
  const { fee, discount } = TIERS[tier];
  return discount > 0 ? Math.round(fee / discount) : 0;
}

/** Net monthly effect of holding a tier at a given service spend. Negative
 *  means the discount more than covers the fee, so the partner keeps money. */
export function netEffect(spend: number, tier: TierKey): number {
  const { fee, discount } = TIERS[tier];
  return Math.round(fee - spend * discount);
}

/** The tier the math favours at a given spend. Drives the calculator's verdict
 *  so the page never has to stamp a "most popular" badge on a new program. */
export function recommendedTier(spend: number): TierKey {
  if (spend < breakEven("standard")) return "free";
  if (spend < breakEven("vip")) return "standard";
  return "vip";
}

// ── Service catalog (drives the cards, calculator, cart and checkout) ────────
//
// Prices are fixed, per unit, before any tier discount. Keys match the
// service slugs in data/pages/pricing.json.
export const UNIT_PRICES: Record<string, number> = {
  website: 110,
  funnels: 450,
  "seo-aeo": 300,
  social: 200,
  content: 100,
  ppc: 350,
  "video-production": 800,
  "video-editing": 60,
  highlevel: 250,
};

export const WEBSITE_MIN_PAGES = 5;

export type ServiceBilling = "one-off" | "monthly";

export type PricingService = {
  slug: string;
  title: string;
  intro: string;
  /** Our fixed price per order, before any tier discount. */
  price: number;
  /** Typical in-house hours one order takes (per project, month or video).
   *  Drives the "time back" maths on the home page. */
  hours: number;
  billing: ServiceBilling;
  /** Unit qualifier, e.g. "per video". */
  unit?: string;
  benefits: string[];
};

export const PRICING_SERVICES: PricingService[] = [
  {
    slug: "website",
    title: "Websites",
    intro: "Conversion-ready websites built to spec and shipped under your brand.",
    price: UNIT_PRICES.website * WEBSITE_MIN_PAGES,
    hours: 30,
    billing: "one-off",
    unit: `per ${WEBSITE_MIN_PAGES}-page site`,
    benefits: [`Extra pages $${UNIT_PRICES.website} each`, "2 to 4 week build", "Handed over white-label"],
  },
  {
    slug: "funnels",
    title: "Funnels",
    intro: "HighLevel funnels with copy, forms and automations, ready to take leads.",
    price: UNIT_PRICES.funnels,
    hours: 20,
    billing: "one-off",
    unit: "per funnel",
    benefits: ["Copy and automations included", "3 to 5 week build", "Built in your HighLevel"],
  },
  {
    slug: "seo-aeo",
    title: "SEO & AEO",
    intro: "Search and answer-engine optimisation that compounds month over month.",
    price: UNIT_PRICES["seo-aeo"],
    hours: 15,
    billing: "monthly",
    unit: "per keyword cluster",
    benefits: ["Traditional and AI search", "White-label reporting", "Compounding retainer"],
  },
  {
    slug: "meta-ppc",
    title: "Meta Ads & PPC",
    intro: "Paid media managed for revenue, never vanity metrics, on any platform.",
    price: UNIT_PRICES.ppc,
    hours: 12,
    billing: "monthly",
    unit: "per channel",
    benefits: ["No markup on ad spend", "Platform-flexible", "Reported on conversions"],
  },
  {
    slug: "content",
    title: "Content & Copywriting",
    intro: "SEO-aware content and copy written in your client's voice, on a fixed cadence.",
    price: UNIT_PRICES.content,
    hours: 6,
    billing: "monthly",
    unit: "per piece",
    benefits: ["SEO built in", "Voice matched", "Predictable delivery"],
  },
  {
    slug: "social",
    title: "Social Media Management",
    intro: "Platform-native social handled end to end so your bandwidth stays free.",
    price: UNIT_PRICES.social,
    hours: 12,
    billing: "monthly",
    unit: "per platform",
    benefits: ["Hands-off for you", "Built per platform", "Recurring revenue"],
  },
  {
    slug: "video-production",
    title: "Video Production",
    intro: "Animated video produced in-house, styled to your client's brand.",
    price: UNIT_PRICES["video-production"],
    hours: 30,
    billing: "one-off",
    unit: "per video",
    benefits: ["Script to delivery", "Every platform cutdown", "No growX watermark"],
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    intro: "Short and long-form editing built to hold attention and drive action.",
    price: UNIT_PRICES["video-editing"],
    hours: 4,
    billing: "monthly",
    unit: "per video",
    benefits: ["Fast turnaround", "Captions and grading", "All aspect ratios"],
  },
  {
    slug: "highlevel",
    title: "HighLevel Services",
    intro: "Onboarding, admin, and custom builds across your HighLevel accounts.",
    price: UNIT_PRICES.highlevel,
    hours: 12,
    billing: "monthly",
    unit: "per account",
    benefits: ["Onboarding and admin", "Automations and builds", "Runs under your brand"],
  },
];

export function getService(slug: string): PricingService | undefined {
  return PRICING_SERVICES.find((s) => s.slug === slug);
}

export type EstimateLine = { service: PricingService; ourPrice: number };

export type Estimate = {
  planFee: number;
  discount: number;
  monthlyWithUs: number;
  oneOffWithUs: number;
  yearOneWithUs: number;
  lines: EstimateLine[];
};

/** Full estimate for a chosen plan and set of service slugs. Monthly figures
 *  include the plan fee. Year-one rolls monthly x 12 plus one-off. */
export function buildEstimate(plan: TierKey, slugs: string[]): Estimate {
  const discount = TIERS[plan].discount;
  const planFee = TIERS[plan].fee;
  const lines: EstimateLine[] = [];
  let monthlyWithUs = planFee;
  let oneOffWithUs = 0;

  for (const slug of slugs) {
    const service = getService(slug);
    if (!service) continue;
    const ourPrice = Math.round(service.price * (1 - discount));
    lines.push({ service, ourPrice });
    if (service.billing === "monthly") monthlyWithUs += ourPrice;
    else oneOffWithUs += ourPrice;
  }

  return {
    planFee,
    discount,
    monthlyWithUs,
    oneOffWithUs,
    yearOneWithUs: monthlyWithUs * 12 + oneOffWithUs,
    lines,
  };
}
