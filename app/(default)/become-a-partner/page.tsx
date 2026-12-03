import type { Metadata } from "next";
import { ArrowRight, Mail, PenLine } from "lucide-react";
import Hero from "@/components/modules/Hero";
import BookingSection from "@/components/modules/BookingSection/BookingSection";
import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";
import { accentTile } from "@/lib/ui/accents";
import { getSite } from "@/lib/content";
import type { HeroContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Become a partner",
  description:
    "Book a 30-minute partner call with the growX founding team. Free to join, 100% white-label fulfillment, fixed pricing — no commitment, no card.",
};

/** Dedicated partner-signup page (replaces the header CTA's booking modal):
 *  the inner hero states the offer, the BookingSection below carries the pitch
 *  and the live partner-call calendar. All existing modules — no new UI. */
const heroData: HeroContent = {
  id: "page-partner-hero",
  eyebrow: { label: "Become a partner", href: "/pricing" },
  headline: {
    parts: [
      { type: "text", value: "Your production team is " },
      { type: "highlight", value: "one call away." },
    ],
  },
  sub: "Thirty minutes with our founding team: we map what you're fulfilling today, set up your partner account, and you leave with a bench behind your brand. Free to start — no commitment, no card.",
  ctas: [
    {
      id: "page-partner-cta-book",
      label: "Pick a time below",
      href: "#gw-mod-book",
      variant: "primary",
    },
    {
      id: "page-partner-cta-pricing",
      label: "See memberships",
      href: "/pricing",
    },
  ],
  ctaNote: "No pitch deck, no pressure — a straight answer on whether we're a fit.",
  stats: [
    { id: "partner-st-1", label: "Free to join — The Vendor tier" },
    { id: "partner-st-2", label: "100% white-label delivery" },
    { id: "partner-st-3", label: "Fixed pricing on every service" },
    { id: "partner-st-4", label: "No commitment, no card" },
  ],
};

export default async function BecomeAPartnerPage() {
  const site = await getSite();
  const alternatives = [
    {
      id: "partner-alt-email",
      icon: Mail,
      kicker: "Email us",
      title: "Not a call person?",
      body: "Email works. A human replies within one business day.",
      label: site.email,
      href: `mailto:${site.email}`,
    },
    {
      id: "partner-alt-form",
      icon: PenLine,
      kicker: "Prefer writing?",
      title: "Send the short form.",
      body: "Skip the call and tell us what you sell. You get a straight, human answer within one business day.",
      label: "Send the form",
      href: "/contact#contact-form",
    },
  ];

  return (
    <>
      <Hero data={heroData} variant="compact" />
      <BookingSection
        title={
          <SectionTitle
            id="gw-partner-book-title"
            eyebrow="Pick a time"
            headline={[
              { type: "text", value: "Thirty minutes.\n" },
              { type: "highlight", value: "A straight answer." },
            ]}
            sub="Choose a slot that suits you. We'll map your fulfillment and set up your partner account on the call."
          />
        }
      />

      <section
        id="gw-page-partner-alt"
        aria-label="Alternatives to booking a call"
        className="relative bg-surface text-foreground"
      >
        <div className="container-1200 gw-section">
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
            {alternatives.map((alt, i) => (
              <a
                key={alt.id}
                id={alt.id}
                href={alt.href}
                className="card-ink group flex flex-col items-start gap-3 p-7 transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)]"
              >
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${accentTile(i)}`}>
                  <alt.icon size={20} aria-hidden="true" />
                </span>
                <span className="font-heading text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                  {alt.kicker}
                </span>
                <span className="font-heading text-2xl font-bold tracking-tight">{alt.title}</span>
                <span className="text-sm leading-relaxed text-muted">{alt.body}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-3 font-heading text-base font-semibold text-brand-text">
                  {alt.label}
                  <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-ink transition-colors group-hover:bg-ghl-yellow">
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
