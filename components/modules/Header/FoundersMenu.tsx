import Link from "next/link";
import { ArrowRight, ChevronDown, Megaphone, Route, UserRound } from "lucide-react";
import type { Link as NavLink } from "@/lib/content";

const CHILD_ICONS = [UserRound, Megaphone, Route];

/** The highlighted "special" nav item: a green-dot pill that opens a panel
 *  with the founder offer. CSS-only reveal, same pattern as ServicesMegaMenu. */
export default function FoundersMenu({ item }: { item: NavLink }) {
  const children = item.children ?? [];

  return (
    <li id={`gw-founders-menu-${item.id}`} className="relative group">
      <Link
        id={item.id}
        href={item.href}
        aria-haspopup="true"
        aria-controls={`${item.id}-panel`}
        className="inline-flex items-center gap-1.5 rounded-full border border-ghl-green/60 bg-ghl-green/10 px-3 py-1 text-sm font-semibold text-foreground transition-colors hover:bg-ghl-green/20"
      >
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ghl-green opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-ghl-green" />
        </span>
        {item.label}
        <ChevronDown
          size={14}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
        />
      </Link>

      <div
        id={`${item.id}-panel`}
        className="invisible absolute left-1/2 top-full z-50 w-screen max-w-2xl -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
      >
        <div className="grid overflow-hidden rounded-2xl border border-border bg-background shadow-xl shadow-black/10 sm:grid-cols-[1fr_1.25fr]">
          <div className="flex flex-col justify-between gap-6 bg-ghl-green p-6 text-[#03101d]">
            <div>
              <span className="inline-flex rounded-full border border-[#03101d] bg-white px-2 py-0.5 font-heading text-[10px] font-bold tracking-widest uppercase">
                New
              </span>
              <p className="mt-3 font-heading text-xl leading-tight font-bold text-balance">
                Your clients know your work. Does the market know you?
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#03101d]/80">
                Personal brand and agency presence, built and run for about two hours a month of your time.
              </p>
            </div>
            <Link
              href="#book"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#03101d] px-4 py-2 font-heading text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03101d]"
            >
              Get a free presence audit
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col gap-1 p-2">
            {children.map((child, i) => {
              const Icon = CHILD_ICONS[i % CHILD_ICONS.length];
              return (
                <Link
                  key={child.id}
                  id={child.id}
                  href={child.href}
                  className="group/card flex gap-3 rounded-xl p-3 transition-colors hover:bg-surface focus-visible:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ghl-green"
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-[#1c851c] transition-colors group-hover/card:border-ghl-green/50 group-hover/card:bg-ghl-green/10 dark:text-ghl-green">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1 text-sm font-semibold text-foreground">
                      {child.label}
                      <ArrowRight
                        size={13}
                        aria-hidden="true"
                        className="-translate-x-1 opacity-0 transition-all group-hover/card:translate-x-0 group-hover/card:opacity-100"
                      />
                    </span>
                    {child.blurb && (
                      <span className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted">{child.blurb}</span>
                    )}
                  </span>
                </Link>
              );
            })}
            <Link
              href={item.href}
              className="mt-auto flex items-center justify-between rounded-xl border-t border-border px-3 pt-3 pb-2 text-xs font-semibold text-foreground transition-opacity hover:opacity-80"
            >
              See the full Founder Presence page
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}
