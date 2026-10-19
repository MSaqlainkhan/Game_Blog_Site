import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, Clock } from 'lucide-react';

import { Breadcrumbs } from '@/components/Breadcrumbs';
import { articles, getArticleBySlug } from '@/data/articles';
import { buildPageMetadata } from '@/lib/seo';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    return buildPageMetadata({
      title: 'Article Not Found',
      description: 'The requested blog article could not be found.',
      path: `/blog/${params.slug}`,
      index: false,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/blog/${article.slug}`,
    image: article.heroImage,
    imageAlt: article.imageAlt,
  });
}

function renderFormattedParagraph(text: string) {
  if (!text.includes('**')) {
    return text;
  }
  const parts = text.split('**');
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function BlogPostPage({ params }: PageProps) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const currentIndex = articles.findIndex((a) => a.slug === params.slug);
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle = currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  return (
    <div className="editorial-container py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <Breadcrumbs
          items={[
            { label: 'Blog', href: '/blog' },
            { label: article.title },
          ]}
        />

        <header className="mb-8 pb-6 border-b border-surface-border">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 kicker bg-accent-tint text-accent-hover border border-accent/30 mb-4 rounded-sm">
            <BookOpen className="w-3.5 h-3.5" />
            <span>GamersPulse Blog</span>
          </div>

          <h1 className="font-serif text-[32px] sm:text-4xl md:text-display-hero font-semibold text-ink tracking-tight leading-[1.15] mb-6">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-ink-muted">
            <span className="font-medium text-ink">By GamersPulse Editorial</span>
            <span aria-hidden="true" className="text-surface-border">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </span>
          </div>
        </header>

        {/* Real Non-AI Hero Photography */}
        <figure className="mb-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-surface-low border border-surface-border">
            <Image
              src={article.heroImage}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs text-ink-faint text-center">
            {article.imageAlt}
          </figcaption>
        </figure>

        <article className="space-y-8">
          {article.sections.map((section, sIdx) => (
            <section key={sIdx} className="space-y-4">
              {section.heading ? (
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ink tracking-tight mt-10 mb-4 pt-4 border-t border-surface-border/50 first:border-0 first:pt-0">
                  {section.heading}
                </h2>
              ) : null}

              {section.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base sm:text-lg text-ink-muted leading-relaxed"
                >
                  {renderFormattedParagraph(p)}
                </p>
              ))}
            </section>
          ))}
        </article>

        <nav
          aria-label="Blog post navigation"
          className="mt-16 pt-8 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {prevArticle ? (
            <Link
              href={`/blog/${prevArticle.slug}`}
              className="group flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors w-full sm:w-auto"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <div className="text-left">
                <span className="block text-xs text-ink-muted">Previous Post</span>
                <span className="line-clamp-1 max-w-xs">{prevArticle.title}</span>
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          <Link
            href="/blog"
            className="inline-flex items-center justify-center px-4 py-2 border border-surface-border text-sm font-semibold text-ink hover:bg-canvas transition-colors"
          >
            All Blog Posts
          </Link>

          {nextArticle ? (
            <Link
              href={`/blog/${nextArticle.slug}`}
              className="group flex items-center justify-end gap-2 text-sm font-medium text-ink hover:text-accent transition-colors w-full sm:w-auto text-right"
            >
              <div className="text-right">
                <span className="block text-xs text-ink-muted">Next Post</span>
                <span className="line-clamp-1 max-w-xs">{nextArticle.title}</span>
              </div>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
        </nav>
      </div>
    </div>
  );
}
