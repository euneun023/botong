import type { Metadata } from 'next';
import Link from 'next/link';
import { ProgramCard } from '@/components/programs/ProgramCard';
import { newPrograms, pastPrograms, type Program } from '@/data/programs';
import './programs.css';

export const metadata: Metadata = { title: '세미나 · 강좌 | 보통의 인문학' };

function ProgramSection({ title, programs, past = false }: { title: string; programs: Program[]; past?: boolean }) {
  return <section className={`programs-section ${past ? 'programs-section-past' : ''}`} aria-labelledby={past ? 'past-programs' : 'new-programs'}>
    <h2 id={past ? 'past-programs' : 'new-programs'}>{title}</h2>
    <span className="programs-rule" aria-hidden="true" />
    <div className="programs-grid">{programs.map(program => <ProgramCard key={program.image} program={program} />)}</div>
  </section>;
}

export default function ProgramsPage() {
  return <main className="programs-page">
    <section className="programs-hero"><div className="programs-hero-inner">
      <h1>세미나 · 강좌</h1>
      <p>인문학을 처음 접하는 사람에게는 대화형 세미나를, 한 가지 주제를<br className="programs-desktop-break" />
        깊이 탐구하고 싶은 사람에게는 체계적인 강좌를 제공합니다. 단기 세<br className="programs-desktop-break" />
        미나에서 다양한 생각을 나누며, 장기 강좌를 통해 인문학적 이해를<br className="programs-desktop-break" />
        넓히고 자신의 삶에 적용할 수 있습니다.</p>
      <Link className="programs-apply" href="/apply/program">신청 하기</Link>
    </div></section>
    <div className="programs-content">
      <ProgramSection title="신규 프로그램" programs={newPrograms} />
      <ProgramSection title="지난 프로그램" programs={pastPrograms} past />
    </div>
  </main>;
}
