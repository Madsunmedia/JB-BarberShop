import React from "react";
import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { BUSINESS } from "@/lib/constants";
import { ArrowLeft, User, Calendar } from "lucide-react";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug, isPublished: true }
  });

  if (!post) {
    return { title: 'Not Found' };
  }

  return {
    title: `${post.title} | JB Barbershop Blog`,
    description: post.metaDesc,
    alternates: {
      canonical: `${BUSINESS.website}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.metaDesc,
      type: "article",
      publishedTime: post.publishedAt?.toISOString() || post.createdAt.toISOString(),
      url: `${BUSINESS.website}/blog/${post.slug}`,
      images: [
        {
          url: post.coverImage || "/og-image.jpg",
        },
      ],
    }
  };
}

export const dynamic = 'force-dynamic';

export default async function BlogPostPage({ params }: Props) {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug, isPublished: true }
  });

  if (!post) {
    notFound();
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": BUSINESS.website },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${BUSINESS.website}/blog` },
      { "@type": "ListItem", "position": 3, "name": post.title, "item": `${BUSINESS.website}/blog/${post.slug}` }
    ]
  };

  const articleSchema = {
     "@context": "https://schema.org",
     "@type": "BlogPosting",
     "mainEntityOfPage": {
       "@type": "WebPage",
       "@id": `${BUSINESS.website}/blog/${post.slug}`
     },
     "headline": post.title,
     "description": post.metaDesc,
     "image": post.coverImage ? `${BUSINESS.website}${post.coverImage}` : `${BUSINESS.website}/og-image.jpg`,  
     "author": {
       "@type": "Person",
       "name": post.author
     },  
     "publisher": {
       "@type": "Organization",
       "name": BUSINESS.name,
       "logo": {
         "@type": "ImageObject",
         "url": `${BUSINESS.website}/og-image.jpg`
       }
     },
     "datePublished": post.publishedAt?.toISOString(),
     "dateModified": post.createdAt.toISOString()
  };

  return (
    <article className="bg-bg min-h-screen pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      {/* Article Header */}
      <header className="pt-20 pb-16 text-center container-custom max-w-4xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-text-muted hover:text-gold transition-colors text-sm font-medium mb-8">
           <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
        <div className="mb-6 flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-widest">
           <span className="text-gold bg-gold/10 px-3 py-1 rounded-full">{post.category}</span>
        </div>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-8">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-text-secondary">
           <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gold" /> {post.author}
           </div>
           <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gold" /> {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Draft'}
           </div>
        </div>
      </header>

      {/* Hero Image */}
      {post.coverImage && (
        <div className="container-custom max-w-5xl mb-16">
          <div className="w-full aspect-video rounded-2xl overflow-hidden border border-border">
            <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
          </div>
        </div>
      )}

      {/* HTML Content Body */}
      {/* We use a prose class modifier for standard markdown-style typography, targeting the dark theme */}
      <div className="container-custom max-w-3xl">
        <div 
           className="prose prose-invert prose-lg prose-headings:font-heading prose-headings:font-bold prose-a:text-gold prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl mx-auto"
           dangerouslySetInnerHTML={{ __html: post.content }} 
        />
      </div>

      {/* Bottom Conversion Module */}
      <div className="container-custom max-w-3xl mt-20 pt-16 border-t border-border text-center">
         <h3 className="font-heading text-3xl font-bold text-white mb-4">Ready to upgrade your look?</h3>
         <p className="text-text-secondary mb-8 leading-relaxed max-w-lg mx-auto">
           Whether it's a precision skin fade or a classic beard trim, the barbers at JB Barbershop Lethbridge are ready.
         </p>
         <Link href="/book" className="inline-flex items-center justify-center px-10 py-4 bg-gold text-bg font-black rounded-lg hover:bg-gold-light hover:scale-105 transition-all duration-300">
           Book Your Appointment Now
         </Link>
      </div>

    </article>
  );
}
