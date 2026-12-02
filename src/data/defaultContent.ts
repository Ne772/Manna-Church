import { ChurchSettings, MinistryKey, NewsItem, SermonResource } from '../types/church';

export const ASSETS = {
  logo: '/assets/aistudio/image_33e8e39a.png',
  heroSanctuary: '/src/assets/images/hero_worship_seoul_1796195413271.jpg',
  pastorPortrait: '/src/assets/images/pastor_greeting_portrait_1796190321249.jpg',
  ministryPraise: '/src/assets/images/ministry_praise_seoul_1796195413456.jpg',
  ministryCommunity: '/src/assets/images/ministry_community_korean_1796195397426.jpg',
  ministryEducation: '/src/assets/images/ministry_education_scripture_1796190321834.jpg',
} as const;

export const DEFAULT_CHURCH_SETTINGS: ChurchSettings = {
  worshipTime: '오후 1시',
  worshipPlace: 'St Michaels Church',
  address: '425 Great North Road, Henderson, Auckland 0610',
  phone: '[연락처]',
  email: 'office@mannanz.com',
  transitInfo: '가까운 대중교통 노선 및 도보 안내는\n확인 후 자세히 업데이트될 예정 입니다.',
  parkingInfo: "Coban's Hill Car Park",
  welcomeMessage: 'Manna Church에 오신 것을 환영합니다.',
};

export interface MinistryDetail {
  key: MinistryKey;
  number: string;
  title: string;
  subtitle: string;
  image?: string;
  target: string;
  activities: string[];
  schedule: string;
  howToJoin: string;
  contactPerson: string;
}

export const MINISTRIES: MinistryDetail[] = [
  {
    key: 'worship',
    number: '01',
    title: '예배 사역팀',
    subtitle: '하나님의 임재 안에서 온 세대가\n마음과 목소리를 모아 올려드리는 예배 준비',
    image: ASSETS.ministryPraise,
    target: '하나님을 진실하게 예배하기 원하는 모든 성도',
    activities: [
      '예배 준비',
      '예배 찬양 인도 및 보컬 · 악기',
      '음향·영상·온라인 예배 송출 및 예배 환경 준비',
      '예배를 위한 중보 기도',
    ],
    schedule: '[모임 일정] — 주일 예배 전, 예배 후 모임 및 팀 기도 모임 (상세 일정 추후 공지)',
    howToJoin: '문의하기 페이지에서 "예배·사역 문의"를 선택해 간단한 지원 분야를 남겨주시면 담당자가 따뜻하게 안내해 드립니다.',
    contactPerson: '예배사역팀',
  },
  {
    key: 'education',
    number: '02',
    title: '교육과 양육',
    subtitle: '매일 말씀 묵상과 성경 공부를 통해\n삶의 자리에서 그리스도인으로 자라가는 배움',
    image: ASSETS.ministryEducation,
    target: '신앙의 기초를 다지고 싶은 새가족부터 깊이 있는 말씀 연구를 원하는 성도',
    activities: [
      '새가족 4주 환영 및 신앙 기초 나눔 모임',
      '성경 본문 중심의 말씀으로 장년 교육 및 목양(목장 · 돌봄) 교육.',
      '다음 세대(어린이·청소년) 신앙 교육 및 가정 신앙 연계',
    ],
    schedule: '[모임 일정] — 주중 양육 나눔 및 소그룹 성경 읽기',
    howToJoin: '처음 오신 분도 부담 없이 참여하실 수 있습니다. 문의 양식 또는 현장 안내 데스크를 통해 신청해 주세요.',
    contactPerson: '교육양육팀',
  },
  {
    key: 'mission',
    number: '03',
    title: '전도와 선교',
    subtitle: '지역 사회와 도움이 필요한 이웃에게\n따뜻한 식탁과 사랑을 나누는 실천',
    target: '이웃을 향한 섬김과 지역 나눔에 동참하고 싶은 모든 성도',
    activities: [
      '지역 사회 이웃 전도',
      '국내 · 해외 선교',
      '생활 속 작은 섬김과 재능 기부 봉사',
    ],
    schedule: '[모임 일정] — 월 1회 정기 기도 및 지역 섬김 활동 (일정 확정 시 공지)',
    howToJoin: '정기 활동이나 일회성 봉사 모두 열려 있습니다. 참여 의사를 문의 남겨주시면 일정을 공유해 드립니다.',
    contactPerson: '선교봉사팀 [담당자 안내 예정]',
  },
  {
    key: 'community',
    number: '04',
    title: '공동체와 교제',
    subtitle: '교회의 안팎을 세심하게 살피며 사랑의 섬김을 실천',
    image: ASSETS.ministryCommunity,
    target: '혼자 신앙생활하지 않고 따뜻한 교제를 누리고 싶은 누구나',
    activities: [
      '주일예배 후 다과와 식사를 나누는 친교의 시간',
      '삶의 이야기와 기도제목을 나누는 목장(소그룹) 모임',
      '새가족 환영 모임 및 계절별 야외 교제',
    ],
    schedule: '[모임 일정] — 매주 주일예배 직후 친교 나눔 및 격주 소그룹 모임',
    howToJoin: '주일예배 후 친교 공간에 자연스럽게 머무르시거나, 새가족 방문 신청 시 관심 있는 모임을 알려주세요.',
    contactPerson: '공동체교제팀 [담당자 안내 예정]',
  },
];

