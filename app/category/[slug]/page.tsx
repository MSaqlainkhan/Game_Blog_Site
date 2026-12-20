import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';

import { Breadcrumbs } from '@/components/Breadcrumbs';
import {
  articleCategories,
  getArticlesByCategory,
  getCategoryBySlug,
} from '@/data/article-categories';
import { buildPageMetadata } from '@/lib/seo';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return articleCategories.map((category) => ({ slug: category.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    return buildPageMetadata({
      title: 'Category Not Found',
      description: 'The requested category could not be found.',
      path: `/category/${params.slug}`,
      index: false,
    });
  }

  return buildPageMetadata({
    title: `${category.name} — GamersPulse`,
    description: category.description,
    path: `/category/${category.slug}`,
  });
}

export default function CategoryPage({ params }: PageProps) {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    return null;
  }

  const categoryArticles = getArticlesByCategory(category.slug);

  return (
    <div className="editorial-container py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <Breadcrumbs items={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: category.name },
        ]} />

        <header className="mb-10 border-b border-surface-border pb-6">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 kicker bg-accent-tint text-accent-hover border border-accent/30 mb-3 rounded-sm">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Category</span>
          </div>
          <h1 className="font-serif text-[32px] md:text-display-hero font-semibold text-ink tracking-tight leading-[1.1] mb-3">
            {category.name}
          </h1>
          <p className="text-body-default text-ink-muted max-w-2xl">{category.description}</p>
        </header>

        {categoryArticles.length > 0 ? (
          <>
            <p className="mb-8 text-sm text-ink-muted">
              {categoryArticles.length} article{categoryArticles.length !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryArticles.map((article) => (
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
            <Link
              href="/blog"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
            >
              <span>View all articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </>
        ) : (
          <div className="py-10 border border-surface-border bg-canvas rounded-lg text-center text-ink-muted">
            <p>No articles in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
