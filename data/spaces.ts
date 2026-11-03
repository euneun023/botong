export type SpacePhoto = {
  src: string;
  alt: string;
  label: string;
  capacity?: string;
  price?: string;
};

const src = (file: string) => `/images/spaces/${file}.png`;

export const lobbyPhotos: SpacePhoto[] = [
  { src: src('로비3'), alt: '식물과 테이블, 음료 시설이 있는 밝은 로비', label: 'ROBBY' },
  { src: src('로비1'), alt: '벽면 거울과 작은 테이블이 있는 로비', label: 'ROBBY' },
  { src: src('로비2'), alt: '유리문 옆에 테이블이 놓인 넓은 로비', label: 'ROBBY' },
  { src: src('복도1'), alt: '중앙 기둥을 사이에 둔 복도', label: 'HALL WAY' },
  { src: src('복도3'), alt: '여러 공간의 문이 이어진 복도', label: 'HALL WAY' },
  { src: src('복도2'), alt: '노란 꽃 화분이 있는 복도', label: 'HALL WAY' },
];

export const classPhotos: SpacePhoto[] = [
  { src: src('강의실1'), alt: '칠판을 정면으로 바라보는 강의실 1', label: 'CLASS 1', capacity: '20인실', price: '25,000원/시간' },
  { src: src('강의실2'), alt: '여러 줄의 책상과 의자가 놓인 강의실 2', label: 'CLASS 2', capacity: '30인실', price: '40,000원/시간' },
  { src: src('강의실3'), alt: '측면 책상이 보이는 강의실 3', label: 'CLASS 3', capacity: '45인실', price: '70,000원/시간' },
  { src: src('세미나실1'), alt: '대형 화면과 의자가 있는 세미나실', label: 'SEMINAR HALL', capacity: '15인실', price: '20,000원/시간' },
];

export const studyPhotos: SpacePhoto[] = [
  { src: src('룸1 2'), alt: '네 명이 마주 앉을 수 있는 스터디룸 1', label: 'ROOM 1', capacity: '4인실', price: '10,000원/시간' },
  { src: src('룸2'), alt: '네 명이 앉을 수 있는 스터디룸 2', label: 'ROOM 2', capacity: '4인실', price: '10,000원/시간' },
  { src: src('룸1'), alt: '창가 쪽에 책상이 놓인 스터디룸 3 사진', label: 'ROOM 3', capacity: '4인실', price: '10,000원/시간' },
];
