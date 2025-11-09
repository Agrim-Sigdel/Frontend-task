import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Service } from "@/data/services";
import { MapPin, Star } from "lucide-react";

interface ProviderTooltipProps {
  provider: Service["provider"];
  children: React.ReactNode;
}

export const ProviderTooltip = ({ provider, children }: ProviderTooltipProps) => {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        {children}
      </HoverCardTrigger>
      <HoverCardContent className="w-80 p-4" side="top">
        <div className="flex gap-4">
          <img 
            src={provider.avatar} 
            alt={provider.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-primary"
          />
          <div className="flex-1">
            <h4 className="font-bold text-lg mb-1">{provider.name}</h4>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <MapPin className="w-4 h-4" />
              <span>{provider.location}</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="font-semibold">{provider.rating.toFixed(1)}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{provider.bio}</p>
            <p className="text-xs text-primary font-medium">{provider.experience}</p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};
