'use client';

import { useState, type FormEvent } from 'react';
import { PrivacyConsent } from './PrivacyConsent';

// Only local validation runs here. A future API integration belongs after validation.
export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
    const next: Record<string, string> = {};
    for (const [name, label] of [['name', '이름을'], ['phone', '연락처를'], ['email', '이메일을'], ['message', '문의 내용을']]) {
      if (!field(name).value.trim()) next[name] = `${label} 입력해 주세요.`;
    }
    if (field('phone').value.trim() && !/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(field('phone').value.trim())) next.phone = '연락처를 010-0000-0000 형식으로 입력해 주세요.';
    if (field('email').value.trim() && !field('email').validity.valid) next.email = '올바른 이메일 주소를 입력해 주세요.';
    if (!field('privacyConsent').checked) next.privacyConsent = '개인정보 수집 및 이용에 동의해 주세요.';
    setErrors(next);
    setNotice('');
    if (Object.keys(next).length) {
      field(Object.keys(next)[0]).focus();
      return;
    }
    setNotice('현재 문의 접수 기능을 준비 중입니다');
  }

  const accessibility = (name: string) => ({ 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `contact-${name}-error` : undefined });
  const error = (name: string) => errors[name] && <p className="contact-error" id={`contact-${name}-error`} role="alert">{errors[name]}</p>;

  return <form className="contact-form" noValidate onSubmit={handleSubmit} onChange={() => { setErrors({}); setNotice(''); }}>
    <div className="contact-field"><label htmlFor="contact-name">이름</label><input id="contact-name" name="name" autoComplete="name" required {...accessibility('name')} />{error('name')}</div>
    <div className="contact-field"><label htmlFor="contact-company">회사/소속</label><input id="contact-company" name="company" autoComplete="organization" /></div>
    <div className="contact-field"><label htmlFor="contact-phone">연락처</label><input id="contact-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="010-0000-0000" pattern="0[0-9]{1,2}-?[0-9]{3,4}-?[0-9]{4}" required {...accessibility('phone')} />{error('phone')}</div>
    <div className="contact-field"><label htmlFor="contact-email">이메일</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="example@email.com" required {...accessibility('email')} />{error('email')}</div>
    <div className="contact-field"><label htmlFor="contact-message">문의 내용</label><textarea id="contact-message" name="message" required {...accessibility('message')} />{error('message')}</div>
    <PrivacyConsent prefix="contact" />
    {error('privacyConsent')}
    <button className="contact-submit" type="submit">제출하기</button>
    {notice && <p className="contact-notice" role="status">{notice}</p>}
  </form>;
}
