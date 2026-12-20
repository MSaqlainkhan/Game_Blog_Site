import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Rss, Mail } from 'lucide-react';

import { articles } from '@/data/articles';
import {
  articleCategories,
  getArticlesByCategory,
} from '@/data/article-categories';
import { Newsletter } from '@/components/Newsletter';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'GamersPulse — Gaming Tech & Performance Blog',
  description:
    'Independent gaming technology coverage: in-depth articles on game engines, handheld PC performance, hardware optimization, and modern gaming insights.',
  path: '/',
});

export default function HomePage() {
  const featuredArticle = articles[0];
  const recentArticles = articles.slice(1, 6);

  return (
    <div className="editorial-container py-10 md:py-16">
      {/* Hero Introduction */}
      <section className="max-w-3xl mb-16 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 kicker bg-accent-tint text-accent-hover border border-accent/30 mb-4 rounded-sm">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Independent Gaming Publication</span>
        </div>

        <h1 className="font-serif text-[36px] sm:text-5xl md:text-display-hero font-semibold text-ink tracking-tight leading-[1.1] mb-6">
          Deep-Dive Gaming Tech, Analysis &amp; Guides
        </h1>

        <p className="text-lg sm:text-xl text-ink-muted leading-relaxed mb-8">
          GamersPulse is an independent gaming publication covering game engines, handheld PC
          performance, hardware optimization, and modern gaming insights. Original reporting and
          practical guides written for players who want to understand how games work.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            <span>Explore All Articles</span>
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

      {/* Editorial Introduction */}
      <section aria-label="About GamersPulse" className="mb-16">
        <div className="border border-surface-border bg-white rounded-lg p-6 sm:p-8 lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink leading-tight tracking-tight mb-4">
              Independent coverage, written for players
            </h2>
            <p className="text-base text-ink-muted leading-relaxed mb-6">
              GamersPulse was founded to cut through clickbait and superficial content. We publish
              original, well-researched articles on the technology behind modern games — from
              graphics architecture and game engines to handheld PCs, optimization, and game design.
            </p>
            <p className="text-base text-ink-muted leading-relaxed">
              Every article is written and fact-checked by the GamersPulse editorial desk. We do not
              scrape competitor content, invent benchmarks, or publish thin keyword-stuffed pages.
            </p>
          </div>
          <div className="lg:col-span-5 mt-8 lg:mt-0">
            <div className="bg-canvas border border-surface-border rounded-lg p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-3">
                Stay in the game
              </p>
              <p className="text-sm text-ink-muted mb-4 leading-relaxed">
                New coverage lands as it is published. Subscribe to the feed in your reader, or
                contact the desk with story ideas and corrections.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="/feed.xml"
                  className="inline-flex h-10 w-full items-center justify-center gap-2 bg-ink px-4 text-body-compact font-semibold text-white transition-colors hover:bg-accent sm:w-auto"
                >
                  <Rss className="h-4 w-4" />
                  <span>Subscribe via RSS</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex h-10 w-full items-center justify-center border border-surface-border bg-white px-4 text-body-compact font-semibold text-ink transition-colors hover:border-ink-faint hover:bg-white sm:w-auto"
                >
                  <Mail className="h-4 w-4" />
                  <span>Contact the desk</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle ? (
        <section aria-label="Featured story" className="mb-16">
          <div className="p-6 sm:p-8 md:p-10 bg-white rounded-lg border border-surface-border hover:border-accent/40 transition-colors">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface-low border border-surface-border">
                <Image
                  src={featuredArticle.heroImage}
                  alt={featuredArticle.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-ink-muted mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 font-semibold uppercase tracking-wider bg-accent text-white rounded text-[11px]">
                      Featured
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

      {/* Content Categories */}
      <section aria-label="Content categories" className="mb-16">
        <div className="flex items-center justify-between pb-4 mb-8 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-accent" />
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              Content Categories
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articleCategories
            .map((category) => {
              const count = getArticlesByCategory(category.slug).length;
              if (count === 0) return null;
              return (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className="group flex flex-col p-6 bg-white rounded-lg border border-surface-border hover:border-accent/40 hover:shadow-subtle transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 font-semibold uppercase tracking-wider bg-accent-tint text-accent-hover border border-accent/30 rounded text-[11px]">
                      {count} {count === 1 ? 'article' : 'articles'}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink mb-2 group-hover:text-accent transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {category.description}
                  </p>
                </Link>
              );
            })
            .filter(Boolean)}
        </div>
      </section>

      {/* Latest Articles */}
      <section aria-label="Latest articles" className="mb-16">
        <div className="flex items-center justify-between pb-4 mb-8 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-accent" />
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              Latest Articles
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
                  <span className="font-mono text-ink-faint">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-ink-muted" />
                    <span>{article.readTime}</span>
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-semibold text-ink leading-snug mb-3 group-hover:text-accent transition-colors">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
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
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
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
            <span>Explore All Articles on Blog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Newsletter className="mt-16" />
    </div>
  );
}
