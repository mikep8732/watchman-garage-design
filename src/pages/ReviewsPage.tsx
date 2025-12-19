import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const reviews = [
  { name: "James T.", location: "Huntsville", rating: 5, text: "My garage door spring broke on a Saturday and they came out the same day. The technician explained everything clearly before starting and the price was exactly what he quoted. Very professional." },
  { name: "Michelle R.", location: "Madison", rating: 5, text: "We needed a new opener installed. They helped us choose a quiet belt-drive model and set up the WiFi controls. Clean work, fair price, and they took the old unit with them." },
  { name: "Robert K.", location: "Harvest", rating: 5, text: "Our door was making terrible noises. They did a complete tune-up, replaced some worn rollers, and now it's whisper quiet. Honest about what needed fixing and what didn't." },
  { name: "Sarah L.", location: "Meridianville", rating: 5, text: "Door was off track and I couldn't close it overnight. They came out first thing in the morning, fixed it quickly, and the price was very reasonable. Highly recommend." },
  { name: "David M.", location: "Athens", rating: 5, text: "Replaced both springs and cables. Technician was knowledgeable, explained the safety concerns with the old parts, and did quality work. Door works better than ever." },
  { name: "Jennifer H.", location: "Decatur", rating: 5, text: "Needed help programming a new keypad and syncing to our HomeLink. Quick visit, fair price, and now everything works perfectly. Will call again for future needs." },
];

const ReviewsPage = () => {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <Header />
      <main>
        <section className="section-container">
          <div className="text-center mb-12">
            <h1 className="section-title">Customer Reviews</h1>
            <p className="section-subtitle">Real feedback from homeowners we've helped</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {reviews.map((review, index) => (
              <Card key={index} className="p-6 bg-card border-border">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{review.text}"</p>
                <div>
                  <div className="font-bold text-foreground">{review.name}</div>
                  <div className="text-sm text-muted-foreground">{review.location}</div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" className="border-primary/50">
              Leave a Review
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomCTA />
    </div>
  );
};

export default ReviewsPage;
