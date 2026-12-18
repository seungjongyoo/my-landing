const content = {
  brand: '찐맛집',
  brandMark: '찐',
  navigationLabel: '주요 메뉴',
  backToTopLabel: '맨 위로 이동',
  navigation: [
    { label: '불편한 점', href: '#problem' },
    { label: '이용 방법', href: '#how-it-works' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '후기 기준', href: '#standards' },
  ],
  hero: {
    eyebrow: '광고 걱정 덜고, 진짜 후기만',
    title: '광고·협찬 표시 후기는 걸러내고, 맛집 후기는 한눈에',
    description:
      '리뷰와 블로그 글에서 광고·협찬 표시 문구를 찾아 해당 글은 제외하고, 나머지 후기를 음식점별로 모아 보여드려요.',
    action: '오픈 소식 받기',
    visualLabel: '오늘의 동네 맛집',
    visualRestaurant: '동네에서 찾은 한 그릇',
    visualDescription: '여러 곳에 흩어진 후기를 한곳에서',
    reviewLabel: '후기 모아보기',
    reviewCount: '음식점별로 차곡차곡',
  },
  problem: {
    eyebrow: '맛집 찾기, 왜 이렇게 어렵죠?',
    title: '맛집 하나 고르는데, 후기를 몇 개나 확인하시나요?',
    cards: [
      {
        title: '표시 확인',
        description: '광고인지 협찬인지 글마다 직접 확인해야 해요.',
      },
      {
        title: '글을 하나씩 열기',
        description: '리뷰와 블로그 글을 하나씩 살펴봐야 해요.',
      },
      {
        title: '선택의 번거로움',
        description: '후기를 비교하다 보면 맛집을 고르는 데 손이 많이 가요.',
      },
    ],
  },
  process: {
    id: 'how-it-works',
    eyebrow: '찐맛집은 이렇게 모아요',
    title: '후기를 음식점별로 모아 보여드려요',
    steps: [
      {
        title: '글 확인',
        description: '리뷰와 블로그 글의 본문을 살펴봐요.',
      },
      {
        title: '표시 문구 확인',
        description: '광고·협찬 표시 문구가 확인된 글은 제외해요.',
      },
      {
        title: '음식점별로 모으기',
        description: '그 외 후기를 음식점별로 모아 보여드려요.',
      },
    ],
  },
  faq: {
    eyebrow: '자주 묻는 질문',
    title: '찐맛집이 궁금하신가요?',
    items: [
      {
        question: '광고·협찬 표시가 있는 글은 어떻게 되나요?',
        answer:
          '리뷰와 블로그 글 본문에서 광고·협찬 표시 문구가 확인되면 모아 보는 후기에서 제외해요.',
      },
      {
        question: '표시 문구가 없는 글은 모두 광고가 아닌가요?',
        answer:
          '표시 문구가 확인된 글을 제외해 보여드리지만, 표시가 없다고 해서 후기의 작성 방식이나 내용까지 보증하는 것은 아니에요.',
      },
      {
        question: '후기는 어떤 방식으로 모아 볼 수 있나요?',
        answer:
          '광고·협찬 표시 문구가 확인된 글을 제외한 나머지 리뷰와 블로그 후기를 음식점별로 모아 보여드려요.',
      },
    ],
  },
  standards: {
    eyebrow: '어떤 후기를 볼 수 있나요?',
    title: '후기 모으는 기준은 간단해요',
    cards: [
      {
        label: '제외하는 글',
        description: '본문에서 광고·협찬 표시 문구가 확인된 글은 제외해요.',
        kind: 'excluded',
      },
      {
        label: '모아 보는 후기',
        description: '제외한 글 외의 후기를 음식점별로 모아 보여드려요.',
        kind: 'collected',
      },
    ],
  },
  updates: {
    eyebrow: '곧 만나요',
    title: '찐맛집 오픈 소식을 받아보세요',
    description: '이메일을 남기고 오픈 소식을 받아보세요.',
    status: '오픈 소식을 받을 수 있는 기능을 준비하고 있어요.',
  },
  waitlist: {
    eyebrow: '오픈 소식 먼저 받아보기',
    title: '찐맛집 오픈 소식을 받아보세요',
    description: '이메일을 등록하고 찐맛집 소식을 기다려 주세요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소',
    submit: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '이 브라우저에 이메일을 등록했어요.',
    storageError: '이 브라우저에서 등록 정보를 저장하거나 불러오지 못했어요.',
    privacy: '등록한 이메일은 현재 브라우저에만 저장되며, 외부로 전송되지 않아요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  footer: {
    note: '동네 친구처럼 솔직한 맛집 후기, 찐맛집',
  },
}

export default content
