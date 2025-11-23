import { Phone, FileSearch, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Phone,
    step: "1",
    title: "Contact Us",
    description:
      "Call, text, or send a quick request online and tell us what's going on with your garage door.",
  },
  {
    icon: FileSearch,
    step: "2",
    title: "Same-Day Inspection & Quote",
    description:
      "We inspect your door, explain the issue in plain English, and give you clear options with upfront pricing.",
  },
  {
    icon: CheckCircle,
    step: "3",
    title: "Fast, Professional Repair",
    description:
      "We complete the repair or installation, test your door multiple times, and you only pay when you're satisfied.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="section-container bg-background">
      <div className="text-center mb-12">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">
          Getting your garage door fixed is simple and straightforward
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <div key={index} className="relative">
            <div className="text-center">
              <div className="relative inline-block mb-6">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
                  <step.icon className="h-10 w-10 text-secondary" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary text-primary rounded-full flex items-center justify-center font-bold text-lg">
                  {step.step}
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>

            {/* Connector Arrow for desktop */}
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-border">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-l-8 border-l-border border-t-4 border-t-transparent border-b-4 border-b-transparent" />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
