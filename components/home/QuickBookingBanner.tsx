import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function QuickBookingBanner() {
  return (
    <section className="py-20 bg-gold relative overflow-hidden" aria-label="Quick Booking CTA">
      {/* Decorative background pattern */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 0)', backgroundSize: '24px 24px' }}
      />
      
      <div className="container-custom relative z-10 text-center">
        <h2 className="font-heading text-4xl md:text-5xl font-black text-bg mb-6">
          Ready for a Fresh Look?
        </h2>
        <p className="text-bg/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-medium">
          Step into JB Barbershop and leave feeling like a new man. Walk-ins are always welcome, or you can secure your spot right now.
        </p>
        
        <Link
          href="/book"
          className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-bg text-gold font-bold text-xl rounded-lg hover:bg-bg-card transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group"
        >
          Book in 60 Seconds
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
