import Image from 'next/image';
import type { ArchiveItem } from '@/data/archive';

export function ArchiveCard({ item }: { item: ArchiveItem }) {
  return <article className="archive-card">
    <Image src={item.image} alt={`${item.title} 콘텐츠 표지`} width={884} height={1176} />
    <h3>{item.title}</h3>
    <p className="archive-card-creator">{item.creator}</p>
    <p className="archive-card-description">{item.description.map((line, index) => <span key={index}>{line}</span>)}</p>
  </article>;
}
