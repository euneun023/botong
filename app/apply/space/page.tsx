import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ApplicationNav } from '@/components/layout/ApplicationNav';
import { SpaceApplicationForm } from '@/components/forms/SpaceApplicationForm';
import './space-application.css';

export const metadata: Metadata = { title: '대관 신청 | 보통의 인문학' };

export default function SpaceApplicationPage() {
  return <main className="space-application-page">
    <ApplicationNav current="/apply/space" />
    <section className="space-application-hero"><div className="space-application-hero-inner">
      <h1><Image src="/images/theme/대관 신청.png" alt="대관 신청" width={1179} height={262} priority /></h1>
      <p>인문학 관련 행사 전용</p>
      <Link href="/spaces" className="space-browse">공간 둘러보기</Link>
    </div></section>
    <section className="space-application-content" aria-label="대관 신청서"><SpaceApplicationForm /></section>
  </main>;
}
