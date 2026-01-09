import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Button } from "@/components/ui/button";
import { Phone, CheckCircle, AlertTriangle, ArrowLeft } from "lucide-react";
import { siteConfig, servicesConfig } from "@/config/siteConfig";

const ServiceDetailPage = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = servicesConfig.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="min-h-screen pb-20 lg:pb-0">
        <Header />
        <main className="section-container text-center">
          <h1 className="section-title">Service Not Found</h1>
          <p className="text-muted-foreground mb-8">The service you're looking for doesn't exist.</p>
          <Button asChild>
            <Link to="/services">View All Services</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        <section className="section-container">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link to="/services" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to All Services
            </Link>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h1 className="section-title">{service.title}</h1>
              <p className="section-subtitle mt-4">{service.shortDesc}</p>
            </div>

            {/* Main Content Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Signs You Need This Service */}
              <div className="bg-card p-6 rounded-lg border border-border">
                <h2 className="text-xl font-bold mb-4 text-foreground">Signs You Need This Service</h2>
                <ul className="space-y-3">
                  {service.symptoms.map((symptom, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What We Do */}
              <div className="bg-card p-6 rounded-lg border border-border">
                <h2 className="text-xl font-bold mb-4 text-foreground">What We Do</h2>
                <ul className="space-y-3">
                  {service.whatWeDo.map((step, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-sm font-bold flex items-center justify-center">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Safety Note */}
            {service.safetyNote && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6 mb-12">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="h-6 w-6 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Safety Warning</h3>
                    <p className="text-muted-foreground">{service.safetyNote}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Service Areas */}
            <div className="bg-muted/50 rounded-lg p-6 mb-12">
              <h2 className="text-xl font-bold mb-4 text-foreground text-center">
                {service.title} in Madison County, AL
              </h2>
              <p className="text-muted-foreground text-center mb-4">
                We provide {service.title.toLowerCase()} services throughout:
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {siteConfig.serviceAreas.map((area) => (
                  <Link
                    key={area}
                    to={`/service-areas/${area.toLowerCase().replace(/\s+/g, "-")}`}
                    className="px-3 py-1 bg-card rounded-full text-sm text-muted-foreground hover:text-primary hover:border-primary border border-border transition-colors"
                  >
                    {area}
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center p-8 bg-primary/10 rounded-lg border border-primary/20">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Need {service.title}?</h2>
              <p className="text-muted-foreground mb-6">
                Same-day service available when schedule permits. Call now for a free estimate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                    <Phone className="mr-2 h-5 w-5" />
                    {siteConfig.phone}
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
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

export default ServiceDetailPage;