export const ABOUT_CONTENT = {
  introTitle: '광야의 매일 아침에 내린 만나처럼, 오늘을 살아갈 영적 양식을 나누는 교회',
  introParagraphs: [
    'Manna Church는\n바쁜 일상 속에서도 하나님의 말씀을 통해 진정한 쉼과 회복을 경험하고,\n서로의 삶을 따뜻하게 품어주는 건강한 신앙 공동체를 꿈꾸며 시작되었습니다.',
    '화려한 형식보다 진실한 예배를,\n큰 규모보다 한 사람 한 사람의 영혼을 소중히 여기고,\n처음 교회를 찾으신 분들도 어색하거나 부담스럽지 않도록,\n문턱은 낮추고 마음은 넓게 열어두고 있습니다.',
  ],
  values: [
    {
      number: '01',
      title: '진실한 예배 (Authentic Worship)',
      description: '일주일의 중심이 되는 주일예배를 통해 하나님을 깊이 만나고 삶의 방향을 새롭게 정돈합니다.',
    },
    {
      number: '02',
      title: '삶으로 자라는 말씀 (Rooted in Scripture)',
      description: '성경의 가르침을 머리에만 머물게 하지 않고, 가정과 일터의 구체적인 순종으로 이어갑니다.',
    },
    {
      number: '03',
      title: '환대하는 공동체 (Welcoming Community)',
      description: '처음 온 이방인도 금세 가족이 되는 따뜻한 환대와 진솔한 교제를 최우선으로 여깁니다.',
    },
  ],
  pastor: {
    name: '담임목사: 손기철',
    role: 'Senior Pastor KICHEOL SON',
    greetingTitle: '만나교회에 오신것을 환영합니다!',
    paragraphs: [
      '참! 잘 오셨습니다.\n만나교회 홈페이지를 방문하신 여러분을 진심으로 환영합니다.\n만나교회는 하나님의 나라를 꿈꾸는 믿음의 성도들이 함께 세워나가는 교회입니다.',
      '다음세대가 이 땅에서 믿음의 커다란 나무가 되어 하나님의 은혜와 사랑을 나누어 주며\n길과 진리와 생명되신 예수님께로 함께 걸어가길 소망합니다.',
      '평범한 삶에서 예배가 회복되며, 말씀과 기도로 함께\n하나님의 사람으로 세워지는 하나님 나라의 공동체에 여러분을 초대합니다.',
    ],
  },
};

export const FIRST_TIME_GUIDE = [
  {
    step: '01',
    title: '편안한 복장과 가벼운 마음으로',
    description: '특별히 정해진 복장은 없어요.\n평상시 입는 단정하고 편안한 차림\n그대로 오셔도 좋아요.',
  },
  {
    step: '02',
    title: '예배 20분 전 도착을 추천',
    description:
      '예배 20분 전에 오시면\n안내팀이 자리 안내와 주보를 드리고,\n차분히 기도와 찬양으로\n예배를 준비하실 수 있어요.',
  },
  {
    step: '03',
    title: '부담 없는 환영과 새가족 안내',
    description:
      '처음 오신 분께\n무리한 소개나 부담을 드리지 않아요.\n원하시는 경우에만\n예배 후 다과와 함께\n따뜻한 인사를 나누어요.',
  },
  {
    step: '04',
    title: '방문 전 미리 알려주세요',
    description:
      '아이 동반, 주차 문의 등\n궁금한 점이 있다면\n위에 방문 신청 양식을 통해\n미리 알려주세요.',
  },
];

