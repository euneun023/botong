export type Program = {
  image: string;
  type: '세미나' | '강좌';
  title: string;
  period: string;
  periodLabel?: string;
  schedule: string;
  instructor: string;
  tags?: string[];
};

const image = (name: string) => `/images/programs/${name}.png`;

export const newPrograms: Program[] = [
  { image: '/images/programs/b-mind-4.png', type: '강좌', title: 'B-MIND', periodLabel: '개강일', period: '26.12.29', schedule: '(화,목,금) 19:30~21:00', instructor: '전하얀', tags: ['철학', '인문학'] },
];

export const pastPrograms: Program[] = [
  { image: image('지난 프로그램_1'), type: '강좌', title: 'Change with B 2기', period: '26.09.28-27.05.07(32주)', schedule: '(월,수,금) 19:30~21:00', instructor: '강재혁' },
  { image: image('지난 프로그램_2'), type: '강좌', title: 'Change with B 1기', period: '26.08.27-27.04.08(32주)', schedule: '(화,목,금) 19:30~21:00', instructor: '김연' },
  { image: image('지난 프로그램_3'), type: '세미나', title: '생각의 힘, 뇌의 발견', period: '26.08.20', schedule: '(목) 19:30~21:00', instructor: '김연' },
  { image: image('지난 프로그램_4'), type: '강좌', title: 'Better than I 3기', period: '26.07.29-27.03.08(32주)', schedule: '(월,수,금) 19:30~21:00', instructor: '강수진' },
  { image: image('지난 프로그램_5'), type: '세미나', title: '아주 보통의 하루', period: '26.07.22', schedule: '(수) 19:30~21:00', instructor: '강수진' },
  { image: image('지난 프로그램_6'), type: '강좌', title: 'Better than I 2기', period: '26.06.26-27.02.09(32주)', schedule: '(화,목,금) 19:30~21:00', instructor: '박선진' },
  { image: image('지난 프로그램_7'), type: '세미나', title: '나를 살리는 골든타임', period: '26.06.19', schedule: '(화) 19:30~21:00', instructor: '김영실' },
  { image: image('지난 프로그램_8'), type: '강좌', title: 'Better than I 1기', period: '26.05.27-27.01.04(32주)', schedule: '(월,수,금) 19:30~21:00', instructor: '이민석' },
  { image: image('지난 프로그램_9'), type: '세미나', title: '어쩌지 어른', period: '26.05.20', schedule: '(수) 19:30~21:00', instructor: '이민석' },
  { image: image('지난 프로그램_10'), type: '강좌', title: 'SSUG 3기', period: '26.04.28-26.12.08(32주)', schedule: '(화,목,금) 19:30~21:00', instructor: '박민정' },
  { image: image('지난 프로그램_11'), type: '세미나', title: '창조와 진화', period: '26.04.19', schedule: '(토) 14:00~16:00', instructor: '이종익' },
  { image: image('지난 프로그램_12'), type: '강좌', title: 'SSUG 2기', period: '26.03.27-26.11.06(32주)', schedule: '(월,수,금) 19:30~21:00', instructor: '김주연' },
  { image: image('신규 프로그램_1'), type: '강좌', title: 'Change with B 3기', period: '26.10.30-27.06.11(32주)', schedule: '(화,목,금) 19:30~21:00', instructor: '박민정' },
];

export const pastProgramGroups = [
  { id: 'life', title: '인간과 삶', subtitle: '관계 · 심리', programs: [pastPrograms[3], pastPrograms[5], pastPrograms[7]].map(program => ({ ...program, tags: ['관계', '심리'] })) },
  { id: 'culture', title: '인간과 문명', subtitle: '역사 · 문화 · 예술', programs: [
    { ...pastPrograms[2], tags: ['문화'] }, { ...pastPrograms[4], tags: ['예술'] },
    { ...pastPrograms[6], tags: ['역사'] }, { ...pastPrograms[8], tags: ['역사'] },
  ] },
  { id: 'future', title: '인간과 미래', subtitle: '기술 · 경제', programs: [pastPrograms[9], pastPrograms[11]].map(program => ({ ...program, tags: ['기술', '경제'] })) },
  { id: 'reason', title: '인간과 사유', subtitle: '철학 · 종교', programs: [pastPrograms[12], pastPrograms[0], pastPrograms[1], pastPrograms[10]].map(program => ({ ...program, tags: ['철학', '종교'] })) },
];
