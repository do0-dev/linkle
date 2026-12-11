// =============================================================================
// LINKLE 데모 데이터 — 단일 원천(single source of truth)
// - supabase/seed.sql 은 이 파일에서 생성된다 (npm run db:seed:generate)
// - Supabase 미연결 미리보기 모드도 이 데이터를 읽기 전용으로 사용한다
// - 모든 학교·동아리·업체·인물은 가상이며 is_demo = true 로 표시된다
// =============================================================================
import { rel, type RelativeTime } from "./relative-time";

type Value = string | number | boolean | null | string[] | RelativeTime;
export type Row = Record<string, Value>;

const uuid = (prefix: string, n: number) =>
  `${prefix}000000-0000-4000-8000-${String(n).padStart(12, "0")}`;

export const DEMO_PASSWORD = "linkle-demo-1234";

export const DEMO_ACCOUNTS = {
  member: {
    id: uuid("aa", 1),
    email: "member@demo.linkle.test",
    name: "이지훈",
    role: "일반 부원",
  },
  clubStaff: {
    id: uuid("aa", 2),
    email: "club@demo.linkle.test",
    name: "김도영",
    role: "동아리 운영진",
  },
  business: {
    id: uuid("aa", 3),
    email: "business@demo.linkle.test",
    name: "최서은",
    role: "제휴업체",
  },
  admin: {
    id: uuid("aa", 4),
    email: "admin@demo.linkle.test",
    name: "운영 관리자",
    role: "플랫폼 관리자",
  },
} as const;

// -----------------------------------------------------------------------------
// 학교
// -----------------------------------------------------------------------------
// 학교는 참조 데이터(실제 학교명). 그 아래의 동아리·업체·인물은 모두 가상이다.
export const SCHOOL = {
  korea: uuid("5c", 1),
};

const schools: Row[] = [
  {
    id: SCHOOL.korea,
    name: "고려대학교",
    campus: null,
    region: "서울",
    is_demo: true,
  },
];

// -----------------------------------------------------------------------------
// 사용자
// -----------------------------------------------------------------------------
const FAMILY = [
  "김",
  "이",
  "박",
  "최",
  "정",
  "강",
  "조",
  "윤",
  "장",
  "임",
  "한",
  "오",
  "서",
  "신",
  "권",
  "황",
  "안",
  "송",
];

export type DemoUser = {
  id: string;
  email: string;
  display_name: string;
  can_login: boolean;
  profile: Row;
};

const namedUsers: DemoUser[] = [
  {
    id: DEMO_ACCOUNTS.member.id,
    email: DEMO_ACCOUNTS.member.email,
    display_name: DEMO_ACCOUNTS.member.name,
    can_login: true,
    profile: {
      school_id: SCHOOL.korea,
      major: "경영학",
      bio: "주말엔 골프, 평일 아침엔 러닝",
      intent: "member",
      onboarded_at: rel(-60, "10:00"),
    },
  },
  {
    id: DEMO_ACCOUNTS.clubStaff.id,
    email: DEMO_ACCOUNTS.clubStaff.email,
    display_name: DEMO_ACCOUNTS.clubStaff.name,
    can_login: true,
    profile: {
      school_id: SCHOOL.korea,
      major: "경제학",
      bio: "페어웨이 회장",
      intent: "member",
      onboarded_at: rel(-200, "10:00"),
    },
  },
  {
    id: DEMO_ACCOUNTS.business.id,
    email: DEMO_ACCOUNTS.business.email,
    display_name: DEMO_ACCOUNTS.business.name,
    can_login: true,
    profile: {
      school_id: null,
      major: null,
      bio: "스윙랩 안암점 마케팅 담당",
      intent: "business",
      onboarded_at: rel(-120, "10:00"),
    },
  },
  {
    id: DEMO_ACCOUNTS.admin.id,
    email: DEMO_ACCOUNTS.admin.email,
    display_name: DEMO_ACCOUNTS.admin.name,
    can_login: true,
    profile: {
      school_id: null,
      major: null,
      bio: null,
      intent: "member",
      onboarded_at: rel(-300, "10:00"),
    },
  },
];

// 결정적 의사난수 (시드가 항상 같은 결과를 내도록)
function prng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}
const rand = prng(20261211);

const FILLER_COUNT = 48;
const fillerSchools = [SCHOOL.korea, null];
const fillerUsers: DemoUser[] = Array.from({ length: FILLER_COUNT }, (_, i) => {
  const n = i + 1;
  return {
    id: uuid("ab", n),
    email: `member${String(n).padStart(2, "0")}@demo.linkle.test`,
    // 실명처럼 보이지 않도록 성만 남기고 가린다 (데모에 등장하는 실명은 김도영·이지훈·최서은 셋뿐)
    display_name: `${FAMILY[i % FAMILY.length]}○○`,
    can_login: false,
    profile: {
      school_id: fillerSchools[i % 2],
      major: null,
      bio: null,
      intent: "member",
      onboarded_at: rel(-90 + (i % 40), "12:00"),
    },
  };
});

export const demoUsers: DemoUser[] = [...namedUsers, ...fillerUsers];

// -----------------------------------------------------------------------------
// 동아리
// -----------------------------------------------------------------------------
export const CLUB = {
  fairway: uuid("c1", 1),
  futsal: uuid("c1", 2),
  running: uuid("c1", 3),
  band: uuid("c1", 4),
  photo: uuid("c1", 5),
  invest: uuid("c1", 6),
  boardgame: uuid("c1", 7),
  volunteer: uuid("c1", 8),
};

