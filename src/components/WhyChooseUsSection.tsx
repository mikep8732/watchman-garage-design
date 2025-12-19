import {
  Shield,
  MessageCircle,
  Wrench,
  FileText,
  ThumbsUp,
  HardHat,
} from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Safety-First Procedures",
    description:
      "We follow proper safety protocols on every job. Springs and cables are dangerous—we handle them correctly.",
  },
  {
    icon: MessageCircle,
    title: "Clear Communication",
    description:
      "We explain what failed and why, then give you options. No pressure, no upselling—just honest recommendations.",
  },
  {
    icon: FileText,
    title: "Upfront Pricing",
    description:
      "You'll know the cost before we start. No surprise charges, no hidden fees. Clear quotes, always.",
  },
  {
    icon: HardHat,
    title: "Professional Workmanship",
    description:
      "Clean, careful work every time. We treat your home with respect and leave the area tidy.",
  },
  {
    icon: Wrench,
    title: "Quality Parts",
    description:
      "We use reliable, name-brand parts built to last. No cheap substitutes that fail early.",
  },
  {
    icon: ThumbsUp,
    title: "No-Pressure Recommendations",
    description:
      "We'll tell you what you need—and what you don't. Your decision, no sales tactics.",
  },
];

export const WhyChooseUsSection = () => {
  return (
    <section id="why-choose-us" className="section-container bg-background">
      <div className="text-center mb-12">
        <h2 className="section-title">Why Watchman?</h2>
        <p className="section-subtitle">
          We do things the right way. Here's what you can expect when you work with us.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm">{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
