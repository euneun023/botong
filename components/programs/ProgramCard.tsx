import Image from 'next/image';
import type { Program } from '@/data/programs';

export function ProgramCard({ program }: { program: Program }) {
  return <article className="programs-card">
    <Image className="programs-card-image" src={program.image} alt={`${program.title} 프로그램 이미지`} width={1128} height={760} />
    <div className="programs-card-body">
      <span className={`programs-badge ${program.type === '세미나' ? 'programs-badge-dark' : ''}`}>{program.type}</span>
      <span className="programs-card-tags">{(program.tags ?? (program.type === '강좌' ? ['관계', '심리'] : ['문화'])).map(tag => `#${tag}`).join(' ')}</span>
      <h3>{program.title}</h3>
      <dl>
        <div><dt>{program.periodLabel ?? '기간'}</dt><dd>{program.period}</dd></div>
        <div><dt>일시</dt><dd>{program.schedule}</dd></div>
        <div><dt>강사</dt><dd>{program.instructor}</dd></div>
      </dl>
    </div>
  </article>;
}
