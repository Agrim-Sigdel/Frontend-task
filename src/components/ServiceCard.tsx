import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin } from "lucide-react";
import { Service } from "@/data/services";
import { ProviderTooltip } from "./ProviderTooltip";

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <Card className="overflow-hidden group cursor-pointer transition-all hover:shadow-xl border-border">
      <div className="relative">
        <img 
          src={service.image} 
          alt={service.title}
          className="w-full h-56 object-cover transition-transform group-hover:scale-105"
        />
        <Badge 
          className="absolute top-3 right-3 bg-accent text-accent-foreground px-3 py-2 font-bold shadow-lg"
        >
          {service.discountPercentage}%<br />OFF
        </Badge>
        <div className="absolute bottom-3 left-3 bg-primary/95 text-primary-foreground px-4 py-2 rounded-md backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <span className="text-xs line-through opacity-70">Rs. {service.originalPrice.toLocaleString()}</span>
            <span className="text-lg font-bold">Rs. {service.discountedPrice.toLocaleString()}</span>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 text-card-foreground">{service.title}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {service.description}
        </p>
        
        <div className="flex items-center gap-3">
          <ProviderTooltip provider={service.provider}>
            <img 
              src={service.provider.avatar} 
              alt={service.provider.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-border cursor-pointer hover:border-primary transition-colors"
            />
          </ProviderTooltip>
          
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-card-foreground truncate">
              {service.provider.name}
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span>{service.provider.location}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="text-sm font-semibold text-card-foreground">
              {service.provider.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};
