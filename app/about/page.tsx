import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import './about.css';

const styles = { about: 'about-page', hero: 'about-hero', heroInner: 'about-hero-inner', outlineButton: 'about-outline-button', darkButton: 'about-dark-button', section: 'about-section', gray: 'about-gray', column: 'about-column', rule: 'about-rule', lead: 'about-lead', body: 'about-body' };

export const metadata: Metadata = pageMetadata({
  path: '/about',
  title: '사업 소개 | 보통의 인문학',
  description: '보통 사람들을 위한, 보통의 인문학을 소개합니다. 일상에서 인문학을 만날 수 있는 콘텐츠부터 생각을 나누는 세미나, 특정 주제를 깊이 탐구하는 강좌까지 다양한 배움의 기회를 제공합니다.',
});

function AboutSection({ tone, title, lead, paragraphs = [], cta, href, children }: { tone?: boolean; title: React.ReactNode; lead: React.ReactNode; paragraphs?: React.ReactNode[]; cta: string; href: string; children?: React.ReactNode }) {
  return <section className={`${styles.section} ${tone ? styles.gray : ''}`}><div className={styles.column}>
    <h2>{title}</h2><span className={styles.rule} aria-hidden="true" />
    <p className={styles.lead}>{lead}</p>
    {paragraphs.map((paragraph, index) => <p className={styles.body} key={index}>{paragraph}</p>)}
    {children}
    <Link className={styles.darkButton} href={href}>{cta}</Link>
  </div></section>;
}

const activities: [string, number][] = [
  ['인간과 삶(관계 · 심리) - MZ로 살아남기', 148],
  ['인간과 삶(관계 · 심리) - Better than I 1기', 169],
  ['인간과 문명(역사 · 문화 · 예술) - 어쩌다 어른', 164],
  ['인간과 미래(기술 · 경제) - SSUG 2기 여름캠프', 186],
  ['인간과 미래(기술 · 경제) - SSUG 3기 여름캠프', 147],
  ['인간과 사유(철학 · 종교) - 창조와 진화', 163],
];

export default function AboutPage() {
  return <main className={styles.about}>
    <section className={styles.hero}><div className={styles.heroInner}>
      <h1><Image src="/images/theme/사업 소개.png" alt="사업 소개" width={1179} height={251} priority /></h1>
      <p>보통 사람들을 위한, 보통의 인문학을 소개합니다</p>
      <Link className={styles.outlineButton} href="/apply/program">신청 하기</Link>
    </div></section>
    <AboutSection title={<>보통 사람들을 위한<br />보통의 인문학</>} lead={<>〈보통의 인문학〉은 일상에 인문학을 더해,<br />누구나 새로운 관점으로 세상을 바라볼 수 있도록 합니다.</>} paragraphs={[
      <>보통의 인문학은 누구나 인문학을 쉽고 친근하게 접하고,<br />배움을 통해 자신의 삶과 세상을 깊이 이해할 수 있도록<br />다양한 교육 프로그램을 기획하고 운영하는 인문학 교육 기관입니다.</>,
      <>일상에서 인문학을 만날 수 있는 콘텐츠부터 생각을 나누는 세미나,<br />특정 주제를 깊이 탐구하는 강좌까지 다양한 배움의 기회를 제공합니다.<br />또한 인문학 관련 행사를 위한 공간을 마련해<br />함께 배우고 사유할 수 있는 환경을 만들어 갑니다.</>,
      <>인문학을 특별한 지식이 아닌 일상의 배움으로,<br />아는 것에서 그치지 않고 삶을 바라보는 새로운 관점으로 연결합니다.</>
    ]} cta="세미나 · 강좌 둘러보기" href="/programs" />
    <AboutSection tone title={<>일상에서 시작하는<br />새로운 생각</>} lead={<>콘텐츠부터 세미나와 강좌까지,<br />누구나 자신의 속도에 맞춰 인문학을 만나고 탐구할 수 있습니다.</>} paragraphs={[
      <>인문학을 처음 접하는 사람에게는 쉽고 친근한 콘텐츠와 대화형 세미나를,<br />한 가지 주제를 깊이 탐구하고 싶은 사람에게는 체계적인 강좌를 제공합니다.</>,
      <>온라인 콘텐츠로 일상에서 인문학을 자주 만나고,<br />단기 세미나에서 다양한 생각을 나누며,<br />장기 강좌를 통해 인문학적 이해를 넓히고 자신의 삶에 적용할 수 있습니다.</>,
      <>보통의 인문학은 인문학을 아는 것에서 그치지 않고,<br />생각하고 질문하는 경험이 지속될 수 있도록 합니다.</>
    ]} cta="콘텐츠 둘러보기" href="/archive" />
    <AboutSection title="인문학을 위한 열린 공간" lead={<>인문학을 배우고 나누고 경험할 수 있도록,<br />콘텐츠와 프로그램 그리고 인문학 특화 공간을 연결합니다.</>} paragraphs={[
      <>일상 속 콘텐츠로 인문학을 만나고, 세미나에서 함께 이야기하며,<br />강좌를 통해 하나의 주제를 깊이 탐구해 보는 건 어떨까요?</>,
      <>생각을 나누고 배움을 이어가기 위해서는 함께 모일 수 있는 공간도 필요합니다.<br />보통의 인문학은 인문학 관련 행사와 모임을 위한 특화 공간을 제공하며,<br />온라인과 오프라인을 넘나들며 인문학을 경험할 수 있는 다양한 접점을 만들어 갑니다.</>,
      <>인문학을 접하는 방식은 달라도,<br />자신의 삶과 세상을 새로운 시선으로 바라보는 경험은 누구에게나 열려 있습니다.</>
    ]} cta="공간 둘러보기" href="/spaces" />
    <AboutSection tone title={<>보통의 인문학에서<br />경험하는 다양함</>} lead={<>보통의 인문학에서는 ‘인문학’을 주제로 다양한 경험을 제공합니다.<br />담백한 콘텐츠와 프로그램, 그리고 활동적인 액티비티까지-<br />보통의 인문학이 제공하는 다양함을 경험해 보세요.</>} cta="콘텐츠 신청하기" href="/apply/program">
      <div className="about-activities" aria-label="보통의 인문학 활동 사진">
        {activities.map(([alt, height], index) => <Image key={alt} src={`/images/about/activity-${index + 1}.png`} alt={alt} width={430} height={height} />)}
      </div>
    </AboutSection>
  </main>;
}
