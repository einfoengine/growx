import type { Metadata } from "next";
import Hero from "@/components/modules/Hero";
import PartnerMarquee from "@/components/modules/PartnerMarquee/PartnerMarquee";
import ServicesCatalog from "@/components/modules/Services/ServicesCatalog";
import GrowthPillars, {
  type GrowthPillarsData,
  type GrowthPillarsIcon,
} from "@/components/modules/GrowthPillars/GrowthPillars";
import Faq from "@/components/modules/Faq";
import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";
import { getFounderPresencePage, type FounderPresenceSection } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getFounderPresencePage();
  return { title: meta.title, description: meta.description };
}

function toPillars(
  section: FounderPresenceSection,
  options: Pick<GrowthPillarsData, "pointsIcon" | "backdrop" | "tone">,
): GrowthPillarsData {
  return {
    ...section,
    ...options,
    cards: section.cards.map((card) => ({ ...card, icon: card.icon as GrowthPillarsIcon | undefined })),
  };
}

function Title({ section }: { section: { id: string; eyebrow: string; headline: FounderPresenceSection["headline"]; sub: string } }) {
  return (
    <SectionTitle
      id={`gw-${section.id}-title`}
      eyebrow={section.eyebrow}
      headline={section.headline.parts}
      sub={section.sub}
    />
  );
}

export default async function FounderPresenceRoute() {
  const { hero, platforms, catalog, pains, audience, steps, faq } = await getFounderPresencePage();

  return (
    <>
      <Hero data={hero} variant="inner" />
      <PartnerMarquee
        id="gw-founder-presence-platforms"
        ariaLabel="Where we make you visible"
        items={platforms}
      />
      <ServicesCatalog data={catalog} title={<Title section={catalog} />} />
      <GrowthPillars data={toPillars(pains, { pointsIcon: "dot" })} title={<Title section={pains} />} />
      <GrowthPillars
        data={toPillars(audience, { pointsIcon: "check", backdrop: false, tone: "background" })}
        title={<Title section={audience} />}
      />
      <GrowthPillars
        data={toPillars(steps, { pointsIcon: "check", backdrop: false, tone: "surface" })}
        title={<Title section={steps} />}
      />
      <Faq data={faq} title={<Title section={faq} />} />
    </>
  );
}
