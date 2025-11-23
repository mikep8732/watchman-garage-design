export const BrandsSection = () => {
  const brands = [
    "LiftMaster",
    "Chamberlain",
    "Genie",
    "Amarr",
    "Clopay",
    "Wayne Dalton",
    "Overhead Door",
    "Raynor",
    "CHI",
    "Craftsman",
  ];

  return (
    <section className="section-container bg-background">
      <div className="text-center mb-12">
        <h2 className="section-title">Brands We Service</h2>
        <p className="section-subtitle">
          We're certified to work on all major garage door and opener brands
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
        {brands.map((brand, index) => (
          <div
            key={index}
            className="flex items-center justify-center p-6 border-2 border-border rounded-lg hover:border-primary/50 transition-colors bg-muted/30"
          >
            <span className="text-lg font-bold text-foreground">{brand}</span>
          </div>
        ))}
      </div>

      <p className="text-center text-muted-foreground mt-8">
        Don't see your brand? We likely service it too. Give us a call to confirm.
      </p>
    </section>
  );
};
