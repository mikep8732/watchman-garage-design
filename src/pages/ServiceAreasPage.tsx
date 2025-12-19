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
              Professional garage door repair and installation throughout {siteConfig.primaryArea} and surrounding communities.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            {siteConfig.serviceAreas.map((area) => (
              <div key={area} className="p-6 bg-card rounded-lg border border-border">
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-primary" />
                  Garage Door Repair in {area}
                </h2>
                <p className="text-muted-foreground mb-4">
                  We provide professional garage door services to homeowners in {area}. Same-day service available when schedule permits.
                </p>
                <h3 className="font-bold text-foreground mb-2">Common issues we fix:</h3>
                <ul className="grid grid-cols-2 gap-2 mb-4 text-sm text-muted-foreground">
                  <li>• Broken springs</li>
                  <li>• Cable repairs</li>
                  <li>• Opener issues</li>
                  <li>• Off-track doors</li>
                  <li>• Noisy operation</li>
                  <li>• Sensor problems</li>
                </ul>
                <Button asChild size="sm">
                  <Link to="/contact">Get Service in {area}</Link>
                </Button>
              </div>
            ))}

            <div className="text-center p-6 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-foreground mb-4">
                Don't see your area? <strong>Call us</strong>—we may still be able to help.
              </p>
              <Button asChild>
                <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                  <Phone className="mr-2 h-4 w-4" />
                  {siteConfig.phone}
                </a>
              </Button>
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
