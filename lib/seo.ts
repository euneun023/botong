import type { Metadata } from 'next';

export const SITE_URL = 'https://botong-inmunhak.com';
export const SITE_NAME = '보통의 인문학';

/** Open Graph fields shared by every page. Next.js merges metadata shallowly,
 *  so a page-level `openGraph` replaces the layout's one entirely; pages build
 *  theirs through pageMetadata() to keep these defaults. */
export const baseOpenGraph = {
  siteName: SITE_NAME,
  images: ['/images/theme/로고1.png'],
  locale: 'ko_KR',
  type: 'website',
} satisfies NonNullable<Metadata['openGraph']>;

/** Title, description, self-referencing canonical and matching og:url /
 *  og:title / og:description for one public page. `path` is relative to
 *  metadataBase (SITE_URL), so the canonical always points at the production
 *  domain even when the page is served from another host. */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, url: path, title, description },
    twitter: { card: 'summary_large_image', title, description, images: baseOpenGraph.images },
  };
}
