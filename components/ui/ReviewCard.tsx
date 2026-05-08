// components/ui/ReviewCard.tsx
"use client";

import React from "react";
import { Star } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface ReviewCardProps {
  name: string;
  rating: number;
  text: string;
  date: string;
  source?: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`} role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating
              ? "fill-gold text-gold"
              : "fill-border text-border"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function ReviewCard({
  name,
  rating,
  text,
  date,
  source,
}: ReviewCardProps) {
  return (
    <article className="flex flex-col gap-4 bg-bg-card border border-border rounded-lg p-6 h-full transition-all duration-300 hover:border-gold/30 hover:shadow-card-hover">
      {/* Header: Stars + Source */}
      <div className="flex items-start justify-between gap-2">
        <StarRating rating={rating} />
        {source && (
          <span className="text-xs text-text-muted font-medium shrink-0">
            via {source}
          </span>
        )}
      </div>

      {/* Review Text */}
      <blockquote className="text-text-secondary text-sm leading-relaxed flex-1 italic">
        &ldquo;{text}&rdquo;
      </blockquote>

      {/* Reviewer Info */}
      <div className="flex items-center gap-3 pt-2 border-t border-border">
        {/* Avatar */}
        <div
          className="w-9 h-9 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <span className="text-gold text-xs font-bold">{getInitials(name)}</span>
        </div>
        <div>
          <p className="text-white text-sm font-semibold">{name}</p>
          <time
            dateTime={date}
            className="text-text-muted text-xs"
          >
            {formatDate(date)}
          </time>
        </div>
      </div>
    </article>
  );
}
