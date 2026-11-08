'use client';

import { useState } from 'react';
import { books, films } from '@/data/archive';
import { ArchiveCard } from './ArchiveCard';

type Category = 'book' | 'film';

export function ArchiveSelector() {
  const [category, setCategory] = useState<Category>('book');
  const isBook = category === 'book';
  const items = isBook ? books : films;

  return <section className={`archive-section archive-section-${category}`} aria-labelledby="archive-content-heading">
    <div className="archive-section-intro">
      <h2 id="archive-content-heading">추천 콘텐츠</h2>
      <span className="archive-rule" aria-hidden="true" />
      <div className="archive-category" role="group" aria-label="콘텐츠 종류">
        <button type="button" className={isBook ? 'archive-selected' : ''} aria-pressed={isBook} onClick={() => setCategory('book')}>도서</button>
        <button type="button" className={!isBook ? 'archive-selected' : ''} aria-pressed={!isBook} onClick={() => setCategory('film')}>영화</button>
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
