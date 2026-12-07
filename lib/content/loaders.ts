import aboutData from "@/data/modules/about.json";
import processPageData from "@/data/pages/process.json";
import pricingPageJson from "@/data/pages/pricing.json";
import { UNIT_PRICES } from "@/lib/config/pricing";
import founderPresencePageData from "@/data/pages/founder-presence.json";
import webinarPageData from "@/data/pages/webinar.json";
import serviceWebsiteData from "@/data/services/website.json";
import serviceSeoAeoData from "@/data/services/seo-aeo.json";
import servicePpcData from "@/data/services/ppc.json";
import serviceContentData from "@/data/services/content.json";
import serviceSocialData from "@/data/services/social.json";
import serviceFunnelsData from "@/data/services/funnels.json";
import serviceVideoProductionData from "@/data/services/video-production.json";
import serviceVideoEditingData from "@/data/services/video-editing.json";
import serviceHighLevelData from "@/data/services/highlevel.json";
import siteData from "@/data/site.json";
import headerData from "@/data/modules/header.json";
import footerData from "@/data/modules/footer.json";
import heroHomeData from "@/data/modules/hero-home.json";
import logoMarqueeData from "@/data/modules/logo-marquee.json";
import servicesData from "@/data/modules/services.json";
import processData from "@/data/modules/process.json";
import ctaBannerData from "@/data/modules/cta-banner.json";
import painPointsData from "@/data/modules/pain-points.json";
import faqData from "@/data/modules/faq.json";
import pricingData from "@/data/modules/pricing.json";
import comparisonData from "@/data/modules/comparison.json";
import portfolioData from "@/data/modules/portfolio.json";
import newsletterData from "@/data/modules/newsletter.json";
import blogData from "@/data/modules/blog.json";
import testimonialsData from "@/data/modules/testimonials.json";
import type {
  AboutContent,
  FounderPresencePageContent,
  BlogContent,
  BlogPost,
  PricingPageContent,
  PricingServiceConfig,
  ProcessPageContent,
  ServicePageContent,
  WebinarPageContent,
  ComparisonContent,
  CtaBannerContent,
  FaqContent,
  FooterContent,
  HeaderContent,
  HeroContent,
  LogoMarqueeContent,
  NewsletterContent,
  PageSlug,
  TestimonialsContent,
  PainPointsContent,
  PortfolioContent,
  PortfolioItem,
  PricingContent,
  ProcessContent,
  ServicesContent,
  Site,
} from "./types";

const HERO_BY_PAGE: Record<PageSlug, HeroContent> = {
  home: heroHomeData as HeroContent,
};

export async function getAbout(): Promise<AboutContent> {
  return aboutData as AboutContent;
}

export async function getProcessPage(): Promise<ProcessPageContent> {
  return processPageData as ProcessPageContent;
}

type UnpricedPricingPage = Omit<PricingPageContent, "services"> & {
  services: Omit<PricingServiceConfig, "unitPrice">[];
};

/** Unit prices come from lib/config/pricing so the calculators, catalog and
 *  checkout always quote the same number. */
const pricingPageData: PricingPageContent = {
  ...(pricingPageJson as unknown as UnpricedPricingPage),
  services: (pricingPageJson as unknown as UnpricedPricingPage).services.map((s) => ({
    ...s,
    unitPrice: UNIT_PRICES[s.slug],
  })),
};

export async function getPricingPage(): Promise<PricingPageContent> {
  return pricingPageData;
}

export async function getFounderPresencePage(): Promise<FounderPresencePageContent> {
  return founderPresencePageData as FounderPresencePageContent;
}

export async function getWebinarPage(): Promise<WebinarPageContent> {
  return webinarPageData as WebinarPageContent;
}

export async function getSite(): Promise<Site> {
  return siteData as Site;
}

export async function getHeader(): Promise<HeaderContent> {
  return headerData as HeaderContent;
}

export async function getFooter(): Promise<FooterContent> {
  return footerData as FooterContent;
}

export async function getHero(page: PageSlug): Promise<HeroContent> {
  return HERO_BY_PAGE[page];
}

export async function getLogoMarquee(): Promise<LogoMarqueeContent> {
  return logoMarqueeData as LogoMarqueeContent;
}

export async function getServices(): Promise<ServicesContent> {
  return servicesData as ServicesContent;
}

export async function getProcess(): Promise<ProcessContent> {
  return processData as ProcessContent;
}

export async function getCtaBanner(): Promise<CtaBannerContent> {
  return ctaBannerData as CtaBannerContent;
}

export async function getPainPoints(): Promise<PainPointsContent> {
  return painPointsData as PainPointsContent;
}

export async function getTestimonials(): Promise<TestimonialsContent> {
  return testimonialsData as TestimonialsContent;
}

export async function getFaq(): Promise<FaqContent> {
  return faqData as FaqContent;
}

export async function getPricing(): Promise<PricingContent> {
  return pricingData as PricingContent;
}

export async function getComparison(): Promise<ComparisonContent> {
  return comparisonData as ComparisonContent;
}

export async function getPortfolio(): Promise<PortfolioContent> {
  return portfolioData as PortfolioContent;
}

export async function getNewsletter(): Promise<NewsletterContent> {
  return newsletterData as NewsletterContent;
}

export async function getBlog(): Promise<BlogContent> {
  return blogData as BlogContent;
}

export const BLOG_POST_SLUGS = (blogData as BlogContent).posts.map((p) => p.slug);

export async function getBlogPosts(): Promise<BlogPost[]> {
  return (blogData as BlogContent).posts;
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  return (blogData as BlogContent).posts.find((p) => p.slug === slug) ?? null;
}

export const WORK_ITEM_SLUGS = (portfolioData as PortfolioContent).items.map(
  (item) => item.slug
);

export async function getWorkItem(slug: string): Promise<PortfolioItem | null> {
  return (
    (portfolioData as PortfolioContent).items.find((item) => item.slug === slug) ?? null
  );
}

const SERVICE_PAGES: Record<string, ServicePageContent> = {
  website: serviceWebsiteData as ServicePageContent,
  "seo-aeo": serviceSeoAeoData as ServicePageContent,
  ppc: servicePpcData as ServicePageContent,
  content: serviceContentData as ServicePageContent,
  social: serviceSocialData as ServicePageContent,
  funnels: serviceFunnelsData as ServicePageContent,
  "video-production": serviceVideoProductionData as ServicePageContent,
  "video-editing": serviceVideoEditingData as ServicePageContent,
  highlevel: serviceHighLevelData as ServicePageContent,
};

export const SERVICE_SLUGS = Object.keys(SERVICE_PAGES);

export async function getServicePage(slug: string): Promise<ServicePageContent | null> {
  return SERVICE_PAGES[slug] ?? null;
}

/** The single source of truth for a service's rates (unit price, minimums,
 *  duration multipliers) — the same entry the pricing page and checkout use,
 *  so a rich service landing page can never drift from them. */
export async function getServicePricingConfig(
  slug: string
): Promise<PricingServiceConfig | null> {
  return (
    pricingPageData.services.find((s) => s.slug === slug) ?? null
  );
}

export async function getAllServices(): Promise<ServicePageContent[]> {
  return Object.values(SERVICE_PAGES);
}

