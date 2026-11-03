export type ArchiveItem = {
  title: string;
  image: string;
  creator: string;
  description: string[];
};

export const books: ArchiveItem[] = [
  {
    title: '소크라테스의 변명', image: '/images/archive/card.png', creator: '플라톤 저',
    description: ['소크라테스가 죽고 철학이 살다', '플라톤 철학의 출발점 『소크라테스의 변명』'],
  },
  {
    title: '그리스 비극 걸작선', image: '/images/archive/card-1.png', creator: '아이스킬로스, 소포클레스, 에우리피데스',
    description: ['『오이디푸스 왕』 외 3대 비극작가 대표선집', '33편의 그리스 비극 중 3대 비극작가의 대표작 엄선'],
  },
  {
    title: '사기열전', image: '/images/archive/card-2.png', creator: '사마천 저',
    description: ['동양 역사의 전범典範', '인간과 권력에 대한 살아 숨 쉬는 경전'],
  },
];

export const films: ArchiveItem[] = [
  {
    title: '매트릭스 (The Matrix)', image: '/images/archive/card 복사본.png', creator: '릴리 워쇼스키, 라나 워쇼스키 감독',
    description: ['평범한 프로그래머 네오가 자신이 사는 세계가', '기계가 만든 가상현실이라는 걸 깨닫고,', '진짜 현실을 되찾기 위해 싸우는 SF 액션 영화로', '회의 같은 철학적 질문을 정면으로 다루는 것이 특징'],
  },
  {
    title: '맨 오브 라만차 (Man of La Mancha)', image: '/images/archive/card 복사본.png', creator: '아서 힐러 감독',
    description: ['감옥에 갇힌 세르반테스가 동료 죄수들 앞에서', '《돈키호테》 이야기를 연극으로 풀어내며,', '현실이 아무리 비참해도 이상을 향해 나아가는', '일의 가치를 노래하는 뮤지컬 영화'],
  },
  {
    title: '인생은 아름다워 (Life Is Beautiful)', image: '/images/archive/card 복사본.png', creator: '로베르토 베니니 감독',
    description: ['2차 대전 중 유대인 수용소에 끌려간 아버지 귀도가,', '어린 아들이 공포를 느끼지 않도록 모든 상황을', '“재미있는 게임”이라고 속이며 지켜내는 이야기'],
  },
];
