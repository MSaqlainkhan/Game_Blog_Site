import { CategoryInfo, GameGenre } from '@/types';

export const categories: CategoryInfo[] = [
  {
    id: 'action',
    name: 'Action',
    slug: 'action',
    description: 'Fast-paced games focused on reflexes and combat.',
    icon: 'Gamepad2',
    count: 0,
  },
  {
    id: 'adventure',
    name: 'Adventure',
    slug: 'adventure',
    description: 'Exploration-driven stories and quests.',
    icon: 'Compass',
    count: 0,
  },
  {
    id: 'rpg',
    name: 'RPG',
    slug: 'rpg',
    description: 'Role-playing games with character progression.',
    icon: 'Swords',
    count: 0,
  },
  {
    id: 'racing',
    name: 'Racing',
    slug: 'racing',
    description: 'High-speed competition on tracks and roads.',
    icon: 'Car',
    count: 0,
  },
  {
    id: 'sports',
    name: 'Sports',
    slug: 'sports',
    description: 'Athletic competition simulations.',
    icon: 'Trophy',
    count: 0,
  },
  {
    id: 'strategy',
    name: 'Strategy',
    slug: 'strategy',
    description: 'Tactical planning and resource management.',
    icon: 'Chess',
    count: 0,
  },
  {
    id: 'puzzle',
    name: 'Puzzle',
    slug: 'puzzle',
    description: 'Brain-teasing challenges and logic games.',
    icon: 'PuzzleIcon',
    count: 0,
  },
  {
    id: 'horror',
    name: 'Horror',
    slug: 'horror',
    description: 'Atmosphere-driven suspense and survival horror.',
    icon: 'Ghost',
    count: 0,
  },
  {
    id: 'indie',
    name: 'Indie',
    slug: 'indie',
    description: 'Creative titles from independent developers.',
    icon: 'Sprout',
    count: 0,
  },
  {
    id: 'multiplayer',
    name: 'Multiplayer',
    slug: 'multiplayer',
    description: 'Shared experiences with friends and communities.',
    icon: 'Users',
    count: 0,
  },
];

export function getCategoriesWithCounts(): CategoryInfo[] {
  return categories;
}
