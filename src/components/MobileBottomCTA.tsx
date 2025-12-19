import { Phone, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";

export const MobileBottomCTA = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-card/95 backdrop-blur-sm shadow-lg border-t border-border">
      <div className="p-3 flex gap-3">
        <Button variant="outline" className="flex-1 font-semibold" asChild>
          <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
            <Phone className="mr-2 h-5 w-5" />
            Call/Text
          </a>
        </Button>
        <Button className="flex-1 font-semibold btn-glow" asChild>
          <Link to="/contact">
            <MessageSquare className="mr-2 h-5 w-5" />
            Get Quote
          </Link>
        </Button>
      </div>
    </div>
  );
};
