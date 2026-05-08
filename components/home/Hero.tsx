import React from "react";
import Link from "next/link";
import { Scissors, MapPin, Clock, Star } from "lucide-react";
import { BUSINESS, HOURS_SUMMARY } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-bg z-0">
        {/* Subtle background image overlay pattern - placeholder until actual bg image */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}
        />
        <div className="absolute inset-0 bg-gradient-overlay" />
        {/* Decorative gold radial glow */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none" 
          aria-hidden="true" 
        />
      </div>

      <div className="container-custom relative z-10 text-center py-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 text-gold text-sm font-medium px-4 py-2 rounded-full mb-8 animate-fade-in">
          <Star className="w-4 h-4 fill-gold" aria-hidden="true" />
          <span>5.0 Rated · 1000+ Happy Clients · Lethbridge, AB</span>
        </div>

        {/* Headline */}
        <h1 className="font-heading text-5xl md:text-7xl font-black text-white leading-tight mb-6 animate-slide-up">
          Lethbridge&apos;s{" "}
          <span className="gold-gradient-text">Premium</span>
          <br />
          Men&apos;s Barbershop
        </h1>

        {/* Subheadline */}
        <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Sharp Cuts. Clean Fades. Expert Barbers. Walk-ins Welcome.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <Link
            href="/book"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold text-bg font-bold text-lg rounded hover:bg-gold-light hover:shadow-gold-lg transition-all duration-200 active:scale-[0.98] w-full sm:w-auto"
          >
            <Scissors className="w-5 h-5" aria-hidden="true" />
            Book Your Appointment
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gold/40 text-white font-semibold text-lg rounded hover:border-gold hover:bg-gold/5 transition-all duration-200 w-full sm:w-auto"
          >
            View Services →
          </Link>
        </div>

        {/* Business Hours Info */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-12 text-text-muted text-sm animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gold/60" aria-hidden="true" />
            <span>{HOURS_SUMMARY}</span>
          </div>
          <span className="hidden sm:inline">·</span>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gold/60" aria-hidden="true" />
            <span>{BUSINESS.address.short}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
