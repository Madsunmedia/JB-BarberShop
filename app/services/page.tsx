import React from "react";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";
import ServiceList from "@/components/services/ServiceList";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Men's Barbershop Services in Lethbridge | Haircuts, Fades & Beards",
  description: "Full menu of men's grooming services in Lethbridge, AB. Skin fades from $30, beard trims from $15, hot towel shaves $25, kids cuts $20. Expert barbers, great prices.",
  alternates: {
    canonical: `${BUSINESS.website}/services`,
  },
};

export const dynamic = 'force-dynamic';

export default async function ServicesPage() {
  const dbServices = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' }
  });
  // Generate Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": BUSINESS.website
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": `${BUSINESS.website}/services`
      }
    ]
  };

  // Generate Service Schema for every individual service defined in DB
  const serviceSchemas = dbServices.map((service: any) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.description || `Precision ${service.name} by expert barbers in Lethbridge`,
    "offers": {
      "@type": "Offer",
      "price": service.price.toString(),
      "priceCurrency": "CAD"
    },
    "provider": {
      "@type": "BarberShop",
      "name": BUSINESS.name
    }
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {serviceSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      
      {/* Page Header */}
      <section className="bg-bg-card border-b border-border py-16 md:py-24" aria-labelledby="services-heading">
        <div className="container-custom text-center">
          <h1 id="services-heading" className="font-heading text-4xl md:text-6xl font-black text-white mb-6">
            Men's Grooming <span className="text-gold">Services</span>
          </h1>
          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto">
            From precision skin fades to traditional hot towel shaves, 
            explore our full menu. We deliver premium craftsmanship at fair prices.
          </p>
        </div>
      </section>

      {/* Interactive Service List */}
      <ServiceList services={dbServices} />
    </>
  );
}
