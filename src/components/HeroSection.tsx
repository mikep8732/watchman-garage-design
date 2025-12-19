import { Link } from "react-router-dom";
import { Phone, MessageSquare, Shield, Clock, Wrench, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";
import heroImage from "@/assets/hero-garage-repair.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Light overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />

      {/* Content */}
      <div className="relative z-10 section-container">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">{siteConfig.businessName}</span>
            <br />
            <span className="text-gold-gradient">Reliable Garage Door Repair & Installation</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl">
            Safety-first repairs with quality parts. Same-day service when available. 
            Clear communication and transparent pricing—serving {siteConfig.primaryArea}.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" className="text-lg font-bold h-14 px-8 btn-glow" asChild>
              <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                <Phone className="mr-2 h-6 w-6" />
                Call / Text Now
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg font-bold h-14 px-8 border-primary/50 hover:bg-primary/10"
              asChild
            >
              <Link to="/contact">
                <MessageSquare className="mr-2 h-6 w-6" />
                Request a Quote
              </Link>
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl">
            {siteConfig.trustBadges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-card/80 backdrop-blur p-4 rounded-lg border border-border"
              >
                {index === 0 && <Clock className="h-6 w-6 text-primary flex-shrink-0" />}
                {index === 1 && <Shield className="h-6 w-6 text-primary flex-shrink-0" />}
                {index === 2 && <Wrench className="h-6 w-6 text-primary flex-shrink-0" />}
                {index === 3 && <MessageCircle className="h-6 w-6 text-primary flex-shrink-0" />}
                <div>
                  <div className="font-bold text-foreground text-sm">{badge.label}</div>
                  <div className="text-xs text-muted-foreground">{badge.sublabel}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
