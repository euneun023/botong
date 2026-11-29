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

  // lastmod is intentionally omitted: `new Date()` stamped every request with
  // the current time, which is not a real content-modification date. Add it
  // back only from a real per-page modification source.
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
  }));
}
