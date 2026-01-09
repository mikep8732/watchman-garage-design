import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

const ServiceAreasPage = () => {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        <section className="section-container">
          <div className="text-center mb-12">
            <h1 className="section-title">Service Areas</h1>
            <p className="section-subtitle">
              Proudly serving {siteConfig.primaryArea} and surrounding communities.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {/* Service Areas Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {siteConfig.serviceAreas.map((area) => (
                <Link
                  key={area}
                  to={`/service-areas/${area.toLowerCase().replace(/\s+/g, "-")}`}
                  className="flex items-center gap-2 p-3 bg-card rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-colors group"
                >
                  <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium group-hover:text-primary transition-colors">{area}</span>
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center p-8 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-foreground mb-2">
                Don't see your area listed?
              </p>
              <p className="text-muted-foreground mb-6">
                Give us a call or text—we may still be able to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild>
                  <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    {siteConfig.phone}
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/contact">Request a Quote</Link>
                </Button>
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

export default ServiceAreasPage;
