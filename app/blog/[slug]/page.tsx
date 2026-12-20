import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, Clock, Hash } from 'lucide-react';

import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ShareButtons } from '@/components/ShareButtons';
import {
  articles,
  getArticleBySlug,
  getAllAuthors,
  getAuthorFor,
  type ResourceArticle,
} from '@/lib/data';
import { buildPageMetadata, personJsonLd, jsonLd, breadcrumbJsonLd } from '@/lib/seo';
import { SITE_URL, absoluteUrl } from '@/lib/site';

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

  const author = getAuthorFor('gamerspulse-editorial');

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/blog/${article.slug}`,
    image: article.heroImage,
    imageAlt: article.imageAlt,
    type: 'article',
    publishedTime: article.publishedAt
      ? new Date(article.publishedAt).toISOString()
      : undefined,
    modifiedTime: article.updatedAt ? new Date(article.updatedAt).toISOString() : undefined,
  });
}

function renderFormattedParagraph(text: string) {
  if (!text.includes('**')) {
    return text;
  }
  const parts = text.split('**');
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-ink">{part}</strong>
    ) : (
      part
    ),
  );
}

function headingToId(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');
}

export default function BlogPostPage({ params }: PageProps) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const author = getAuthorFor('gamerspulse-editorial');
  const allAuthors = getAllAuthors();
  const authorProfile = allAuthors.find((a) => a.slug === 'gamerspulse-editorial') ?? author;

  const currentIndex = articles.findIndex((a) => a.slug === params.slug);
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle = currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  const headings = article.sections
    .map((section) => section.heading)
    .filter(Boolean);
  const hasToc = headings.length >= 2;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.summary,
    url: absoluteUrl(`/blog/${article.slug}`),
    image: article.heroImage,
    datePublished: article.publishedAt ? new Date(article.publishedAt).toISOString() : undefined,
    dateModified: article.updatedAt ? new Date(article.updatedAt).toISOString() : undefined,
    author: {
      '@type': 'Person',
      name: authorProfile.name,
      url: absoluteUrl(`/authors/${authorProfile.slug}`),
      worksFor: {
        '@type': 'Organization',
        name: 'GamersPulse',
        url: SITE_URL,
      },
    },
    publisher: {
      '@type': 'Organization',
      name: 'GamersPulse',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/icon.svg'),
      },
    },
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: article.title },
  ];

  const breadcrumbJsonLdItems = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: article.title, path: `/blog/${article.slug}` },
  ];

  return (
    <div className="editorial-container py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <Breadcrumbs
          items={[
            { label: 'Blog', href: '/blog' },
            { label: article.title },
          ]}
        />

        {/* Article JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }}
        />
        {authorProfile && authorProfile.slug !== 'gamerspulse-editorial' && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLd(personJsonLd({ name: authorProfile.name, jobTitle: authorProfile.role, url: absoluteUrl(`/authors/${authorProfile.slug}`) })) }}
          />
        )}

        {breadcrumbJsonLd(breadcrumbJsonLdItems) && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd(breadcrumbJsonLdItems)!) }}
          />
        )}

        <header className="mb-8 pb-6 border-b border-surface-border">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 kicker bg-accent-tint text-accent-hover border border-accent/30 mb-4 rounded-sm">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{article.category ?? 'GamersPulse Blog'}</span>
          </div>

          <h1 className="font-serif text-[32px] sm:text-4xl md:text-display-hero font-semibold text-ink tracking-tight leading-[1.15] mb-6">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-sm text-ink-muted">
            <span className="inline-flex items-center gap-2">
              <span className="font-medium text-ink">By {authorProfile.name}</span>
              {authorProfile.slug !== 'gamerspulse-editorial' && (
                <Link
                  href={`/authors/${authorProfile.slug}`}
                  className="underline decoration-accent/40 underline-offset-2 hover:text-accent-hover"
                >
                  Author page
                </Link>
              )}
            </span>
            <span aria-hidden="true" className="text-surface-border">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <time dateTime={article.publishedAt ? new Date(article.publishedAt).toISOString() : undefined}>
                {article.readTime}
              </time>
            </span>
            {article.updatedAt && (
              <>
                <span aria-hidden="true" className="text-surface-border">•</span>
                <span className="inline-flex items-center gap-1 text-ink-faint">
                  Updated <time dateTime={new Date(article.updatedAt).toISOString()}>{article.updatedAt}</time>
                </span>
              </>
            )}
          </div>

          {article.tags?.length && (
            <div className="mt-4 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-surface-border bg-canvas px-2.5 py-0.5 rounded text-[11px] font-medium text-ink-muted uppercase tracking-wider"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <ShareButtons
            title={article.title}
            url={`/blog/${article.slug}`}
          />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <main className="lg:col-span-8">
            {/* Table of contents */}
            {hasToc && (
              <nav className="sticky top-8 mb-10 w-full lg:w-auto order-first lg:order-none pl-6 lg:pl-0 border-l border-surface-border">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-3">
                  In this article
                </h3>
                <ul className="space-y-1 text-sm">
                  {headings.map((heading) => (
                    <li key={heading}>
                      <a
                        href={`#${headingToId(heading)}`}
                        className="block text-ink-muted hover:text-accent hover:pl-1 transition-colors border-l-2 border-transparent pl-2"
                      >
                        {heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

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

            <article
              id="main-content"
              className="prose-editorial space-y-8"
            >
              {article.sections.map((section, sIdx) => (
                <section
                  key={sIdx}
                  id={section.heading ? headingToId(section.heading) : undefined}
                  className="space-y-4"
                >
                  {section.heading ? (
                    <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ink tracking-tight mt-10 mb-4 pt-4 border-t border-surface-border/50 first:border-0 first:pt-0 first:mt-0">
                      {section.heading}
                    </h2>
                  ) : null}

                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="leading-relaxed">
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

            {/* Related articles */}
            {article.relatedSlugs?.length && (
              <section className="mt-16 pt-8 border-t border-surface-border">
                <h2 className="font-serif text-2xl font-semibold text-ink tracking-tight mb-6">
                  Related coverage
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {article.relatedSlugs
                    .map((s) => getArticleBySlug(s))
                    .filter(Boolean)
                    .map((related) => (
                      <article
                        key={related!.slug}
                        className="p-4 bg-white border border-surface-border rounded-lg"
                      >
                        <h3 className="font-serif text-lg font-semibold text-ink mb-2 group-hover:text-accent transition-colors">
                          <Link href={`/blog/${related!.slug}`}>{related!.title}</Link>
                        </h3>
                        <p className="text-sm text-ink-muted line-clamp-2">{related!.summary}</p>
                      </article>
                    ))}
                </div>
              </section>
            )}
          </main>

          <aside className="lg:col-span-4 order-first lg:order-none">
            <div className="sticky top-8">
              <section className="bg-white border border-surface-border rounded-lg p-6 mb-8">
                <h3 className="font-serif text-headline-sm font-semibold text-ink mb-4">
                  About the author
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-4">
                  {authorProfile.bio?.[0] ?? 'GamersPulse Editorial desk.'}
                </p>
                <Link
                  href={`/authors/${authorProfile.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
                >
                  <span>View author profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </section>

              <section className="bg-white border border-surface-border rounded-lg p-6">
                <h3 className="font-serif text-headline-sm font-semibold text-ink mb-4">
                  More from GamersPulse
                </h3>
                <ul className="space-y-3 text-sm text-ink-muted">
                  {articles
                    .filter((a) => a.slug !== article.slug)
                    .slice(0, 5)
                    .map((a) => (
                      <li key={a.slug}>
                        <Link
                          href={`/blog/${a.slug}`}
                          className="text-ink hover:text-accent transition-colors line-clamp-1"
                        >
                          {a.title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </section>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
