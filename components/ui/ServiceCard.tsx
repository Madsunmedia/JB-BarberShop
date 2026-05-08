// components/ui/ServiceCard.tsx
"use client";

import React from "react";
import { Clock, DollarSign } from "lucide-react";
import Button from "@/components/ui/Button";
import { formatDuration, formatPrice } from "@/lib/utils";

interface ServiceCardProps {
  id: string;
  name: string;
  duration: number;
  price: number;
  category?: string;
  description?: string;
  imageUrl?: string;
  featured?: boolean;
}

export default function ServiceCard({
  id,
  name,
  duration,
  price,
  category,
  description,
  featured = false,
}: ServiceCardProps) {
  const bookingUrl = `/book?service=${id}`;

  return (
    <article
      className={`
        group relative flex flex-col
        bg-bg-card border rounded-lg overflow-hidden
        transition-all duration-300
        hover:border-gold/40 hover:shadow-card-hover hover:-translate-y-1
        ${featured ? "border-gold/30 shadow-gold" : "border-border"}
      `}
    >
      {/* Category Badge */}
      {category && (
        <span className="absolute top-3 right-3 z-10 text-xs font-medium text-gold bg-gold/10 border border-gold/20 px-2 py-0.5 rounded-full">
          {category}
        </span>
      )}

      {/* Card Content */}
      <div className="flex flex-col h-full p-5">
        {/* Service Name */}
        <h3 className="font-heading text-lg font-bold text-white mb-2 group-hover:text-gold transition-colors duration-200 pr-20">
          {name}
        </h3>

        {/* Description */}
        {description && (
          <p className="text-text-secondary text-sm leading-relaxed mb-4 flex-1">
            {description}
          </p>
        )}

        {/* Duration & Price */}
        <div className="flex items-center gap-4 mb-4 mt-auto">
          <div className="flex items-center gap-1.5 text-text-secondary text-sm">
            <Clock className="w-4 h-4 text-gold/70" aria-hidden="true" />
            <span>{formatDuration(duration)}</span>
          </div>
          <div className="flex items-center gap-1 text-gold font-bold text-xl">
            <DollarSign className="w-4 h-4" aria-hidden="true" />
            <span>{price}</span>
          </div>
        </div>

        {/* CTA Button */}
        <Button
          href={bookingUrl}
          variant="primary"
          size="sm"
          className="w-full justify-center animate-none hover:animate-none"
          aria-label={`Book ${name} — ${formatDuration(duration)} for ${formatPrice(price)}`}
        >
          Book Now
        </Button>
      </div>
    </article>
  );
}
