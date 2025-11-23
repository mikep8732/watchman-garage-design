import {
  Clock,
  Award,
  Shield,
  ThumbsUp,
  DollarSign,
  FileCheck,
} from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "24/7 Same-Day Service",
    description:
      "Garage doors don't wait for business hours. We offer fast, reliable help when you need it most.",
  },
  {
    icon: Award,
    title: "Experienced Technicians",
    description:
      "Every technician has many years of hands-on experience with all major garage door and opener brands.",
  },
  {
    icon: Shield,
    title: "Strong Warranties",
    description:
      "We back our repairs and new installs with strong parts and labor warranties for your peace of mind.",
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guarantee",
    description:
      "If something isn't right after we leave, we come back and make it right at no additional charge.",
  },
  {
    icon: DollarSign,
    title: "No Upfront Payment",
    description:
      "You only pay when the work is completed and approved by you. No payment required upfront.",
  },
  {
    icon: FileCheck,
    title: "Honest, Upfront Pricing",
    description:
      "Clear estimates before work begins. No surprise charges. You'll know the cost before we start.",
  },
];

export const WhyChooseUsSection = () => {
  return (
    <section id="why-choose-us" className="section-container bg-background">
      <div className="text-center mb-12">
        <h2 className="section-title">Why Choose Guardian Garage Door Repairs</h2>
        <p className="section-subtitle">
          We're not just another garage door company. Here's what sets us apart from the competition.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {benefits.map((benefit, index) => (
          <div key={index} className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <benefit.icon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">
              {benefit.title}
            </h3>
            <p className="text-muted-foreground">{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
