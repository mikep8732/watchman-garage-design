import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

export const ServiceAreasSection = () => {
  return (
    <section id="service-areas" className="section-container bg-background">
      <div className="text-center mb-12">
        <h2 className="section-title">Serving {siteConfig.primaryArea}</h2>
        <p className="section-subtitle">
          Same-day service available when schedule permits throughout the area
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {siteConfig.serviceAreas.map((area, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-foreground p-3 rounded-lg bg-card border border-border"
            >
              <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
              <span className="text-sm font-medium">{area}</span>
            </div>
          ))}
        </div>

        <div className="text-center p-6 bg-primary/10 rounded-lg border border-primary/20">
          <p className="text-foreground mb-4">
            Don't see your area listed?{" "}
            <strong>Call or text us</strong>—we may still be able to help.
          </p>
          <Button variant="outline" asChild className="border-primary/50">
            <Link to="/service-areas">View All Service Areas</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
