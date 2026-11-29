import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import { ArchiveSelector } from '@/components/archive/ArchiveSelector';
import './archive.css';

export const metadata: Metadata = pageMetadata({
  path: '/archive',
  title: '콘텐츠 아카이브 | 보통의 인문학',
  description: '인문학을 처음 접하는 사람에게는 쉽고 친근한 콘텐츠를 제공합니다. 온라인 콘텐츠로 일상에서 인문학을 자주 만날 수 있습니다.',
});

export default function ArchivePage() {
  return <main className="archive-page">
    <section className="archive-hero"><div className="archive-hero-inner">
      <h1><Image src="/images/theme/콘텐츠 아카이브.png" alt="콘텐츠 아카이브" width={2001} height={262} priority /></h1>
      <p>인문학을 처음 접하는 사람에게는 쉽고 친근한 콘텐츠를 제공합니다.<br className="archive-desktop-break" />
        온라인 콘텐츠로 일상에서 인문학을 자주 만날 수 있습니다. 보통의<br className="archive-desktop-break" />
        인문학은 인문학을 아는 것에서 그치지 않고, 생각하고 질문하는 경험<br className="archive-desktop-break" />
        이 지속될 수 있도록 합니다.</p>
      <Link className="archive-contact" href="/contact">문의 하기</Link>
    </div></section>
    <div className="archive-content">
      <ArchiveSelector />
    </div>
  </main>;
}
