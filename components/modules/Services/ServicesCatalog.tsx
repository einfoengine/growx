"use client";

import { useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import ServiceDetailModal from "./ServiceDetailModal";
import { GROUPS, SERVICE_ICON_BY_KEY, type Service } from "./servicesData";
import ScrollFadeIn from "@/components/elements/ScrollFadeIn";
import Button from "@/components/elements/Button";
import ModuleTitle from "@/components/elements/ModuleTitle";
import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";
import { accentTile } from "@/lib/ui/accents";
import { getService } from "@/lib/config/pricing";
import type { HeadlinePart, ServiceIcon } from "@/lib/content/types";

/** Serializable catalog override (this is a client component, so callers pass
 *  icon KEYS, never component refs). Cells render as plain tiles — no detail
 *  modal — in the same ink-card grid as the home catalog. */
export type ServicesCatalogData = {
  id: string;
  eyebrow: string;
  headline: { parts: HeadlinePart[] };
  sub: string;
  items: { id: string; title: string; desc: string; icon: ServiceIcon }[];
  /** Optional footer CTA (home default links the pricing catalog). */
  cta?: { label: string; href: string };
};

// Flatten the groups into one ordered list (S01…S12), keeping each service's
// group so the card can carry its label and the group's colour.
/** Catalog card number → pricing slug, for the "from" price on each card. */
const PRICE_SLUG: Record<string, string> = {
  S01: "website",
  S02: "funnels",
  S03: "seo-aeo",
  S04: "meta-ppc",
  S05: "content",
  S06: "social",
  S07: "video-production",
  S08: "video-editing",
  S09: "highlevel",
  S10: "highlevel",
  S11: "highlevel",
};

function fromPrice(n: string): string | null {
  const svc = getService(PRICE_SLUG[n] ?? "");
  if (!svc) return null;
  const suffix = `${svc.unit ? ` ${svc.unit}` : ""}${svc.billing === "monthly" ? "/mo" : ""}`;
  return `From $${svc.price.toLocaleString("en-US")}${suffix}`;
}

const SERVICES = GROUPS.flatMap((g, gi) =>
  g.services.map((service) => ({ service, group: g.label, gi })),
);

export default function ServicesCatalog({
  data,
  moduleTitle,
  title,
}: { data?: ServicesCatalogData; moduleTitle?: string; title?: ReactNode } = {}) {
  const [detailService, setDetailService] = useState<Service | null>(null);
  // The element that opened the modal, so focus can return to it on close.
  const triggerRef = useRef<HTMLElement | null>(null);

  const openService = (service: Service) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setDetailService(service);
  };
  const closeDetail = () => {
    setDetailService(null);
    triggerRef.current?.focus();
  };
  // Booking: BookingModal owns the scroll lock from here, so don't restore focus.
  const handleBook = () => setDetailService(null);

  return (
    <section
      id={data ? `gw-${data.id}` : "gw-mod-services"}
      data-band="light"
      className="relative isolate border-b border-border bg-surface text-foreground"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -top-10 -right-24 -z-10 h-80 w-80 rounded-full bg-ghl-yellow/25 blur-[120px]" />
      {/* Decorative grid backdrop. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(10,10,10,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,10,0.05)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_75%_70%_at_50%_45%,#000,transparent_85%)]"
      />

      <div className="container-1200 px-6 sm:px-8 gw-section">
        {title ?? (
          <SectionTitle
            id="gw-mod-services-catalog-title"
            eyebrow={data?.eyebrow ?? "Full-stack catalog"}
            headline={
              data?.headline.parts ?? [
                { type: "text", value: "Every service you sell, " },
                { type: "highlight", value: "delivered under your brand." },
              ]
            }
            sub={
              data?.sub ??
              "Freelancer patchworks miss deadlines, drift off-brand, and cap what you can sell. One in-house team covers all twelve under fixed pricing, so every ask becomes revenue, not a scramble."
            }
          />
        )}
        {moduleTitle && <ModuleTitle id="gw-services-catalog-module-title">{moduleTitle}</ModuleTitle>}

        {/* Every service in one view: ink cards with a tri-colour icon tile. */}
        <ScrollFadeIn delay={0.2}>
          <ul className={`mt-0 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 ${data && data.items.length % 4 !== 0 && data.items.length % 3 === 0 ? "" : "lg:grid-cols-4"}`}>
            {data
              ? data.items.map((item, i) => {
                  const Icon = SERVICE_ICON_BY_KEY[item.icon];
                  return (
                    <li key={item.id}>
                      {/* Plain tile — deliverable-style data has no detail
                          modal behind it, so the cell is not interactive. */}
                      <div className="card-ink flex h-full w-full flex-col p-6 text-left">
                        <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${accentTile(i)}`}>
                          <Icon size={18} />
                        </span>
                        <h3 className="mt-4 font-heading text-base font-semibold leading-snug tracking-tight text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-snug text-muted">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  );
                })
              : SERVICES.map(({ service, group, gi }) => (
                  <li key={service.n}>
                    <button
                      type="button"
                      onClick={() => openService(service)}
                      aria-label={`View details for ${service.title}`}
                      className="card-ink group flex h-full w-full flex-col p-6 text-left transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:-rotate-6 ${accentTile(gi)}`}>
                          <service.Icon size={18} />
                        </span>
                        <span className="font-mono text-xs font-semibold text-muted">{service.n}</span>
                      </span>
                      <span className="mt-4 font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {group}
                      </span>
                      <h3 className="mt-1 font-heading text-base font-semibold leading-snug tracking-tight text-foreground">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 mb-5 line-clamp-2 text-sm leading-snug text-muted">
                        {service.desc}
                      </p>
                      <span className="mt-auto flex items-center justify-between border-t-2 border-ink/10 pt-4 font-heading text-sm font-semibold text-foreground">
                        <span>{fromPrice(service.n) ?? "Quoted on request"}</span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-ghl-yellow group-hover:text-[#03101d]">
                          <ArrowRight size={14} aria-hidden="true" />
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
          </ul>
        </ScrollFadeIn>

        {/* Route the price-motivated visitor to the working buy flow — the
            "fixed pricing" claim above is demonstrated on /pricing, not here.
            Data mode only shows a CTA when the caller provides one. */}
        {(data ? data.cta : { label: "See fixed prices in the catalog", href: "/pricing" }) && (
          <div className="mt-12 text-center">
            <Button
              label={data?.cta ? data.cta.label : "See fixed prices in the catalog"}
              href={data?.cta ? data.cta.href : "/pricing"}
              variant="secondary"
            />
          </div>
        )}
      </div>

      {!data && (
        <ServiceDetailModal
          service={detailService}
          onClose={closeDetail}
          onBook={handleBook}
        />
      )}
    </section>
  );
}
