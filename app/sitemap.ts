import type { MetadataRoute } from 'next';
import { projects, slugOf } from '@/lib/data';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE}/` }, ...projects.map(p => ({ url: `${SITE}/work/${slugOf(p)}/` }))];
}
