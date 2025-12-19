import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Shield, MessageCircle, Wrench, Award } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

const AboutPage = () => {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        <section className="section-container">
          <div className="text-center mb-12">
            <h1 className="section-title">About {siteConfig.businessName}</h1>
            <p className="section-subtitle">
              Reliable garage door service built on safety, quality, and honest work.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-8">
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-muted-foreground">
                {siteConfig.businessName} was founded on a simple idea: homeowners deserve garage door service they can trust. That means showing up on time, explaining what's wrong in plain terms, giving fair prices, and doing the job right the first time.
              </p>
              <p className="text-lg text-muted-foreground">
                We serve {siteConfig.primaryArea} and surrounding communities, offering repair and installation services for residential garage doors and openers. Every job—big or small—gets our full attention.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-12">
              <div className="p-6 bg-card rounded-lg border border-border">
                <Shield className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-bold text-foreground mb-2">Safety First</h3>
                <p className="text-muted-foreground text-sm">Garage door systems are dangerous when handled improperly. We follow proper safety procedures on every job.</p>
              </div>
              <div className="p-6 bg-card rounded-lg border border-border">
                <Wrench className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-bold text-foreground mb-2">Quality Parts</h3>
                <p className="text-muted-foreground text-sm">We use reliable, name-brand parts that are built to last—not cheap substitutes that fail early.</p>
              </div>
              <div className="p-6 bg-card rounded-lg border border-border">
                <MessageCircle className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-bold text-foreground mb-2">Clear Communication</h3>
                <p className="text-muted-foreground text-sm">We explain what's wrong, what your options are, and what it will cost—before we start any work.</p>
              </div>
              <div className="p-6 bg-card rounded-lg border border-border">
                <Award className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-bold text-foreground mb-2">Professional Service</h3>
                <p className="text-muted-foreground text-sm">We treat your home with respect, do clean work, and stand behind every repair we make.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomCTA />
    </div>
  );
};

export default AboutPage;
