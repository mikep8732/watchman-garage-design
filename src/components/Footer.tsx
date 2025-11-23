import { Phone, Mail, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-secondary text-background">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
                <span className="text-secondary font-bold text-xl">G</span>
              </div>
              <span className="font-bold text-lg text-background">
                Guardian Garage Door Repairs
              </span>
            </div>
            <p className="text-background/80 text-sm">
              Your trusted partner for professional garage door repair, installation, and maintenance services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-background">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-background/80 hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-background/80 hover:text-primary transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-background/80 hover:text-primary transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#service-areas" className="text-background/80 hover:text-primary transition-colors">
                  Service Areas
                </a>
              </li>
              <li>
                <a href="#contact" className="text-background/80 hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-background">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="text-background/80 hover:text-primary transition-colors"
                >
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@guardiangaragedoor.com"
                  className="text-background/80 hover:text-primary transition-colors"
                >
                  info@guardiangaragedoor.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-background/80">
                  Serving Metro Area & Surrounding Communities
                </span>
              </li>
            </ul>
          </div>

          {/* Service Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-background">Service Info</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-background/80">Licensed & Insured</li>
              <li className="text-background/80">24/7 Emergency Service</li>
              <li className="text-background/80">Same-Day Repairs Available</li>
              <li className="text-background/80">Strong Warranties</li>
              <li className="text-background/80">All Major Brands</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/80 text-sm">
              © {new Date().getFullYear()} Guardian Garage Door Repairs. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-background/80 hover:text-primary transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-background/80 hover:text-primary transition-colors text-sm"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
