import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Button from "@/components/elements/Button";
import ModuleTitle from "@/components/elements/ModuleTitle";
import ScrollFadeIn from "@/components/elements/ScrollFadeIn";
import WaveStripes from "@/components/elements/WaveStripes";
import { getCtaBanner } from "@/lib/content";
import type { CtaBannerContent } from "@/lib/content";

/** Site-wide closing CTA. Defaults to the shared banner data, but accepts an
 *  override so a page (e.g. /pricing) can reuse the exact same component with
 *  its own headline and CTAs instead of a bespoke rebuild. */
export default async function CtaBanner({ data, title, moduleTitle }: { data?: CtaBannerContent; title?: ReactNode; moduleTitle?: string } = {}) {
  const banner = data ?? (await getCtaBanner());

  return (
    <section
      id={`gw-${banner.id}`}
      // The hero's dark twin in every theme: royal-blue poster ground, yellow
      // sun, striped hills — the page closes the way it opened.
      data-band="dark"
      data-nav-theme="dark"
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_90%_80%_at_50%_0%,#123fbf_0%,#06205e_50%,#03101d_100%)] text-foreground"
    >
      <div id={`${banner.id}-bg-glow`} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -right-10 h-80 w-80 rounded-full bg-ghl-yellow/45 blur-[110px]" />
        <WaveStripes className="absolute bottom-0 -left-10 h-32 w-72 -scale-x-100 sm:h-44 sm:w-96" />
        <WaveStripes className="absolute -right-10 bottom-0 h-24 w-56 sm:h-36 sm:w-80" />
      </div>
      <div
        id={`${banner.id}-bg-grid`}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000,transparent_85%)]"
      />

      <div className="container-1200 relative gw-section">
        {title}
        {moduleTitle && <ModuleTitle id="gw-cta-banner-module-title">{moduleTitle}</ModuleTitle>}
          <ScrollFadeIn delay={0.3}>
            <div
              id={`${banner.id}-ctas`}
              className={`flex flex-col items-center justify-center gap-3 sm:flex-row ${title || moduleTitle ? "mt-0" : "mt-10"}`}
            >
              {banner.ctas.map((cta) => {
                const isPrimary = cta.variant === "primary";
                return (
                  <Button
                    key={cta.id}
                    id={cta.id}
                    label={cta.label}
                    href={cta.href}
                    variant={isPrimary ? "primary" : "secondary"}
                    icon={<ArrowRight size={isPrimary ? 16 : 14} />}
                    darkBg
                    className={isPrimary ? "cta-attention" : undefined}
                  />
                );
              })}
            </div>
          </ScrollFadeIn>
      </div>
    </section>
  );
}
