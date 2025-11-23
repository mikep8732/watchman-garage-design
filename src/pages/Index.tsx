import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { StatsSection } from "@/components/StatsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { BrandsSection } from "@/components/BrandsSection";
import { ServiceAreasSection } from "@/components/ServiceAreasSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <StatsSection />
        <ReviewsSection />
        <BrandsSection />
        <ServiceAreasSection />
        <HowItWorksSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileBottomCTA />
    </div>
  );
};

export default Index;