const clubs: Row[] = [
  {
    id: CLUB.fairway,
    slug: "fairway-golf",
    name: "페어웨이",
    short_description: "서울 대학생 골프 연합동아리, 안암 기반",
    description:
      "고려대 학생을 중심으로 서울 대학생이 함께하는 골프 연합동아리입니다. 격주 스크린 정기 라운딩, 학기당 한 번 필드 라운딩을 진행합니다. 처음 채를 잡는 분도 운영진이 레슨 일정을 함께 잡아드려요.",
    school_id: SCHOOL.korea,
    is_intercollegiate: true,
    region: "서울",
    category: "sports",
    tags: ["골프", "연합동아리", "입문 환영"],
    visibility: "public",
    is_recruiting: true,
    open_to_partnerships: true,
    founded_year: 2021,
    instagram_url: null,
    verification_status: "verified",
    is_demo: true,
    created_by: DEMO_ACCOUNTS.clubStaff.id,
  },
  {
    id: CLUB.futsal,
    slug: "anam-fc",
    name: "안암 FC",
    short_description: "주 2회 풋살, 교내 리그 3연패",
    description:
      "화·목 저녁 교내 풋살장에서 정기 경기를 합니다. 학기마다 서울 지역 대학 교류전을 열고 있어요.",
    school_id: SCHOOL.korea,
    is_intercollegiate: false,
    region: "서울",
    category: "sports",
    tags: ["풋살", "교류전"],
    visibility: "public",
    is_recruiting: false,
    open_to_partnerships: true,
    founded_year: 2016,
    instagram_url: null,
    verification_status: "verified",
    is_demo: true,
    created_by: uuid("ab", 1),
  },
  {
    id: CLUB.running,
    slug: "anam-dawn-run",
    name: "새벽달리기",
    short_description: "매주 수요일 아침 6시 반, 개운산 5km",
    description:
      "고려대 러닝크루입니다. 페이스별로 조를 나눠 개운산 둘레길을 달리고, 달리고 나면 다 같이 아침을 먹어요.",
    school_id: SCHOOL.korea,
    is_intercollegiate: false,
    region: "서울",
    category: "sports",
    tags: ["러닝", "아침 루틴"],
    visibility: "public",
    is_recruiting: true,
    open_to_partnerships: true,
    founded_year: 2022,
    instagram_url: null,
    verification_status: "unverified",
    is_demo: true,
    created_by: uuid("ab", 2),
  },
  {
    id: CLUB.band,
    slug: "seoul-sorimadang",
    name: "소리마당",
    short_description: "서울 대학생 연합 록밴드, 학기마다 정기공연",
    description:
      "보컬, 기타, 베이스, 드럼, 키보드 5개 파트로 활동합니다. 매 학기 말 홍대 공연장에서 정기공연을 열어요.",
    school_id: null,
    is_intercollegiate: true,
    region: "서울",
    category: "culture_arts",
    tags: ["밴드", "공연"],
    visibility: "public",
    is_recruiting: false,
    open_to_partnerships: true,
    founded_year: 1998,
    instagram_url: null,
    verification_status: "verified",
    is_demo: true,
    created_by: uuid("ab", 3),
  },
  {
    id: CLUB.photo,
    slug: "anam-bitdam",
    name: "빛담",
    short_description: "필름과 디지털을 오가는 사진 동아리",
    description:
      "월 1회 출사와 학기말 사진전을 엽니다. 카메라가 없어도 동아리 장비를 빌려 쓸 수 있어요.",
    school_id: SCHOOL.korea,
    is_intercollegiate: false,
    region: "서울",
    category: "culture_arts",
    tags: ["사진", "출사", "전시"],
    visibility: "public",
    is_recruiting: true,
    open_to_partnerships: true,
    founded_year: 2009,
    instagram_url: null,
    verification_status: "unverified",
    is_demo: true,
    created_by: uuid("ab", 4),
  },
  {
    id: CLUB.invest,
    slug: "anam-invest",
    name: "안암 투자연구회",
    short_description: "기업 분석 세미나와 모의투자 대회",
    description:
      "매주 산업·기업 분석 세미나를 진행하고, 학기마다 리서치 리포트를 발간합니다.",
    school_id: SCHOOL.korea,
    is_intercollegiate: false,
    region: "서울",
    category: "academic",
    tags: ["금융", "세미나", "리서치"],
    visibility: "public",
    is_recruiting: true,
    open_to_partnerships: false,
    founded_year: 2012,
    instagram_url: null,
    verification_status: "verified",
    is_demo: true,
    created_by: uuid("ab", 5),
  },
  {
    id: CLUB.boardgame,
    slug: "seoul-dice",
    name: "주사위",
    short_description: "금요일 저녁마다 열리는 보드게임 연합 모임",
    description:
      "전략 게임부터 파티 게임까지 200여 종을 보유하고 있어요. 매주 금요일 저녁 안암역 근처 모임 공간에서 만납니다.",
    school_id: null,
    is_intercollegiate: true,
    region: "서울",
    category: "hobby",
    tags: ["보드게임"],
    visibility: "public",
    is_recruiting: true,
    open_to_partnerships: true,
    founded_year: 2015,
    instagram_url: null,
    verification_status: "unverified",
    is_demo: true,
    created_by: uuid("ab", 6),
  },
  {
    id: CLUB.volunteer,
    slug: "anam-ongi",
    name: "온기",
    short_description: "지역 아동센터 학습 멘토링 봉사",
    description:
      "성북구 지역아동센터 세 곳과 협력해 주 1회 학습 멘토링을 합니다. 방학에는 캠프를 운영해요.",
    school_id: SCHOOL.korea,
    is_intercollegiate: false,
    region: "서울",
    category: "volunteer",
    tags: ["봉사", "멘토링"],
    visibility: "public",
    is_recruiting: true,
    open_to_partnerships: true,
    founded_year: 2011,
    instagram_url: null,
    verification_status: "verified",
    is_demo: true,
    created_by: uuid("ab", 7),
  },
];

