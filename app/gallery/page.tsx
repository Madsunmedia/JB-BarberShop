import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";

// Inline Instagram SVG
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Barbershop Gallery | Fresh Fades & Cuts | JB Barbershop",
  description: "View our portfolio of precision skin fades, classic cuts, and expert beard trims entirely from Lethbridge locals.",
  alternates: {
    canonical: `${BUSINESS.website}/gallery`,
  },
};

const GALLERY_IMAGES = [
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=80", alt: "Skin fade haircut" },
  { src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80", alt: "Classic barber cut" },
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80", alt: "Beard trim and line up" },
  { src: "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=800&q=80", alt: "High fade haircut" },
  { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80", alt: "Sharp taper fade" },
  { src: "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=800&q=80", alt: "Barbershop interior" },
  { src: "https://images.unsplash.com/photo-1534297635766-a262cdcb8ee4?w=800&q=80", alt: "Barber at work" },
  { src: "https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=800&q=80", alt: "Fresh haircut result" },
  { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80", alt: "Precision cut" },
];

export default function GalleryPage() {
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
        "name": "Gallery",
        "item": `${BUSINESS.website}/gallery`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      
      <section className="pt-16 pb-12 bg-bg text-center">
        <div className="container-custom">
          <h1 className="font-heading text-4xl md:text-5xl font-black text-white mb-6">
            Our <span className="text-gold">Gallery</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            A showcase of our sharpest work. Get inspired for your next visit.
          </p>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="pb-20 bg-bg">
        <div className="container-custom">
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {GALLERY_IMAGES.map((img, index) => {
              const heightClass = index % 3 === 0 ? "h-64" : index % 2 === 0 ? "h-80" : "h-96";
              return (
                <div
                  key={index}
                  className={`relative ${heightClass} w-full rounded-xl overflow-hidden bg-bg-card border border-border group break-inside-avoid`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-sm font-medium">{img.alt}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Submit Your Look CTA */}
      <section className="py-24 bg-bg-card border-y border-border text-center">
        <div className="container-custom max-w-3xl">
          <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
            <InstagramIcon className="w-8 h-8 text-gold" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6">
            Submit Your Look
          </h2>
          <p className="text-text-secondary text-lg mb-8 leading-relaxed">
            Did you just get a fresh cut? We love seeing our clients show off their new style. 
            Snap a selfie and tag us on Instagram to be featured in our official gallery!
          </p>
          <a
            href="https://instagram.com/jbbarbershoplethbridge"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gold text-bg font-bold rounded-lg hover:bg-gold-light transition-all duration-200"
          >
            Tag @jbbarbershoplethbridge
          </a>
        </div>
      </section>
    </>
  );
}
