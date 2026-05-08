"use client";

import React, { useState } from "react";
import ServiceCard from "@/components/ui/ServiceCard";
export default function ServiceList({ services = [] }: { services: any[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = Array.from(new Set(services.map(s => s.category)));

  const filteredServices = activeCategory === "All" 
    ? services 
    : services.filter(service => service.category === activeCategory);



  return (
    <div className="container-custom py-16">
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <button
          onClick={() => setActiveCategory("All")}
          className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
            activeCategory === "All"
              ? "bg-gold text-bg shadow-gold"
              : "bg-bg-card border border-border text-text-secondary hover:text-white hover:border-gold/50"
          }`}
          aria-pressed={activeCategory === "All"}
        >
          All Services
        </button>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeCategory === category
                ? "bg-gold text-bg shadow-gold"
                : "bg-bg-card border border-border text-text-secondary hover:text-white hover:border-gold/50"
            }`}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filteredServices.map(service => (
          <div key={service.id} id={service.id} className="scroll-mt-32">
            <ServiceCard
              id={service.id}
              name={service.name}
              duration={service.duration}
              price={service.price}
              category={service.category}
              description={service.description}
            />
          </div>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-20 text-text-secondary">
          No services found for this category.
        </div>
      )}
    </div>
  );
}
