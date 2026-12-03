import HeroAnimatedContent from "@/components/modules/Hero/HeroAnimatedContent";
import HomeHero from "@/components/modules/Hero/HomeHero";
import InnerHeroBackdrop from "@/components/modules/Hero/InnerHeroBackdrop";
import type { HeroVariant } from "@/components/modules/Hero/hero-variants";
import { getHero } from "@/lib/content";
import type { HeroContent } from "@/lib/content";

export type HeroProps = {
  data?: HeroContent;
  /**
   * `home` - poster-style hero with the story illustration (default).
   * `inner` - compact centered hero for inner / marketing subpages.
   */
  variant?: HeroVariant;
  /** Optional single-line module title rendered above the hero copy. */
  moduleTitle?: string;
};

export default async function Hero({ data, variant = "home", moduleTitle }: HeroProps = {}) {
  const heroData = data ?? await getHero("home");

  // ── Inner / subpage hero ──────────────────────────────────────────────────
  // Same dark, blue-lit atmosphere as the home hero (minus the robots scene
  // and VSL) so every subpage hero reads as one family with home.
  if (variant !== "home") {
    return (
      <section
        id={`gw-${heroData.id}`}
        aria-labelledby={`${heroData.id}-headline`}
        className="relative isolate overflow-hidden bg-background text-foreground"
      >
        <InnerHeroBackdrop />
        <HeroAnimatedContent data={heroData} variant={variant} moduleTitle={moduleTitle} />
      </section>
    );
  }

  return <HomeHero data={heroData} />;
}
