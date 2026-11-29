import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Image from 'next/image';
import { ApplicationNav } from '@/components/layout/ApplicationNav';
import { ContactForm } from '@/components/forms/ContactForm';
import './contact.css';

export const metadata: Metadata = pageMetadata({
  path: '/contact',
  title: '문의 하기 | 보통의 인문학',
  description: '보통의 인문학 문의 안내 페이지입니다. 문의 양식의 항목을 확인할 수 있습니다.',
});

export default function ContactPage() {
  return <main className="contact-page">
    <ApplicationNav current="/contact" />
    <section className="contact-hero"><div className="contact-inner">
      <h1><Image src="/images/theme/문의 하기.png" alt="문의 하기" width={1173} height={262} priority /></h1>
      <p>무엇이든 궁금한 점이 있으시면 연락해 주세요.<br />아래 양식을 통해 문의하시면 확인 후 답변 드리겠습니다.</p>
    </div></section>
    <section className="contact-content" aria-label="문의 양식"><ContactForm /></section>
  </main>;
}
