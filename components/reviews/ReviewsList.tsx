"use client";

import React, { useEffect, useState } from "react";
import { Star, MessageSquarePlus, ChevronLeft, ChevronRight } from "lucide-react";
import ReviewCard from "@/components/ui/ReviewCard";

type Review = {
  id: number | string;
  name: string;
  rating: number;
  text: string;
  date: string;
  source?: string;
};

// Items per page
const PAGE_SIZE = 6;

export default function ReviewsList() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/reviews");
        const json = await res.json();
        const data = json.reviews || [];
        setReviews(data);
      } catch (error) {
        console.error("Failed to load reviews:", error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Sort Logic
  const sortedReviews = [...reviews].sort((a, b) => {
    const timeA = new Date(a.date).getTime();
    const timeB = new Date(b.date).getTime();
    return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
  });

  // Pagination Logic
  const totalPages = Math.ceil(sortedReviews.length / PAGE_SIZE);
  const currentReviews = sortedReviews.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  if (loading) {
    return <div className="text-center py-32 text-gold animate-pulse">Loading reviews...</div>;
  }

  return (
    <div className="container-custom py-12">
      
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-border">
        <div className="flex items-center gap-2">
          <Star className="w-5 h-5 text-gold fill-gold" />
          <span className="text-white font-medium pl-1">Showing {reviews.length} 5-Star Reviews</span>
        </div>
        
        <div className="flex bg-bg-card rounded-md p-1 border border-border">
           <button 
             onClick={() => { setSortOrder("newest"); setCurrentPage(1); }}
             className={`px-4 py-1.5 text-sm rounded transition-all ${sortOrder === "newest" ? "bg-gold text-bg font-bold" : "text-text-secondary hover:text-white"}`}
           >
             Newest First
           </button>
           <button 
             onClick={() => { setSortOrder("oldest"); setCurrentPage(1); }}
             className={`px-4 py-1.5 text-sm rounded transition-all ${sortOrder === "oldest" ? "bg-gold text-bg font-bold" : "text-text-secondary hover:text-white"}`}
           >
             Oldest First
           </button>
        </div>
      </div>

      {/* Grid */}
      {currentReviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {currentReviews.map((review, i) => (
            <ReviewCard
              key={`${review.id}-${i}`}
              name={review.name}
              rating={review.rating}
              text={review.text}
              date={review.date}
              source={review.source}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-text-secondary">No reviews available at the moment.</div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 py-8">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-bg-card border border-border text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-gold hover:text-gold transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <span className="text-text-secondary">
            Page <span className="text-white font-medium">{currentPage}</span> of {totalPages}
          </span>
          
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-bg-card border border-border text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-gold hover:text-gold transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* CTA Bottom Overlay mimicking prompt requirements */}
       <div className="mt-8 bg-gold/10 border border-gold/30 rounded-xl p-8 md:p-12 text-center max-w-3xl mx-auto">
          <MessageSquarePlus className="w-12 h-12 text-gold mx-auto mb-4" />
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">
            Had a great experience?
          </h3>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto">
            Your feedback helps us grow and keep providing Lethbridge with the absolute best grooming services.
          </p>
          <a
            href={process.env.NEXT_PUBLIC_GOOGLE_REVIEW_LINK || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-8 py-3 bg-gold text-bg font-bold rounded-lg hover:bg-gold-light transition-colors"
          >
            Leave Us a Review
          </a>
       </div>
    </div>
  );
}
