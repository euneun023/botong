# ver2 디자인 변경 분석 및 검수

비교 기준: `이미지 소스/전체이미지_ver2`의 1440px 전체 PNG 8장과 이전 최종 캡처 `visual-review/qa/after/*-1440.png`. 원본은 수정하지 않았다.

## 새 디자인과 기존 화면의 차이

| 페이지 | ver2 원본 크기 | 변경된 부분 | 유지된 부분 |
| --- | ---: | --- | --- |
| Home | 1440×2085 | 상단 종이 배경, 제목의 정식 로고 이미지, 책 그림 제거, 제목 위 안내 글자 확대, 소개 영역 흰색, 후기 영역의 회색·흰색 띠 | 소개 문구, 후기 내용, 버튼 및 푸터 구조 |
| 사업 소개 | 1440×2460 | 상단 배경·제목 이미지, 첫 섹션 시작을 36px 앞당김 | 세 개 본문 섹션, 문구, 버튼 |
| 세미나·강좌 | 1440×3635 | 상단 배경·제목 이미지, 지난 프로그램을 네 주제별 묶음으로 배치, 카드 태그 추가, 그룹별 카드 간격과 푸터 높이 | 신규 카드 2개와 기존 지난 카드 12개, 이미지·상세 정보, 신청 링크 |
| 콘텐츠 아카이브 | 1440×2150 | 상단 배경·제목 이미지, 상단 높이와 콘텐츠 시작 위치 조정 | 도서·영화 카드와 문구, 문의 링크 |
| 공간 대여 | 1440×3436 | 상단 배경·제목 이미지 | 세 공간의 시설 문구, 사진 13장, 예약 링크와 본문 위치 |
| 강좌 신청 | 1440×2267 | 상단 배경·제목 이미지, 폼 시작과 푸터 위치 | 입력 항목, 날짜 선택, 검증, 개인정보 동의, 미접수 안내 |
| 대관 신청 | 1440×2341 | 상단 배경·제목 이미지, 첨부 항목을 ver2의 한 줄 입력창 모양으로 조정 | 실제 파일 선택·파일명 표시, 다른 항목과 검증·미접수 안내 |
| 문의 하기 | 1440×1917 | 상단 배경·제목 이미지 | 모든 입력 항목, 검증, 동의, 미접수 안내 |

공통 헤더의 텍스트 워드마크는 `로고1.png`로 바꿨다. 모든 페이지의 상단 종이 배경은 `배경화면.png`와 일치하며, 각 제목은 같은 이름의 투명 PNG로 대응한다. 본문·푸터에 별도 배경이나 새 그래픽은 확인되지 않았다. 푸터의 `보통의 인문학 로고` 문구는 ver2 원본에도 보이므로 그대로 유지했다.

## 신규 파일과 이미지 매칭

`이미지 소스/logo`에는 투명 제목·로고 PNG 8개와 불투명 배경 PNG 1개가 있다. 이 9개를 원본 수정 없이 `public/images/theme`으로 복사했다. `로고1.png`(1736×262, 투명)는 헤더와 Home 제목에 사용했고, `배경화면.png`(4096×2300, 불투명)는 8개 페이지의 상단 배경에만 사용했다. `사업 소개.png`(1179×251), `세미나・강좌.png`(1477×251), `콘텐츠 아카이브.png`(2001×262), `공간 대여.png`(1176×255), `세미나・강좌 신청.png`(2115×262), `대관 신청.png`(1179×262), `문의 하기.png`(1173×262)는 각각 대응 페이지의 제목에 사용했다. 모호한 파일 대응은 없었다.

기존 `public/images/programs`, `archive`, `spaces` 사진과 카드 이미지는 ver2에서도 보이므로 모두 유지했다. Home의 `book.png`는 ver2 상단에서 보이지 않아 참조만 제거했고 파일은 보존했다. 원본 페이지 PNG와 이전 `visual-review` 결과도 보존했다.

## 시각 비교 결과

