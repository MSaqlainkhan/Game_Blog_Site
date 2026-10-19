export type PlatformSlug = 'pc' | 'playstation' | 'xbox' | 'nintendo' | 'mobile';

export interface PlatformIndexData {
  platform: PlatformSlug;
  path: string;
  title: string;
  description: string;
  headingId: string;
}

export function getGenreLabelForPlatform(platform: PlatformSlug): string[] {
  return [];
}

export function getPlatformPages(): PlatformIndexData[] {
  return [];
}
