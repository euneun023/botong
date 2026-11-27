import type { MetadataRoute } from 'next';

const BASE_URL = 'https://botong-inmunhak.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/programs',
    '/archive',
    '/spaces',
    '/apply/program',
    '/apply/space',
    '/contact',
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));
}
