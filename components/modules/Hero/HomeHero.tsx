import Link from "next/link";
import { ArrowRight, Calendar, Check } from "lucide-react";
import HeroIllustration from "@/components/modules/Hero/HeroIllustration";
import type { HeroContent, HeadlinePart } from "@/lib/content";

function HeadlinePiece({ part }: { part: HeadlinePart }) {
  if (part.type === "highlight") {
    return (
      <span className="relative mx-1 inline-block -rotate-2 rounded-2xl bg-ghl-green px-4 pb-2 text-[#03101d] shadow-[0_0_0_6px_#fff,0_14px_34px_rgba(55,202,55,0.35)] sm:px-5">
        {part.value}
      </span>
    );
  }
  const mark = part.value.trim();
  if (mark === "?" || mark === "!") {
    return (
      <span className="inline-block translate-y-[-0.12em] rotate-12 text-ghl-yellow [-webkit-text-stroke:5px_#fff] [paint-order:stroke_fill]">
        {mark}
      </span>
    );
  }
  return part.value.split("\n").map((line, i, lines) => (
    <span key={i}>
      {line}
      {i < lines.length - 1 && <br />}
    </span>
  ));
}

/** Home hero, poster-style: sticker headline, one line of story, then the
 *  illustration with the CTA pill riding over the desk. Light canvas in the
 *  light theme, deep HighLevel blue in the dark theme. */
export default function HomeHero({ data }: { data: HeroContent }) {
  const [primary, secondary] = data.ctas;

  return (
    <section
      id={`gw-${data.id}`}
      aria-labelledby={`${data.id}-headline`}
      data-nav-theme="dark"
      data-dark-surface
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,#123fbf_0%,#06205e_45%,#03101d_100%)] text-white light:bg-[linear-gradient(180deg,#fbfdf2_0%,#ffffff_70%)] light:text-[#101828]"
    >
      <div className="container-1200 flex flex-col items-center pt-28 text-center sm:pt-32 lg:pt-32">
        <Link
          href={data.eyebrow.href}
          className="relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 font-heading text-xs font-semibold tracking-wide light:border-black/10 light:bg-black/4"
        >
          <span aria-hidden="true" className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span className="h-2 w-2 rounded-full bg-ghl-yellow" />
            <span className="h-2 w-2 rounded-full bg-ghl-green" />
          </span>
          {data.eyebrow.label}
          {data.eyebrow.badge && (
            <span className="absolute -top-3.5 -right-9 rotate-12 rounded-md border-2 border-[#03101d] bg-white px-1.5 py-0.5 font-heading text-[10px] leading-none font-extrabold tracking-wide whitespace-nowrap text-[#03101d] uppercase shadow-[2px_2px_0_#03101d] motion-safe:transition-transform motion-safe:hover:rotate-6">
              {data.eyebrow.badge}
            </span>
          )}
        </Link>

        <h1
          id={`${data.id}-headline`}
          className="mt-6 font-heading text-[clamp(2.75rem,6vw+1rem,5.5rem)] leading-[1.02] font-bold tracking-tight"
        >
          {data.headline.parts.map((part, i) => (
            <HeadlinePiece key={i} part={part} />
          ))}
        </h1>

        <p className="mt-7 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg light:text-[#344054]">
          {data.sub}
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <Link
            id={`${primary.id}-top`}
            href={primary.href}
            className="cta-attention inline-flex items-center gap-2 rounded-full bg-gradient-cta px-8 py-4 font-heading text-base font-semibold text-cta-fg transition-[filter,transform] hover:scale-[1.03] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            {primary.label}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          {secondary && (
            <Link
              id={secondary.id}
              href={secondary.href}
              className="group inline-flex items-center gap-2 font-heading text-sm font-semibold text-white/85 transition-colors hover:text-white light:text-[#344054] light:hover:text-[#101828]"
            >
              <Calendar size={18} aria-hidden="true" className="text-brand transition-transform group-hover:scale-110" />
              {secondary.label}
            </Link>
          )}
        </div>

        {/* Proof right under the ask: the last thing read before acting. */}
        {data.stats.length > 0 && (
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {data.stats.map((stat) => (
              <li
                key={stat.id}
                id={stat.id}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 sm:text-sm light:text-[#344054]"
              >
                <Check size={14} strokeWidth={3} aria-hidden="true" className="shrink-0 text-ghl-green" />
                {stat.label}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="relative mx-auto mt-6 w-full max-w-6xl px-2 sm:mt-2">
        <HeroIllustration className="block h-auto w-full" />

        <div className="relative z-10 mx-auto -mt-6 flex w-[min(94%,40rem)] flex-col items-center gap-2 rounded-[2rem] bg-white p-2 shadow-[0_18px_50px_rgba(3,16,29,0.28)] sm:absolute sm:bottom-[5%] sm:left-1/2 sm:mt-0 sm:-translate-x-1/2 sm:flex-row sm:rounded-full">
          <span className="px-4 py-2 text-center font-heading text-sm font-semibold text-[#101828] sm:flex-1 sm:text-left sm:text-base">
            {data.ctaNote}
          </span>
          <Link
            id={primary.id}
            href={primary.href}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-cta px-6 py-3 font-heading text-sm font-semibold text-cta-fg shadow-[0_12px_28px_rgba(39,168,39,0.35)] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
          >
            {primary.label}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div aria-hidden="true" className="h-12 sm:hidden" />
    </section>
  );
}
