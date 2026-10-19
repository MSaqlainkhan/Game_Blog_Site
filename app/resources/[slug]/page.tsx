import { redirect } from 'next/navigation';
import { articles } from '@/data/articles';

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default function ResourceArticleRedirect({ params }: { params: { slug: string } }) {
  redirect(`/blog/${params.slug}`);
}
