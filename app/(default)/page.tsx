import Hero from "@/components/modules/Hero";
import PartnerMarquee from "@/components/modules/PartnerMarquee/PartnerMarquee";
import ProfitMath from "@/components/modules/ProfitMath/ProfitMath";
import ServicesCatalog from "@/components/modules/Services/ServicesCatalog";
import ProcessJourney from "@/components/modules/ProcessJourney/ProcessJourney";
import Testimonials from "@/components/modules/Testimonials/Testimonials";
import Portfolio from "@/components/modules/Portfolio/Portfolio";
import PricingPlans from "@/components/modules/Pricing/PricingPlans";
import Comparison from "@/components/modules/Comparison";
import Faq from "@/components/modules/Faq";
import PlaybookBand from "@/components/modules/Newsletter/PlaybookBand";
import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";
import {
  getComparison,
  getFaq,
  getPortfolio,
  getPricing,
  getTestimonials,
} from "@/lib/content";

/** Home — the conversion path: hero (Join free / book a call) → benefits
 *  marquee → profit and time maths → service catalog with prices → recent
 *  work → playbooks (soft conversion) → proof → process → partnership tiers →
 *  comparison → FAQ. The footer's global CtaBanner closes the page.
 *
 *  Section headings render inside the module they introduce, passed via each
 *  module's `title` prop as a background-less SectionTitle. */
export default async function HomePage() {
  const [testimonials, tiers, comparison, faq, portfolio] = await Promise.all([
    getTestimonials(),
    getPricing(),
    getComparison(),
    getFaq(),
    getPortfolio(),
  ]);

  return (
    <>
      <Hero />
      <div id="gw-home-body">
        <PartnerMarquee />
        <ProfitMath />
        <ServicesCatalog />
        {/* [ RECENT WORK ] — proof right after the catalog. */}
        <Portfolio
          id="work"
          title={
            <SectionTitle
              id="gw-mod-portfolio-title"
              eyebrow={portfolio.eyebrow}
              headline={portfolio.headline.parts}
              sub={portfolio.sub}
            />
          }
        />
        {/* Soft conversion where interest peaks, for visitors not ready to join. */}
        <PlaybookBand />
        {/* Proof: verified partner quotes, or checkable facts until they exist. */}
        <Testimonials
          title={
            <SectionTitle
              id="gw-mod-testimonials-title"
              eyebrow={testimonials.eyebrow}
              headline={testimonials.headline.parts}
              sub={testimonials.sub}
            />
          }
          fallbackTitle={
            <SectionTitle
              id="gw-mod-testimonials-title"
              eyebrow="Why agencies trust us"
              headline={[
                { type: "text", value: "A new name.\n" },
                { type: "highlight", value: "The same team since 2019." },
              ]}
              sub="growX brings together the in-house team that has delivered white-label work for agencies across four markets. Your clients only ever see your brand."
            />
          }
        />
        <ProcessJourney />
        {/* [ PARTNERSHIP TIERS ] — the offer, on the trust just built. */}
        <PricingPlans
          title={
            <SectionTitle
              id="gw-mod-pricing-title"
              eyebrow={tiers.eyebrow}
              headline={tiers.headline.parts}
              sub={tiers.sub}
            />
          }
        />
        {/* [ WHY AGENCIES CHOOSE US ] — the alternatives, priced against it. */}
        <Comparison
          title={
            <SectionTitle
              id="gw-mod-comparison-title"
              eyebrow={comparison.eyebrow}
              headline={comparison.headline.parts}
              sub={comparison.sub}
            />
          }
        />
        {/* [ COMMON QUESTIONS ] — objections. */}
        <Faq
          title={
            <SectionTitle
              id="gw-mod-faq-title"
              eyebrow={faq.eyebrow}
              headline={faq.headline.parts}
              sub={faq.sub}
            />
          }
        />
      </div>
      {/* [ READY WHEN YOU ARE ] — the global CtaBanner in the footer, no longer
          hidden on this route. */}
    </>
  );
}
