import { Link } from "react-router-dom";
import {
  Wrench,
  Zap,
  Settings,
  Cog,
  Radio,
  DoorOpen,
  CircleDot,
  Eye,
} from "lucide-react";
import { Card } from "@/components/ui/card";

// Service images
import tuneUpImg from "@/assets/services/tune-up.jpg";
import brokenSpringImg from "@/assets/services/broken-spring.jpg";
import cableRepairImg from "@/assets/services/cable-repair.jpg";
import rollerImg from "@/assets/services/roller-replacement.jpg";
import openerImg from "@/assets/services/opener-repair.jpg";
import sensorImg from "@/assets/services/sensor-alignment.jpg";
import programmingImg from "@/assets/services/programming.jpg";
import newDoorImg from "@/assets/services/new-door.jpg";

const services = [
  {
    icon: Wrench,
    title: "Tune-Up & Maintenance",
    description:
      "Preventive maintenance to keep your door running smoothly—lubrication, hardware inspection, and balance testing.",
    image: tuneUpImg,
  },
  {
    icon: Zap,
    title: "Broken Spring Replacement",
    description:
      "Safe, fast replacement of broken torsion springs. We carry springs for most door sizes and weights.",
    image: brokenSpringImg,
  },
  {
    icon: Settings,
    title: "Cable & Off-Track Repair",
    description:
      "Fix broken, frayed, or popped cables and get off-track doors back running safely.",
    image: cableRepairImg,
  },
  {
    icon: CircleDot,
    title: "Roller Replacement",
    description:
      "Reduce noise and improve operation with new rollers—nylon or steel options for quiet performance.",
    image: rollerImg,
  },
  {
    icon: Cog,
    title: "Opener Repair & Installation",
    description:
      "Repair your existing opener or upgrade to a quiet belt-drive with smart features and WiFi control.",
    image: openerImg,
  },
  {
    icon: Eye,
    title: "Sensor Alignment",
    description:
      "Fix safety sensor problems to ensure your door reverses properly when something is in the way.",
    image: sensorImg,
  },
  {
    icon: Radio,
    title: "Remote & Keypad Programming",
    description:
      "Program new remotes, keypads, or vehicle HomeLink systems for convenient access.",
    image: programmingImg,
  },
  {
    icon: DoorOpen,
    title: "New Door Installation",
    description:
      "Upgrade your curb appeal with a new garage door—multiple styles, insulation, and window options.",
    image: newDoorImg,
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="section-container bg-card/50">
      <div className="text-center mb-12">
        <h2 className="section-title">Garage Door Services</h2>
        <p className="section-subtitle">
          From simple repairs to complete installations, we handle all your garage door needs with care
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <Card
            key={index}
            className="overflow-hidden card-lift border-border hover:border-primary/50 bg-card"
          >
            <div className="aspect-video overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <service.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-foreground leading-tight">
                  {service.title}
                </h3>
              </div>
              <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
              <Link
                to="/contact"
                className="text-sm font-semibold text-primary hover:underline inline-flex items-center"
              >
                Request Service →
              </Link>
            </div>
          </Card>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link
          to="/services"
          className="text-primary font-semibold hover:underline inline-flex items-center text-lg"
        >
          View All Services & Details →
        </Link>
      </div>
    </section>
  );
};
