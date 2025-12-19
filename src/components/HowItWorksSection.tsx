import { Phone, FileSearch, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Phone,
    step: "1",
    title: "Tell Us the Problem",
    description:
      "Call, text, or send a quick request online. Describe what's going on and we'll schedule a visit.",
  },
  {
    icon: FileSearch,
    step: "2",
    title: "Get a Clear Quote",
    description:
      "We inspect your door, explain the issue in plain terms, and give you upfront pricing before any work starts.",
  },
  {
    icon: CheckCircle,
    step: "3",
    title: "We Fix It Safely",
    description:
      "We complete the repair with proper safety procedures, test everything thoroughly, and clean up after ourselves.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="section-container bg-card/50">
      <div className="text-center mb-12">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">
          Simple, straightforward service from start to finish
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {steps.map((step, index) => (
          <div key={index} className="relative">
            <div className="text-center">
              <div className="relative inline-block mb-6">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-lg">
                  <step.icon className="h-10 w-10 text-primary-foreground" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-card text-primary rounded-full flex items-center justify-center font-bold text-lg border-2 border-primary">
                  {step.step}
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>

            {/* Connector for desktop */}
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-border">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-l-8 border-l-primary border-t-4 border-t-transparent border-b-4 border-b-transparent" />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