// 동아리별 부원 배정 (owner 포함). [동아리, owner, 일반 부원 수]
const clubRoster: [string, string, number][] = [
  [CLUB.fairway, DEMO_ACCOUNTS.clubStaff.id, 22],
  [CLUB.futsal, uuid("ab", 1), 18],
  [CLUB.running, uuid("ab", 2), 14],
  [CLUB.band, uuid("ab", 3), 9],
  [CLUB.photo, uuid("ab", 4), 12],
  [CLUB.invest, uuid("ab", 5), 16],
  [CLUB.boardgame, uuid("ab", 6), 8],
  [CLUB.volunteer, uuid("ab", 7), 11],
];

const clubMemberships: Row[] = [];
let membershipSeq = 1;
for (const [clubId, ownerId, count] of clubRoster) {
  clubMemberships.push({
    id: uuid("cb", membershipSeq++),
    club_id: clubId,
    user_id: ownerId,
    role: "owner",
    status: "approved",
    joined_at: rel(-180, "12:00"),
    decided_at: rel(-180, "12:00"),
  });
  const offset = Math.floor(rand() * FILLER_COUNT);
  let added = 0;
  for (let k = 0; added < count && k < FILLER_COUNT; k++) {
    const user = fillerUsers[(offset + k * 5) % FILLER_COUNT];
    if (
      user.id === ownerId ||
      clubMemberships.some((m) => m.club_id === clubId && m.user_id === user.id)
    )
      continue;
    clubMemberships.push({
      id: uuid("cb", membershipSeq++),
      club_id: clubId,
      user_id: user.id,
      role: added === 0 ? "manager" : "member",
      status: "approved",
      joined_at: rel(-150 + added * 3, "12:00"),
      decided_at: rel(-150 + added * 3, "12:00"),
    });
    added++;
  }
}
// 데모 일반 부원: 페어웨이·새벽달리기 소속, 빛담 가입 신청 중
clubMemberships.push(
  {
    id: uuid("cb", membershipSeq++),
    club_id: CLUB.fairway,
    user_id: DEMO_ACCOUNTS.member.id,
    role: "member",
    status: "approved",
    joined_at: rel(-55, "12:00"),
    decided_at: rel(-55, "12:00"),
  },
  {
    id: uuid("cb", membershipSeq++),
    club_id: CLUB.running,
    user_id: DEMO_ACCOUNTS.member.id,
    role: "member",
    status: "approved",
    joined_at: rel(-40, "12:00"),
    decided_at: rel(-40, "12:00"),
  },
  {
    id: uuid("cb", membershipSeq++),
    club_id: CLUB.photo,
    user_id: DEMO_ACCOUNTS.member.id,
    role: "member",
    status: "pending",
    message: "필름 카메라 입문하고 싶어요!",
    joined_at: null,
    decided_at: null,
  },
);

// -----------------------------------------------------------------------------
// 업체
// -----------------------------------------------------------------------------
export const BIZ = {
  swinglab: uuid("b1", 1),
  morningbrew: uuid("b1", 2),
  fiton: uuid("b1", 3),
  oncourt: uuid("b1", 4),
  booknote: uuid("b1", 5),
  hanki: uuid("b1", 6),
};

const bizOwner = (n: number) => uuid("ab", 40 + n);

const businesses: Row[] = [
  {
    id: BIZ.swinglab,
    slug: "swinglab-anam",
    name: "스윙랩 스크린골프",
    short_description: "안암역 인근 스크린골프·레슨 스튜디오",
    description:
      "최신 시뮬레이터 8개 타석과 레슨 타석을 운영합니다. 대학생 단체 이용 시 평일 낮 시간대를 우대합니다.",
    category: "venue_space",
    region: "서울",
    address: "서울 성북구 안암동 (데모 주소)",
    website_url: null,
    instagram_url: null,
    open_to_partnerships: true,
    verification_status: "verified",
    is_demo: true,
    created_by: DEMO_ACCOUNTS.business.id,
  },
  {
    id: BIZ.morningbrew,
    slug: "morning-brew",
    name: "모닝브루 커피",
    short_description: "안암 캠퍼스 앞 스페셜티 로스터리 카페",
    description:
      "직접 로스팅한 원두로 커피를 내립니다. 동아리 회의·스터디 단체 예약을 받아요.",
    category: "food_beverage",
    region: "서울",
    address: null,
    website_url: null,
    instagram_url: null,
    open_to_partnerships: true,
    verification_status: "verified",
    is_demo: true,
    created_by: bizOwner(1),
  },
  {
    id: BIZ.fiton,
    slug: "fiton-protein",
    name: "핏온 프로틴",
    short_description: "운동하는 대학생을 위한 단백질 음료",
    description:
      "저당 단백질 음료와 프로틴 바를 만듭니다. 운동 동아리 대상 시음 협찬을 진행합니다.",
    category: "health_fitness",
    region: "서울",
    address: null,
    website_url: null,
    instagram_url: null,
    open_to_partnerships: true,
    verification_status: "pending",
    is_demo: true,
    created_by: bizOwner(2),
  },
  {
    id: BIZ.oncourt,
    slug: "on-the-court",
    name: "온더코트",
    short_description: "팀 유니폼·트레이닝복 제작 브랜드",
    description:
      "동아리 단체복과 유니폼을 제작합니다. 디자인 시안은 무료로 받아볼 수 있어요.",
    category: "sports_leisure",
    region: "서울",
    address: null,
    website_url: null,
    instagram_url: null,
    open_to_partnerships: true,
    verification_status: "verified",
    is_demo: true,
    created_by: bizOwner(3),
  },
  {
    id: BIZ.booknote,
    slug: "book-and-note",
    name: "북앤노트",
    short_description: "대학가 문구·인쇄 전문점",
    description:
      "포스터, 리플렛, 현수막 인쇄와 문구류를 취급합니다. 동아리 홍보물 인쇄 할인을 제공합니다.",
    category: "education_books",
    region: "서울",
    address: null,
    website_url: null,
    instagram_url: null,
    open_to_partnerships: true,
    verification_status: "unverified",
    is_demo: true,
    created_by: bizOwner(4),
  },
  {
    id: BIZ.hanki,
    slug: "haru-hanki",
    name: "하루한끼",
    short_description: "단체 도시락·케이터링",
    description:
      "20인 이상 단체 도시락과 행사 케이터링을 준비합니다. 봉사·행사 동아리 협찬 경험이 많아요.",
    category: "food_beverage",
    region: "서울",
    address: null,
    website_url: null,
    instagram_url: null,
    open_to_partnerships: true,
    verification_status: "verified",
    is_demo: true,
    created_by: bizOwner(5),
  },
];

