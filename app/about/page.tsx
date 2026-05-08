import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Award, CheckCircle, ShieldCheck, Scissors } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About JB Barbershop | Lethbridge's Expert Barbers | Meet Jeet",
  description: "Meet Jeet and the JB Barbershop team — Lethbridge's most trusted men's grooming experts. Precision fades, expert beards, and a welcoming atmosphere since day one.",
  alternates: {
    canonical: `${BUSINESS.website}/about`,
  },
};

export default function AboutPage() {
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
        "name": "About",
        "item": `${BUSINESS.website}/about`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      
      {/* Header */}
      <section className="bg-bg py-20 lg:py-32 text-center" aria-labelledby="about-heading">
        <div className="container-custom">
          <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-gold-lg">
            <Scissors className="w-10 h-10 text-bg" />
          </div>
          <h1 id="about-heading" className="font-heading text-4xl md:text-6xl font-black text-white mb-6">
            Meet <span className="text-gold">Jeet</span> —<br className="md:hidden" /> The Barber Behind the Chair
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-bg-card py-20 border-y border-border">
        <div className="container-custom">
          {/* Main Story Container simulating a Split Layout with a pseudo image */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-border group bg-bg">
              <div className="absolute inset-0 flex items-center justify-center text-border text-sm p-8 text-center bg-transparent">
                  [Placeholder Image: Jeet cutting hair or standing confidently in the shop]<br/><br/>
                  Will load /about-jeet.jpg
              </div>
              <div className="absolute inset-0 bg-gold/10 pointer-events-none mix-blend-overlay"></div>
            </div>

            <div className="flex flex-col gap-6 text-lg text-text-secondary leading-relaxed">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
                A Passion for Grooming
              </h2>
              <div className="gold-divider-left mb-2" />
              <p>
                JB Barbershop began with a simple vision: to bring premium grooming standards directly to Lethbridge. Jeet started cutting hair knowing that a barbershop is more than just a place to get a trim—it’s a cornerstone of the community.
              </p>
              <p>
                Specializing in precision skin fades, sharp beard sculpts, and complex tapers, Jeet has honed his craftsmanship over years of dedicated service. Every cut is treated as a masterclass in detail, ensuring that every client walks out looking and feeling completely revitalized.
              </p>
              <p>
                Today, JB Barbershop is proud to be Senator Buchanan's leading destination for modern men's grooming. Whether you're looking for a classic gentleman's cut or the latest zero fade trend, Jeet and the team guarantee a welcoming atmosphere and flawless results.
              </p>

              <div className="pt-8 mt-4 border-t border-border">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gold text-bg font-bold rounded hover:bg-gold-light transition-all"
                >
                  Book with Jeet Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Promise (Brand Values) */}
      <section className="py-20 bg-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold text-white mb-4">
              Our <span className="text-gold">Promise</span>
            </h2>
            <div className="gold-divider mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <ShieldCheck className="w-10 h-10 text-gold" />,
                title: "Precision Guaranteed",
                desc: "Every cut, fade, and shave is executed with obsessive attention to detail."
              },
              {
                icon: <Award className="w-10 h-10 text-gold" />,
                title: "Premium Products",
                desc: "We only use industry-leading clays, pomades, and shaving creams on your hair."
              },
              {
                icon: <CheckCircle className="w-10 h-10 text-gold" />,
                title: "Walk-ins Welcome",
                desc: "Your time matters. We maintain flexible scheduling so you can look sharp exactly when you need to."
              }
            ].map((val, idx) => (
              <div key={idx} className="bg-bg-card border border-border p-8 rounded-lg text-center flex flex-col items-center">
                <div className="mb-6 bg-gold/10 p-4 rounded-full">
                  {val.icon}
                </div>
                <h3 className="text-white font-heading font-bold text-2xl mb-3">{val.title}</h3>
                <p className="text-text-secondary">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
