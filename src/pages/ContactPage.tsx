import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Phone, Clock, Mail, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

const ContactPage = () => {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        <section className="section-container">
          <div className="text-center mb-12">
            <h1 className="section-title">Contact Us</h1>
            <p className="section-subtitle">Ready to schedule? Give us a call.</p>
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Call to Schedule CTA */}
            <div className="bg-primary text-primary-foreground p-10 rounded-2xl text-center mb-10">
              <h2 className="text-2xl font-bold mb-4">Call to Schedule</h2>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="text-2xl font-bold py-8 px-12 h-auto"
              >
                <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                  <Phone className="mr-3 h-7 w-7" />
                  {siteConfig.phone}
                </a>
              </Button>
              <p className="text-primary-foreground/80 mt-4">
                We'll schedule a time that works for you.
              </p>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="bg-card p-6 rounded-xl border border-border">
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Hours</h3>
                    <p className="text-muted-foreground text-sm">
                      {siteConfig.hours.weekdays}<br />
                      {siteConfig.hours.friday}<br />
                      {siteConfig.hours.saturday}<br />
                      {siteConfig.hours.sunday}
                    </p>
                    <p className="text-primary text-sm mt-2 font-medium">{siteConfig.hours.note}</p>
                  </div>
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border">
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Email</h3>
                    <a 
                      href={`mailto:${siteConfig.email}`} 
                      className="text-muted-foreground hover:text-primary text-sm break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* What to Expect */}
            <div className="p-6 bg-muted/50 rounded-xl border border-border">
              <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" /> What to Expect
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• We'll confirm a service window that works for you</li>
                <li>• Technician inspects and explains the issue</li>
                <li>• You approve the quote before work begins</li>
                <li>• We complete the repair and test thoroughly</li>
              </ul>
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
