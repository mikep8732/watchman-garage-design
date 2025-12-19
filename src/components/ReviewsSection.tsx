import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    name: "James T.",
    location: "Huntsville",
    rating: 5,
    text: "My garage door spring broke on a Saturday and they came out the same day. The technician explained everything clearly before starting and the price was exactly what he quoted. Very professional.",
  },
  {
    name: "Michelle R.",
    location: "Madison",
    rating: 5,
    text: "We needed a new opener installed. They helped us choose a quiet belt-drive model and set up the WiFi controls. Clean work, fair price, and they took the old unit with them.",
  },
  {
    name: "Robert K.",
    location: "Harvest",
    rating: 5,
    text: "Our door was making terrible noises. They did a complete tune-up, replaced some worn rollers, and now it's whisper quiet. Honest about what needed fixing and what didn't.",
  },
];

export const ReviewsSection = () => {
  return (
    <section id="reviews" className="section-container bg-background">
      <div className="text-center mb-12">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">
          Real feedback from homeowners in Madison County
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {reviews.map((review, index) => (
          <Card key={index} className="p-6 card-lift bg-card border-border">
            <div className="flex gap-1 mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-primary text-primary"
                />
              ))}
            </div>
            <p className="text-muted-foreground mb-4 italic">"{review.text}"</p>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-foreground">{review.name}</div>
                <div className="text-sm text-muted-foreground">
                  {review.location}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button variant="outline" asChild className="border-primary/50">
          <Link to="/reviews">Read More Reviews</Link>
        </Button>
      </div>
    </section>
  );
};
