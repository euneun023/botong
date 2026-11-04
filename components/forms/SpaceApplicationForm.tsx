'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { PrivacyConsent } from './PrivacyConsent';

type FeedbackKind = 'required' | 'phone' | 'email' | 'time' | 'unavailable' | '';

const feedbackMessages: Record<Exclude<FeedbackKind, ''>, string> = {
  required: '필수 항목을 입력하고 개인정보 수집·이용에 동의해 주세요.',
  phone: '연락처를 010-0000-0000 형식으로 입력해 주세요.',
  email: '올바른 이메일 주소를 입력해 주세요.',
  time: '끝나는 시간은 시작 시간보다 늦어야 합니다.',
  unavailable: '현재 신청 접수 기능을 준비 중입니다. 입력한 내용과 첨부파일은 전송되거나 저장되지 않았습니다.',
};

export function SpaceApplicationForm() {
  const [fileName, setFileName] = useState('');
  const [feedback, setFeedback] = useState<FeedbackKind>('');

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setFileName(event.currentTarget.files?.[0]?.name ?? '');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const phone = form.elements.namedItem('phone') as HTMLInputElement;
      const email = form.elements.namedItem('email') as HTMLInputElement;
      setFeedback(phone.value && !phone.validity.valid ? 'phone' : email.value && !email.validity.valid ? 'email' : 'required');
      form.reportValidity();
      return;
    }
    const startTime = (form.elements.namedItem('startTime') as HTMLInputElement).value;
    const endTime = (form.elements.namedItem('endTime') as HTMLInputElement).value;
    if (endTime <= startTime) {
      setFeedback('time');
      (form.elements.namedItem('endTime') as HTMLInputElement).focus();
      return;
    }
    setFeedback('unavailable');
  }

  return <form className="space-application-form" noValidate onSubmit={handleSubmit}>
    <div className="space-form-field"><label htmlFor="space-applicant">신청자 혹은 신청 단체</label><input id="space-applicant" name="applicant" type="text" autoComplete="name" required /></div>
    <div className="space-form-field"><label htmlFor="space-phone">연락처</label><input id="space-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="010-0000-0000" pattern="0[0-9]{1,2}-?[0-9]{3,4}-?[0-9]{4}" title="010-0000-0000 형식으로 입력해 주세요" required /></div>
    <div className="space-form-field"><label htmlFor="space-email">이메일</label><input id="space-email" name="email" type="email" autoComplete="email" placeholder="example@email.com" required /></div>
    <div className="space-form-field"><label htmlFor="space-purpose">공간 이용 목적(세미나/행사 주제)</label><input id="space-purpose" name="purpose" type="text" required /></div>
    <div className="space-form-field"><label htmlFor="space-start-time">시작 시간</label><div className="space-date-field">
      <input id="space-start-time" name="startTime" type="datetime-local" onClick={event => event.currentTarget.showPicker?.()} required />
      <span aria-hidden="true">날짜 / 시간 선택</span>
    </div></div>
    <div className="space-form-field"><label htmlFor="space-end-time">끝나는 시간</label><div className="space-date-field">
      <input id="space-end-time" name="endTime" type="datetime-local" onClick={event => event.currentTarget.showPicker?.()} aria-invalid={feedback === 'time'} aria-describedby={feedback === 'time' ? 'space-form-feedback' : undefined} required />
      <span aria-hidden="true">날짜 / 시간 선택</span>
    </div></div>
    <div className="space-form-field"><label htmlFor="space-count">참석 인원</label><input id="space-count" name="count" type="number" inputMode="numeric" min="1" placeholder="숫자 입력" required /></div>
    <div className="space-file-field">
      <label className="space-file-heading" htmlFor="space-attendees">회원/참석자 명단</label>
      <p>*자료실에서 양식을 [다운받아] 명단을 작성해 첨부해 주세요</p>
      <div className="space-file-row"><input id="space-attendees" name="attendees" type="file" className="space-file-input" onChange={handleFileChange} required /><label className="space-file-button" htmlFor="space-attendees">📤 파일 올리기</label><span className="space-file-name" role="status" aria-live="polite">{fileName || '선택된 파일 없음'}</span></div>
    </div>
    <div className="space-form-field space-form-field-message"><label htmlFor="space-request">요청 사항</label><textarea id="space-request" name="request" /></div>
    <PrivacyConsent prefix="space" />
    <button className="space-submit" type="submit">제출하기</button>
    {feedback && <p id="space-form-feedback" className="space-form-feedback" role="status" aria-live="polite">{feedbackMessages[feedback]}</p>}
  </form>;
}
