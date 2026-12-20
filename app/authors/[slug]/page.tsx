import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';

import { Breadcrumbs } from '@/components/Breadcrumbs';
import { articles, getAllAuthors, getAuthorBySlug } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllAuthors().map((author) => ({ slug: author.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const author = getAuthorBySlug(params.slug);

  if (!author) {
    return buildPageMetadata({
      title: 'Author Not Found',
      description: 'The requested author could not be found.',
      path: `/authors/${params.slug}`,
      index: false,
    });
  }

  return buildPageMetadata({
    title: `${author.name} — GamersPulse`,
    description: `Articles by ${author.name}, ${author.role}. Covering ${author.coverage.join(', ').toLowerCase()}.`,
    path: `/authors/${author.slug}`,
  });
}

export default function AuthorPage({ params }: PageProps) {
  const author = getAuthorBySlug(params.slug);

  if (!author) {
    return null;
  }

  const authorArticles = articles.filter((a) => a.authorId === author.slug);

  return (
    <div className="editorial-container py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <Breadcrumbs items={[
          { label: 'Home', href: '/' },
          { label: 'Authors', href: '/about' },
          { label: author.name },
        ]} />

        <header className="mb-10 border-b border-surface-border pb-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 rounded bg-surface-low border border-surface-border flex items-center justify-center mb-4">
                <BookOpen className="w-10 h-10 text-accent" />
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 kicker bg-accent-tint text-accent-hover border border-accent/30 mb-3 rounded-sm">
                <span>Author</span>
              </div>
              <h1 className="font-serif text-[32px] md:text-display-hero font-semibold text-ink tracking-tight leading-[1.1] mb-3">
                {author.name}
              </h1>
              <p className="text-body-default text-ink-muted">{author.role}</p>
            </div>
          </div>

          <div className="mt-6 text-sm text-ink-muted leading-relaxed">
            {author.bio.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {author.coverage.map((area) => (
              <span
                key={area}
                className="border border-surface-border bg-canvas px-2.5 py-0.5 rounded text-[11px] font-medium text-ink-muted uppercase tracking-wider"
              >
                {area}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-sm text-ink-muted">
            {author.links.about && (
              <Link
                href={author.links.about}
                className="text-ink hover:text-accent transition-colors"
              >
                About GamersPulse
              </Link>
            )}
            {author.links.editorialPolicy && (
              <>
                <span aria-hidden="true" className="text-surface-border">•</span>
                <Link
                  href={author.links.editorialPolicy}
                  className="text-ink hover:text-accent transition-colors"
                >
                  Editorial Policy
                </Link>
              </>
            )}
            {author.links.contact && (
              <>
                <span aria-hidden="true" className="text-surface-border">•</span>
                <Link
                  href={author.links.contact}
                  className="text-ink hover:text-accent transition-colors"
                >
                  Contact
                </Link>
              </>
            )}
          </div>
        </header>

        {authorArticles.length > 0 ? (
          <section>
            <h2 className="font-serif text-2xl font-semibold text-ink tracking-tight mb-6">
              Articles by {author.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {authorArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col justify-between p-6 bg-white rounded-lg border border-surface-border hover:border-accent/40 hover:shadow-subtle transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-ink-muted mb-3">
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
                      <span>Read article</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <div className="py-10 text-center text-ink-muted">
            <p>No articles published by {author.name} yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
