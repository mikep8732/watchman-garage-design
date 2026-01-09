import { siteConfig } from "@/config/siteConfig";

export const BrandsSection = () => {
  return (
    <section className="section-container bg-card/50">
      <div className="text-center mb-12">
        <h2 className="section-title">Brands We Service</h2>
        <p className="section-subtitle">
          We work on all major garage door and opener brands
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
        {siteConfig.brands.map((brand, index) => (
          <div
            key={index}
            className="flex items-center justify-center p-5 border border-border rounded-lg hover:border-primary/50 transition-colors bg-card"
          >
            <span className="text-base font-bold text-foreground">{brand}</span>
          </div>
        ))}
      </div>

      <p className="text-center text-muted-foreground mt-8 text-sm">
        Don't see your brand? We likely service it. Give us a call or text to confirm.
      </p>
    </section>
  );
};