export const DEFAULT_NEWS: NewsItem[] = [
  {
    id: 'sample-bulletin-latest',
    category: '주보',
    title: '주일예배 온라인 주보 — 광야에서 주시는 일용할 양식',
    summary: '이번 주일예배 순서와 본문 말씀, 그리고 공동체 광고 사항을 온라인 주보로 확인하세요.',
    date: '2026-12-06',
    scripture: '출애굽기 16:14–18',
    preacher: '담임목사',
    location: '[예배 장소]',
    content: `[예배 순서]
1. 경배와 찬양 — 다 함께
2. 대표 기도 — 예배 순서자
3. 성경 봉독 — 출애굽기 16장 14–18절
4. 말씀 선포 — "오늘 우리에게 주시는 만나"
5. 응답의 찬양과 봉헌
6. 교회 소식 및 축도

[공동체 알림]
• 처음 오신 분들을 진심으로 환영합니다. 예배 후 친교 테이블에서 따뜻한 차 한 잔 나누어요.
• 예배 시간 및 장소가 최종 확정되면 홈페이지 첫 화면과 공지사항을 통해 가장 먼저 안내드리겠습니다.
• 기도제목이나 방문 문의는 홈페이지 'CONTACT' 메뉴에서 언제든 남겨주실 수 있습니다.`,
    isSample: true,
  },
  {
    id: 'sample-news-welcome',
    category: '소식',
    title: 'Manna Church 홈페이지가 새롭게 문을 열었습니다',
    summary: '처음 방문하시는 분들도 예배와 공동체 소식을 편하게 살펴보실 수 있도록 홈페이지를 정돈했습니다.',
    date: '2026-12-01',
    location: '온라인 및 예배 처소',
    content: `Manna Church 홈페이지에 오신 것을 환영합니다.

새롭게 구성된 홈페이지에서는 주일예배 안내, 교회 소개와 비전, 4대 사역(예배와 찬양, 교육과 양육, 선교와 봉사, 공동체와 교제), 온라인 예배 자료, 그리고 새가족 방문 신청 및 문의 기능을 한눈에 확인하실 수 있습니다.

Google 계정으로 로그인하시면 내가 남긴 방문 신청과 기도제목의 진행 상태를 언제든 다시 확인하실 수 있습니다. 확정되는 예배 시간과 장소 소식도 이곳에 가장 먼저 올리겠습니다.`,
    isSample: true,
  },
  {
    id: 'sample-event-fellowship',
    category: '행사',
    title: '새가족과 함께하는 따뜻한 티타임 & 오리엔테이션',
    summary: '최근 Manna Church를 찾으신 분들과 교회 비전을 나누고 편안히 교제하는 시간입니다.',
    date: '2026-12-13',
    location: '[예배 장소] 친교실',
    content: `주일예배 후 약 30분간, 처음 오신 분들과 함께 따뜻한 커피와 다과를 나누며 교회를 소개하는 시간을 갖습니다.

• 대상: Manna Church에 처음 방문하셨거나 등록을 고민 중인 모든 분
• 내용: 목회자 인사, 교회 비전 소개, 자유로운 질의응답 및 기도제목 나눔
• 신청: CONTACT 페이지에서 '새가족 방문'으로 신청하시거나 예배 당일 안내팀에 말씀해 주세요.`,
    isSample: true,
  },
];

export const DEFAULT_SERMONS: SermonResource[] = [
  {
    id: 'sample-sermon-1',
    title: '오늘 우리에게 주시는 만나',
    scripture: '출애굽기 16:14–18',
    preacher: '담임목사',
    date: '2026-11-29',
    summary: '내일의 염려를 앞당겨 끌어안기보다, 오늘 하루를 살아갈 은혜를 주시는 하나님을 신뢰하는 믿음의 걸음을 나눕니다.',
    videoUrl: '',
    discussionGuide: `1. 지난 한 주간 내 마음을 가장 무겁게 했던 염려는 무엇이었나요?
2. 하나님께서 '오늘 필요한 만큼의 은혜'를 주신다는 약속이 내 일상에 어떤 쉼을 주나요?
3. 이번 주 내가 매일의 말씀 묵상 시간을 지킬 수 있는 구체적인 시간과 장소를 정해보세요.`,
    isSample: true,
  },
  {
    id: 'sample-sermon-2',
    title: '함께 모여 자라가는 공동체',
    scripture: '에베소서 4:15–16',
    preacher: '담임목사',
    date: '2026-11-22',
    summary: '혼자 빠르게 걷는 신앙이 아니라, 사랑 안에서 진리를 말하며 서로 연결되어 함께 자라가는 교회의 본질을 살펴봅니다.',
    videoUrl: '',
    discussionGuide: `1. 신앙생활 속에서 공동체의 격려로 힘을 얻었던 경험을 나누어 봅시다.
2. 우리 교회 안에서 내가 먼저 다가가 따뜻한 인사를 건넬 수 있는 지체는 누구일까요?`,
    isSample: true,
  },
];
