import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export const MobileBottomCTA = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-secondary shadow-lg border-t-2 border-primary">
      <div className="p-4">
        <Button size="lg" className="w-full font-bold text-lg h-14">
          <Phone className="mr-2 h-6 w-6" />
          Call / Text Now
        </Button>
      </div>
    </div>
  );
};
