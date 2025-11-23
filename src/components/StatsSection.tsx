import { DoorOpen, Cog, Home, MapPin } from "lucide-react";

const stats = [
  {
    icon: DoorOpen,
    number: "5,000+",
    label: "Garage Doors Repaired",
  },
  {
    icon: Cog,
    number: "800+",
    label: "Openers Installed & Replaced",
  },
  {
    icon: Home,
    number: "600+",
    label: "New Garage Doors Installed",
  },
  {
    icon: MapPin,
    number: "50+",
    label: "Local Communities Served",
  },
];

export const StatsSection = () => {
  return (
    <section className="section-container bg-secondary text-background">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <stat.icon className="h-12 w-12 text-primary mx-auto mb-4" />
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
              {stat.number}
            </div>
            <div className="text-lg text-background/90">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
