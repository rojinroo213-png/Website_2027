import type { MetadataRoute } from 'next';
import { ALL_PATHS, SITE } from '@/lib/seo';

export const dynamic = 'force-static';

const PRIORITY: Record<string, number> = { '/': 1, '/portfolio': 0.9, '/about': 0.8, '/contact': 0.8, '/beyond-design': 0.6, '/privacy': 0.2 };

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ALL_PATHS.map((path) => ({
    url: SITE + (path === '/' ? '' : path),
    lastModified: now,
    changeFrequency: path === '/privacy' ? 'yearly' : 'monthly',
    priority: PRIORITY[path] ?? 0.7,
  }));
}
