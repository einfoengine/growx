import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import ScrollFadeIn from "@/components/elements/ScrollFadeIn";
import ModuleTitle from "@/components/elements/ModuleTitle";
import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";

type Brand = {
  name: string;
  src: string;
  kicker: string;
  tagline: string;
  blurb: string;
  chips: string[];
  bar: string;
  glow: string;
  href?: string;
};

/** Our family of brands, framed as lineage: growX is the newest name from the
 *  operators already running GHL Video and socialX. The logos are drawn for
 *  dark grounds, so every card is a navy poster in both themes. */
const BRANDS: Brand[] = [
  {
    name: "growX",
    src: "/assets/growX-logo.svg",
    kicker: "The partnership",
    tagline: "White-label fulfillment for agencies",
    blurb: "Every service your clients buy, delivered under your brand by one team, through one portal, at fixed prices.",
    chips: ["Web & funnels", "SEO & ads", "HighLevel"],
    bar: "bg-brand",
    glow: "#188bf6",
  },
  {
    name: "GHL Video",
    src: "/assets/ghl-video-logo.svg",
    kicker: "Sister brand",
    tagline: "Video production & editing",
    blurb: "Explainers, product demos and edits for HighLevel businesses, made by the same in-house team.",
    chips: ["Explainers", "Demos", "Editing"],
    bar: "bg-ghl-yellow",
    glow: "#ffbc00",
    href: "https://ghlvideo.com",
  },
  {
    name: "socialX",
    src: "/assets/socialx-logo.svg",
    kicker: "Sister brand",
    tagline: "Social media management",
    blurb: "Posts that turn HighLevel features into booked demos, scheduled straight into your HL Social Planner.",
    chips: ["Posts", "Captions", "Scheduling"],
    bar: "bg-ghl-green",
    glow: "#37ca37",
    href: "https://socialx.studio",
  },
];

function BrandCard({ brand }: { brand: Brand }) {
  const home = !brand.href;
  return (
    <li className="group relative flex h-full flex-col overflow-hidden rounded-xl border-2 border-[#03101d] bg-[#04162b] text-white shadow-[6px_6px_0_var(--ink)] transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 dark:border-white/20">
      <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-2 ${brand.bar}`} />
      {home && (
        <span className="absolute top-[7.55rem] right-4 z-10 rotate-3 rounded-full border-2 border-[#03101d] bg-ghl-yellow px-3 py-1 font-heading text-[11px] font-bold text-[#03101d]">
          You are here
        </span>
      )}
      <div className="relative grid h-36 place-items-center overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[24px_24px]"
        />
        <div
          aria-hidden="true"
          className="absolute -top-10 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full opacity-35 blur-[60px] transition-opacity duration-300 group-hover:opacity-55"
          style={{ background: brand.glow }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={brand.src} alt={brand.name} className="relative h-10 w-auto max-w-[200px] object-contain" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-heading text-[11px] font-semibold tracking-[0.16em] text-white/55 uppercase">{brand.kicker}</p>
        <h3 className="mt-1.5 font-heading text-lg leading-snug font-bold">{brand.tagline}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/70">{brand.blurb}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {brand.chips.map((chip) => (
            <li key={chip} className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-heading text-[11px] font-medium text-white/80">
              {chip}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          {home ? (
            <span className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-white/60">
              <span className="h-2 w-2 rounded-full bg-ghl-green" aria-hidden="true" />
              Partnering with agencies now
            </span>
          ) : (
            <a
              href={brand.href}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-white transition-colors hover:text-ghl-yellow"
            >
              Visit {brand.href!.replace("https://", "")}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

export default function SisterBrands({
  moduleTitle,
  title,
}: { moduleTitle?: string; title?: ReactNode } = {}) {
  return (
    <section
      id="gw-mod-sister-brands"
      className="relative overflow-hidden border-b border-border bg-surface text-foreground gw-section"
    >
      <div className="container-1200">
        {title ?? (
          <SectionTitle
            id="gw-mod-sister-brands-title"
            eyebrow="Three brands. One mission."
            headline={[
              { type: "text", value: "A new name.\n" },
              { type: "text", value: "The same team " },
              { type: "highlight", value: "since 2019." },
            ]}
            sub="growX was built by the operators behind GHL Video and socialX: one in-house team that has been fulfilling agency work for years, now under one roof. Partner with one brand and you tap into all of them."
          />
        )}
        {moduleTitle && (
          <ModuleTitle id="gw-sister-brands-module-title">
            {moduleTitle}
          </ModuleTitle>
        )}
        <ScrollFadeIn delay={0.2}>
          <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
            {BRANDS.map((brand) => (
              <BrandCard key={brand.name} brand={brand} />
            ))}
          </ul>
          {/* Lineage connector: three brands into one team. */}
          <div aria-hidden="true" className="mx-auto hidden max-w-5xl grid-cols-3 md:grid">
            {BRANDS.map((brand) => (
              <span key={brand.name} className="mx-auto h-8 border-l-2 border-dashed border-ink/40" />
            ))}
          </div>
          <div className="relative mx-auto mt-6 flex max-w-5xl justify-center md:mt-0">
            <span aria-hidden="true" className="absolute inset-x-[16.66%] top-0 hidden border-t-2 border-dashed border-ink/40 md:block" />
            <span aria-hidden="true" className="absolute top-0 left-1/2 hidden h-6 border-l-2 border-dashed border-ink/40 md:block" />
            <p className="relative mt-0 inline-flex items-center gap-2 rounded-full border-2 border-[#03101d] bg-ghl-yellow px-5 py-2 font-heading text-sm font-bold text-[#03101d] md:mt-6">
              <span className="flex gap-1" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-brand" />
                <span className="h-2 w-2 rounded-full bg-[#03101d]" />
                <span className="h-2 w-2 rounded-full bg-ghl-green" />
              </span>
              One in-house team · since 2019
            </p>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
