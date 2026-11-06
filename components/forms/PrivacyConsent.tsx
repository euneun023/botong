type PrivacyConsentProps = { prefix: 'program' | 'space' | 'contact' };

export function PrivacyConsent({ prefix }: PrivacyConsentProps) {
  return <div className={`${prefix}-form-privacy`}>
    <h2>개인정보 수집 및 이용 동의</h2>
    <div className={`${prefix}-privacy-policy`} role="region" tabIndex={0} aria-label="개인정보 처리방침">
      <p>[개인정보 처리방침 전문]</p>
      <p>보통의 인문학(이하 &apos;회사&apos;라 한다)는 개인정보 보호법 제30조에 따라 정보 주체의 개인정보를 보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 하기 위하여 다음과 같이 개인정보 처리지침을 수립, 공개합니다.</p>
      <p>1. 개인정보 수집 및 이용 목적<br />서비스 회원가입, 상담 신청 접수, 서비스 제공 및 운영, 이용자 문의 응대, 공지사항 전달</p>
      <p>2. 수집하는 개인정보 항목<br />필수항목: 성명, 휴대전화번호, 이메일 주소<br />선택항목: 서비스 제공에 필요한 추가 정보(해당하는 경우)</p>
      <p>3. 개인정보의 보유 및 이용 기간<br />수집 및 이용 목적 달성 시까지 보유 및 이용하며, 관계 법령에 따라 보존이 필요한 경우 해당 법령에서 정한 기간 동안 보관합니다.</p>
      <p>4. 동의 거부 권리 및 불이익 안내<br />이용자는 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 다만, 필수 개인정보 수집 및 이용에 동의하지 않을 경우 서비스 이용에 제한될 수 있습니다.</p>
    </div>
    <label className={`${prefix}-consent`}><input name="privacyConsent" type="checkbox" required />개인정보 수집 및 이용에 동의합니다.</label>
  </div>;
}
