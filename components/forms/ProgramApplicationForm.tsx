'use client';

import { useState, type FormEvent } from 'react';
import { newPrograms } from '@/data/programs';
import { PrivacyConsent } from './PrivacyConsent';

const requiredMessage = '필수 항목을 입력하고 개인정보 수집·이용에 동의해 주세요.';
const unavailableMessage = '신청 접수 기능을 준비 중입니다. 입력하신 내용은 전송되거나 저장되지 않았습니다.';

export function ProgramApplicationForm() {
  const [feedback, setFeedback] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const phone = form.elements.namedItem('phone') as HTMLInputElement;
      const email = form.elements.namedItem('email') as HTMLInputElement;
      setFeedback(phone.value && !phone.validity.valid ? '연락처를 010-0000-0000 형식으로 입력해 주세요.' : email.value && !email.validity.valid ? '올바른 이메일 주소를 입력해 주세요.' : requiredMessage);
      form.reportValidity();
      return;
    }
    setFeedback(unavailableMessage);
  }

  return <form className="program-application-form" noValidate onSubmit={handleSubmit}>
    <div className="program-form-field"><label htmlFor="program-applicant">신청자 혹은 신청 단체</label><input id="program-applicant" name="applicant" type="text" autoComplete="name" required /></div>
    <div className="program-form-field"><label htmlFor="program-phone">연락처</label><input id="program-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="010-0000-0000" pattern="0[0-9]{1,2}-?[0-9]{3,4}-?[0-9]{4}" title="010-0000-0000 형식으로 입력해 주세요" required /></div>
    <div className="program-form-field"><label htmlFor="program-email">이메일</label><input id="program-email" name="email" type="email" autoComplete="email" placeholder="example@email.com" required /></div>
    <div className="program-form-field"><label htmlFor="program-course">신청 강좌</label><select id="program-course" name="course" defaultValue="" required><option value="" disabled hidden></option>{newPrograms.map(program => <option value={program.title} key={program.title}>{program.title}</option>)}</select></div>
    <div className="program-form-field"><label htmlFor="program-time">신청 시간</label><div className="program-date-field"><input id="program-time" name="time" type="datetime-local" required /><span aria-hidden="true">날짜 / 시간 선택</span></div></div>
    <div className="program-form-field"><label htmlFor="program-count">참석 인원</label><input id="program-count" name="count" type="number" inputMode="numeric" min="1" placeholder="숫자 입력" required /></div>
    <div className="program-form-field"><label htmlFor="program-attendees">참석자 명단</label><input id="program-attendees" name="attendees" type="text" placeholder="숫자 입력" /></div>
    <div className="program-form-field program-form-field-message"><label htmlFor="program-notes">특이 사항</label><textarea id="program-notes" name="notes" /></div>
    <PrivacyConsent prefix="program" />
    <button className="program-submit" type="submit">제출하기</button>
    {feedback && <p className="program-form-feedback" role="status" aria-live="polite">{feedback}</p>}
  </form>;
}
