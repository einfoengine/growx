import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Clapperboard,
  Code,
  Film,
  Funnel,
  PenTool,
  Search,
  Share2,
  Target,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import type { Link as NavLink, ServicesContent, ServiceIcon } from "@/lib/content";
import { getService } from "@/lib/config/pricing";
import { accentTile } from "@/lib/ui/accents";

/** Only the icons the nine real service pages use. Keeping this local (rather
 *  than importing the Services module's larger map) keeps the header lean. */
const ICON_BY_KEY: Partial<Record<ServiceIcon, LucideIcon>> = {
  code: Code,
  search: Search,
  target: Target,
  "pen-tool": PenTool,
  "share-2": Share2,
  funnel: Funnel,
  clapperboard: Clapperboard,
  film: Film,
  terminal: Terminal,
};

/** Service page path → pricing slug, for the "From $…" line on each item. */
const PRICE_SLUG: Record<string, string> = {
  "/services/website": "website",
  "/services/funnels": "funnels",
  "/services/highlevel": "highlevel",
  "/services/seo-aeo": "seo-aeo",
  "/services/ppc": "meta-ppc",
  "/services/social": "social",
  "/services/content": "content",
  "/services/video-production": "video-production",
  "/services/video-editing": "video-editing",
};

function fromPrice(href: string): string | null {
  const svc = getService(PRICE_SLUG[href] ?? "");
  if (!svc) return null;
  return `From $${svc.price.toLocaleString("en-US")}${svc.billing === "monthly" ? "/mo" : ""}`;
}

type Props = {
  /** The Services nav item (must have `children`). */
  item: NavLink;
  /** Home services module — supplies each item's icon, matched by href. */
  services: ServicesContent;
};

/**
 * Desktop mega menu for the Services nav item: the nine services in a 3 x 3
 * grid with their fixed "from" price, beside a summary card (same layout as
 * the For Founders menu).
 *
 * CSS-only (hover + focus-within): the header is a server component, so the
 * links stay server-rendered and keyboard-reachable. `invisible` holds them out
 * of the tab order, so both reveal conditions must clear it.
 */
export default function ServicesMegaMenu({ item, services }: Props) {
  const cardByHref = new Map(services.cards.map((c) => [c.href, c]));
  const children = item.children ?? [];
  const cards = children.filter((c) => cardByHref.has(c.href));
  const allLink = children.find((c) => !cardByHref.has(c.href));

  return (
    <li id={`gw-services-mega-menu-${item.id}`} className="relative group">
      <Link
        id={item.id}
        href={item.href}
        aria-haspopup="true"
        aria-controls={`${item.id}-mega`}
        className="inline-flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
      >
        {item.label}
        <ChevronDown
          size={14}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
        />
      </Link>

      <div
        id={`${item.id}-mega`}
        className="invisible absolute left-0 top-full z-50 w-[min(54rem,calc(100vw-2rem))] -translate-x-1/4 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
      >
        <div className="grid overflow-hidden rounded-2xl border border-border bg-background shadow-xl shadow-black/10 lg:grid-cols-[1fr_15rem]">
          <ul className="grid grid-cols-3 gap-1 p-2">
            {cards.map((child, i) => {
              const Icon = ICON_BY_KEY[cardByHref.get(child.href)!.icon];
              const price = fromPrice(child.href);
              return (
                <li key={child.id}>
                  <Link
                    id={child.id}
                    href={child.href}
                    className="group/card flex h-full items-center gap-3 rounded-xl p-3 transition-colors hover:bg-surface focus-visible:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ghl-green"
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-transform group-hover/card:-rotate-6 ${accentTile(i)}`}
                    >
                      {Icon ? <Icon size={17} aria-hidden="true" /> : null}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm leading-snug font-semibold text-foreground">{child.label}</span>
                      {price && <span className="mt-0.5 block font-mono text-xs text-muted">{price}</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col justify-between gap-5 border-l border-white/10 bg-[#03101d] p-6 text-white">
            <div>
              <span className="inline-flex rounded-full border border-white/25 px-2 py-0.5 font-heading text-[10px] font-bold tracking-widest uppercase text-white/80">
                Fixed prices
              </span>
              <p className="mt-3 font-heading text-lg leading-tight font-bold text-balance">
                One price per order. Your brand on everything.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/70">
                Add the order in your dashboard. We follow it and deliver under your brand.
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <Link
                href="/pricing"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-cta px-4 py-2 font-heading text-xs font-semibold text-cta-fg transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                See all prices
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
              {allLink && (
                <Link
                  id={allLink.id}
                  href={allLink.href}
                  className="inline-flex w-fit items-center gap-1 text-xs font-semibold text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {allLink.label}
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
