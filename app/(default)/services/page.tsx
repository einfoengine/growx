import type { Metadata } from "next";
import Link from "next/link";
import FounderPresenceBand from "@/components/modules/FounderPresenceBand/FounderPresenceBand";
import {
  ArrowRight,
    Check,
  Clapperboard,
  Code,
  Filter,
  PenTool,
  Scissors,
  Search,
  Share2,
  Target,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { getAllServices, type ServicePageContent, type ServicePricingModel } from "@/lib/content";
import SectionHeader from "@/components/elements/SectionHeader";
import Button from "@/components/elements/Button";
import ScrollFadeIn from "@/components/elements/ScrollFadeIn";
import { accentTile } from "@/lib/ui/accents";
import InnerHeroBackdrop from "@/components/modules/Hero/InnerHeroBackdrop";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Every service your agency sells, delivered under your brand. Web, SEO, paid media, content, social, funnels, and video, plus full HighLevel services. Productized with fixed pricing and clear SLAs, 100% white-label.",
};

// Slug → icon. Falls back to Workflow for anything unmapped.
const SERVICE_ICONS: Record<string, LucideIcon> = {
  website: Code,
  "seo-aeo": Search,
  ppc: Target,
  content: PenTool,
  social: Share2,
  funnels: Filter,
  "video-production": Clapperboard,
  "video-editing": Scissors,
  highlevel: Workflow,
};

const PRICING_LABELS: Record<ServicePricingModel, string> = {
  "one-off": "One-off project",
  retainer: "Monthly retainer",
  both: "Project or retainer",
};

function ServiceCard({ service, index }: { service: ServicePageContent; index: number }) {
  const Icon = SERVICE_ICONS[service.slug] ?? Workflow;
  return (
    <Link
      id={`gw-services-card-${service.slug}`}
      href={`/services/${service.slug}`}
      className="card-ink card-lift group flex h-full flex-col p-6 text-left transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
    >
      <span className="flex items-start justify-between gap-3">
        <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:-rotate-6 ${accentTile(index)}`}>
          <Icon size={18} />
        </span>
        <span className="font-mono text-xs font-semibold text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
      </span>

      <span className="mt-4 font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
        {PRICING_LABELS[service.pricingModel]}
      </span>
      <h3 className="mt-1 font-heading text-base font-semibold leading-snug tracking-tight text-foreground">
        {service.name}
      </h3>
      <p className="mt-1.5 text-sm font-medium leading-snug text-brand">{service.tagline}</p>

      <ul className="mt-4 mb-5 space-y-2">
        {service.deliverables.slice(0, 3).map((d) => (
          <li key={d.id} className="flex items-start gap-2 text-[13px] leading-snug">
            <Check size={14} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
            <span className="text-muted">{d.title}</span>
          </li>
        ))}
      </ul>

      <span className="mt-auto flex items-center justify-between border-t-2 border-ink/10 pt-4 font-heading text-sm font-semibold text-foreground">
        <span>View details</span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-ghl-yellow group-hover:text-[#03101d]">
          <ArrowRight size={14} aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

export default async function ServicesOverviewRoute() {
  const services = await getAllServices();

  return (
    <>
      {/* ── Hero ────── */}
      <section
        id="gw-services-hero"
        aria-labelledby="gw-services-headline"
        className="relative isolate overflow-hidden bg-background text-foreground"
      >
        <InnerHeroBackdrop />
        <div className="container-1200 pb-14 pt-24 text-center sm:pt-28 lg:pb-16 lg:pt-30">
          <ScrollFadeIn delay={0.1}>
            <SectionHeader
              as="h1"
              eyebrow="Our services"
              headline={[
                { type: "text", value: "Every service you sell, " },
                { type: "highlight", value: "delivered under your brand." },
              ]}
              headlineId="gw-services-headline"
              headlineClassName="mt-5 font-heading text-4xl font-bold leading-[1.28] tracking-tight text-balance sm:text-5xl lg:text-6xl"
              highlightClassName="sticker-highlight"
              sub="Web, SEO, paid media, content, social, funnels, and video, plus full HighLevel services. Productized with fixed pricing and clear SLAs, ordered in one click and delivered 100% white-label."
              subClassName="mx-auto mt-5 max-w-2xl text-base text-muted sm:text-lg"
              align="center"
              maxWidth="max-w-3xl"
            />
          </ScrollFadeIn>
          <ScrollFadeIn delay={0.3}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                id="gw-services-cta-book"
                label="Book a partner call"
                href="#book"
                icon={<ArrowRight size={15} />}
              />
              <Button
                id="gw-services-cta-pricing"
                label="See pricing"
                href="/pricing"
                variant="secondary"
                icon={<ArrowRight size={13} />}
              />
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* ── Catalog grid ─────────────────────────────────────── */}
      <section
        id="gw-services-catalog"
        aria-label="Service catalog"
        data-band="dark"
        data-nav-theme="dark"
        className="bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,#123fbf_0%,#06205e_45%,#03101d_100%)] text-white"
      >
        <div className="container-1200 py-24 sm:py-28 lg:py-32">
          <ScrollFadeIn delay={0.1}>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <ServiceCard key={service.id} service={service} index={i} />
              ))}
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      <FounderPresenceBand />

      {/* ── Bottom CTA ── */}
      <section
        id="gw-services-cta"
        aria-labelledby="gw-services-cta-headline"
        className="bg-surface text-foreground"
      >
        <div className="container-1200 py-24 sm:py-28 lg:py-32">
          <ScrollFadeIn delay={0.1}>
            <div className="card-ink mx-auto max-w-3xl px-6 py-12 text-center sm:px-12 sm:py-14">
              <SectionHeader
                eyebrow="One team behind it all"
                headlineText="Not sure which to start with?"
                headlineId="gw-services-cta-headline"
                headlineClassName="mt-5 font-heading text-3xl font-bold leading-[1.28] tracking-tight text-balance sm:text-4xl md:text-5xl"
                sub="Book a partner call and we'll map the services to what your clients actually need, then deliver them under your brand."
                subClassName="mx-auto mt-6 max-w-xl text-base text-muted sm:text-lg"
                align="center"
              />
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button label="Book a partner call" href="#book" icon={<ArrowRight size={16} />} />
                <Button label="See how it works" href="/process" variant="secondary" icon={<ArrowRight size={14} />} />
              </div>
            </div>
          </ScrollFadeIn>
        </div>
      </section>
    </>
  );
}
