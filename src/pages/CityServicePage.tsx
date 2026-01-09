import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, CheckCircle, ArrowLeft } from "lucide-react";
import { siteConfig, servicesConfig } from "@/config/siteConfig";

// City-specific content for unique SEO value
const cityContent: Record<string, {
  name: string;
  description: string;
  neighborhoods?: string[];
  landmarks?: string[];
}> = {
  "huntsville": {
    name: "Huntsville",
    description: "As the largest city in Madison County, Huntsville homeowners trust Watchman Garage Doors for reliable repair and installation services. From historic Five Points to growing neighborhoods in Hampton Cove, we serve the entire Huntsville area.",
    neighborhoods: ["Five Points", "Blossomwood", "Hampton Cove", "Jones Valley", "Madison City", "Research Park"],
    landmarks: ["Redstone Arsenal", "U.S. Space & Rocket Center", "Downtown Huntsville"],
  },
  "madison": {
    name: "Madison",
    description: "Madison residents enjoy quick response times for garage door emergencies. Whether you're near Madison Square Mall or in the newer subdivisions off County Line Road, we provide same-day service when available.",
    neighborhoods: ["Madison Square", "Bradford Creek", "Woodland Lakes", "Palmer Place"],
    landmarks: ["Madison Square Mall", "Dublin Park", "Mill Creek Greenway"],
  },
  "harvest": {
    name: "Harvest",
    description: "Serving the Harvest community with professional garage door services. From Monrovia to Toney, we help homeowners in this growing area keep their garage doors working safely.",
    neighborhoods: ["Monrovia", "Toney", "Harvest area subdivisions"],
  },
  "meridianville": {
    name: "Meridianville",
    description: "Meridianville homeowners count on Watchman Garage Doors for dependable service. We're familiar with the rural and suburban mix in this area and provide honest, straightforward repairs.",
    neighborhoods: ["Meridianville proper", "Hazel Green border areas"],
  },
  "hazel-green": {
    name: "Hazel Green",
    description: "From established homes to new construction, Hazel Green residents trust us for garage door repair and installation. We serve the entire Hazel Green area with reliable, same-day service when available.",
    neighborhoods: ["Hazel Green proper", "Highway 231 corridor"],
  },
  "owens-cross-roads": {
    name: "Owens Cross Roads",
    description: "Owens Cross Roads and the Hampton Cove area are among our most-served communities. We understand the needs of homeowners in this beautiful part of Madison County.",
    neighborhoods: ["Hampton Cove", "Big Cove", "Owens Cross Roads proper"],
    landmarks: ["Hampton Cove Golf Course", "Monte Sano area"],
  },
  "new-market": {
    name: "New Market",
    description: "New Market residents in northern Madison County trust Watchman Garage Doors for reliable garage door repair and installation. We provide the same professional service and fair pricing to this growing community.",
    neighborhoods: ["New Market proper", "Highway 431 corridor"],
  },
  "athens": {
    name: "Athens",
    description: "We proudly extend our services to Athens in neighboring Limestone County. Athens homeowners receive the same quality service and honest pricing as our Madison County customers.",
    neighborhoods: ["Downtown Athens", "East Athens", "Lindsay Lane area"],
    landmarks: ["Athens Square", "Athens State University"],
  },
  "decatur": {
    name: "Decatur",
    description: "Decatur residents in Morgan County can count on Watchman Garage Doors for professional service. We make regular trips to Decatur and offer competitive pricing for the area.",
    neighborhoods: ["Downtown Decatur", "Point Mallard area", "Southwest Decatur"],
    landmarks: ["Point Mallard Park", "Old State Bank"],
  },
};

const CityServicePage = () => {
  const { city } = useParams<{ city: string }>();
  const cityData = city ? cityContent[city] : null;

  if (!cityData) {
    return (
      <div className="min-h-screen pb-20 lg:pb-0">
        <Header />
        <main className="section-container text-center">
          <h1 className="section-title">Location Not Found</h1>
          <p className="text-muted-foreground mb-8">The location you're looking for doesn't exist.</p>
          <Button asChild>
            <Link to="/service-areas">View All Service Areas</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        <section className="section-container">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link to="/service-areas" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to All Service Areas
            </Link>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-primary mb-4">
                <MapPin className="h-5 w-5" />
                <span className="font-medium">Service Area</span>
              </div>
              <h1 className="section-title">Garage Door Repair in {cityData.name}</h1>
              <p className="section-subtitle mt-4">{cityData.description}</p>
            </div>

            {/* Services We Offer */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-foreground text-center">
                Our Services in {cityData.name}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {servicesConfig.map((service) => (
                  <Link
                    key={service.id}
                    to={`/services/${service.id}`}
                    className="p-4 bg-card rounded-lg border border-border hover:border-primary transition-colors group"
                  >
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{service.shortDesc}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Neighborhoods */}
            {cityData.neighborhoods && (
              <div className="bg-muted/50 rounded-lg p-6 mb-12">
                <h2 className="text-xl font-bold mb-4 text-foreground">
                  Areas We Serve in {cityData.name}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {cityData.neighborhoods.map((neighborhood) => (
                    <span
                      key={neighborhood}
                      className="px-3 py-1 bg-card rounded-full text-sm text-muted-foreground border border-border"
                    >
                      {neighborhood}
                    </span>
                  ))}
                </div>
                {cityData.landmarks && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      <strong>Near:</strong> {cityData.landmarks.join(", ")}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Why Choose Us */}
            <div className="bg-card rounded-lg border border-border p-6 mb-12">
              <h2 className="text-xl font-bold mb-4 text-foreground">
                Why {cityData.name} Homeowners Choose Us
              </h2>
              <ul className="space-y-3">
                {siteConfig.trustBadges.map((badge, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-foreground">{badge.label}</span>
                      <span className="text-muted-foreground"> — {badge.sublabel}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other Service Areas */}
            <div className="mb-12">
              <h2 className="text-xl font-bold mb-4 text-foreground text-center">
                Other Areas We Serve
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                {siteConfig.serviceAreas
                  .filter((area) => area.toLowerCase().replace(/\s+/g, "-") !== city)
                  .map((area) => (
                    <Link
                      key={area}
                      to={`/service-areas/${area.toLowerCase().replace(/\s+/g, "-")}`}
                      className="px-3 py-1 bg-card rounded-full text-sm text-muted-foreground hover:text-primary hover:border-primary border border-border transition-colors"
                    >
                      {area}
                    </Link>
                  ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center p-8 bg-primary/10 rounded-lg border border-primary/20">
              <h2 className="text-2xl font-bold mb-4 text-foreground">
                Need Garage Door Service in {cityData.name}?
              </h2>
              <p className="text-muted-foreground mb-6">
                Same-day service available when schedule permits. Call now for a free estimate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                    <Phone className="mr-2 h-5 w-5" />
                    {siteConfig.phone}
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/contact">Request a Quote</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomCTA />
    </div>
  );
};

export default CityServicePage;
