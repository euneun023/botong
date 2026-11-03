'use client';

import { useState, type FormEvent } from 'react';
import { newPrograms } from '@/data/programs';

const requiredMessage = '필수 항목을 입력하고 개인정보 수집·이용에 동의해 주세요.';
const unavailableMessage = '신청 접수 기능을 준비 중입니다. 입력하신 내용은 전송되거나 저장되지 않았습니다.';

export function ProgramApplicationForm() {
  const [feedback, setFeedback] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setFeedback(requiredMessage);
      form.reportValidity();
      return;
    }
    setFeedback(unavailableMessage);
  }

  return <form className="program-application-form" noValidate onSubmit={handleSubmit}>
    <div className="program-form-field"><label htmlFor="program-applicant">신청자 혹은 신청 단체</label><input id="program-applicant" name="applicant" type="text" autoComplete="name" required /></div>
    <div className="program-form-field"><label htmlFor="program-phone">연락처</label><input id="program-phone" name="phone" type="tel" autoComplete="tel" placeholder="010-0000-0000" required /></div>
    <div className="program-form-field"><label htmlFor="program-email">이메일</label><input id="program-email" name="email" type="email" autoComplete="email" placeholder="example@email.com" required /></div>
    <div className="program-form-field"><label htmlFor="program-course">신청 강좌</label><select id="program-course" name="course" defaultValue="" required><option value="" disabled hidden></option>{newPrograms.map(program => <option value={program.title} key={program.title}>{program.title}</option>)}</select></div>
    <div className="program-form-field"><label htmlFor="program-time">신청 시간</label><input id="program-time" name="time" type="text" placeholder="날짜 / 시간 선택" required /></div>
    <div className="program-form-field"><label htmlFor="program-count">참석 인원</label><input id="program-count" name="count" type="number" inputMode="numeric" min="1" placeholder="숫자 입력" required /></div>
    <div className="program-form-field"><label htmlFor="program-attendees">참석자 명단</label><input id="program-attendees" name="attendees" type="text" placeholder="숫자 입력" /></div>
    <div className="program-form-field program-form-field-message"><label htmlFor="program-notes">특이 사항</label><textarea id="program-notes" name="notes" /></div>
    <div className="program-form-privacy">
      <h2>개인정보 수집 및 이용 동의</h2>
      <div className="program-privacy-policy" aria-label="개인정보 처리방침">
        <p>[개인정보 처리방침 전문]</p>
        <p>보통의 인문학(이하 &apos;회사&apos;라 한다)는 개인정보 보호법 제30조에 따라 정보 주체의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 하기 위하여 다음과 같이 개인정보 처리지침을 수립, 공개합니다.</p>
        <p>1. 개인정보 수집 및 이용 목적<br />서비스 회원가입, 상담 신청 접수, 서비스 제공 및 운영, 이용자 문의 응대, 공지사항 전달</p>
        <p>2. 수집하는 개인정보 항목<br />필수항목: 성명, 휴대전화번호, 이메일 주소<br />선택항목: 서비스 제공에 필요한 추가 정보(해당하는 경우)</p>
        <p>3. 개인정보의 보유 및 이용 기간<br />수집 및 이용 목적 달성 시까지 보유 및 이용하며, 관계 법령에 따라 보존이 필요한 경우 해당 법령에서 정한 기간 동안 보관합니다.</p>
        <p>4. 동의 거부 권리 및 불이익 안내<br />이용자는 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 다만, 필수 개인정보 수집 및 이용에 동의하지 않을 경우 서비스 이용에 제한될 수 있습니다.</p>
      </div>
      <label className="program-consent"><input name="privacyConsent" type="checkbox" required />개인정보 수집 및 이용에 동의합니다.</label>
    </div>
    <button className="program-submit" type="submit">제출하기</button>
    {feedback && <p className="program-form-feedback" role="status" aria-live="polite">{feedback}</p>}
  </form>;
}
