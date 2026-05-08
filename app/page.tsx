import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import prisma from "@/lib/prisma";
import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import ServicesPreview from "@/components/home/ServicesPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import QuickBookingBanner from "@/components/home/QuickBookingBanner";
import GalleryPreview from "@/components/home/GalleryPreview";
import LocationHours from "@/components/home/LocationHours";

export const metadata: Metadata = {
  title: "JB Barbershop Lethbridge | Men's Haircuts, Skin Fades & Beard Trims",
  description:
    "Lethbridge's premium men's barbershop. Expert skin fades, beard trims, hot towel shaves & facials. Open 7 days, 9AM–8PM. Walk-ins welcome. Book online instantly at 403-929-7321.",
  alternates: {
    canonical: "https://jbbarbershop.ca/",
  },
};

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const activeOffer = await prisma.offer.findFirst({
    where: { isActive: true }
  });
  // Building the JSON-LD schema based on SEO_STRATEGY.md
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: BUSINESS.name,
    image: "https://jbbarbershop.ca/og-image.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "410 13 Street North, Senator Buchanan",
      addressLocality: "Lethbridge",
      addressRegion: "AB",
      postalCode: "T1H 2S2",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 49.7026,
      longitude: -112.8408,
    },
    url: "https://jbbarbershop.ca",
    telephone: BUSINESS.phoneTel,
    email: BUSINESS.email,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "09:00",
        closes: "19:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "19",
      bestRating: "5",
    },
    priceRange: "$$",
    servesCuisine: "Men's Grooming",
    hasMap: BUSINESS.googleMaps,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {activeOffer && (
        <div className="bg-gold py-3 px-4 text-center">
          <p className="text-bg font-bold text-sm md:text-base flex flex-wrap items-center justify-center gap-2">
            <span className="bg-bg text-gold px-2 py-0.5 rounded text-xs uppercase tracking-wider">{activeOffer.title}</span>
            {activeOffer.description}
            <Link href="/book" className="underline underline-offset-2 ml-1 hover:text-white transition-colors">
              {activeOffer.ctaText} →
            </Link>
          </p>
        </div>
      )}
      <Hero />
      <TrustBar />
      <ServicesPreview />
      <WhyChooseUs />
      <ReviewsCarousel />
      <QuickBookingBanner />
      <GalleryPreview />
      <LocationHours />
    </>
  );
}
