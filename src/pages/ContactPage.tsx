import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

const ContactPage = () => {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        {/* Hero Banner */}
        <section className="bg-secondary text-white py-16 md:py-24">
          <div className="section-container text-center">
            <p className="text-sm text-white/70 mb-4">
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <span className="mx-2">&rsaquo;</span>
              <span>Contact</span>
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Contact {siteConfig.businessName}
            </h1>
            <p className="text-white/80 max-w-xl mx-auto text-base md:text-lg">
              Have a question or need garage door service? Reach out by phone, email, or
              visit our service areas below. We respond fast.
            </p>
          </div>
        </section>

        {/* Info Cards */}
        <section className="section-container py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Phone */}
            <div className="bg-card rounded-2xl border border-border p-8 text-center card-lift">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">Phone</h3>
              <a
                href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                className="text-primary font-semibold hover:underline"
              >
                {siteConfig.phone}
              </a>
              <p className="text-muted-foreground text-sm mt-3">
                Mon&ndash;Thu 7AM&ndash;7PM<br />
                Fri 7AM&ndash;3PM
              </p>
              <p className="text-primary text-sm mt-2 font-medium">
                {siteConfig.hours.note}
              </p>
            </div>

            {/* Email */}
            <div className="bg-card rounded-2xl border border-border p-8 text-center card-lift">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">Email</h3>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-primary font-semibold hover:underline break-all"
              >
                {siteConfig.email}
              </a>
              <p className="text-muted-foreground text-sm mt-3">
                We typically respond within a few hours.
              </p>
            </div>

            {/* Location */}
            <div className="bg-card rounded-2xl border border-border p-8 text-center card-lift">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">Location</h3>
              <p className="text-primary font-semibold">{siteConfig.primaryArea}</p>
              <p className="text-muted-foreground text-sm mt-3">
                Serving {siteConfig.serviceAreas.slice(0, 5).join(", ")},
                &amp; surrounding areas.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section className="bg-primary py-14">
          <div className="section-container text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-6">
              Need Help Now? Call Us Directly.
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary text-lg font-bold py-6 px-8 h-auto"
              >
                <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                  <Phone className="mr-2 h-5 w-5" />
                  {siteConfig.phone}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-white text-lg font-bold py-6 px-8 h-auto"
              >
                <Link to="/services">View Services</Link>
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

export default ContactPage;
