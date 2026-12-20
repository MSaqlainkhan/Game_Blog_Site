import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';

import { Breadcrumbs } from '@/components/Breadcrumbs';
import { articles } from '@/data/articles';
import {
  articleCategories,
  getArticlesByCategory,
} from '@/data/article-categories';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Blog',
  description:
    'In-depth gaming articles, technical analysis, optimization strategies, and hardware guides from GamersPulse.',
  path: '/blog',
});

export default function BlogIndexPage() {
  return (
    <div className="editorial-container py-8 md:py-12">
      <div className="max-w-5xl mx-auto">
        <Breadcrumbs items={[{ label: 'Blog' }]} />

        <header className="mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 kicker bg-accent-tint text-accent-hover border border-accent/30 mb-4 rounded-sm">
            <BookOpen className="w-3.5 h-3.5" />
            <span>GamersPulse Blog</span>
          </div>

          <h1 className="font-serif text-[32px] sm:text-4xl md:text-display-hero font-semibold text-ink tracking-tight leading-[1.15] mb-4">
            Gaming Articles &amp; Insights
          </h1>

          <p className="text-base sm:text-lg text-ink-muted max-w-3xl leading-relaxed">
            Read our in-depth blog posts covering modern game engine technology, handheld PC
            performance, system optimization, and gaming industry analysis.
          </p>
        </header>

        {/* Categories */}
        <section className="mb-12">
          <h2 className="font-serif text-2xl font-semibold text-ink tracking-tight mb-6">
            Browse by Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articleCategories
              .map((category) => {
                const count = getArticlesByCategory(category.slug).length;
                if (count === 0) return null;
                return (
                  <Link
                    key={category.slug}
                    href={`/category/${category.slug}`}
                    className="group flex flex-col p-6 bg-white rounded-lg border border-surface-border hover:border-accent/40 transition-colors"
                  >
                    <h3 className="font-serif text-xl font-semibold text-ink mb-2 group-hover:text-accent transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-ink-muted line-clamp-2 mb-4">
                      {category.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-accent-hover">
                      {count} {count === 1 ? 'article' : 'articles'}
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                );
              })
              .filter(Boolean)}
          </div>
        </section>

        {/* All Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {articles.map((article, idx) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between p-6 sm:p-7 bg-white rounded-lg border border-surface-border hover:border-accent/40 hover:shadow-subtle transition-all duration-200"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md bg-surface-low mb-4 border border-surface-border">
                  <Image
                    src={article.heroImage}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 text-xs text-ink-muted mb-3">
                  <span className="font-mono text-ink-faint">#{String(idx + 1).padStart(2, '0')}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-ink-muted" />
                    <span>{article.readTime}</span>
                  </span>
                </div>

                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink leading-snug mb-3 group-hover:text-accent transition-colors">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h2>

                <p className="text-sm text-ink-muted line-clamp-3 leading-relaxed mb-6">
                  {article.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-surface-border/60">
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-accent transition-colors"
                >
                  <span>Read article</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
