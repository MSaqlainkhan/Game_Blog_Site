export const games: any[] = [];
export const reviews: any[] = [];
export const news: any[] = [];
export const guides: any[] = [];

export function getAllGames() { return []; }
export function getLatestGames(limit = 4) { return []; }
export function getGameBySlug(slug: string) { return undefined; }
export function getGamesByGenre(genre: any) { return []; }
export function getRelatedGames(slugs: string[]) { return []; }

export function getAllReviews() { return []; }
export function getLatestReviews(limit = 3) { return []; }
export function getReviewBySlug(slug: string) { return undefined; }
export function getReviewForGame(gameSlug: string) { return undefined; }

export function getAllNews() { return []; }
export function getLatestNews(limit = 6) { return []; }
export function getNewsBySlug(slug: string) { return undefined; }
export function getNewsByCategory(category: any, limit = 12) { return []; }

export function getAllGuides() { return []; }
export function getLatestGuides(limit = 4) { return []; }
export function getGuideBySlug(slug: string) { return undefined; }
export function getGuidesByGame(gameSlug: string) { return []; }
export function getRelatedGuides(slugs: string[]) { return []; }

export function getAuthorFor(authorId: string) {
  return {
    slug: authorId,
    name: 'GamersPulse Editorial',
    role: 'Editorial Team',
    bio: ['Independent gaming coverage.'],
    coverage: ['Gaming'],
    links: { about: '/about', editorialPolicy: '/editorial-policy', contact: '/contact' },
  };
}

export function getGenresWithCounts() { return []; }
export function getNewsCategoriesWithCounts() { return []; }

export { articles, getAllArticles, getArticleBySlug } from '@/data/articles';
export type { ResourceArticle, ArticleSection } from '@/data/articles';
