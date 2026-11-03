import type { Metadata } from 'next';
import Link from 'next/link';
import { ApplicationNav } from '@/components/layout/ApplicationNav';
import { ProgramApplicationForm } from '@/components/forms/ProgramApplicationForm';
import './program.css';

export const metadata: Metadata = { title: '강좌 신청 | 보통의 인문학' };

export default function ProgramApplicationPage() {
  return <main className="program-application-page">
    <ApplicationNav current="/apply/program" />
    <section className="program-application-hero"><div className="program-application-hero-inner">
      <h1>세미나 · 강좌 신청</h1>
      <p>세미나부터 강좌까지,<br />자신의 속도에 맞춰 인문학을 만나고 탐구할 수 있습니다.</p>
      <Link href="/programs" className="program-browse">세미나 · 강좌 둘러보기</Link>
    </div></section>
    <section className="program-application-content" aria-label="강좌 신청서"><ProgramApplicationForm /></section>
  </main>;
}