const businessMemberships: Row[] = [
  {
    id: uuid("bb", 1),
    business_id: BIZ.swinglab,
    user_id: DEMO_ACCOUNTS.business.id,
    role: "owner",
  },
  ...[2, 3, 4, 5, 6].map((n, i) => ({
    id: uuid("bb", n),
    business_id: Object.values(BIZ)[n - 1],
    user_id: bizOwner(i + 1),
    role: "owner",
  })),
];

// -----------------------------------------------------------------------------
// 캠페인
// -----------------------------------------------------------------------------
export const CAMPAIGN = {
  swinglabWinter: uuid("ca", 1),
  fitonTasting: uuid("ca", 2),
  oncourtUniform: uuid("ca", 3),
  morningbrewStudy: uuid("ca", 4),
  booknotePrint: uuid("ca", 5),
  hankiVolunteer: uuid("ca", 6),
  swinglabAutumn: uuid("ca", 7),
};

const campaigns: Row[] = [
  {
    id: CAMPAIGN.swinglabWinter,
    business_id: BIZ.swinglab,
    type: "venue_partnership",
    title: "겨울방학 골프 동아리 정기 라운딩 대관",
    summary: "평일 낮 4시간 단체 대관 40% 할인, 레슨 프로 1회 무료 클리닉",
    description:
      "겨울방학 동안 정기 라운딩을 진행할 골프 동아리를 찾습니다. 평일 오전 10시~오후 4시 사이 4시간 단체 대관을 40% 할인하고, 첫 회차에는 레슨 프로 클리닉을 무료로 제공합니다.\n\n활동 후 단체 사진과 SNS 게시물 2건을 부탁드립니다.",
    offer_items: "단체 대관 40% 할인 + 1회 무료 클리닉",
    offer_value_krw: 360000,
    quantity: null,
    target_categories: ["sports"],
    target_regions: ["서울"],
    min_members: 10,
    target_participants: 16,
    sns_posts_required: 2,
    product_photos_required: 0,
    slots: 3,
    apply_deadline: rel(24),
    activity_start: rel(10),
    activity_end: rel(70),
    status: "open",
    is_demo: true,
    created_by: DEMO_ACCOUNTS.business.id,
  },
  {
    id: CAMPAIGN.fitonTasting,
    business_id: BIZ.fiton,
    type: "product_sponsorship",
    title: "운동 동아리 단백질 음료 시음 협찬",
    summary: "정기 운동 날 참여 인원만큼 단백질 음료 제공 (최대 40병)",
    description:
      "러닝·풋살·헬스 등 운동 동아리의 정기 활동에 단백질 음료를 제공합니다. 활동 당일 Bump 참여 인원을 기준으로 수량을 정산합니다.",
    offer_items: "핏온 저당 프로틴 음료",
    offer_value_krw: 120000,
    quantity: 40,
    target_categories: ["sports"],
    target_regions: [],
    min_members: 8,
    target_participants: 20,
    sns_posts_required: 1,
    product_photos_required: 3,
    slots: 10,
    apply_deadline: rel(30),
    activity_start: rel(7),
    activity_end: rel(60),
    status: "open",
    is_demo: true,
    created_by: bizOwner(2),
  },
  {
    id: CAMPAIGN.oncourtUniform,
    business_id: BIZ.oncourt,
    type: "product_sponsorship",
    title: "동아리 단체복 제작비 30% 지원",
    summary: "15벌 이상 제작 시 30% 지원, 로고 자수 무료",
    description:
      "새 학기 단체복을 준비하는 동아리를 지원합니다. 제작 후 단체 사진과 착용 후기 게시물을 부탁드려요.",
    offer_items: "단체복 제작비 30% 지원",
    offer_value_krw: null,
    quantity: null,
    target_categories: ["sports", "culture_arts", "hobby"],
    target_regions: [],
    min_members: 15,
    target_participants: null,
    sns_posts_required: 1,
    product_photos_required: 2,
    slots: 8,
    apply_deadline: rel(40),
    activity_start: rel(14),
    activity_end: rel(90),
    status: "open",
    is_demo: true,
    created_by: bizOwner(3),
  },
  {
    id: CAMPAIGN.morningbrewStudy,
    business_id: BIZ.morningbrew,
    type: "venue_partnership",
    title: "시험기간 스터디룸 무료 대관",
    summary: "평일 저녁 2층 스터디룸(12인) 무료 대관, 음료 1인 1잔 주문",
    description:
      "학술·스터디 동아리의 세미나 장소로 2층 스터디룸을 무료로 빌려드립니다.",
    offer_items: "스터디룸 무료 대관",
    offer_value_krw: 50000,
    quantity: null,
    target_categories: ["academic", "hobby"],
    target_regions: ["서울"],
    min_members: 5,
    target_participants: 10,
    sns_posts_required: 1,
    product_photos_required: 0,
    slots: 6,
    apply_deadline: rel(18),
    activity_start: rel(3),
    activity_end: rel(45),
    status: "open",
    is_demo: true,
    created_by: bizOwner(1),
  },
  {
    id: CAMPAIGN.booknotePrint,
    business_id: BIZ.booknote,
    type: "product_sponsorship",
    title: "공연·전시 홍보물 인쇄 협찬",
    summary: "A2 포스터 30장 + 리플렛 300부 무료 인쇄",
    description:
      "정기공연이나 전시를 준비하는 문화예술 동아리의 홍보물 인쇄를 지원합니다.",
    offer_items: "A2 포스터 30장, 리플렛 300부",
    offer_value_krw: 210000,
    quantity: 1,
    target_categories: ["culture_arts"],
    target_regions: ["서울"],
    min_members: null,
    target_participants: null,
    sns_posts_required: 1,
    product_photos_required: 1,
    slots: 4,
    apply_deadline: rel(21),
    activity_start: rel(7),
    activity_end: rel(60),
    status: "open",
    is_demo: true,
    created_by: bizOwner(4),
  },
  {
    id: CAMPAIGN.hankiVolunteer,
    business_id: BIZ.hanki,
    type: "product_sponsorship",
    title: "봉사활동 날 점심 도시락 지원",
    summary: "봉사 동아리 활동일 도시락 최대 30개",
    description:
      "지역 봉사활동을 하는 동아리에 활동일 점심 도시락을 지원합니다.",
    offer_items: "단체 도시락",
    offer_value_krw: 240000,
    quantity: 30,
    target_categories: ["volunteer"],
    target_regions: ["서울"],
    min_members: 8,
    target_participants: 20,
    sns_posts_required: 1,
    product_photos_required: 2,
    slots: 5,
    apply_deadline: rel(35),
    activity_start: rel(10),
    activity_end: rel(80),
    status: "open",
    is_demo: true,
    created_by: bizOwner(5),
  },
  {
    id: CAMPAIGN.swinglabAutumn,
    business_id: BIZ.swinglab,
    type: "venue_partnership",
    title: "가을학기 골프 동아리 입문 클리닉",
    summary: "신입 부원 대상 입문 클리닉 2회 무료",
    description: "가을학기 신입 부원 대상 입문 클리닉 캠페인 (마감)",
    offer_items: "입문 클리닉 2회",
    offer_value_krw: 200000,
    quantity: null,
    target_categories: ["sports"],
    target_regions: ["서울"],
    min_members: 10,
    target_participants: 12,
    sns_posts_required: 1,
    product_photos_required: 0,
    slots: 2,
    apply_deadline: rel(-60),
    activity_start: rel(-90),
    activity_end: rel(-40),
    status: "closed",
    is_demo: true,
    created_by: DEMO_ACCOUNTS.business.id,
  },
];

