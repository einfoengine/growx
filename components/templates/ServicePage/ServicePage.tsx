import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, RefreshCw, Sparkles } from "lucide-react";
import type { ServicePageContent, ServicePricingModel } from "@/lib/content";
import SectionHeader from "@/components/elements/SectionHeader";
import { accentTile } from "@/lib/ui/accents";
import Button from "@/components/elements/Button";

const PRICING_LABELS: Record<ServicePricingModel, { label: string; description: string }> = {
  "one-off": { label: "One-off project", description: "Scoped, quoted, delivered." },
  retainer: { label: "Monthly retainer", description: "Ongoing delivery, compounding results." },
  both: { label: "Flexible", description: "Available as a project or retainer." },
};

const PRICING_ICONS: Record<ServicePricingModel, typeof Sparkles> = {
  "one-off": Check,
  retainer: RefreshCw,
  both: Sparkles,
};

type Props = { data: ServicePageContent };

export default function ServicePage({ data }: Props) {
  const pricing = PRICING_LABELS[data.pricingModel];
  const PricingIcon = PRICING_ICONS[data.pricingModel];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        id={`gw-${data.id}-hero`}
        className="relative overflow-hidden bg-background"
      >
        <div className="container-1200 pb-20 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
          {/* Breadcrumb */}
          <Link
            href="/#gw-mod-services"
            className="inline-flex items-center gap-1.5 text-xs text-muted transition hover:text-foreground"
          >
            <ArrowLeft size={13} />
            All services
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              {/* Pricing badge */}
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-background px-3 py-1 text-xs font-medium text-foreground/80">
                <PricingIcon size={12} className="text-brand" />
                {pricing.label}: {pricing.description}
              </span>

              <h1
                id={`${data.id}-name`}
                className="mt-5 font-heading text-4xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              >
                {data.name}
              </h1>
              <p className="mt-4 font-heading text-xl font-medium text-brand">
                <span className="sticker-highlight">{data.tagline}</span>
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                {data.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  id={`${data.id}-cta-primary`}
                  label="Book a discovery call"
                  href="#book"
                  icon={<ArrowRight size={15} />}
                />
                <Button
                  id={`${data.id}-cta-secondary`}
                  label="Explore all services"
                  href="/#gw-mod-services"
                  variant="ghost"
                  icon={<ArrowRight size={13} />}
                />
              </div>
            </div>

            {/* Deliverables quick-list on desktop */}
            <div
              id={`${data.id}-quick-list`}
              className="card-ink hidden p-8 lg:block"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                What&apos;s included
              </p>
              <ul className="mt-5 space-y-3">
                {data.deliverables.map((d) => (
                  <li key={d.id} className="flex items-start gap-2.5">
                    <Check size={15} className="mt-0.5 shrink-0 text-brand" />
                    <span className="text-sm text-muted">{d.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Deliverables ─────────────────────────────────────── */}
      <section
        id={`gw-${data.id}-deliverables`}
        aria-labelledby={`${data.id}-deliverables-heading`}
        className="bg-surface"
      >
        <div className="container-1200 py-20 sm:py-24 lg:py-28">
          <SectionHeader
            eyebrow="Full scope"
            headlineText="What's included"
            headlineId={`${data.id}-deliverables-heading`}
            headlineClassName="mt-5 font-heading text-3xl font-bold leading-[1.28] tracking-tight text-balance sm:text-4xl md:text-5xl"
            sub="Every deliverable scoped, priced, and agreed upfront. No surprises at handoff."
            subClassName="mt-4 text-base text-muted"
            className="max-w-xl"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.deliverables.map((d, i) => (
              <div
                key={d.id}
                id={d.id}
                className="card-ink card-lift flex flex-col gap-3 p-6"
              >
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${accentTile(i)}`}>
                  <Check size={15} />
                </span>
                <h3 className="font-heading text-sm font-semibold text-foreground">{d.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why growX ────────────────────────────────────────── */}
      <section
        id={`gw-${data.id}-why-us`}
        aria-labelledby={`${data.id}-why-heading`}
        data-band="dark"
        data-nav-theme="dark"
        className="bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,#123fbf_0%,#06205e_45%,#03101d_100%)] text-white"
      >
        <div className="container-1200 py-20 sm:py-24 lg:py-28">
          <SectionHeader
            eyebrow="Why us"
            headlineText={`Why agencies choose us for ${data.name}`}
            headlineId={`${data.id}-why-heading`}
            headlineClassName="mt-5 font-heading text-3xl font-bold leading-[1.28] tracking-tight text-balance sm:text-4xl md:text-5xl text-white"
            className="max-w-xl"
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {data.whyUs.map((item, i) => (
              <div key={item.id} id={item.id} className="card-ink card-lift flex flex-col gap-4 p-6">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl font-mono text-sm font-semibold ${accentTile(i)}`}>
                  0{i + 1}
                </span>
                <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section
        id={`gw-${data.id}-faq`}
        aria-labelledby={`${data.id}-faq-heading`}
        className="bg-background"
      >
        <div className="container-1200 py-20 sm:py-24 lg:py-28">
          <SectionHeader
            eyebrow="Questions"
            headlineText={`About ${data.name}`}
            headlineId={`${data.id}-faq-heading`}
            headlineClassName="mt-5 font-heading text-3xl font-bold leading-[1.28] tracking-tight text-balance sm:text-4xl md:text-5xl"
            align="center"
            maxWidth="max-w-2xl"
          />

          <dl
            id={`${data.id}-faq-list`}
            className="mx-auto mt-10 max-w-2xl space-y-3"
          >
            {data.faq.map((item) => (
              <details
                key={item.id}
                id={item.id}
                className="card-ink group px-6 py-5 marker:content-none"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <dt className="font-heading text-sm font-semibold text-foreground">
                    {item.question}
                  </dt>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <dd className="mt-3 text-sm leading-relaxed text-muted">
                  {item.answer}
                </dd>
              </details>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────────── */}
      <section
        id={`gw-${data.id}-cta`}
        className="bg-surface text-foreground"
      >
        <div className="container-1200 py-20 sm:py-24 lg:py-28">
          <div className="card-ink mx-auto max-w-3xl px-6 py-12 text-center sm:px-12">
            <SectionHeader
              eyebrow="Ready to start"
              headlineText={`Add ${data.name} to your roster.`}
              headlineClassName="mt-5 font-heading text-3xl font-bold leading-[1.28] tracking-tight text-balance sm:text-4xl md:text-5xl"
              sub="Bring the brief. We'll bring the team, the timeline, and deliver it under your brand."
              subClassName="mx-auto mt-5 max-w-xl text-base text-muted"
              align="center"
            />
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button label="Book a discovery call" href="#book" icon={<ArrowRight size={15} />} />
              <Button label="View all services" href="/#gw-mod-services" variant="secondary" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
