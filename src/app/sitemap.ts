import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/departments/', '/experience/', '/stores/', '/about/', '/contact/', '/privacy/'];
  return routes.map((route) => ({
    url: `https://example.invalid${route}`,
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));
}
