import React from "react";
import Link from "next/link";
import ServiceCard from "@/components/ui/ServiceCard";
import { SERVICES } from "@/lib/constants";

export default function ServicesPreview() {
  // According to Master Prompt, we show these 6 specific services
  const targetIds = [
    "mens-skin-fade-beard",
    "mens-skin-fade",
    "mens-regular-cut",
    "hot-towel-shave",
    "beard-trim",
    "facials"
  ];

  // Filter and maintain order
  const previewServices = targetIds
    .map(id => SERVICES.find(s => s.id === id))
    .filter((s): s is typeof SERVICES[0] => s !== undefined);

  return (
    <section className="section-padding bg-bg" aria-labelledby="services-heading">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 id="services-heading" className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-gold">Services</span>
          </h2>
          <div className="gold-divider mb-6" aria-hidden="true" />
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Premium grooming services tailored for the modern man. Walk in or book ahead for an impeccable experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {previewServices.map((service) => (
            <ServiceCard
              key={service.id}
              id={service.id}
              name={service.name}
              duration={service.duration}
              price={service.price}
              category={service.category}
              description={service.description}
            />
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 border border-gold text-gold hover:bg-gold hover:text-bg rounded font-semibold transition-all duration-300"
          >
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}
