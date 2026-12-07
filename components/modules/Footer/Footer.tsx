import Link from "next/link";
import FooterLogo from "./FooterLogo";
import FooterReveal from "./FooterReveal";
import { getFooter, getSite } from "@/lib/content";
import { CookieSettingsButton, FooterNewsletter } from "./FooterClient";

const GRID_BG = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)",
  backgroundSize: "40px 40px",
};

const LINK_CLASS =
  "inline-block text-xs text-gray-400 transition-all duration-300 hover:pl-1 hover:text-white";

const HEADING_CLASS =
  "mb-5 flex items-center gap-2 font-heading text-[12px] font-bold uppercase tracking-[1.5px] text-white";

/** HighLevel's three brand colours, one per column heading, as on the hero. */
const HEADING_DOTS = ["bg-brand", "bg-ghl-yellow", "bg-ghl-green"];

function HeadingDot({ i }: { i: number }) {
  return <span aria-hidden="true" className={`h-2 w-2 rounded-full ${HEADING_DOTS[i % HEADING_DOTS.length]}`} />;
}

export default async function Footer() {
  const [data, site] = await Promise.all([getFooter(), getSite()]);
  const year = new Date().getFullYear();
  const domain = new URL(site.url).host;
  const [disclaimerHead, disclaimerTail] = data.disclaimer.split(site.email);

  return (
    <>
      <footer
        id={data.id}
        className="relative z-10 mt-auto mb-(--footer-reveal-h,180px) overflow-hidden border-t border-white/5 bg-(--footer-bg) pt-20 pb-12 text-(--footer-fg) shadow-[0_20px_50px_rgba(0,0,0,0.9)] md:mb-(--footer-reveal-h,260px)"
      >
        {/* HighLevel tricolour edge: blue, yellow, green. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-1.5 bg-[linear-gradient(90deg,#188bf6_0_33.33%,#ffbc00_33.33%_66.66%,#37ca37_66.66%_100%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={GRID_BG} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -left-24 z-0 h-125 w-125 rounded-full bg-[#155eef] opacity-25 blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 z-0 h-100 w-100 rounded-full bg-ghl-yellow opacity-[0.07] blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-10 select-none font-heading text-[120px] leading-none font-black tracking-tighter text-white/1"
        >
          {site.name}
        </div>

        <div className="relative z-10 mx-auto max-w-360 px-6 lg:px-8">
          <div className="relative mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <FooterLogo id="el-logo-footer" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">{data.brandBlurb}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-heading text-xs text-gray-400">
                <span>{domain}</span>
                <a href={`mailto:${site.email}`} className="text-brand transition-colors hover:text-white">
                  {site.email}
                </a>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-gray-400">
                {disclaimerHead}
                {disclaimerTail !== undefined && (
                  <>
                    <a href={`mailto:${site.email}`} className="text-gray-400 underline underline-offset-2 hover:text-white">
                      {site.email}
                    </a>
                    {disclaimerTail}
                  </>
                )}
              </p>
            </div>

            {data.columns.map((col, i) => (
              <nav key={col.id} id={col.id} aria-label={col.title}>
                <h2 className={HEADING_CLASS}>
                  <HeadingDot i={i} />
                  {col.title}
                </h2>
                <ul className="space-y-3 font-sans">
                  {col.links.map((link) => (
                    <li key={link.id}>
                      <Link id={link.id} href={link.href} className={LINK_CLASS}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <nav id={`${data.id}-legal`} aria-label="Legal">
              <h2 className={HEADING_CLASS}>
                <HeadingDot i={data.columns.length} />
                Legal
              </h2>
              <ul className="space-y-3 font-sans">
                {data.legal.map((link) => (
                  <li key={link.id}>
                    <Link id={link.id} href={link.href} className={LINK_CLASS}>
                      {link.label}
                    </Link>
                  </li>
                ))}
                <CookieSettingsButton />
              </ul>
            </nav>
          </div>

          <div className="flex flex-col items-center justify-between gap-8 border-t border-white/10 pt-12 lg:flex-row">
            <FooterNewsletter copy={data.newsletter} />
            <div className="shrink-0 text-center font-heading text-xs leading-relaxed text-gray-400 lg:text-right">
              <div className="text-sm font-semibold text-white">{data.parentCompany}</div>
              <div className="mt-1">
                © {year} {site.legalName}. All rights reserved.
              </div>
              <div className="mt-1">{data.hlDisclaimer}</div>
            </div>
          </div>
        </div>
      </footer>

      <FooterReveal id={`${data.id}-reveal`} tagline={data.revealTagline} />
    </>
  );
}
