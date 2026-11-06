import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArchiveCard } from '@/components/archive/ArchiveCard';
import { books, films, type ArchiveItem } from '@/data/archive';
import './archive.css';

export const metadata: Metadata = { title: '콘텐츠 아카이브 | 보통의 인문학' };

function ArchiveSection({ kind, items }: { kind: 'book' | 'film'; items: ArchiveItem[] }) {
  const isBook = kind === 'book';
  return <section className={`archive-section archive-section-${kind}`} aria-labelledby={`archive-${kind}-heading`}>
    <div className="archive-section-intro">
      <h2 id={`archive-${kind}-heading`}>추천 콘텐츠</h2>
      <span className="archive-rule" aria-hidden="true" />
      <div className="archive-category" aria-label={`현재 콘텐츠: ${isBook ? '도서' : '영화'}`}>
        <span className={isBook ? 'archive-selected' : ''}>도서</span>
        <span className={!isBook ? 'archive-selected' : ''}>영화</span>
      </div>
      {isBook ? <>
        <h3>고전부터 현대까지, 책으로 만나는 다양한 생각</h3>
        <p>한 권의 책에는 시대와 사람을 이해하는 수많은 이야기가 담겨 있습니다.<br />보통의 인문학은 책을 통해 삶과 사회를 새로운 시선으로 바라보고,<br />읽는 것을 넘어 질문하고 사유하는 경험을 제안합니다.</p>
      </> : <>
        <h3>스크린 너머의 세상을 읽는 또 다른 시선</h3>
        <p>영화는 우리가 살아가는 세상과 사람들의 이야기를 담아내는 예술입니다.<br />작품 속 인물과 사건을 따라가며 익숙한 일상을 새롭게 바라보고,<br />다양한 삶의 모습과 질문을 함께 나눕니다.</p>
      </>}
    </div>
    <div className="archive-cards">{items.map(item => <ArchiveCard key={item.title} item={item} />)}</div>
  </section>;
}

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
      <ArchiveSection kind="book" items={books} />
      <ArchiveSection kind="film" items={films} />
    </div>
  </main>;
}
