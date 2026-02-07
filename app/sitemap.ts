import { MetadataRoute } from 'next';
import { packages } from '@/data/packages';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://bromoboom.com'; // Replace with actual domain whenever live

  // Static pages
  const routes = ['', '/about', '/packages', '/contact'].flatMap((route) => {
    return ['en', 'id'].map((locale) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.8,
    }));
  });

  // Dynamic package pages
  const packageRoutes = packages.flatMap((pkg) => {
    return ['en', 'id'].map((locale) => ({
      url: `${baseUrl}/${locale}/packages/${pkg.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }));
  });

  return [...routes, ...packageRoutes];
}
