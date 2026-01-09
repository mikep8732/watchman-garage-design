import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Phone, Clock, Mail, CheckCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

const ContactPage = () => {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        <section className="section-container">
          <div className="text-center mb-12">
            <h1 className="section-title">Schedule Service</h1>
            <p className="section-subtitle">Book online or give us a call.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Calendly Embed */}
            <div className="mb-10">
              <div className="flex items-center justify-center gap-2 mb-6">
                <Calendar className="h-6 w-6 text-primary" />
                <h2 className="text-xl font-bold text-foreground">Book Online</h2>
              </div>
              <div className="bg-card rounded-2xl border border-border overflow-hidden">
                <iframe
                  src="https://calendly.com/watchmangaragedoors/30min?hide_gdpr_banner=1"
                  width="100%"
                  height="700"
                  frameBorder="0"
                  title="Schedule Service"
                  className="w-full"
                />
              </div>
            </div>

            {/* Alternative Contact */}
            <div className="text-center mb-10">
              <p className="text-muted-foreground mb-4">Or contact us directly:</p>
              <Button
                asChild
                size="lg"
                className="text-xl font-bold py-6 px-10 h-auto"
              >
                <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                  <Phone className="mr-3 h-6 w-6" />
                  {siteConfig.phone}
                </a>
              </Button>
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