// -----------------------------------------------------------------------------
// 제휴 (상태별 예시)
// -----------------------------------------------------------------------------
export const PARTNERSHIP = {
  fairwaySwinglab: uuid("da", 1),
  runningFiton: uuid("da", 2),
  futsalOncourt: uuid("da", 3),
};
const TERMS = {
  p1v1: uuid("de", 1),
  p2v1: uuid("de", 2),
  p3v1: uuid("de", 3),
  p3v2: uuid("de", 4),
};

const partnerships: Row[] = [
  {
    id: PARTNERSHIP.fairwaySwinglab,
    club_id: CLUB.fairway,
    business_id: BIZ.swinglab,
    campaign_id: CAMPAIGN.swinglabWinter,
    type: "venue_partnership",
    title: "페어웨이 × 스윙랩 겨울 정기 라운딩",
    message: "격주 화요일 오후에 16명 내외로 정기 라운딩을 진행하고 싶습니다.",
    initiated_by: "club",
    initiated_user_id: DEMO_ACCOUNTS.clubStaff.id,
    status: "in_progress",
    confirmed_at: rel(-12, "15:00"),
    is_demo: true,
  },
  {
    id: PARTNERSHIP.runningFiton,
    club_id: CLUB.running,
    business_id: BIZ.fiton,
    campaign_id: CAMPAIGN.fitonTasting,
    type: "product_sponsorship",
    title: "새벽달리기 × 핏온 러닝데이 시음",
    message: "수요일 아침 러닝 후에 시음 행사를 함께하면 좋겠습니다.",
    initiated_by: "business",
    initiated_user_id: bizOwner(2),
    status: "proposed",
    is_demo: true,
  },
  {
    id: PARTNERSHIP.futsalOncourt,
    club_id: CLUB.futsal,
    business_id: BIZ.oncourt,
    campaign_id: CAMPAIGN.oncourtUniform,
    type: "product_sponsorship",
    title: "안암 FC × 온더코트 유니폼",
    message: "교류전용 원정 유니폼 20벌 제작을 희망합니다.",
    initiated_by: "club",
    initiated_user_id: uuid("ab", 1),
    status: "negotiating",
    is_demo: true,
  },
];

