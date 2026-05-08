// components/layout/Footer.tsx
import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Scissors } from "lucide-react";

// Inline Instagram SVG (not in this version of lucide-react)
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
import { BUSINESS, HOURS, NAV_LINKS } from "@/lib/constants";

const QUICK_LINKS = [
  { label: "Services",   href: "/services" },
  { label: "Book Now",   href: "/book" },
  { label: "Gallery",    href: "/gallery" },
  { label: "Reviews",    href: "/reviews" },
  { label: "About Us",   href: "/about" },
  { label: "Contact",    href: "/contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-card border-t border-border" role="contentinfo">
      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group" aria-label="JB Barbershop home">
              <div className="w-10 h-10 bg-gold rounded flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                <Scissors className="w-5 h-5 text-bg rotate-45" aria-hidden="true" />
              </div>
              <div>
                <span className="font-heading text-xl font-bold text-white leading-none block">
                  JB <span className="text-gold">Barbershop</span>
                </span>
                <span className="text-[10px] text-text-muted font-body tracking-widest uppercase">
                  Premium Grooming for Men
                </span>
              </div>
            </Link>

            <p className="text-text-secondary text-sm leading-relaxed mb-5">
              Lethbridge&apos;s premier men&apos;s barbershop. Expert skin fades, beard trims, and grooming services by skilled barbers.
            </p>

            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/jbbarbershoplethbridge"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-text-secondary hover:text-gold transition-colors text-sm"
                aria-label="Follow JB Barbershop on Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>@jbbarbershoplethbridge</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-white font-bold text-lg mb-5 pb-2 border-b border-border">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary text-sm hover:text-gold transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-gold/30 rounded-full group-hover:bg-gold transition-colors" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Hours */}
          <div>
            <h3 className="font-heading text-white font-bold text-lg mb-5 pb-2 border-b border-border">
              Hours of Operation
            </h3>
            <div className="flex flex-col gap-2">
              {HOURS.map((h) => (
                <div key={h.day} className="flex justify-between text-sm">
                  <span className="text-text-secondary font-medium w-24">{h.day}</span>
                  <span className="text-white">
                    {h.open} – {h.close}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-gold text-sm font-medium">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>Walk-ins Welcome</span>
            </div>
          </div>

          {/* Column 4: Contact + Map */}
          <div>
            <h3 className="font-heading text-white font-bold text-lg mb-5 pb-2 border-b border-border">
              Find Us
            </h3>

            <div className="flex flex-col gap-4 mb-5">
              <a
                href={BUSINESS.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-3 text-sm text-text-secondary hover:text-gold transition-colors group"
                aria-label={`Get directions to ${BUSINESS.address.full}`}
              >
                <MapPin className="w-4 h-4 text-gold/70 shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {BUSINESS.address.street}<br />
                  {BUSINESS.address.area}<br />
                  {BUSINESS.address.city}, {BUSINESS.address.province} {BUSINESS.address.postal}
                </address>
              </a>

              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="flex items-center gap-3 text-sm text-text-secondary hover:text-gold transition-colors"
                aria-label={`Call us at ${BUSINESS.phoneFormatted}`}
              >
                <Phone className="w-4 h-4 text-gold/70 shrink-0" aria-hidden="true" />
                <span>{BUSINESS.phone}</span>
              </a>

              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-3 text-sm text-text-secondary hover:text-gold transition-colors"
                aria-label={`Email us at ${BUSINESS.email}`}
              >
                <Mail className="w-4 h-4 text-gold/70 shrink-0" aria-hidden="true" />
                <span>{BUSINESS.email}</span>
              </a>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-lg overflow-hidden border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2447.0!2d-112.8315!3d49.705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zJDEwIDEzIFN0cmVldCBOb3J0aCwgTGV0aGJyaWRnZSwgQUIgVDFIIDJTMg!5e0!3m2!1sen!2sca!4v1234567890"
                width="100%"
                height="160"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="JB Barbershop location on Google Maps"
                className="map-embed"
                aria-label="Map showing JB Barbershop location at 410 13 Street North, Lethbridge, Alberta"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-text-muted text-xs text-center sm:text-left">
            © {currentYear} JB Barbershop. All rights reserved. | 410 13 St N, Lethbridge, AB
          </p>
          <div className="flex items-center gap-4">
            <Link href="/book" className="text-gold text-xs font-semibold hover:text-gold-light transition-colors">
              Book Appointment →
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
