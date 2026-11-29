import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SITE_NAME, SITE_URL, baseOpenGraph } from '@/lib/seo';
import './globals.css';

const cafe = localFont({src:[{path:'./fonts/Cafe24PROSlim-Light.woff2',weight:'300'},{path:'./fonts/Cafe24PROSlim-Regular.woff2',weight:'400'},{path:'./fonts/Cafe24PROSlim-Bold.woff2',weight:'700'}],variable:'--font-cafe',display:'swap'});
const jandari = localFont({src:'./fonts/HSJandari.woff2',variable:'--font-jandari',display:'swap'});
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: '보통 사람들을 위한 보통의 인문학',
  // No og:url here: each public page sets its own canonical + og:url via
  // pageMetadata(), so pages without one (e.g. 404) don't claim the home URL.
  openGraph: {
    ...baseOpenGraph,
    title: SITE_NAME,
    description: '보통 사람들을 위한 보통의 인문학',
  },
  verification: {
    google: '03Mw7pgR9lBMvZjb9ph-4g1Jqr3hzCwBWfzfTdelgMI',
    other: {
      'naver-site-verification': 'ba0aa5df55b66f8a90129908830bb075163aecf3',
    },
  },
};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="ko" className={`${cafe.variable} ${jandari.variable}`}><body><SiteHeader/>{children}<SiteFooter/></body></html>}
