import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import prisma from "@/lib/prisma";
import { BUSINESS } from "@/lib/constants";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Grooming Blog | Hair & Beard Tips | JB Barbershop",
  description: "Expert advice on men's grooming, hair styling trends, beard maintenance, and barber tips from Lethbridge's top professionals.",
  alternates: {
    canonical: `${BUSINESS.website}/blog`,
  },
};

export const dynamic = 'force-dynamic';

export default async function BlogListingPage() {
  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: 'desc' },
  });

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
        "name": "Blog",
        "item": `${BUSINESS.website}/blog`
      }
    ]
  };

  return (
    <>
       <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      
      <section className="pt-16 pb-12 bg-bg text-center border-b border-border">
        <div className="container-custom">
          <h1 className="font-heading text-4xl md:text-5xl font-black text-white mb-6">
            The <span className="text-gold">Grooming</span> Guide
          </h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Trends, tips, and professional advice straight from the barbers at JB Barbershop Lethbridge.
          </p>
        </div>
      </section>

      <section className="py-20 bg-bg">
        <div className="container-custom">
          {posts.length === 0 ? (
            <div className="text-center py-24 border border-border bg-bg-card rounded-xl">
              <p className="text-text-muted">No articles published yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {posts.map(post => (
                 <Link href={`/blog/${post.slug}`} key={post.id} className="group bg-bg-card border border-border rounded-xl overflow-hidden hover:border-gold/50 transition-colors flex flex-col h-full">
                    {post.coverImage && (
                      <div className="relative h-48 w-full overflow-hidden bg-black/20">
                         {/* Fallback to raw img string if we don't have Next image configuration */}
                         <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                      </div>
                    )}
                    <div className="p-6 flex flex-col flex-1">
                      <span className="text-xs font-bold text-gold uppercase tracking-wider mb-3 block">{post.category}</span>
                      <h2 className="font-heading text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors">{post.title}</h2>
                      <p className="text-sm text-text-secondary line-clamp-3 mb-6 flex-1">{post.metaDesc}</p>
                      
                      <div className="mt-auto border-t border-border pt-4 flex items-center justify-between">
                         <span className="text-xs text-text-muted">{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}</span>
                         <span className="text-gold flex items-center text-sm font-bold group-hover:translate-x-1 transition-transform">Read <ChevronRight className="w-4 h-4" /></span>
                      </div>
                    </div>
                 </Link>
               ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
