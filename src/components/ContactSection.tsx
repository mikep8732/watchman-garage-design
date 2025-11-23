import { useState } from "react";
import { Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    issue: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Received!",
      description: "We'll contact you shortly to schedule your service.",
    });
    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      issue: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="section-container bg-muted/30">
      <div className="text-center mb-12">
        <h2 className="section-title">Request Garage Door Service</h2>
        <p className="section-subtitle">
          Share a few details and we'll reach out ASAP to schedule your service
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Info */}
        <div>
          <div className="bg-secondary text-background p-8 rounded-lg mb-6">
            <h3 className="text-2xl font-bold mb-4">Call or Text Anytime</h3>
            <div className="flex items-center gap-3 mb-6">
              <Phone className="h-8 w-8 text-primary" />
              <a
                href="tel:+1234567890"
                className="text-3xl font-bold text-primary hover:underline"
              >
                (123) 456-7890
              </a>
            </div>
            <p className="text-background/90 mb-6">
              We're available 24/7 for emergency repairs and happy to answer any questions.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Clock className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-foreground mb-1">Regular Hours</h4>
                <p className="text-muted-foreground">
                  Monday - Friday: 7:00 AM - 8:00 PM
                  <br />
                  Saturday: 8:00 AM - 6:00 PM
                  <br />
                  Sunday: 9:00 AM - 5:00 PM
                </p>
                <p className="text-primary font-semibold mt-2">
                  Emergency & After-Hours Service Available
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-foreground mb-1">Email Us</h4>
                <a
                  href="mailto:info@guardiangaragedoor.com"
                  className="text-muted-foreground hover:text-primary"
                >
                  info@guardiangaragedoor.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-background p-8 rounded-lg border-2 border-border">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
                Name *
              </label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1">
                Phone Number *
              </label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-medium text-foreground mb-1">
                Address / City
              </label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
              />
            </div>

            <div>
              <label htmlFor="issue" className="block text-sm font-medium text-foreground mb-1">
                Type of Issue *
              </label>
              <Select
                value={formData.issue}
                onValueChange={(value) =>
                  setFormData({ ...formData, issue: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select an issue" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="broken-spring">Broken Spring</SelectItem>
                  <SelectItem value="wont-open-close">Door Won't Open/Close</SelectItem>
                  <SelectItem value="noisy">Noisy Door</SelectItem>
                  <SelectItem value="new-door">New Door Quote</SelectItem>
                  <SelectItem value="new-opener">New Opener</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">
                How can we help?
              </label>
              <Textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              />
            </div>

            <Button type="submit" size="lg" className="w-full font-bold">
              Send Request
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};
