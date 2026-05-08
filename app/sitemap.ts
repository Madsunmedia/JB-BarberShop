import { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';
import { BUSINESS } from '@/lib/constants';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = BUSINESS.website;

  // Static routes
  const staticRoutes = [
    '',
    '/services',
    '/book',
    '/about',
    '/reviews',
    '/gallery',
    '/contact',
    '/blog'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : route === '/book' ? 0.9 : 0.8,
  }));

  // Dynamic Blog Posts
  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    select: { slug: true, createdAt: true }
  });

  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.createdAt,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
