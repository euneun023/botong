import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import { ApplicationNav } from '@/components/layout/ApplicationNav';
import { SpaceApplicationForm } from '@/components/forms/SpaceApplicationForm';
import './space-application.css';

export const metadata: Metadata = pageMetadata({
  path: '/apply/space',
  title: '대관 신청 | 보통의 인문학',
  description: '보통의 인문학 대관 신청 안내 페이지입니다. 본 공간은 인문학 관련 행사 전용으로, 인문학 활동을 위한 공간입니다.',
});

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
