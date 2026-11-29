import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/',
  title: '보통의 인문학',
  description: '보통 사람들을 위한 보통의 인문학. 〈보통의 인문학〉은 일상에 인문학을 더해, 누구나 새로운 관점으로 세상을 바라볼 수 있도록 다양한 교육 프로그램을 기획하고 운영하는 인문학 교육 단체입니다.',
});

export default function Home(){return <main>
<section className="hero"><p>보통 사람들을 위한 보통의 인문학</p><h1><Image src="/images/theme/로고1.png" alt="보통의 인문학" width={1736} height={262} priority/></h1><Link className="pill" href="/about">더 알아보기</Link></section>
<section className="intro"><div className="intro-inner"><div className="intro-title"><h2>보통 사람들을 위한<br/>보통의 인문학</h2><span className="rule"/><Link className="pill" href="/about">더 알아보기</Link></div><div className="intro-copy"><p className="lead">〈보통의 인문학〉은 일상에 인문학을 더해,<br/>누구나 새로운 관점으로 세상을 바라볼 수 있도록 합니다.</p><p>보통의 인문학은 누구나 인문학을 쉽고 친근하게 접하고,<br/>배움을 통해 자신의 삶과 세상을 깊이 이해할 수 있도록<br/>다양한 교육 프로그램을 기획하고 운영하는 인문학 교육 단체입니다.</p><p>일상에서 인문학을 만날 수 있는 콘텐츠부터 생각을 나누는 세미나,<br/>특정 주제를 깊이 탐구하는 강좌까지 다양한 배움의 기회를 제공합니다.<br/>또한 인문학 관련 행사를 위한 공간을 마련해<br/>함께 배우고 사유할 수 있는 환경을 만들어 갑니다.</p><p>인문학을 특별한 지식이 아닌 일상의 배움으로,<br/>아는 것에서 그치지 않고 삶을 바라보는 새로운 관점으로 연결합니다.</p></div></div></section>
<section className="reviews"><h2>보통의 인문학을<br/>추천합니다</h2><div id="shapo-widget-b74eb5bcb9760ecd3b85" className="review"/><Script id="shapo-embed-js" src="https://cdn.shapo.io/js/embed.js" strategy="afterInteractive"/></section>
</main>}
