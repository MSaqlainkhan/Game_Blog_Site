import type { ResourceArticle } from './articles';
import { articles } from './articles';

export interface ArticleCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export const articleCategories: ArticleCategory[] = [
  {
    id: 'pc-gaming',
    name: 'PC Gaming',
    slug: 'pc-gaming',
    description:
      'News, guides, and technical analysis for PC games, from hardware requirements to in-game optimization.',
  },
  {
    id: 'gaming-hardware',
    name: 'Gaming Hardware',
    slug: 'gaming-hardware',
    description:
      'Monitors, GPUs, handhelds, peripherals, and buying advice to help you choose the right gear.',
  },
  {
    id: 'gaming-technology',
    name: 'Gaming Technology',
    slug: 'gaming-technology',
    description:
      'Game engines, graphics technology, cloud gaming, AI, and the systems behind modern games.',
  },
  {
    id: 'game-development',
    name: 'Game Development',
    slug: 'game-development',
    description:
      'How games are made: design, QA testing, modding, engines, and the development process.',
  },
  {
    id: 'gaming-guides',
    name: 'Gaming Guides',
    slug: 'gaming-guides',
    description:
      'Practical walkthroughs, troubleshooting, and step-by-step guides for players.',
  },
  {
    id: 'gaming-performance',
    name: 'Gaming Performance',
    slug: 'gaming-performance',
    description:
      'FPS optimization, frame times, bottlenecks, and real-world performance testing.',
  },
];

export function getCategoryBySlug(slug: string): ArticleCategory | undefined {
  return articleCategories.find((c) => c.slug === slug);
}

export function getArticlesByCategory(slug: string): ResourceArticle[] {
  const category = getCategoryBySlug(slug);
  if (!category) return [];
  return articles.filter((a) => a.category === category.name);
}

export function getCategoriesWithArticleCounts(): ArticleCategory[] {
  return articleCategories.map((category) => ({
    ...category,
  }));
}
