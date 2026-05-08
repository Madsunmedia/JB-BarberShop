import React from "react";
import Link from "next/link";
import Image from "next/image";

// Placeholder images; replace with real ones when available
const GALLERY_IMAGES = [
  "/gallery-1.jpg", 
  "/gallery-2.jpg",
  "/gallery-3.jpg",
  "/gallery-4.jpg",
  "/gallery-5.jpg",
  "/gallery-6.jpg",
];

export default function GalleryPreview() {
  return (
    <section className="section-padding bg-bg" aria-labelledby="gallery-heading">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 id="gallery-heading" className="font-heading text-4xl font-bold text-white mb-4">
              Our <span className="text-gold">Gallery</span>
            </h2>
            <div className="gold-divider-left mb-4" aria-hidden="true" />
            <p className="text-text-secondary">
              See the precision and style of our recent cuts.
            </p>
          </div>
          
          <Link
            href="/gallery"
            className="inline-flex items-center text-gold font-medium hover:text-gold-light transition-colors"
          >
            View Full Gallery →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((src, index) => (
            <div 
              key={index} 
              className="relative aspect-square rounded-lg overflow-hidden border border-border group bg-bg-card"
            >
              {/* Fallback pattern until images exist, but structured to use Next Image */}
              <div className="absolute inset-0 flex items-center justify-center text-border text-xs text-center p-4">
                [Image placeholder {index+1}]<br/>Requires actual image at <br/>public{src}
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors z-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
