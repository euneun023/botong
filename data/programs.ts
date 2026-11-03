export type Program = {
  image: string;
  type: '세미나' | '강좌';
  title: string;
  period: string;
  schedule: string;
  instructor: string;
};

const image = (name: string) => `/images/programs/${name}.png`;

export const newPrograms: Program[] = [
  { image: image('신규 프로그램_2'), type: '세미나', title: '오늘을 읽는 고전의 힘', period: '26.10.23', schedule: '(금) 19:30~21:00', instructor: '박혜민' },
  { image: image('신규 프로그램_1'), type: '강좌', title: 'Change with B 3기', period: '26.10.30-27.06.11(32주)', schedule: '(화,목,금) 19:30~21:00', instructor: '박혜민' },
];

export const pastPrograms: Program[] = [
  { image: image('지난 프로그램_1'), type: '강좌', title: 'Change with B 2기', period: '26.09.28-27.05.07(32주)', schedule: '(월,수,금) 19:30~21:00', instructor: '강재혁' },
  { image: image('지난 프로그램_2'), type: '강좌', title: 'Change with B 1기', period: '26.08.27-27.04.08(32주)', schedule: '(화,목,금) 19:30~21:00', instructor: '김연' },
  { image: image('지난 프로그램_3'), type: '세미나', title: '생각의 힘, 뇌의 발견', period: '26.08.20', schedule: '(목) 19:30~21:00', instructor: '김연' },
  { image: image('지난 프로그램_4'), type: '강좌', title: 'Better than I 3기', period: '26.07.29-27.03.08(32주)', schedule: '(월,수,금) 19:30~21:00', instructor: '박수임' },
  { image: image('지난 프로그램_5'), type: '세미나', title: '아주 보통의 하루', period: '26.07.22', schedule: '(수) 19:30~21:00', instructor: '박수임' },
  { image: image('지난 프로그램_6'), type: '강좌', title: 'Better than I 2기', period: '26.06.26-27.02.09(32주)', schedule: '(화,목,금) 19:30~21:00', instructor: '박선진' },
  { image: image('지난 프로그램_7'), type: '세미나', title: '나를 살리는 골든타임', period: '26.06.19', schedule: '(화) 19:30~21:00', instructor: '김영실' },
  { image: image('지난 프로그램_8'), type: '강좌', title: 'Better than I 1기', period: '26.05.27-27.01.04(32주)', schedule: '(월,수,금) 19:30~21:00', instructor: '이효희' },
  { image: image('지난 프로그램_9'), type: '세미나', title: '어쩌지 어른', period: '26.05.20', schedule: '(수) 19:30~21:00', instructor: '이효희' },
  { image: image('지난 프로그램_10'), type: '강좌', title: 'SSUG 3기', period: '26.04.28-26.12.08(32주)', schedule: '(화,목,금) 19:30~21:00', instructor: '박혜민' },
  { image: image('지난 프로그램_11'), type: '세미나', title: '창조와 진화', period: '26.04.19', schedule: '(토) 14:00~16:00', instructor: '이종익' },
  { image: image('지난 프로그램_12'), type: '강좌', title: 'SSUG 2기', period: '26.03.27-27.11.06(32주)', schedule: '(월,수,금) 19:30~21:00', instructor: '전하얀' },
];
