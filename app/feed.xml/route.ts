import { getAllArticles } from '@/lib/data';
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';

function xmlEscape(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function rfc2822(date: string | undefined): string {
  if (!date) return new Date().toUTCString();
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? new Date().toUTCString() : parsed.toUTCString();
}

export function GET() {
  const articles = getAllArticles();
  const items = articles
    .map(
      (article) => `
  <item>
    <title>${xmlEscape(article.title)}</title>
    <description>${xmlEscape(article.summary)}</description>
    <link>${absoluteUrl(`/blog/${article.slug}`)}</link>
    <guid isPermaLink="true">${absoluteUrl(`/blog/${article.slug}`)}</guid>
    <pubDate>${rfc2822(article.publishedAt)}</pubDate>
  </item>
`,
    )
    .join('');

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(SITE_NAME)}</title>
    <description>${xmlEscape(SITE_DESCRIPTION)}</description>
    <link>${SITE_URL}</link>
    <atom:link href="${absoluteUrl('/feed.xml')}" rel="self" type="application/rss+xml" />
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <language>en-US</language>
    ${items}
  </channel>
</rss>
`;

  return new Response(rss, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
