import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import { ProgramCard } from '@/components/programs/ProgramCard';
import { newPrograms, pastProgramGroups, type Program } from '@/data/programs';
import './programs.css';

export const metadata: Metadata = pageMetadata({
  path: '/programs',
  title: '세미나 · 강좌 | 보통의 인문학',
  description: '인문학을 처음 접하는 사람에게는 대화형 세미나를, 한 가지 주제를 깊이 탐구하고 싶은 사람에게는 체계적인 강좌를 제공합니다. 보통의 인문학의 신규 프로그램과 지난 프로그램을 소개합니다.',
});

function ProgramSection({ title, programs, id, category = false, subtitle }: { title: string; programs: Program[]; id: string; category?: boolean; subtitle?: string }) {
  return <section className={`programs-section programs-section-${id} ${category ? 'programs-section-category' : ''}`} aria-labelledby={id}>
    <h2 id={id}>{category && '► '}{title}{subtitle && <span> ({subtitle})</span>}</h2>
    <span className="programs-rule" aria-hidden="true" />
    <div className="programs-grid">{programs.map(program => <ProgramCard key={program.image} program={program} />)}</div>
  </section>;
}

export default function ProgramsPage() {
  return <main className="programs-page">
    <section className="programs-hero"><div className="programs-hero-inner">
      <h1><Image src="/images/theme/세미나・강좌.png" alt="세미나·강좌" width={1477} height={251} priority /></h1>
      <p>인문학을 처음 접하는 사람에게는 대화형 세미나를, 한 가지 주제를<br className="programs-desktop-break" />
        깊이 탐구하고 싶은 사람에게는 체계적인 강좌를 제공합니다. 단기 세<br className="programs-desktop-break" />
        미나에서 다양한 생각을 나누며, 장기 강좌를 통해 인문학적 이해를<br className="programs-desktop-break" />
        넓히고 자신의 삶에 적용할 수 있습니다.</p>
      <Link className="programs-apply" href="/apply/program">신청 하기</Link>
    </div></section>
    <div className="programs-content">
      <ProgramSection title="신규 프로그램" programs={newPrograms} id="new-programs" />
      <div className="programs-past-groups" aria-label="지난 프로그램">
        {pastProgramGroups.map((group) => <ProgramSection key={group.id} title={group.title} subtitle={group.subtitle} programs={group.programs} id={`past-${group.id}`} category />)}
      </div>
    </div>
  </main>;
}