const partnershipTerms: Row[] = [
  {
    id: TERMS.p1v1,
    partnership_id: PARTNERSHIP.fairwaySwinglab,
    version: 1,
    proposed_by: "club",
    proposed_user_id: DEMO_ACCOUNTS.clubStaff.id,
    status: "accepted",
    sponsored_items: "평일 4시간 단체 대관 40% 할인 + 첫 회 무료 클리닉",
    quantity: null,
    sponsorship_value_krw: 360000,
    activity_date: rel(-5),
    target_participants: 16,
    sns_posts_required: 2,
    product_photos_required: 0,
    other_conditions: "단체 사진 1장 이상, 매장 태그 포함",
    submission_deadline: rel(20),
    note: null,
    responded_user_id: DEMO_ACCOUNTS.business.id,
    responded_at: rel(-12, "15:00"),
  },
  {
    id: TERMS.p2v1,
    partnership_id: PARTNERSHIP.runningFiton,
    version: 1,
    proposed_by: "business",
    proposed_user_id: bizOwner(2),
    status: "proposed",
    sponsored_items: "핏온 저당 프로틴 음료",
    quantity: 25,
    sponsorship_value_krw: 75000,
    activity_date: rel(9),
    target_participants: 20,
    sns_posts_required: 1,
    product_photos_required: 3,
    other_conditions: null,
    submission_deadline: rel(16),
    note: null,
    responded_user_id: null,
    responded_at: null,
  },
  {
    id: TERMS.p3v1,
    partnership_id: PARTNERSHIP.futsalOncourt,
    version: 1,
    proposed_by: "club",
    proposed_user_id: uuid("ab", 1),
    status: "superseded",
    sponsored_items: "원정 유니폼 20벌 제작비 30% 지원",
    quantity: 20,
    sponsorship_value_krw: null,
    activity_date: rel(25),
    target_participants: 18,
    sns_posts_required: 1,
    product_photos_required: 2,
    other_conditions: null,
    submission_deadline: rel(40),
    note: null,
    responded_user_id: bizOwner(3),
    responded_at: rel(-2, "11:00"),
  },
  {
    id: TERMS.p3v2,
    partnership_id: PARTNERSHIP.futsalOncourt,
    version: 2,
    proposed_by: "business",
    proposed_user_id: bizOwner(3),
    status: "proposed",
    sponsored_items: "원정 유니폼 20벌 제작비 30% 지원 + 등번호 무료",
    quantity: 20,
    sponsorship_value_krw: null,
    activity_date: rel(25),
    target_participants: 18,
    sns_posts_required: 2,
    product_photos_required: 2,
    other_conditions: "교류전 단체 사진에 유니폼 착용",
    submission_deadline: rel(40),
    note: "SNS 게시물을 2건으로 부탁드려요.",
    responded_user_id: null,
    responded_at: null,
  },
];

export const PARTNERSHIP_CURRENT_TERMS: Record<string, string> = {
  [PARTNERSHIP.fairwaySwinglab]: TERMS.p1v1,
};

// -----------------------------------------------------------------------------
// 일정 · Bump
// -----------------------------------------------------------------------------
export const SESSION = {
  fairway1: uuid("f1", 1),
  fairway2: uuid("f1", 2),
  fairway3: uuid("f1", 3),
  fairwayNext: uuid("f1", 4),
  running1: uuid("f1", 5),
};
const EVENT = {
  fairway1: uuid("e1", 1),
  fairway2: uuid("e1", 2),
  fairway3: uuid("e1", 3),
  fairwayNext: uuid("e1", 4),
  running1: uuid("e1", 5),
};

// 가상 매장 좌표 (안암역 인근) / 개운산 둘레길 입구 인근
const SWINGLAB_POS = { lat: 37.5864, lng: 127.0291 };
const RUN_POS = { lat: 37.5925, lng: 127.0255 };

const events: Row[] = [
  {
    id: EVENT.fairway1,
    club_id: CLUB.fairway,
    partnership_id: null,
    title: "정기 스크린 라운딩 (1차)",
    description: null,
    starts_at: rel(-26, "14:00"),
    ends_at: rel(-26, "18:00"),
    place_name: "스윙랩 안암점",
    visibility: "public",
    is_demo: true,
    created_by: DEMO_ACCOUNTS.clubStaff.id,
  },
  {
    id: EVENT.fairway2,
    club_id: CLUB.fairway,
    partnership_id: null,
    title: "정기 스크린 라운딩 (2차)",
    description: null,
    starts_at: rel(-12, "14:00"),
    ends_at: rel(-12, "18:00"),
    place_name: "스윙랩 안암점",
    visibility: "public",
    is_demo: true,
    created_by: DEMO_ACCOUNTS.clubStaff.id,
  },
  {
    id: EVENT.fairway3,
    club_id: CLUB.fairway,
    partnership_id: PARTNERSHIP.fairwaySwinglab,
    title: "스윙랩 제휴 라운딩 1회차",
    description: "무료 클리닉 포함",
    starts_at: rel(-5, "11:00"),
    ends_at: rel(-5, "15:00"),
    place_name: "스윙랩 안암점",
    visibility: "public",
    is_demo: true,
    created_by: DEMO_ACCOUNTS.clubStaff.id,
  },
  {
    id: EVENT.fairwayNext,
    club_id: CLUB.fairway,
    partnership_id: PARTNERSHIP.fairwaySwinglab,
    title: "스윙랩 제휴 라운딩 2회차",
    description: null,
    starts_at: rel(9, "11:00"),
    ends_at: rel(9, "15:00"),
    place_name: "스윙랩 안암점",
    visibility: "public",
    is_demo: true,
    created_by: DEMO_ACCOUNTS.clubStaff.id,
  },
  {
    id: EVENT.running1,
    club_id: CLUB.running,
    partnership_id: null,
    title: "수요 새벽 5km",
    description: null,
    starts_at: rel(-7, "06:30"),
    ends_at: rel(-7, "07:30"),
    place_name: "개운산 둘레길 입구",
    visibility: "public",
    is_demo: true,
    created_by: uuid("ab", 2),
  },
];

