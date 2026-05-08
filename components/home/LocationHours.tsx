import React from "react";
import { Clock, MapPin, Phone, Mail } from "lucide-react";
import { BUSINESS, HOURS } from "@/lib/constants";

export default function LocationHours() {
  return (
    <section className="section-padding bg-bg-card border-t border-border" aria-labelledby="location-heading">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 id="location-heading" className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
            Location & <span className="text-gold">Hours</span>
          </h2>
          <div className="gold-divider mb-6" aria-hidden="true" />
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Find us in Senator Buchanan, Lethbridge. We're open 7 days a week to serve you better.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-bg rounded-xl overflow-hidden border border-border">
          {/* Map Embed */}
          <div className="h-[400px] lg:h-auto min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2447.0!2d-112.8315!3d49.705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zJDEwIDEzIFN0cmVldCBOb3J0aCwgTGV0aGJyaWRnZSwgQUIgVDFIIDJTMg!5e0!3m2!1sen!2sca!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="JB Barbershop location on Google Maps"
              className="map-embed"
              aria-label="Map showing JB Barbershop location at 410 13 Street North, Lethbridge, Alberta"
            />
          </div>

          {/* Info Details */}
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            
            {/* Contact Box */}
            <div className="mb-10 pb-10 border-b border-border">
              <h3 className="font-heading text-2xl font-bold text-gold mb-6">Contact Us</h3>
              <div className="flex flex-col gap-4">
                <a href={BUSINESS.googleMaps} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 text-text-secondary hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <address className="not-italic leading-relaxed pt-1">
                    {BUSINESS.address.street}<br/>
                    {BUSINESS.address.city}, {BUSINESS.address.province} {BUSINESS.address.postal}
                  </address>
                </a>
                
                <a href={`tel:${BUSINESS.phoneTel}`} className="flex items-center gap-4 text-text-secondary hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <span className="font-medium pt-0.5">{BUSINESS.phone}</span>
                </a>

                <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-4 text-text-secondary hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <span className="font-medium pt-0.5">{BUSINESS.email}</span>
                </a>
              </div>
            </div>

            {/* Hours Box */}
            <div>
              <h3 className="font-heading text-2xl font-bold text-gold mb-6 flex items-center gap-3">
                <Clock className="w-6 h-6" /> 
                Hours of Operation
              </h3>
              <ul className="flex flex-col gap-3">
                {HOURS.map((h, index) => (
                  <li key={h.day} className="flex justify-between items-center text-sm md:text-base border-b border-border/50 pb-2 last:border-0 last:pb-0">
                    <span className={`font-medium ${h.day === "Sunday" ? "text-text-muted" : "text-white"}`}>{h.day}</span>
                    <span className="text-text-secondary px-4 text-center">{h.isOpen ? "━" : ""}</span>
                    <span className={`font-medium ${h.day === "Sunday" ? "text-gold/80" : "text-gold"}`}>{h.open} – {h.close}</span>
                  </li>
                ))}
              </ul>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
