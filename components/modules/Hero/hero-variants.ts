/** Visual scale for the shared Hero shell + animated content. */
export type HeroVariant = "home" | "inner" | "compact";

export const HERO_LAYOUT: Record<
  HeroVariant,
  {
    shell: string;
    headline: string;
    tagline: string;
    sub: string;
    ctas: string;
    stats: string;
    eyebrowArrow: number;
  }
> = {
  home: {
    shell: "container-1200 relative pt-24 pb-24 sm:pt-32 sm:pb-28 lg:pt-40 lg:pb-36",
    headline: "mt-5 hero-headline",
    tagline: "mt-5 hero-tagline",
    // ~740px measure keeps the sub at a readable line length under the wide
    // centered headline.
    sub: "mx-auto mt-6 max-w-185 text-balance hero-sub",
    ctas: "mt-8 mx-auto flex max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center",
    stats: "mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4",
    eyebrowArrow: 12,
  },
  /* Inner pages that don't need the landing-scale hero (become-a-partner,
     process, etc.): tighter paddings, one headline size down. Service landing
     pages keep the full `inner` scale. */
  compact: {
    shell: "container-1200 relative pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-30 lg:pb-16",
    headline:
      "mt-6 font-heading text-4xl font-bold leading-[1.22] tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl",
    tagline: "mt-5 text-base font-semibold tracking-tight text-foreground/90 sm:text-lg",
    sub: "mx-auto mt-3 max-w-xl text-pretty text-sm text-muted sm:text-base",
    ctas: "mt-8 mx-auto flex max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center",
    stats: "mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4",
    eyebrowArrow: 12,
  },
  inner: {
    shell: "container-1200 relative pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28",
    headline:
      "mt-7 font-heading text-4xl font-bold leading-[1.18] tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl xl:text-8xl",
    tagline: "mt-6 text-base font-semibold tracking-tight text-foreground/90 sm:text-lg",
    sub: "mx-auto mt-3 max-w-xl text-pretty text-sm text-muted sm:text-base",
    ctas: "mt-10 mx-auto flex max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center",
    stats: "mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4",
    eyebrowArrow: 12,
  },
};
