import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import { ApplicationNav } from '@/components/layout/ApplicationNav';
import { ProgramApplicationForm } from '@/components/forms/ProgramApplicationForm';
import './program.css';

export const metadata: Metadata = pageMetadata({
  path: '/apply/program',
  title: '강좌 신청 | 보통의 인문학',
  description: '세미나부터 강좌까지, 자신의 속도에 맞춰 인문학을 만나고 탐구할 수 있습니다. 보통의 인문학 세미나·강좌 신청 안내 페이지입니다.',
});

export default function ProgramApplicationPage() {
  return <main className="program-application-page">
    <ApplicationNav current="/apply/program" />
    <section className="program-application-hero"><div className="program-application-hero-inner">
      <h1><Image src="/images/theme/세미나・강좌 신청.png" alt="세미나·강좌 신청" width={2115} height={262} priority /></h1>
      <p>세미나부터 강좌까지,<br />자신의 속도에 맞춰 인문학을 만나고 탐구할 수 있습니다.</p>
      <Link href="/programs" className="program-browse">세미나 · 강좌 둘러보기</Link>
    </div></section>
    <section className="program-application-content" aria-label="강좌 신청서"><ProgramApplicationForm /></section>
  </main>;
}
