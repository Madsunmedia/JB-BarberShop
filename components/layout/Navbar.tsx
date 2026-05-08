// components/layout/Navbar.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Scissors } from "lucide-react";
import { NAV_LINKS, BUSINESS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-bg/95 backdrop-blur-md border-b border-border shadow-card"
          : "bg-transparent"
      )}
      role="banner"
    >
      <nav
        className="container-custom flex items-center justify-between h-16 md:h-20"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="JB Barbershop — Home"
        >
          <div className="w-8 h-8 bg-gold rounded flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
            <Scissors className="w-4 h-4 text-bg rotate-45" aria-hidden="true" />
          </div>
          <div>
            <span className="font-heading text-xl font-bold text-white leading-none block">
              JB
              <span className="text-gold"> Barbershop</span>
            </span>
            <span className="text-[10px] text-text-muted font-body tracking-widest uppercase leading-none">
              {BUSINESS.address.city}, AB
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded transition-all duration-200",
                    "hover:text-gold hover:bg-gold/5",
                    isActive
                      ? "text-gold"
                      : "text-text-secondary"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="text-sm text-text-secondary hover:text-gold transition-colors duration-200 font-medium"
            aria-label={`Call us at ${BUSINESS.phoneFormatted}`}
          >
            {BUSINESS.phoneFormatted}
          </a>
          <Link
            href="/book"
            className={cn(
              "inline-flex items-center gap-2 px-5 py-2.5 rounded",
              "bg-gold text-bg text-sm font-bold",
              "hover:bg-gold-light hover:shadow-gold",
              "transition-all duration-200 active:scale-[0.98]",
              "animate-pulse-gold"
            )}
            aria-label="Book an appointment"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          id="mobile-menu-button"
          className="md:hidden p-2 rounded text-text-secondary hover:text-white hover:bg-white/5 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? (
            <X className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Menu className="w-6 h-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-bg-card border-t border-border animate-slide-down"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <ul className="container-custom py-4 flex flex-col gap-1" role="list">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block px-4 py-3 rounded text-base font-medium transition-all duration-200",
                      "hover:text-gold hover:bg-gold/5",
                      isActive ? "text-gold bg-gold/5" : "text-text-secondary"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-3 border-t border-border mt-1">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="block px-4 py-2 text-sm text-text-secondary hover:text-gold transition-colors"
              >
                📞 {BUSINESS.phoneFormatted}
              </a>
            </li>
            <li>
              <Link
                href="/book"
                className="block mx-4 mt-2 mb-2 py-3 text-center bg-gold text-bg font-bold rounded hover:bg-gold-light transition-colors"
              >
                Book Now →
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
