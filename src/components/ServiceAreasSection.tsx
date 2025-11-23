import { MapPin } from "lucide-react";

export const ServiceAreasSection = () => {
  const areas = [
    "Downtown Metro Area",
    "Westside",
    "Eastview",
    "Northbrook",
    "Southridge",
    "Riverside",
    "Oakwood",
    "Maple Heights",
    "Hillcrest",
    "Lakeside",
    "Pine Valley",
    "Meadowbrook",
    "Sunset Hills",
    "Park Ridge",
    "Green Acres",
    "Forest Glen",
  ];

  return (
    <section id="service-areas" className="section-container bg-muted/30">
      <div className="text-center mb-12">
        <h2 className="section-title">Proudly Serving Your Community</h2>
        <p className="section-subtitle">
          We offer same-day service and emergency repairs throughout the metro area
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {areas.map((area, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-foreground"
            >
              <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
              <span className="text-sm font-medium">{area}</span>
            </div>
          ))}
        </div>

        <div className="text-center p-6 bg-primary/10 rounded-lg border border-primary/20">
          <p className="text-foreground font-medium">
            Don't see your area listed?{" "}
            <a href="#contact" className="text-primary font-bold hover:underline">
              Call or text us
            </a>{" "}
            – we probably serve you too!
          </p>
        </div>
      </div>
    </section>
  );
};
