import {
  Wrench,
  Zap,
  Clock,
  Settings,
  DoorOpen,
  Hammer,
  Shield,
  Radio,
  Cog,
  AlertCircle,
} from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: Wrench,
    title: "Tune-Ups & Maintenance",
    description:
      "Keep your garage door running smoothly with regular maintenance and adjustments to prevent future problems.",
  },
  {
    icon: Zap,
    title: "Broken Spring Replacement",
    description:
      "Fast replacement of broken torsion and extension springs. We carry springs for all door sizes and weights.",
  },
  {
    icon: Settings,
    title: "Cable Repair & Replacement",
    description:
      "Fix popped or frayed cables quickly to restore safe operation of your garage door system.",
  },
  {
    icon: DoorOpen,
    title: "Off-Track Door Repair",
    description:
      "Get your door back on track safely and quickly. We'll realign and test for smooth operation.",
  },
  {
    icon: Cog,
    title: "Garage Door Openers",
    description:
      "Professional installation and replacement of all major opener brands with warranty coverage.",
  },
  {
    icon: Radio,
    title: "Remote & Keypad Programming",
    description:
      "Program new remotes, keypads, and smart controls for convenient access to your garage.",
  },
  {
    icon: Hammer,
    title: "New Door Installation",
    description:
      "Complete installation of new garage doors with professional fitting and finishing.",
  },
  {
    icon: Shield,
    title: "Panel Repair & Replacement",
    description:
      "Replace damaged panels to restore your door's appearance and functionality.",
  },
  {
    icon: DoorOpen,
    title: "Full Door Replacement",
    description:
      "Upgrade to a new door with modern style, better insulation, and improved security features.",
  },
  {
    icon: AlertCircle,
    title: "24/7 Emergency Repair",
    description:
      "Stuck with a door that won't close? We provide emergency repairs any time, day or night.",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="section-container bg-muted/30">
      <div className="text-center mb-12">
        <h2 className="section-title">Garage Door Repair Services</h2>
        <p className="section-subtitle">
          From simple repairs to complete installations, we handle all your garage door needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-primary/50">
            <service.icon className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-bold text-foreground mb-3">
              {service.title}
            </h3>
            <p className="text-muted-foreground mb-4">{service.description}</p>
            <a
              href="#contact"
              className="text-sm font-semibold text-primary hover:underline"
            >
              Request This Service →
            </a>
          </Card>
        ))}
      </div>
    </section>
  );
};
