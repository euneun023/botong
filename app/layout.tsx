import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import './globals.css';

const cafe = localFont({src:[{path:'./fonts/Cafe24PROSlim-Light.woff2',weight:'300'},{path:'./fonts/Cafe24PROSlim-Regular.woff2',weight:'400'},{path:'./fonts/Cafe24PROSlim-Bold.woff2',weight:'700'}],variable:'--font-cafe',display:'swap'});
const jandari = localFont({src:'./fonts/HSJandari.woff2',variable:'--font-jandari',display:'swap'});
export const metadata: Metadata = {title:'보통의 인문학',description:'보통 사람들을 위한 보통의 인문학'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="ko" className={`${cafe.variable} ${jandari.variable}`}><body><SiteHeader/>{children}<SiteFooter/></body></html>}
