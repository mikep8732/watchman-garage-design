import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Phone, Mail, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { siteConfig } from "@/config/siteConfig";

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", city: "", service: "", doorType: "", contactMethod: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Request Received!", description: "We'll contact you during business hours." });
    setFormData({ name: "", phone: "", email: "", city: "", service: "", doorType: "", contactMethod: "", message: "" });
  };

  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        <section className="section-container">
          <div className="text-center mb-12">
            <h1 className="section-title">Contact Us</h1>
            <p className="section-subtitle">Request a quote or ask a question</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <div className="bg-primary text-primary-foreground p-8 rounded-lg mb-6">
                <h2 className="text-2xl font-bold mb-4">Call or Text</h2>
                <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="text-3xl font-bold hover:underline block mb-4">
                  {siteConfig.phone}
                </a>
                <p className="text-primary-foreground/90">We'll get back to you as quickly as possible during business hours.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Hours</h3>
                    <p className="text-muted-foreground text-sm">{siteConfig.hours.weekdays}<br />{siteConfig.hours.friday}<br />{siteConfig.hours.saturday}<br />{siteConfig.hours.sunday}</p>
                    <p className="text-primary text-sm mt-1">{siteConfig.hours.note}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Email</h3>
                    <a href={`mailto:${siteConfig.email}`} className="text-muted-foreground hover:text-primary text-sm">{siteConfig.email}</a>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-card rounded-lg border border-border">
                <h3 className="font-bold text-foreground mb-3 flex items-center gap-2"><CheckCircle className="h-5 w-5 text-primary" /> What to Expect</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• We'll confirm a service window that works for you</li>
                  <li>• Technician inspects and explains the issue</li>
                  <li>• You approve the quote before work begins</li>
                  <li>• We complete the repair and test thoroughly</li>
                </ul>
              </div>
            </div>

            <div className="bg-card p-8 rounded-lg border border-border">
              <h2 className="text-xl font-bold text-foreground mb-6">Request a Quote</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><label className="block text-sm font-medium text-foreground mb-1">Name *</label><Input required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></div>
                <div><label className="block text-sm font-medium text-foreground mb-1">Phone *</label><Input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} /></div>
                <div><label className="block text-sm font-medium text-foreground mb-1">Email</label><Input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} /></div>
                <div><label className="block text-sm font-medium text-foreground mb-1">City/ZIP</label><Input value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} /></div>
                <div><label className="block text-sm font-medium text-foreground mb-1">Service Needed</label>
                  <Select value={formData.service} onValueChange={(v) => setFormData({ ...formData, service: v })}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="spring">Broken Spring</SelectItem>
                      <SelectItem value="cable">Cable/Track Repair</SelectItem>
                      <SelectItem value="opener">Opener Issue</SelectItem>
                      <SelectItem value="tune-up">Tune-Up</SelectItem>
                      <SelectItem value="new-door">New Door Quote</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><label className="block text-sm font-medium text-foreground mb-1">Preferred Contact</label>
                  <Select value={formData.contactMethod} onValueChange={(v) => setFormData({ ...formData, contactMethod: v })}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="call">Call</SelectItem>
                      <SelectItem value="text">Text</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><label className="block text-sm font-medium text-foreground mb-1">Message</label><Textarea rows={3} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} /></div>
                <Button type="submit" className="w-full btn-glow">Send Request</Button>
              </form>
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
