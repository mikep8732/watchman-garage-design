import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

const reviews = [
  {
    name: "Sarah M.",
    location: "Downtown",
    rating: 5,
    text: "Our garage door spring broke on a Saturday morning and they came out the same day! The technician was professional, explained everything clearly, and had us back up and running in less than an hour. Highly recommend!",
  },
  {
    name: "Mike R.",
    location: "Westside",
    rating: 5,
    text: "I called three companies for quotes on a new garage door opener. Guardian had the best price and installed it the next day. The technician was friendly, cleaned up everything, and even programmed all our remotes. Great service!",
  },
  {
    name: "Jennifer L.",
    location: "Northbrook",
    rating: 5,
    text: "My garage door was making terrible noises for weeks. They came out, did a complete tune-up, and now it's quieter than when it was new. Very happy with the work and the warranty they provided.",
  },
  {
    name: "David T.",
    location: "Eastview",
    rating: 5,
    text: "Emergency repair at 10pm on a weeknight - our door wouldn't close and we couldn't leave it open overnight. They had someone here within an hour and fixed it quickly. Cannot thank them enough for the fast response.",
  },
  {
    name: "Lisa K.",
    location: "Riverside",
    rating: 5,
    text: "We upgraded to a new insulated garage door and the difference is amazing. The installation team was efficient, professional, and the door looks beautiful. The whole process was smooth from quote to completion.",
  },
  {
    name: "Tom H.",
    location: "Oakwood",
    rating: 5,
    text: "Honest, upfront pricing and excellent workmanship. They replaced two broken cables and adjusted the tracks. The technician took time to explain what was wrong and showed me how to maintain it properly.",
  },
];

export const ReviewsSection = () => {
  return (
    <section id="reviews" className="section-container bg-muted/30">
      <div className="text-center mb-12">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">
          Real reviews from local homeowners who trust us with their garage doors
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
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
              <div className="text-xs font-semibold text-primary border border-primary px-2 py-1 rounded">
                Verified
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