const bumpSessions: Row[] = [
  {
    id: SESSION.fairway1,
    club_id: CLUB.fairway,
    event_id: EVENT.fairway1,
    partnership_id: null,
    title: "정기 스크린 라운딩 (1차)",
    place_name: "스윙랩 안암점",
    center_lat: SWINGLAB_POS.lat,
    center_lng: SWINGLAB_POS.lng,
    radius_m: 100,
    max_accuracy_m: 100,
    opens_at: rel(-26, "13:50"),
    closes_at: rel(-26, "15:00"),
    expected_participants: 16,
    status: "ended",
    started_at: rel(-26, "13:50"),
    ended_at: rel(-26, "15:00"),
    is_demo: true,
    created_by: DEMO_ACCOUNTS.clubStaff.id,
  },
  {
    id: SESSION.fairway2,
    club_id: CLUB.fairway,
    event_id: EVENT.fairway2,
    partnership_id: null,
    title: "정기 스크린 라운딩 (2차)",
    place_name: "스윙랩 안암점",
    center_lat: SWINGLAB_POS.lat,
    center_lng: SWINGLAB_POS.lng,
    radius_m: 100,
    max_accuracy_m: 100,
    opens_at: rel(-12, "13:50"),
    closes_at: rel(-12, "15:00"),
    expected_participants: 16,
    status: "ended",
    started_at: rel(-12, "13:50"),
    ended_at: rel(-12, "15:00"),
    is_demo: true,
    created_by: DEMO_ACCOUNTS.clubStaff.id,
  },
  {
    id: SESSION.fairway3,
    club_id: CLUB.fairway,
    event_id: EVENT.fairway3,
    partnership_id: PARTNERSHIP.fairwaySwinglab,
    title: "스윙랩 제휴 라운딩 1회차",
    place_name: "스윙랩 안암점",
    center_lat: SWINGLAB_POS.lat,
    center_lng: SWINGLAB_POS.lng,
    radius_m: 100,
    max_accuracy_m: 100,
    opens_at: rel(-5, "10:50"),
    closes_at: rel(-5, "12:00"),
    expected_participants: 16,
    status: "ended",
    started_at: rel(-5, "10:50"),
    ended_at: rel(-5, "12:00"),
    is_demo: true,
    created_by: DEMO_ACCOUNTS.clubStaff.id,
  },
  {
    id: SESSION.fairwayNext,
    club_id: CLUB.fairway,
    event_id: EVENT.fairwayNext,
    partnership_id: PARTNERSHIP.fairwaySwinglab,
    title: "스윙랩 제휴 라운딩 2회차",
    place_name: "스윙랩 안암점",
    center_lat: SWINGLAB_POS.lat,
    center_lng: SWINGLAB_POS.lng,
    radius_m: 100,
    max_accuracy_m: 100,
    opens_at: rel(9, "10:50"),
    closes_at: rel(9, "12:00"),
    expected_participants: 16,
    status: "scheduled",
    started_at: null,
    ended_at: null,
    is_demo: true,
    created_by: DEMO_ACCOUNTS.clubStaff.id,
  },
  {
    id: SESSION.running1,
    club_id: CLUB.running,
    event_id: EVENT.running1,
    partnership_id: null,
    title: "수요 새벽 5km",
    place_name: "개운산 둘레길 입구",
    center_lat: RUN_POS.lat,
    center_lng: RUN_POS.lng,
    radius_m: 150,
    max_accuracy_m: 100,
    opens_at: rel(-7, "06:20"),
    closes_at: rel(-7, "07:00"),
    expected_participants: 12,
    status: "ended",
    started_at: rel(-7, "06:20"),
    ended_at: rel(-7, "07:00"),
    is_demo: true,
    created_by: uuid("ab", 2),
  },
];

