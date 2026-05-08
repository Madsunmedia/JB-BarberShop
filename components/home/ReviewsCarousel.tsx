"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, MessageSquareQuote } from "lucide-react";
import ReviewCard from "@/components/ui/ReviewCard";
import { REVIEWS as FALLBACK_REVIEWS } from "@/lib/constants";

type Review = {
  id: number | string;
  name: string;
  rating: number;
  text: string;
  date: string;
  source?: string;
};

export default function ReviewsCarousel() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  // Ref to handle auto-rotation interval
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch reviews on mount
  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch("/api/reviews");
        const data = await res.json();
        setReviews(data.reviews || [...FALLBACK_REVIEWS]);
      } catch (err) {
        console.error("Failed to load reviews, using fallback", err);
        setReviews([...FALLBACK_REVIEWS]);
      } finally {
        setIsLoading(false);
      }
    }
    fetchReviews();
  }, []);

  const nextSlide = useCallback(() => {
    if (reviews.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  }, [reviews.length]);

  const prevSlide = useCallback(() => {
    if (reviews.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, [reviews.length]);

  // Handle auto-rotation
  useEffect(() => {
    if (isLoading || reviews.length <= 1) return;
    
    // Auto-rotate every 4 seconds as per prompt
    timerRef.current = setInterval(nextSlide, 4000);
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isLoading, reviews.length, nextSlide]);

  const handleMouseEnter = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleMouseLeave = () => {
    if (isLoading || reviews.length <= 1) return;
    timerRef.current = setInterval(nextSlide, 4000);
  };

  if (isLoading) {
    return (
      <section className="section-padding bg-bg" aria-labelledby="reviews-heading">
        <div className="container-custom flex justify-center text-gold">Loading reviews...</div>
      </section>
    );
  }

  // Get active slide and exactly one adjacent for desktop view if possible
  // We'll show one card on mobile, and up to two on desktop
  const visibleReviews = window.innerWidth >= 1024 
    ? [reviews[currentIndex], reviews[(currentIndex + 1) % reviews.length]]
    : window.innerWidth >= 768
      ? [reviews[currentIndex], reviews[(currentIndex + 1) % reviews.length]] 
      : [reviews[currentIndex]];

  // Using a simpler approach: A standard grid when mapping, but hiding via standard responsive classes,
  // or absolutely positioning. Let's just use a dynamic window based on the array.
  
  // Better approach for responsive: just show 3 on lg, 2 on md, 1 on sm.
  // Actually, standard carousel sliding is better implemented with translation. 
  // We'll do a simple window approach for reliability.

  const getVisibleItems = () => {
    if(typeof window === 'undefined') return [reviews[0]]; // SSR fallback
    
    if (reviews.length === 0) return [];
    
    const items = [];
    // Show 3 on Large
    if (window.innerWidth >= 1024 && reviews.length >= 3) {
      items.push(reviews[currentIndex]);
      items.push(reviews[(currentIndex + 1) % reviews.length]);
      items.push(reviews[(currentIndex + 2) % reviews.length]);
    } else if (window.innerWidth >= 768 && reviews.length >= 2) {
      items.push(reviews[currentIndex]);
      items.push(reviews[(currentIndex + 1) % reviews.length]);
    } else {
      items.push(reviews[currentIndex]);
    }
    return items;
  }

  // Since we want auto-rotate in 4 sec without flickering issues from window, 
  // Let's use CSS translation for the whole track or simply map the whole array and translate container.
  
  return (
    <section className="section-padding bg-bg-card border-y border-border overflow-hidden" aria-labelledby="reviews-heading">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 id="reviews-heading" className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
            What Our <span className="text-gold">Clients Say</span>
          </h2>
          <div className="gold-divider mb-6" aria-hidden="true" />
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Look at what Lethbridge locals are saying about their JB Barbershop experience.
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          className="relative max-w-5xl mx-auto"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Controls */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 md:-ml-12 z-20 w-10 h-10 rounded-full bg-bg border border-border flex items-center justify-center text-white hover:text-gold hover:border-gold transition-colors focus:outline-none"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button 
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 md:-mr-12 z-20 w-10 h-10 rounded-full bg-bg border border-border flex items-center justify-center text-white hover:text-gold hover:border-gold transition-colors focus:outline-none"
            aria-label="Next review"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Track Wrapper */}
          <div className="overflow-hidden px-2 py-4">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {reviews.map((review, idx) => (
                <div key={review.id + "-" + idx} className="w-full md:w-1/2 lg:w-1/3 shrink-0 px-3">
                  <div className="h-full">
                    <ReviewCard
                      name={review.name}
                      rating={review.rating}
                      text={review.text}
                      date={review.date}
                      source={review.source}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Pagination dots container */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "bg-gold w-6" : "bg-border hover:bg-gold/50"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

         {/* Trust CTA */}
         <div className="text-center mt-12">
          <a
            href={process.env.NEXT_PUBLIC_GOOGLE_REVIEW_LINK || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-gold/30 text-gold hover:bg-gold hover:text-bg rounded font-semibold transition-all duration-300"
          >
            <MessageSquareQuote className="w-5 h-5" />
            Leave a Review on Google
          </a>
        </div>
      </div>
    </section>
  );
}
