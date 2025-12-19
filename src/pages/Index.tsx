import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { BrandsSection } from "@/components/BrandsSection";
import { ServiceAreasSection } from "@/components/ServiceAreasSection";
import { CTABanner } from "@/components/CTABanner";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";

const Index = () => {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <HowItWorksSection />
        <WhyChooseUsSection />
        <ReviewsSection />
        <BrandsSection />
        <ServiceAreasSection />
        <CTABanner />
      </main>
      <Footer />
      <MobileBottomCTA />
    </div>
  );
};

export default Index;
