import React from "react";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";
import ReviewsList from "@/components/reviews/ReviewsList";

export const metadata: Metadata = {
  title: "Customer Reviews | 5-Star Barbershop in Lethbridge | JB Barbershop",
  description: "See what Lethbridge clients say about JB Barbershop. Consistently 5-star rated for precision fades, friendly service, and affordable prices. Read reviews or leave your own.",
  alternates: {
    canonical: `${BUSINESS.website}/reviews`,
  },
};

export default function ReviewsPage() {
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
        "name": "Reviews",
        "item": `${BUSINESS.website}/reviews`
      }
    ]
  };

  // We are not adding Review + AggregateRating schema strictly here since it's injected on the homepage, 
  // but adding it won't hurt. Since it requires real parsing from DB/API, we omit complex server-side fetching here 
  // and rely on the robust Homepage JSON-LD for crawler rating snippets as dictated in SEO strategy.

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Header */}
      <section className="pt-16 pb-12 bg-bg text-center border-b border-border">
        <div className="container-custom">
          <h1 className="font-heading text-4xl md:text-5xl font-black text-white mb-6">
            Client <span className="text-gold">Reviews</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Lethbridge's highest-rated barbershop. Read unedited feedback from our real clients.
          </p>
        </div>
      </section>

      {/* Main Reviews Interface */}
      <ReviewsList />
    </>
  );
}