정규화 RMSE는 1440px 캡처와 원본을 같은 너비에 놓고, 높이가 다르면 짧은 쪽 아래에 흰색을 채운 뒤 RGB 채널 차이로 계산했다. 이전 값은 기존 QA 최종 캡처와 새 ver2 원본의 차이다.

| 페이지 | 이전 RMSE → 최종 RMSE | 최종 높이 / ver2 높이 |
| --- | ---: | ---: |
| Home | 0.2039 → 0.1104 | 2085 / 2085 |
| 사업 소개 | 0.2484 → 0.1122 | 2460 / 2460 |
| 세미나·강좌 | 0.4732 → 0.1189 | 3635 / 3635 |
| 콘텐츠 아카이브 | 0.3711 → 0.1083 | 2150 / 2150 |
| 공간 대여 | 0.0788 → 0.0649 | 3436 / 3436 |
| 강좌 신청 | 0.2511 → 0.0647 | 2267 / 2267 |
| 대관 신청 | 0.2066 → 0.0610 | 2341 / 2341 |
| 문의 하기 | 0.0962 → 0.0620 | 1917 / 1917 |

각 페이지의 최종 화면, 나란히 비교, 오버레이, 차이 이미지는 `after/<name>-1440.png`, `after/<name>-side-by-side.png`, `after/<name>-overlay.png`, `after/<name>-diff.png`에 있다. `after/results.json`에 정확한 계산값과 반응형 폭을 저장했다. `after/<name>-375.png` 등 375·390·768·1024px 모바일·태블릿 캡처도 보관했다.

남은 차이는 주로 글꼴의 브라우저 렌더링, 제목·본문 텍스트의 수 px 위치와 자간, 카드 내부 문자·테두리 색상, 원본에 포함된 정적 후기·푸터 표현이다. 전체 페이지 PNG를 배경으로 쓰지 않았다.

## 기능 확인

`npm run build`(TypeScript 포함)와 `npm run lint` 통과. 8개 경로와 내부 링크는 HTTP 200이며 콘솔 오류와 이미지·폰트 누락이 없다. 375·390·768·1024·1440px에서 가로 스크롤이 없다. 헤더 및 신청 보조 메뉴 이동이 정상이고, 세 신청서의 필수값·연락처·이메일·동의·키보드 조작을 확인했다. 대관 신청은 시간 순서와 파일명 표시도 확인했다. 유효한 입력은 기존 접수 준비 중 문구만 보여 주며 서버 요청, 콘솔 출력, localStorage/sessionStorage 쓰기가 없었다. 상세 증거는 `function-results.json`에 있다.

Git Commit·Push와 Vercel 배포는 수행하지 않았다. 신규 ver2 원본과 `public/images/theme` 복사본은 현재 Git 미추적 파일이므로 사용자가 업로드할 때 함께 확인해야 한다.

## 코드 변경 파일

- 공통·Home: `components/layout/SiteHeader.tsx`, `app/globals.css`, `app/page.tsx`
- 사업 소개: `app/about/page.tsx`, `app/about/about.css`
- 세미나·강좌: `app/programs/page.tsx`, `app/programs/programs.css`, `components/programs/ProgramCard.tsx`, `data/programs.ts`
- 콘텐츠 아카이브: `app/archive/page.tsx`, `app/archive/archive.css`
- 공간 대여: `app/spaces/page.tsx`, `app/spaces/spaces.css`
- 강좌 신청: `app/apply/program/page.tsx`, `app/apply/program/program.css`
- 대관 신청: `app/apply/space/page.tsx`, `app/apply/space/space-application.css`, `components/forms/SpaceApplicationForm.tsx`
- 문의 하기: `app/contact/page.tsx`, `app/contact/contact.css`
- 검수 도구·결과: `visual-review/ver2/review.cjs`, `visual-review/ver2/function-test.cjs`, `visual-review/ver2/CHANGE_ANALYSIS.md`, `visual-review/ver2/after/*` 등.
