import Link from 'next/link';
import './application-nav.css';

const links = [
  { href: '/apply/program', label: '강좌 신청' },
  { href: '/apply/space', label: '대관 신청' },
  { href: '/contact', label: '문의 하기' },
];

export function ApplicationNav({ current }: { current: string }) {
  return <nav className="application-nav" aria-label="신청 및 문의 메뉴">
    {links.map(link => <Link href={link.href} aria-current={current === link.href ? 'page' : undefined} key={link.href}>{link.label}</Link>)}
  </nav>;
}
