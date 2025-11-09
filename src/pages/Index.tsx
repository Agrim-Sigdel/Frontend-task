import { useState, useMemo } from "react";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ServiceCard } from "@/components/ServiceCard";
import { getCategories, getServices, Service } from "@/data/services";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState("All Sewas");
  const categories = getCategories();
  const services = getServices();

  const filteredServices = useMemo(() => {
    if (activeCategory === "All Sewas") {
      return services;
    }
    return services.filter(service => service.category === activeCategory);
  }, [activeCategory, services]);

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-foreground">
          Featured Sewas
        </h1>
        
        <CategoryFilter 
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8 px-4">
          {filteredServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">
              No services found in this category
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
