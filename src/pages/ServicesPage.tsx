import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wrench, Zap, Settings, Cog, Radio, DoorOpen, CircleDot, Eye, AlertTriangle } from "lucide-react";
import { servicesConfig, siteConfig } from "@/config/siteConfig";
import servicesHeroImg from "@/assets/services-hero.jpg";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wrench, Zap, Settings, Cog, Radio, DoorOpen, CircleDot, Eye,
};

const ServicesPage = () => {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-64 md:h-80 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${servicesHeroImg})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Garage Door Services</h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Professional repair and installation services for homes in {siteConfig.primaryArea}
              </p>
            </div>
          </div>
        </section>

        <section className="section-container">

          <div className="space-y-16">
            {servicesConfig.map((service) => {
              const Icon = iconMap[service.icon] || Wrench;
              return (
                <Card key={service.id} id={service.id} className="p-8 bg-card border-border">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground mb-2">{service.title}</h2>
                      <p className="text-muted-foreground">{service.shortDesc}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-bold text-foreground mb-3">You might need this if:</h3>
                      <ul className="space-y-2">
                        {service.symptoms.map((symptom, i) => (
                          <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                            <span className="text-primary mt-1">•</span>
                            {symptom}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-3">What we do:</h3>
                      <ul className="space-y-2">
                        {service.whatWeDo.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                            <span className="text-primary mt-1">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {service.safetyNote && (
                    <div className="mt-6 p-4 bg-destructive/10 rounded-lg border border-destructive/20 flex gap-3">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-foreground">{service.safetyNote}</p>
                    </div>
                  )}

                  <div className="mt-6 flex gap-4">
                    <Button asChild>
                      <Link to="/contact">Request This Service</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to={`/services/${service.id}`}>Learn More</Link>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomCTA />
    </div>
  );
};

export default ServicesPage;
