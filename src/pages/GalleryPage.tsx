import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Card } from "@/components/ui/card";
import { Image } from "lucide-react";

const categories = ["Springs", "Openers", "Doors", "Track & Cable"];

const GalleryPage = () => {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        <section className="section-container">
          <div className="text-center mb-12">
            <h1 className="section-title">Project Gallery</h1>
            <p className="section-subtitle">Before & after photos of our work</p>
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((cat) => (
              <button key={cat} className="px-4 py-2 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:border-primary/50 transition-colors">
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden bg-card border-border">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <Image className="h-12 w-12 text-muted-foreground" />
                </div>
                <div className="p-4">
                  <p className="text-sm text-muted-foreground">Project photo placeholder #{i}</p>
                </div>
              </Card>
            ))}
          </div>

          <p className="text-center text-muted-foreground mt-8">
            More photos coming soon. Check back for updates!
          </p>
        </section>
      </main>
      <Footer />
      <MobileBottomCTA />
    </div>
  );
};

export default GalleryPage;