// 인증 기록: 원본 좌표 없이 거리·정확도만 (실제 서비스 스키마와 동일)
const bumpCheckins: Row[] = [];
function addCheckins(
  sessionId: string,
  clubId: string,
  day: number,
  hour: string,
  ratio: number,
  manualCount: number,
) {
  const members = clubMemberships.filter(
    (m) => m.club_id === clubId && m.status === "approved",
  );
  const take = Math.round(members.length * ratio);
  const picked = members.slice(0, take);
  picked.forEach((m, i) => {
    const manual = i >= take - manualCount;
    bumpCheckins.push({
      session_id: sessionId,
      club_id: clubId,
      user_id: m.user_id as string,
      method: manual ? "manual" : "qr_gps",
      distance_m: manual ? null : Math.round(8 + rand() * 60),
      accuracy_m: manual ? null : Math.round(10 + rand() * 30),
      measured_at: manual ? null : rel(day, hour),
      server_received_at: rel(day, hour),
      manual_reason: manual
        ? "지하 타석이라 위치 정확도가 낮아 수동 확인"
        : null,
      approved_by: manual ? DEMO_ACCOUNTS.clubStaff.id : null,
    });
  });
}
addCheckins(SESSION.fairway1, CLUB.fairway, -26, "14:05", 0.7, 1);
addCheckins(SESSION.fairway2, CLUB.fairway, -12, "14:03", 0.78, 2);
addCheckins(SESSION.fairway3, CLUB.fairway, -5, "11:04", 0.74, 1);
addCheckins(SESSION.running1, CLUB.running, -7, "06:31", 0.8, 0);

// -----------------------------------------------------------------------------
// 활동 피드 (공개 게시물)
// -----------------------------------------------------------------------------
const posts: Row[] = [
  {
    id: uuid("9a", 1),
    club_id: CLUB.fairway,
    author_id: DEMO_ACCOUNTS.clubStaff.id,
    event_id: EVENT.fairway3,
    body: "스윙랩 제휴 라운딩 1회차 끝! 클리닉 덕분에 신입 부원들 드라이버 비거리가 눈에 띄게 늘었어요. 다음 회차는 2주 뒤입니다.",
    visibility: "public",
    is_demo: true,
    created_at: rel(-5, "16:10"),
  },
  {
    id: uuid("9a", 2),
    club_id: CLUB.running,
    author_id: uuid("ab", 2),
    event_id: EVENT.running1,
    body: "영하의 날씨에도 15명이 나왔습니다. 다음 주부터는 6시 40분 출발로 바뀌어요.",
    visibility: "public",
    is_demo: true,
    created_at: rel(-7, "08:00"),
  },
  {
    id: uuid("9a", 3),
    club_id: CLUB.band,
    author_id: uuid("ab", 3),
    event_id: null,
    body: "겨울 정기공연 셋리스트 확정했습니다. 합주실 대관 일정은 공지 채널 확인해주세요.",
    visibility: "public",
    is_demo: true,
    created_at: rel(-3, "21:00"),
  },
  {
    id: uuid("9a", 4),
    club_id: CLUB.photo,
    author_id: uuid("ab", 4),
    event_id: null,
    body: "12월 출사는 경복궁이었어요. 한복 입은 방문객이 많아 인물 사진 연습하기 좋았습니다. 학기말 사진전에 걸 작품은 이번 주까지 골라주세요.",
    visibility: "public",
    is_demo: true,
    created_at: rel(-2, "19:30"),
  },
  {
    id: uuid("9a", 5),
    club_id: CLUB.futsal,
    author_id: uuid("ab", 1),
    event_id: null,
    body: "서울 지역 대학 교류전 3경기 2승 1무로 마무리했습니다. 다음 학기 교류전 장소를 찾고 있어요.",
    visibility: "public",
    is_demo: true,
    created_at: rel(-4, "22:10"),
  },
  {
    id: uuid("9a", 6),
    club_id: CLUB.volunteer,
    author_id: uuid("ab", 7),
    event_id: null,
    body: "겨울방학 학습 캠프 멘토 18명이 모였어요. 1월 둘째 주부터 성북구 지역아동센터 세 곳에서 진행합니다.",
    visibility: "public",
    is_demo: true,
    created_at: rel(-1, "20:00"),
  },
  {
    id: uuid("9a", 7),
    club_id: CLUB.invest,
    author_id: uuid("ab", 5),
    event_id: null,
    body: "이번 주 세미나 주제는 2차전지 소재 기업 비교였습니다. 발표 자료는 부원 게시판에 올려두었어요.",
    visibility: "public",
    is_demo: true,
    created_at: rel(-6, "21:30"),
  },
  {
    id: uuid("9a", 8),
    club_id: CLUB.boardgame,
    author_id: uuid("ab", 6),
    event_id: null,
    body: "금요 모임에 신입 7명이 처음 왔어요. 다음 주에는 입문용 전략 게임 위주로 테이블을 꾸릴게요.",
    visibility: "public",
    is_demo: true,
    created_at: rel(-8, "23:00"),
  },
];

const platformAdmins: Row[] = [
  { user_id: DEMO_ACCOUNTS.admin.id, note: "데모 관리자 계정" },
];

// -----------------------------------------------------------------------------
// 내보내기: 삽입 순서 = 외래키 의존 순서
// -----------------------------------------------------------------------------
export const DEMO_TABLES: { table: string; rows: Row[] }[] = [
  { table: "schools", rows: schools },
  { table: "clubs", rows: clubs },
  { table: "club_memberships", rows: clubMemberships },
  { table: "businesses", rows: businesses },
  { table: "business_memberships", rows: businessMemberships },
  { table: "campaigns", rows: campaigns },
  { table: "partnerships", rows: partnerships },
  { table: "partnership_terms", rows: partnershipTerms },
  { table: "events", rows: events },
  { table: "bump_sessions", rows: bumpSessions },
  { table: "bump_checkins", rows: bumpCheckins },
  { table: "posts", rows: posts },
  { table: "platform_admins", rows: platformAdmins },
];

export function demoTable(name: string): Row[] {
  return DEMO_TABLES.find((t) => t.table === name)?.rows ?? [];
}
