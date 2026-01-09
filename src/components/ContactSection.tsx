import { Phone, Clock, Mail, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

export const ContactSection = () => {
  return (
    <section id="contact" className="section-container bg-muted/30">
      <div className="text-center mb-12">
        <h2 className="section-title">Ready to Schedule?</h2>
        <p className="section-subtitle">
          Give us a call or text and we'll get your service scheduled
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Call to Schedule CTA */}
        <div className="bg-primary text-primary-foreground p-10 rounded-2xl text-center mb-10">
          <h3 className="text-2xl font-bold mb-4">Call/Text to Schedule</h3>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card p-6 rounded-xl border border-border text-center">
            <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
            <h4 className="font-bold text-foreground mb-2">Hours</h4>
            <p className="text-muted-foreground text-sm">
              Mon-Thu: 7AM-7PM<br />
              Fri: 7AM-3PM
            </p>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border text-center">
            <Mail className="h-8 w-8 text-primary mx-auto mb-3" />
            <h4 className="font-bold text-foreground mb-2">Email</h4>
            <a 
              href={`mailto:${siteConfig.email}`} 
              className="text-muted-foreground hover:text-primary text-sm break-all"
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border text-center">
            <CheckCircle className="h-8 w-8 text-primary mx-auto mb-3" />
            <h4 className="font-bold text-foreground mb-2">Same-Day</h4>
            <p className="text-muted-foreground text-sm">
              Available when<br />schedule permits
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
