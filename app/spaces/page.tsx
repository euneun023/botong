import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import { SpaceGallery } from '@/components/spaces/SpaceGallery';
import { lobbyPhotos, classPhotos, studyPhotos, type SpacePhoto } from '@/data/spaces';
import './spaces.css';

export const metadata: Metadata = pageMetadata({
  path: '/spaces',
  title: '공간 소개 | 보통의 인문학',
  description: '인문학을 배우고 나누고 경험할 수 있도록, 콘텐츠와 프로그램 그리고 인문학 특화 공간을 연결합니다. 보통의 인문학 로비(휴게 공간), 세미나룸, 스터디룸과 이용 가능 시설을 소개합니다.',
});

function SpaceSection({ id, title, facilities, photos, columns }: { id: string; title: string; facilities: string; photos: SpacePhoto[]; columns: 3 | 4 }) {
  return <section className={`spaces-section spaces-section-${id}`} aria-labelledby={`spaces-${id}-heading`}>
    <h2 id={`spaces-${id}-heading`}>{title}</h2>
    <span className="spaces-rule" aria-hidden="true" />
    <div className="spaces-facilities"><strong>이용 가능 시설</strong><p>{facilities}</p></div>
    <SpaceGallery photos={photos} columns={columns} />
    <Link className="spaces-book-button" href="/apply/space">예약 하기</Link>
  </section>;
}

export default function SpacesPage() {
  return <main className="spaces-page">
    <section className="spaces-hero"><div className="spaces-hero-inner">
      <h1><Image src="/images/theme/공간 소개.png" alt="공간 소개" width={1176} height={255} priority /></h1>
      <p>인문학을 배우고 나누고 경험할 수 있도록,<br />콘텐츠와 프로그램 그리고 인문학 특화 공간을 연결합니다.</p>
      <div className="spaces-notes">
        <p>※ 장기 대관 등으로 예약이 조기 마감될 수 있으니, 이용을 원하시는 경우 서둘러 예약해 주세요.</p>
        <p>※ 본 공간은 인문학 활동을 위한 공간입니다. 다른 목적의 대관은 어려운 점 양해 부탁드립니다.</p>
      </div>
      <Link className="spaces-hero-button" href="/apply/space">예약 하기</Link>
    </div></section>
    <div className="spaces-content">
      <SpaceSection id="lobby" title="로비(휴게 공간)" facilities="음료 자판기, 정수기, 냉장고, 전자레인지, 테이블, 의자" photos={lobbyPhotos} columns={3} />
      <SpaceSection id="class" title="세미나룸" facilities="무선 인터넷, 칠판, TV, HDMI, 컴퓨터, 책상, 의자" photos={classPhotos} columns={4} />
      <SpaceSection id="study" title="스터디룸" facilities="무선 인터넷, 화이트 보드, 책상, 의자" photos={studyPhotos} columns={3} />
    </div>
  </main>;
}
