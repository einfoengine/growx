import Header from "@/components/modules/Header";
import Footer from "@/components/modules/Footer";
import CtaBanner from "@/components/modules/CtaBanner";
import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";
import { getCtaBanner } from "@/lib/content";
import BookingModal from "@/components/modules/BookingModal/BookingModal";
import OnboardingModal from "@/components/modules/OnboardingModal/OnboardingModal";
import HowItWorksModal from "@/components/modules/HowItWorksModal/HowItWorksModal";
import MobileStickyCta from "@/components/elements/MobileStickyCta";
import CtaTracker from "@/components/elements/CtaTracker";

export default async function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ctaBanner = await getCtaBanner();
  return (
    <>
      <Header />
      {/* tabIndex={-1} so the skip link in app/layout.tsx actually moves focus
          here, not just the viewport — without it the next Tab returns to the nav. */}
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
        <CtaBanner
          data={ctaBanner}
          title={
            <SectionTitle
              id="gw-cta-banner-title"
              eyebrow={ctaBanner.eyebrow}
              headline={ctaBanner.headline.parts}
              sub={ctaBanner.sub}
            />
          }
        />
      </main>
      <Footer />
      <BookingModal />
      <OnboardingModal />
      <HowItWorksModal />
      <MobileStickyCta />
      <CtaTracker />
    </>
  );
}
