import { Phone, MessageSquare, Clock, Shield, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-garage-repair.jpg";

export const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[600px] md:min-h-[700px] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Professional garage door repair service"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-secondary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-container">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-background mb-6">
            Expert Garage Door Repair & Installation in Your Area
          </h1>
          <p className="text-xl md:text-2xl text-background/90 mb-8 max-w-2xl">
            Fast, reliable garage door service when you need it most. 
            Same-day repairs, professional installation, and 24/7 emergency service.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" className="text-lg font-bold h-14 px-8">
              <Phone className="mr-2 h-6 w-6" />
              Call / Text Now
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="text-lg font-bold h-14 px-8 bg-background text-foreground hover:bg-background/90"
            >
              <MessageSquare className="mr-2 h-6 w-6" />
              Request Service Online
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            <div className="flex items-center gap-3 bg-background/95 backdrop-blur p-4 rounded-lg">
              <Clock className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <div className="font-bold text-foreground text-sm">24/7 Emergency</div>
                <div className="text-xs text-muted-foreground">Service Available</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-background/95 backdrop-blur p-4 rounded-lg">
              <Award className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <div className="font-bold text-foreground text-sm">Experienced Pros</div>
                <div className="text-xs text-muted-foreground">Licensed & Insured</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-background/95 backdrop-blur p-4 rounded-lg">
              <Shield className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <div className="font-bold text-foreground text-sm">Strong Warranty</div>
                <div className="text-xs text-muted-foreground">Parts & Labor</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
