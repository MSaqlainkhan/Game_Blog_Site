import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Sparkles } from 'lucide-react';

import { articles } from '@/data/articles';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'GamersPulse — Gaming Tech & Performance Blog',
  description:
    'Independent gaming technology coverage: in-depth articles on game engines, handheld PC performance, hardware optimization, and modern gaming insights.',
  path: '/',
});

export default function HomePage() {
  const featuredArticle = articles[0];
  const recentArticles = articles.slice(1);

  return (
    <div className="editorial-container py-10 md:py-16">
      {/* Hero Introduction */}
      <section className="max-w-3xl mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 kicker bg-accent-tint text-accent-hover border border-accent/30 mb-4 rounded-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Independent Gaming Publication</span>
        </div>

        <h1 className="font-serif text-[36px] sm:text-5xl md:text-display-hero font-semibold text-ink tracking-tight leading-[1.1] mb-6">
          Deep-Dive Gaming Tech, Analysis &amp; Guides
        </h1>

        <p className="text-lg sm:text-xl text-ink-muted leading-relaxed mb-8">
          Explore technical investigations into modern game engines, handheld PC optimization,
          graphics architecture, and cross-platform ecosystems.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            <span>Explore All 15 Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 border border-surface-border px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
          >
            About Us
          </Link>
        </div>
      </section>

      {/* Featured Lead Post with Real Photography */}
      {featuredArticle ? (
        <section aria-label="Featured Story" className="mb-16">
          <div className="p-6 sm:p-8 md:p-10 bg-white rounded-xl border border-surface-border hover:border-accent/40 shadow-subtle transition-all duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface-low border border-surface-border">
                <Image
                  src={featuredArticle.heroImage}
                  alt={featuredArticle.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-ink-muted mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 font-semibold uppercase tracking-wider bg-accent text-white rounded text-[11px]">
                      Featured Article
                    </span>
                    <span aria-hidden="true" className="text-surface-border">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{featuredArticle.readTime}</span>
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink leading-tight tracking-tight mb-4 hover:text-accent transition-colors">
                    <Link href={`/blog/${featuredArticle.slug}`}>
                      {featuredArticle.title}
                    </Link>
                  </h2>

                  <p className="text-base text-ink-muted leading-relaxed line-clamp-3 mb-6">
                    {featuredArticle.summary}
                  </p>
                </div>

                <div>
                  <Link
                    href={`/blog/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent transition-colors"
                  >
                    <span>Read complete article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Recent Blog Posts Grid with Real Photography */}
      <section aria-label="Recent Articles" className="mb-16">
        <div className="flex items-center justify-between pb-4 mb-8 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-accent" />
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              Latest Blog Posts
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors hidden sm:inline-flex items-center gap-1"
          >
            <span>View all ({articles.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentArticles.map((article, idx) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between p-6 bg-white rounded-lg border border-surface-border hover:border-accent/40 hover:shadow-subtle transition-all duration-200"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md bg-surface-low mb-4 border border-surface-border">
                  <Image
                    src={article.heroImage}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 text-xs text-ink-muted mb-3">
                  <span className="font-mono text-ink-faint">#{String(idx + 2).padStart(2, '0')}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-ink-muted" />
                    <span>{article.readTime}</span>
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-semibold text-ink leading-snug mb-3 group-hover:text-accent transition-colors">
                  <Link href={`/blog/${article.slug}`}>
                    {article.title}
                  </Link>
                </h3>

                <p className="text-sm text-ink-muted line-clamp-3 leading-relaxed mb-6">
                  {article.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-surface-border/60">
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-ink group-hover:text-accent transition-colors uppercase tracking-wider"
                >
                  <span>Read Post</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-ink px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            <span>Explore All 15 Articles on Blog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
