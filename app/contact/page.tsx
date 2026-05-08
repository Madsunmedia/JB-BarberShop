import React from "react";
import type { Metadata } from "next";
import { Clock, MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { BUSINESS, HOURS } from "@/lib/constants";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact JB Barbershop | 410 13 St N, Lethbridge AB | +1 403 929 7321",
  description: "Visit JB Barbershop at 410 13 Street North, Lethbridge, Alberta. Open 7 days a week. Call 403-929-7321 or book online. Walk-ins always welcome.",
  alternates: {
    canonical: `${BUSINESS.website}/contact`,
  },
};

export default function ContactPage() {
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
        "name": "Contact",
        "item": `${BUSINESS.website}/contact`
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
      <section className="pt-16 pb-12 bg-bg text-center">
        <div className="container-custom">
          <h1 className="font-heading text-4xl md:text-5xl font-black text-white mb-6">
            Get in <span className="text-gold">Touch</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Questions? Ready to book? We'd love to hear from you. Drop us a line or swing by the shop in Lethbridge.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="pb-20 bg-bg">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left: Contact Form */}
          <div className="order-2 lg:order-1">
             <div className="mb-8">
               <h2 className="font-heading text-3xl font-bold text-white mb-2">Send a Message</h2>
               <div className="gold-divider-left mb-6" />
               <p className="text-text-secondary">We typically respond within a few hours during business days.</p>
             </div>
             <ContactForm />
          </div>

          {/* Right: Info & Map */}
          <div className="order-1 lg:order-2 space-y-12">
            
            {/* Quick Contact Links */}
            <div>
               <h2 className="font-heading text-3xl font-bold text-white mb-6">Contact Details</h2>
               <div className="flex flex-col gap-6">
                 
                 <a href={`tel:${BUSINESS.phoneTel}`} className="flex items-center gap-4 text-text-secondary hover:text-white group">
                    <div className="w-12 h-12 rounded bg-bg-card border border-border flex items-center justify-center shrink-0 group-hover:border-gold transition-colors">
                      <Phone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <div className="text-sm text-text-muted mb-0.5">Call Us Directly</div>
                      <div className="font-medium text-lg">{BUSINESS.phone}</div>
                    </div>
                 </a>

                 <a href={`https://wa.me/14039297321`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-text-secondary hover:text-white group">
                    <div className="w-12 h-12 rounded bg-bg-card border border-border flex items-center justify-center shrink-0 group-hover:border-green-500 transition-colors">
                      <MessageCircle className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                      <div className="text-sm text-text-muted mb-0.5">Message on WhatsApp</div>
                      <div className="font-medium text-lg">Click to Chat</div>
                    </div>
                 </a>
                 
                 <a href={BUSINESS.googleMaps} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-text-secondary hover:text-white group">
                    <div className="w-12 h-12 rounded bg-bg-card border border-border flex items-center justify-center shrink-0 group-hover:border-gold transition-colors">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <div className="text-sm text-text-muted mb-0.5">Visit the Shop</div>
                      <div className="font-medium text-lg">{BUSINESS.address.short}</div>
                    </div>
                 </a>

               </div>
            </div>

            {/* Hours Block */}
            <div className="bg-bg-card border border-border rounded-xl p-8">
              <h3 className="font-heading text-2xl font-bold text-gold mb-6 flex items-center gap-3">
                <Clock className="w-6 h-6" /> 
                Operating Hours
              </h3>
              <ul className="flex flex-col gap-3">
                {HOURS.map((h) => (
                  <li key={h.day} className="flex justify-between items-center text-sm md:text-base border-b border-border/50 pb-2 last:border-0 last:pb-0">
                    <span className={`font-medium ${h.day === "Sunday" ? "text-text-muted" : "text-white"}`}>{h.day}</span>
                    <span className="text-text-secondary px-4 text-center">{h.isOpen ? "━" : ""}</span>
                    <span className={`font-medium ${h.day === "Sunday" ? "text-gold/80" : "text-gold"}`}>{h.open} – {h.close}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-border h-[300px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2447.0!2d-112.8315!3d49.705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zJDEwIDEzIFN0cmVldCBOb3J0aCwgTGV0aGJyaWRnZSwgQUIgVDFIIDJTMg!5e0!3m2!1sen!2sca!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[20%] contrast-[1.1]"
              />
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}
