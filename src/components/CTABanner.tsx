import { Link } from "react-router-dom";
import { Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

export const CTABanner = () => {
  return (
    <section className="bg-primary py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Get Your Garage Door Working Smoothly Again
        </h2>
        <p className="text-xl text-primary-foreground/90 mb-8">
          Call or text now for fast, reliable service in {siteConfig.primaryArea}.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="text-lg font-bold h-14 px-8 bg-secondary text-secondary-foreground hover:bg-secondary/90"
            asChild
          >
            <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
              <Phone className="mr-2 h-6 w-6" />
              {siteConfig.phone}
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg font-bold h-14 px-8 border-2 border-primary-foreground text-primary-foreground bg-transparent hover:bg-primary-foreground/10"
            asChild
          >
            <Link to="/contact">
              <MessageSquare className="mr-2 h-6 w-6" />
              Request a Quote
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
