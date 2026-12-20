import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';
import { getAllArticles } from '@/lib/data';
import { articleCategories } from '@/data/article-categories';
import { getAllAuthors } from '@/data/authors';

function toLastModified(dateString: string | undefined): Date {
  if (!dateString) return new Date();
  const parsed = new Date(dateString);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = [
    { path: '/', priority: 1, changeFrequency: 'daily' as const },
    { path: '/blog', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/about', priority: 0.5, changeFrequency: 'yearly' as const },
    { path: '/contact', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/terms-and-conditions', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/disclaimer', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/cookie-settings', priority: 0.2, changeFrequency: 'yearly' as const },
    { path: '/editorial-policy', priority: 0.5, changeFrequency: 'yearly' as const },
    { path: '/corrections', priority: 0.4, changeFrequency: 'yearly' as const },
  ].map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified: new Date(),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));

  // Article category pages.
  const categoryEntries = articleCategories.map((category) => ({
    url: absoluteUrl(`/category/${category.slug}`),
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  // Author pages.
  const authorEntries = getAllAuthors().map((author) => ({
    url: absoluteUrl(`/authors/${author.slug}`),
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.4,
  }));

  const blogEntries = getAllArticles().map((article) => ({
    url: absoluteUrl(`/blog/${article.slug}`),
    lastModified: toLastModified(article.updatedAt ?? article.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticEntries, ...categoryEntries, ...authorEntries, ...blogEntries];
}
