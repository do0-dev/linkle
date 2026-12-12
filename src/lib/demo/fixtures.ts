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

// Phase 4 확장용 가상 부원 (같은 방식으로 성만 남김)
const EXTRA_USER_COUNT = 80;
const extraUsers: DemoUser[] = Array.from(
  { length: EXTRA_USER_COUNT },
  (_, i) => {
    const n = FILLER_COUNT + i + 1;
    return {
      id: uuid("ab", n),
      email: `member${String(n).padStart(3, "0")}@demo.linkle.test`,
      display_name: `${FAMILY[(i * 7 + 3) % FAMILY.length]}○○`,
      can_login: false,
      profile: {
        school_id: i % 3 === 2 ? null : SCHOOL.korea,
        major: null,
        bio: null,
        intent: "member",
        onboarded_at: rel(-120 + (i % 60), "12:00"),
      },
    };
  },
);
const extraOwner = (i: number) => extraUsers[i].id;

export const demoUsers: DemoUser[] = [
  ...namedUsers,
  ...fillerUsers,
  ...extraUsers,
];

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
    slug: "seoul-howling",
    name: "하울링",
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

// -----------------------------------------------------------------------------
// Phase 4 확장 동아리 (모두 가상). [키, slug, 이름, 분야, 연합 여부, 모집, 제휴 제안 받음, 부원 수, 창립, 한 줄, 소개, 태그, 인증]
// -----------------------------------------------------------------------------
type ExtraClub = {
  key: string;
  slug: string;
  name: string;
  category: string;
  inter: boolean;
  recruiting: boolean;
  partners: boolean;
  members: number;
  founded: number;
  short: string;
  description: string;
  tags: string[];
  verified: boolean;
  place: string;
};
const EXTRA_CLUBS: ExtraClub[] = [
  {
    key: "tennis",
    slug: "anam-second-serve",
    name: "세컨드서브",
    category: "sports",
    inter: false,
    recruiting: true,
    partners: true,
    members: 20,
    founded: 2014,
    short: "주 3회 아침 테니스, 입문 레슨반 운영",
    description:
      "월·수·금 아침 7시에 교내 코트에서 칩니다. 라켓이 없어도 첫 달은 동아리 라켓을 빌려 드려요. 학기마다 입문반과 랠리반을 나눠 운영합니다.",
    tags: ["테니스", "입문 환영", "아침 운동"],
    verified: true,
    place: "교내 테니스장",
  },
  {
    key: "dance",
    slug: "seoul-groove",
    name: "그루브",
    category: "culture_arts",
    inter: true,
    recruiting: true,
    partners: true,
    members: 26,
    founded: 2017,
    short: "서울 대학생 스트릿댄스 연합, 힙합·걸스힙합·팝핀",
    description:
      "장르별 팀으로 나눠 주 2회 연습하고, 학기 말에 쇼케이스를 엽니다. 처음 춤추는 분을 위한 기초반이 따로 있어요.",
    tags: ["스트릿댄스", "쇼케이스", "연합동아리"],
    verified: true,
    place: "안암 연습실",
  },
  {
    key: "startup",
    slug: "anam-launchpad",
    name: "론치패드",
    category: "academic",
    inter: false,
    recruiting: true,
    partners: true,
    members: 18,
    founded: 2019,
    short: "아이디어를 MVP까지, 고려대 창업 학회",
    description:
      "학기마다 3~4팀이 문제 정의부터 MVP, 사용자 인터뷰까지 진행합니다. 격주로 현직 창업가 특강과 데모데이를 엽니다.",
    tags: ["창업", "MVP", "데모데이"],
    verified: true,
    place: "안암 세미나실",
  },
  {
    key: "reading",
    slug: "anam-bookmark",
    name: "책갈피",
    category: "hobby",
    inter: false,
    recruiting: true,
    partners: true,
    members: 11,
    founded: 2020,
    short: "한 달에 한 권, 목요일 밤 독서 모임",
    description:
      "매달 함께 고른 책 한 권을 읽고 목요일 저녁에 이야기를 나눕니다. 다 못 읽어도 와서 듣기만 해도 괜찮아요.",
    tags: ["독서", "토론", "소모임"],
    verified: false,
    place: "안암 북카페",
  },
  {
    key: "climbing",
    slug: "seoul-hold",
    name: "홀드",
    category: "sports",
    inter: true,
    recruiting: true,
    partners: true,
    members: 15,
    founded: 2021,
    short: "실내 볼더링 연합, 화·토 정기 등반",
    description:
      "서울 실내 암장을 돌며 볼더링을 합니다. 처음 오시면 운영진이 기본 동작과 낙법부터 알려드려요.",
    tags: ["클라이밍", "볼더링"],
    verified: false,
    place: "안암 실내 암장",
  },
  {
    key: "swim",
    slug: "anam-mulgyeol",
    name: "물결",
    category: "sports",
    inter: false,
    recruiting: false,
    partners: true,
    members: 13,
    founded: 2008,
    short: "평일 저녁 수영, 마스터즈 대회 출전",
    description:
      "화·목 저녁 교내 수영장에서 레인을 나눠 훈련합니다. 매년 봄 대학 마스터즈 대회에 나갑니다.",
    tags: ["수영", "대회"],
    verified: true,
    place: "교내 수영장",
  },
  {
    key: "cycling",
    slug: "seoul-pedal",
    name: "페달",
    category: "sports",
    inter: true,
    recruiting: true,
    partners: true,
    members: 17,
    founded: 2018,
    short: "주말 한강·북악 라이딩 연합",
    description:
      "토요일 아침 한강 코스, 일요일 북악스카이웨이 코스를 번갈아 달립니다. 속도별로 조를 나눠 안전하게 움직여요.",
    tags: ["자전거", "라이딩", "주말"],
    verified: false,
    place: "안암역 2번 출구 앞",
  },
  {
    key: "baduk",
    slug: "anam-sudam",
    name: "수담",
    category: "hobby",
    inter: false,
    recruiting: true,
    partners: false,
    members: 7,
    founded: 2003,
    short: "바둑·오목 친목 모임, 초보 환영",
    description:
      "학생회관 동아리방에서 매주 화요일 저녁에 둡니다. 규칙만 알면 누구나 함께할 수 있어요.",
    tags: ["바둑", "친목"],
    verified: false,
    place: "학생회관 동아리방",
  },
  {
    key: "choir",
    slug: "anam-ullim",
    name: "울림",
    category: "culture_arts",
    inter: false,
    recruiting: false,
    partners: true,
    members: 23,
    founded: 1995,
    short: "혼성 합창단, 학기마다 정기 연주회",
    description:
      "소프라노·알토·테너·베이스 네 파트로 매주 두 번 연습합니다. 연말에는 교내 성탄 연주회를 열어요.",
    tags: ["합창", "연주회"],
    verified: true,
    place: "음악관 연습실",
  },
  {
    key: "film",
    slug: "anam-filmlog",
    name: "필름로그",
    category: "culture_arts",
    inter: false,
    recruiting: true,
    partners: true,
    members: 14,
    founded: 2016,
    short: "영화 보고 이야기하고, 단편도 찍어요",
    description:
      "격주로 영화를 함께 보고 이야기하는 감상반과, 학기마다 단편 한 편을 찍는 제작반이 있습니다.",
    tags: ["영화", "단편 제작"],
    verified: false,
    place: "인문관 시청각실",
  },
  {
    key: "dev",
    slug: "anam-commit",
    name: "커밋",
    category: "academic",
    inter: false,
    recruiting: true,
    partners: true,
    members: 21,
    founded: 2015,
    short: "웹·앱 개발 프로젝트 동아리",
    description:
      "기초 스터디와 팀 프로젝트로 나눠 활동합니다. 학기 말에는 프로젝트 발표회와 24시간 해커톤을 엽니다.",
    tags: ["개발", "해커톤", "프로젝트"],
    verified: true,
    place: "공학관 실습실",
  },
  {
    key: "debate",
    slug: "anam-nongaek",
    name: "논객",
    category: "academic",
    inter: false,
    recruiting: true,
    partners: false,
    members: 10,
    founded: 2010,
    short: "매주 수요일 정책 토론",
    description:
      "시사 주제로 찬반을 나눠 토론하고, 학기마다 대학 토론대회에 나갑니다.",
    tags: ["토론", "시사"],
    verified: false,
    place: "법학관 세미나실",
  },
  {
    key: "baking",
    slug: "seoul-banjuk",
    name: "반죽",
    category: "hobby",
    inter: true,
    recruiting: true,
    partners: true,
    members: 12,
    founded: 2022,
    short: "공유 주방에서 굽는 베이킹 연합",
    description:
      "한 달에 두 번 공유 주방을 빌려 빵과 쿠키를 굽고, 남은 건 지역 아동센터에 나눕니다.",
    tags: ["베이킹", "나눔"],
    verified: false,
    place: "안암 공유 주방",
  },
  {
    key: "hiking",
    slug: "anam-neungseon",
    name: "능선",
    category: "sports",
    inter: false,
    recruiting: true,
    partners: true,
    members: 16,
    founded: 2007,
    short: "격주 토요일 서울 근교 산행",
    description:
      "북한산·관악산·도봉산 등 서울 근교 산을 격주로 오릅니다. 방학에는 1박 2일 산행을 갑니다.",
    tags: ["등산", "주말"],
    verified: true,
    place: "정릉 탐방지원센터",
  },
  {
    key: "badminton",
    slug: "anam-shuttle",
    name: "셔틀",
    category: "sports",
    inter: false,
    recruiting: true,
    partners: true,
    members: 25,
    founded: 2005,
    short: "화·목 저녁 배드민턴, 교내 대회 주최",
    description:
      "체육관 코트 6면을 빌려 급수별로 경기합니다. 학기마다 교내 배드민턴 대회를 직접 엽니다.",
    tags: ["배드민턴", "교내 대회"],
    verified: true,
    place: "교내 체육관",
  },
  {
    key: "plogging",
    slug: "seoul-jupging",
    name: "줍깅",
    category: "volunteer",
    inter: true,
    recruiting: true,
    partners: true,
    members: 13,
    founded: 2021,
    short: "달리며 쓰레기 줍는 플로깅 연합",
    description:
      "한 달에 두 번 성북천·청계천을 걷거나 뛰며 쓰레기를 줍습니다. 모은 양은 사진으로 기록해요.",
    tags: ["플로깅", "환경"],
    verified: false,
    place: "성북천 산책로",
  },
  {
    key: "animal",
    slug: "anam-daon",
    name: "다온",
    category: "volunteer",
    inter: false,
    recruiting: true,
    partners: true,
    members: 9,
    founded: 2019,
    short: "유기동물 보호소 산책·청소 봉사",
    description:
      "격주 일요일에 경기 북부 보호소를 찾아 산책과 청소를 돕습니다. 이동은 함께 대절 차량으로 해요.",
    tags: ["유기동물", "봉사"],
    verified: true,
    place: "안암역 3번 출구 앞",
  },
  {
    key: "english",
    slug: "anam-talk-lounge",
    name: "토크라운지",
    category: "academic",
    inter: false,
    recruiting: true,
    partners: true,
    members: 12,
    founded: 2018,
    short: "교환학생과 함께하는 영어 회화 모임",
    description:
      "매주 금요일 오후 교환학생과 섞여 주제별 대화를 나눕니다. 실력보다 꾸준히 나오는 게 중요해요.",
    tags: ["영어", "교류"],
    verified: false,
    place: "국제관 라운지",
  },
  {
    key: "jazz",
    slug: "seoul-moderato",
    name: "모데라토",
    category: "culture_arts",
    inter: true,
    recruiting: false,
    partners: true,
    members: 10,
    founded: 2012,
    short: "재즈 앙상블 연합, 분기마다 클럽 공연",
    description:
      "피아노·베이스·드럼·관악 파트가 모여 스탠더드 곡을 연주합니다. 분기마다 작은 재즈 클럽에서 공연해요.",
    tags: ["재즈", "합주"],
    verified: false,
    place: "안암 합주실",
  },
  {
    key: "cooking",
    slug: "anam-hansot",
    name: "한솥",
    category: "hobby",
    inter: false,
    recruiting: true,
    partners: true,
    members: 8,
    founded: 2023,
    short: "자취생을 위한 한 끼 요리 모임",
    description:
      "자취하면서 해 먹기 좋은 요리를 같이 만들고 나눠 먹습니다. 레시피는 모아서 공유해요.",
    tags: ["요리", "자취"],
    verified: false,
    place: "안암 공유 주방",
  },
];

export const EXTRA_CLUB_IDS: Record<string, string> = Object.fromEntries(
  EXTRA_CLUBS.map((c, i) => [c.key, uuid("c1", 9 + i)]),
);
EXTRA_CLUBS.forEach((c, i) => {
  clubs.push({
    id: EXTRA_CLUB_IDS[c.key],
    slug: c.slug,
    name: c.name,
    short_description: c.short,
    description: c.description,
    school_id: c.inter ? null : SCHOOL.korea,
    is_intercollegiate: c.inter,
    region: "서울",
    category: c.category,
    tags: c.tags,
    visibility: "public",
    is_recruiting: c.recruiting,
    open_to_partnerships: c.partners,
    founded_year: c.founded,
    instagram_url: null,
    verification_status: c.verified ? "verified" : "unverified",
    is_demo: true,
    created_by: extraOwner(i),
  });
});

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

// 확장 동아리 부원 배정 (기존 배정과 별도의 의사난수 — 기존 데이터는 그대로)
const randExtra = prng(20261212);
const memberPool = [
  ...fillerUsers,
  ...extraUsers.slice(EXTRA_CLUBS.length + 8),
];
EXTRA_CLUBS.forEach((c, i) => {
  const clubId = EXTRA_CLUB_IDS[c.key];
  const ownerId = extraOwner(i);
  clubMemberships.push({
    id: uuid("cb", membershipSeq++),
    club_id: clubId,
    user_id: ownerId,
    role: "owner",
    status: "approved",
    joined_at: rel(-200, "12:00"),
    decided_at: rel(-200, "12:00"),
  });
  const offset = Math.floor(randExtra() * memberPool.length);
  const step = [7, 11, 13][i % 3];
  for (
    let k = 0, added = 0;
    added < c.members - 1 && k < memberPool.length;
    k++
  ) {
    const user = memberPool[(offset + k * step) % memberPool.length];
    if (
      clubMemberships.some((m) => m.club_id === clubId && m.user_id === user.id)
    )
      continue;
    clubMemberships.push({
      id: uuid("cb", membershipSeq++),
      club_id: clubId,
      user_id: user.id,
      role: added === 0 ? "manager" : "member",
      status: "approved",
      joined_at: rel(-160 + added * 2, "12:00"),
      decided_at: rel(-160 + added * 2, "12:00"),
    });
    added++;
  }
  // 몇몇 동아리에는 가입 신청 대기
  if (c.recruiting && i % 4 === 0) {
    const user = memberPool[(offset + 3) % memberPool.length];
    if (
      !clubMemberships.some(
        (m) => m.club_id === clubId && m.user_id === user.id,
      )
    ) {
      clubMemberships.push({
        id: uuid("cb", membershipSeq++),
        club_id: clubId,
        user_id: user.id,
        role: "member",
        status: "pending",
        message: "활동 일정 보고 신청했어요. 잘 부탁드려요!",
        joined_at: null,
        decided_at: null,
      });
    }
  }
});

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

// Phase 4 확장 업체 (모두 가상)
type ExtraBiz = {
  key: string;
  slug: string;
  name: string;
  category: string;
  short: string;
  description: string;
  verified: boolean;
};
const EXTRA_BUSINESSES: ExtraBiz[] = [
  {
    key: "greencourt",
    slug: "green-court",
    name: "그린코트 실내테니스",
    category: "sports_leisure",
    short: "안암 실내 테니스 코트·레슨",
    description:
      "실내 하드코트 2면을 운영합니다. 평일 오전 시간대 동아리 단체 이용을 환영해요.",
    verified: true,
  },
  {
    key: "movestudio",
    slug: "move-studio",
    name: "무브 댄스스튜디오",
    category: "venue_space",
    short: "거울·음향 갖춘 연습실 대관",
    description:
      "30평 연습실 두 곳을 시간 단위로 빌려드립니다. 공연 준비 동아리 야간 대관 문의가 많아요.",
    verified: true,
  },
  {
    key: "moimteo",
    slug: "moimteo-anam",
    name: "모임터 안암",
    category: "venue_space",
    short: "세미나룸·스터디룸 대관",
    description:
      "8인·20인 세미나룸과 빔프로젝터를 갖췄습니다. 학회·스터디 정기 모임 장소로 많이 찾으세요.",
    verified: false,
  },
  {
    key: "bookafternoon",
    slug: "book-afternoon",
    name: "책방 오후",
    category: "education_books",
    short: "음료를 파는 동네 책방",
    description:
      "인문·에세이 위주 동네 책방이에요. 작은 테이블 공간에서 독서 모임을 열 수 있습니다.",
    verified: false,
  },
  {
    key: "boulderie",
    slug: "boulderie",
    name: "볼더리 클라이밍",
    category: "sports_leisure",
    short: "초보 친화 실내 볼더링장",
    description:
      "초보 코스가 넉넉한 볼더링장입니다. 첫 방문 단체에는 강습과 장비 대여를 묶어 드려요.",
    verified: true,
  },
  {
    key: "breadlab",
    slug: "bread-lab",
    name: "브레드랩",
    category: "food_beverage",
    short: "당일 구운 빵과 구움과자",
    description:
      "매일 아침 구운 빵을 팝니다. 동아리 행사 간식 단체 주문을 받아요.",
    verified: true,
  },
  {
    key: "pixellab",
    slug: "pixel-lab",
    name: "픽셀랩",
    category: "it_electronics",
    short: "노트북·모니터 단기 대여",
    description:
      "노트북, 모니터, 촬영 장비를 하루 단위로 빌려드립니다. 해커톤·발표회 장비 대여가 많아요.",
    verified: false,
  },
];
export const EXTRA_BIZ_IDS: Record<string, string> = Object.fromEntries(
  EXTRA_BUSINESSES.map((b, i) => [b.key, uuid("b1", 7 + i)]),
);
const extraBizOwner = (i: number) => extraOwner(EXTRA_CLUBS.length + i);
EXTRA_BUSINESSES.forEach((b, i) => {
  businesses.push({
    id: EXTRA_BIZ_IDS[b.key],
    slug: b.slug,
    name: b.name,
    short_description: b.short,
    description: b.description,
    category: b.category,
    region: "서울",
    address: null,
    website_url: null,
    instagram_url: null,
    open_to_partnerships: true,
    verification_status: b.verified ? "verified" : "unverified",
    is_demo: true,
    created_by: extraBizOwner(i),
  });
  businessMemberships.push({
    id: uuid("bb", 7 + i),
    business_id: EXTRA_BIZ_IDS[b.key],
    user_id: extraBizOwner(i),
    role: "owner",
  });
});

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
// Phase 4 확장 캠페인
const C = EXTRA_BIZ_IDS;
export const EXTRA_CAMPAIGN = {
  greencourtMorning: uuid("ca", 8),
  moveNight: uuid("ca", 9),
  moimteoSeminar: uuid("ca", 10),
  bookafternoonClub: uuid("ca", 11),
  boulderieFirst: uuid("ca", 12),
  breadlabSnack: uuid("ca", 13),
  pixellabHackathon: uuid("ca", 14),
};
type CampaignSpec = {
  id: string;
  biz: string;
  ownerIdx: number;
  type: "product_sponsorship" | "venue_partnership";
  title: string;
  summary: string;
  description: string;
  offer: string;
  value: number | null;
  quantity: number | null;
  categories: string[];
  min: number | null;
  participants: number | null;
  sns: number;
  photos: number;
  slots: number | null;
  deadline: number;
  start: number;
  end: number;
};
const CAMPAIGN_SPECS: CampaignSpec[] = [
  {
    id: EXTRA_CAMPAIGN.greencourtMorning,
    biz: C.greencourt,
    ownerIdx: 0,
    type: "venue_partnership",
    title: "평일 오전 테니스 코트 동아리 대관",
    summary: "평일 오전 7~10시 코트 2면 대관 50% 할인",
    description:
      "평일 오전 시간에 정기 연습을 하는 테니스 동아리를 찾습니다. 코트 2면을 3시간 단위로 빌려드리고, 첫 달은 볼 박스를 무료로 드립니다.",
    offer: "코트 대관 50% 할인 + 첫 달 볼 무료",
    value: 240000,
    quantity: null,
    categories: ["sports"],
    min: 8,
    participants: 12,
    sns: 1,
    photos: 1,
    slots: 2,
    deadline: 3,
    start: 7,
    end: 60,
  },
  {
    id: EXTRA_CAMPAIGN.moveNight,
    biz: C.movestudio,
    ownerIdx: 1,
    type: "venue_partnership",
    title: "공연 준비 동아리 야간 연습실 지원",
    summary: "밤 10시 이후 연습실 월 4회 무료 대관",
    description:
      "쇼케이스·정기공연을 준비하는 동아리에 야간 연습실을 무료로 빌려드립니다. 공연 영상에 연습실 이름을 함께 소개해 주세요.",
    offer: "야간 연습실 월 4회 무료",
    value: 200000,
    quantity: null,
    categories: ["culture_arts"],
    min: 10,
    participants: 15,
    sns: 2,
    photos: 0,
    slots: 3,
    deadline: 12,
    start: 5,
    end: 45,
  },
  {
    id: EXTRA_CAMPAIGN.moimteoSeminar,
    biz: C.moimteo,
    ownerIdx: 2,
    type: "venue_partnership",
    title: "학회 정기 세미나 공간 지원",
    summary: "20인 세미나룸 학기 중 주 1회 30% 할인",
    description:
      "학기 중 매주 같은 시간에 세미나를 여는 학회·스터디를 찾습니다. 빔프로젝터와 화이트보드를 함께 쓰실 수 있어요.",
    offer: "20인 세미나룸 30% 할인",
    value: 150000,
    quantity: null,
    categories: ["academic"],
    min: 10,
    participants: 14,
    sns: 1,
    photos: 0,
    slots: 4,
    deadline: 5,
    start: 10,
    end: 100,
  },
  {
    id: EXTRA_CAMPAIGN.bookafternoonClub,
    biz: C.bookafternoon,
    ownerIdx: 3,
    type: "product_sponsorship",
    title: "독서 모임 이달의 책 지원",
    summary: "모임 인원만큼 이달의 책 20% 할인, 음료 1잔 무료",
    description:
      "책방에서 독서 모임을 여는 동아리에 이달의 책 할인과 음료를 드립니다. 모임 후기를 책방 계정에 태그해 주세요.",
    offer: "이달의 책 20% 할인 + 음료 1잔",
    value: 80000,
    quantity: 12,
    categories: ["hobby", "academic"],
    min: 5,
    participants: 8,
    sns: 1,
    photos: 2,
    slots: 2,
    deadline: 20,
    start: 4,
    end: 40,
  },
  {
    id: EXTRA_CAMPAIGN.boulderieFirst,
    biz: C.boulderie,
    ownerIdx: 4,
    type: "venue_partnership",
    title: "첫 볼더링 단체 체험",
    summary: "강습 1시간 + 암벽화 대여 포함 1일권 40% 할인",
    description:
      "클라이밍을 처음 해보는 동아리도 환영합니다. 강사가 기본 동작을 알려드리고 장비는 모두 빌려드려요.",
    offer: "강습 포함 1일권 40% 할인",
    value: 180000,
    quantity: null,
    categories: ["sports", "hobby"],
    min: 6,
    participants: 10,
    sns: 1,
    photos: 2,
    slots: 5,
    deadline: 26,
    start: 3,
    end: 50,
  },
  {
    id: EXTRA_CAMPAIGN.breadlabSnack,
    biz: C.breadlab,
    ownerIdx: 5,
    type: "product_sponsorship",
    title: "동아리 행사 간식 빵 협찬",
    summary: "행사 참여 인원만큼 구움과자 세트 제공 (최대 30인분)",
    description:
      "정기공연, 발표회, 봉사 등 동아리 행사 간식을 지원합니다. 수량은 행사 당일 Bump 참여 인원으로 맞춰요.",
    offer: "구움과자 세트",
    value: 90000,
    quantity: 30,
    categories: [],
    min: 8,
    participants: 20,
    sns: 1,
    photos: 2,
    slots: 6,
    deadline: 9,
    start: 5,
    end: 45,
  },
  {
    id: EXTRA_CAMPAIGN.pixellabHackathon,
    biz: C.pixellab,
    ownerIdx: 6,
    type: "product_sponsorship",
    title: "해커톤·발표회 장비 대여 지원",
    summary: "노트북 10대·모니터 5대 1일 무료 대여",
    description:
      "해커톤이나 프로젝트 발표회를 여는 동아리에 장비를 하루 빌려드립니다. 반납 상태 확인 후 다음 행사에도 이어서 지원할 수 있어요.",
    offer: "노트북 10대 + 모니터 5대 1일 대여",
    value: 300000,
    quantity: 15,
    categories: ["academic"],
    min: 10,
    participants: 20,
    sns: 1,
    photos: 3,
    slots: 2,
    deadline: 15,
    start: 14,
    end: 70,
  },
];
for (const c of CAMPAIGN_SPECS) {
  campaigns.push({
    id: c.id,
    business_id: c.biz,
    type: c.type,
    title: c.title,
    summary: c.summary,
    description: c.description,
    offer_items: c.offer,
    offer_value_krw: c.value,
    quantity: c.quantity,
    target_categories: c.categories,
    target_regions: ["서울"],
    min_members: c.min,
    target_participants: c.participants,
    sns_posts_required: c.sns,
    product_photos_required: c.photos,
    slots: c.slots,
    apply_deadline: rel(c.deadline),
    activity_start: rel(c.start),
    activity_end: rel(c.end),
    status: "open",
    is_demo: true,
    created_by: extraBizOwner(c.ownerIdx),
  });
}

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

// Phase 4 확장 제휴: 여러 단계가 보이도록 (제안 · 협의 · 확정 · 거절)
const X = EXTRA_CLUB_IDS;
const xOwner = (key: string) =>
  extraOwner(EXTRA_CLUBS.findIndex((c) => c.key === key));
const bOwner = (key: string) =>
  extraBizOwner(EXTRA_BUSINESSES.findIndex((b) => b.key === key));
export const EXTRA_PARTNERSHIP = {
  tennisCourt: uuid("da", 4),
  danceStudio: uuid("da", 5),
  startupPixel: uuid("da", 6),
  readingBook: uuid("da", 7),
  climbingBoulder: uuid("da", 8),
};
partnerships.push(
  {
    id: EXTRA_PARTNERSHIP.tennisCourt,
    club_id: X.tennis,
    business_id: C.greencourt,
    campaign_id: EXTRA_CAMPAIGN.greencourtMorning,
    type: "venue_partnership",
    title: "세컨드서브 × 그린코트 아침 정기 연습",
    message: "월·수·금 아침 7시부터 12명 정도 연습하려고 합니다.",
    initiated_by: "club",
    initiated_user_id: xOwner("tennis"),
    status: "proposed",
    is_demo: true,
  },
  {
    id: EXTRA_PARTNERSHIP.danceStudio,
    club_id: X.dance,
    business_id: C.movestudio,
    campaign_id: EXTRA_CAMPAIGN.moveNight,
    type: "venue_partnership",
    title: "그루브 × 무브 쇼케이스 야간 연습",
    message: "겨울 쇼케이스까지 매주 목요일 밤에 쓰고 싶어요.",
    initiated_by: "club",
    initiated_user_id: xOwner("dance"),
    status: "confirmed",
    confirmed_at: rel(-3, "18:00"),
    is_demo: true,
  },
  {
    id: EXTRA_PARTNERSHIP.startupPixel,
    club_id: X.startup,
    business_id: C.pixellab,
    campaign_id: EXTRA_CAMPAIGN.pixellabHackathon,
    type: "product_sponsorship",
    title: "론치패드 × 픽셀랩 데모데이 장비",
    message: "학기 말 데모데이 발표 장비를 빌리고 싶습니다.",
    initiated_by: "club",
    initiated_user_id: xOwner("startup"),
    status: "negotiating",
    is_demo: true,
  },
  {
    id: EXTRA_PARTNERSHIP.readingBook,
    club_id: X.reading,
    business_id: C.bookafternoon,
    campaign_id: EXTRA_CAMPAIGN.bookafternoonClub,
    type: "product_sponsorship",
    title: "책갈피 × 책방 오후 이달의 책",
    message: "목요일 저녁 모임을 책방에서 열고 싶어요.",
    initiated_by: "business",
    initiated_user_id: bOwner("bookafternoon"),
    status: "proposed",
    is_demo: true,
  },
  {
    id: EXTRA_PARTNERSHIP.climbingBoulder,
    club_id: X.climbing,
    business_id: C.boulderie,
    campaign_id: EXTRA_CAMPAIGN.boulderieFirst,
    type: "venue_partnership",
    title: "홀드 × 볼더리 신입 체험",
    message: "신입 부원 체험 날로 쓰고 싶습니다.",
    initiated_by: "club",
    initiated_user_id: xOwner("climbing"),
    status: "declined",
    is_demo: true,
  },
);
const term = (
  n: number,
  partnershipId: string,
  version: number,
  by: "club" | "business",
  userId: string,
  status: string,
  items: string,
  quantity: number | null,
  value: number | null,
  activity: number,
  participants: number,
  sns: number,
  photos: number,
  other: string | null,
  note: string | null,
  responded: string | null,
  respondedDay: number | null,
): Row => ({
  id: uuid("de", n),
  partnership_id: partnershipId,
  version,
  proposed_by: by,
  proposed_user_id: userId,
  status,
  sponsored_items: items,
  quantity,
  sponsorship_value_krw: value,
  activity_date: rel(activity),
  target_participants: participants,
  sns_posts_required: sns,
  product_photos_required: photos,
  other_conditions: other,
  submission_deadline: rel(activity + 10),
  note,
  responded_user_id: responded,
  responded_at: respondedDay === null ? null : rel(respondedDay, "18:00"),
});
partnershipTerms.push(
  term(
    5,
    EXTRA_PARTNERSHIP.tennisCourt,
    1,
    "club",
    xOwner("tennis"),
    "proposed",
    "평일 오전 코트 2면 50% 할인 + 첫 달 볼 무료",
    null,
    240000,
    8,
    12,
    1,
    1,
    null,
    null,
    null,
    null,
  ),
  term(
    6,
    EXTRA_PARTNERSHIP.danceStudio,
    1,
    "club",
    xOwner("dance"),
    "accepted",
    "목요일 밤 연습실 월 4회 무료",
    null,
    200000,
    6,
    15,
    2,
    0,
    "쇼케이스 영상 설명에 연습실 이름 표기",
    null,
    bOwner("movestudio"),
    -3,
  ),
  term(
    7,
    EXTRA_PARTNERSHIP.startupPixel,
    1,
    "club",
    xOwner("startup"),
    "superseded",
    "노트북 10대 + 모니터 5대 1일 대여",
    15,
    300000,
    18,
    20,
    1,
    3,
    null,
    null,
    bOwner("pixellab"),
    -1,
  ),
  term(
    8,
    EXTRA_PARTNERSHIP.startupPixel,
    2,
    "business",
    bOwner("pixellab"),
    "proposed",
    "노트북 8대 + 모니터 5대 1일 대여",
    13,
    260000,
    18,
    20,
    1,
    3,
    "반납 시 상태 확인서 작성",
    "노트북은 8대까지 가능해요. 대신 모니터는 그대로 드릴게요.",
    null,
    null,
  ),
  term(
    9,
    EXTRA_PARTNERSHIP.readingBook,
    1,
    "business",
    bOwner("bookafternoon"),
    "proposed",
    "이달의 책 20% 할인 + 음료 1잔",
    10,
    70000,
    6,
    8,
    1,
    2,
    null,
    null,
    null,
    null,
  ),
  term(
    10,
    EXTRA_PARTNERSHIP.climbingBoulder,
    1,
    "club",
    xOwner("climbing"),
    "proposed",
    "강습 포함 1일권 40% 할인",
    null,
    180000,
    4,
    10,
    1,
    2,
    null,
    null,
    null,
    null,
  ),
);
PARTNERSHIP_CURRENT_TERMS[EXTRA_PARTNERSHIP.danceStudio] = uuid("de", 6);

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

// Phase 4 확장 일정·Bump 세션: 동아리마다 지난 활동 1회(인증 기록 포함), 절반은 다가오는 활동
const ANAM = { lat: 37.5858, lng: 127.0286 };
type ExtraSession = {
  clubKey: string;
  title: string;
  day: number;
  hour: string;
  ratio?: number;
  partnershipId?: string;
  /** 원래 동아리(확장 목록 밖)의 세션이면 직접 지정 */
  club?: { id: string; owner: string; place: string; members: number };
};
const EXTRA_SESSIONS: ExtraSession[] = [
  {
    clubKey: "tennis",
    title: "수요 아침 랠리",
    day: -2,
    hour: "07:00",
    ratio: 0.75,
  },
  { clubKey: "tennis", title: "금요 아침 입문반", day: 2, hour: "07:00" },
  {
    clubKey: "dance",
    title: "쇼케이스 팀 연습",
    day: -1,
    hour: "20:00",
    ratio: 0.85,
  },
  {
    clubKey: "dance",
    title: "무브 제휴 야간 연습 1회차",
    day: 6,
    hour: "22:00",
    partnershipId: EXTRA_PARTNERSHIP.danceStudio,
  },
  {
    clubKey: "startup",
    title: "데모데이 리허설",
    day: -4,
    hour: "19:00",
    ratio: 0.7,
  },
  { clubKey: "startup", title: "현직 창업가 특강", day: 5, hour: "19:30" },
  {
    clubKey: "reading",
    title: "12월 책 모임",
    day: -6,
    hour: "19:30",
    ratio: 0.65,
  },
  {
    clubKey: "climbing",
    title: "토요 볼더링",
    day: -3,
    hour: "14:00",
    ratio: 0.6,
  },
  { clubKey: "climbing", title: "화요 저녁 등반", day: 3, hour: "19:00" },
  {
    clubKey: "swim",
    title: "목요 레인 훈련",
    day: -5,
    hour: "19:00",
    ratio: 0.7,
  },
  {
    clubKey: "cycling",
    title: "한강 라이딩 40km",
    day: -3,
    hour: "08:00",
    ratio: 0.55,
  },
  { clubKey: "cycling", title: "북악 라이딩", day: 4, hour: "08:00" },
  { clubKey: "baduk", title: "화요 대국", day: -2, hour: "18:30", ratio: 0.7 },
  {
    clubKey: "choir",
    title: "성탄 연주회 리허설",
    day: -1,
    hour: "18:00",
    ratio: 0.9,
  },
  { clubKey: "choir", title: "성탄 연주회", day: 10, hour: "19:00" },
  {
    clubKey: "film",
    title: "감상반 상영회",
    day: -8,
    hour: "19:00",
    ratio: 0.5,
  },
  {
    clubKey: "dev",
    title: "프로젝트 중간 발표",
    day: -2,
    hour: "19:00",
    ratio: 0.8,
  },
  { clubKey: "dev", title: "24시간 해커톤", day: 12, hour: "10:00" },
  {
    clubKey: "debate",
    title: "수요 정책 토론",
    day: -4,
    hour: "18:30",
    ratio: 0.6,
  },
  {
    clubKey: "baking",
    title: "크리스마스 쿠키 굽기",
    day: -5,
    hour: "14:00",
    ratio: 0.75,
  },
  {
    clubKey: "hiking",
    title: "북한산 백운대 산행",
    day: -7,
    hour: "08:30",
    ratio: 0.6,
  },
  { clubKey: "hiking", title: "관악산 연주대 산행", day: 7, hour: "08:30" },
  {
    clubKey: "badminton",
    title: "화요 급수별 경기",
    day: -2,
    hour: "19:00",
    ratio: 0.72,
  },
  { clubKey: "badminton", title: "교내 대회 예선", day: 8, hour: "13:00" },
  {
    clubKey: "plogging",
    title: "성북천 플로깅",
    day: -6,
    hour: "10:00",
    ratio: 0.65,
  },
  {
    clubKey: "animal",
    title: "보호소 산책 봉사",
    day: -7,
    hour: "09:00",
    ratio: 0.8,
  },
  { clubKey: "animal", title: "보호소 청소 봉사", day: 7, hour: "09:00" },
  {
    clubKey: "english",
    title: "금요 토크라운지",
    day: -1,
    hour: "16:00",
    ratio: 0.6,
  },
  {
    clubKey: "jazz",
    title: "분기 공연 합주",
    day: -9,
    hour: "20:00",
    ratio: 0.7,
  },
  {
    clubKey: "cooking",
    title: "자취 반찬 만들기",
    day: -4,
    hour: "18:00",
    ratio: 0.75,
  },
  // 원래 동아리들: 게시물을 올린 날의 활동
  {
    clubKey: "",
    title: "정기공연 합주",
    day: -3,
    hour: "18:00",
    ratio: 0.8,
    club: {
      id: CLUB.band,
      owner: uuid("ab", 3),
      place: "안암 합주실",
      members: 10,
    },
  },
  {
    clubKey: "",
    title: "12월 경복궁 출사",
    day: -2,
    hour: "13:00",
    ratio: 0.7,
    club: {
      id: CLUB.photo,
      owner: uuid("ab", 4),
      place: "경복궁 흥례문 앞",
      members: 13,
    },
  },
  {
    clubKey: "",
    title: "서울 대학 교류전",
    day: -4,
    hour: "15:00",
    ratio: 0.85,
    club: {
      id: CLUB.futsal,
      owner: uuid("ab", 1),
      place: "교내 풋살장",
      members: 19,
    },
  },
  {
    clubKey: "",
    title: "겨울 캠프 멘토 모임",
    day: -1,
    hour: "17:00",
    ratio: 0.75,
    club: {
      id: CLUB.volunteer,
      owner: uuid("ab", 7),
      place: "학생회관 세미나실",
      members: 12,
    },
  },
  {
    clubKey: "",
    title: "정기 세미나",
    day: -6,
    hour: "19:00",
    ratio: 0.8,
    club: {
      id: CLUB.invest,
      owner: uuid("ab", 5),
      place: "경영관 세미나실",
      members: 17,
    },
  },
  {
    clubKey: "",
    title: "금요 보드게임 모임",
    day: -8,
    hour: "19:00",
    ratio: 0.9,
    club: {
      id: CLUB.boardgame,
      owner: uuid("ab", 6),
      place: "안암 보드게임 카페",
      members: 9,
    },
  },
];
const extraCheckinPlan: [string, string, number, string, number][] = [];
EXTRA_SESSIONS.forEach((x, i) => {
  const ci = x.club
    ? i % 20
    : EXTRA_CLUBS.findIndex((c) => c.key === x.clubKey);
  const club = x.club
    ? { place: x.club.place, members: x.club.members }
    : EXTRA_CLUBS[ci];
  const clubId = x.club ? x.club.id : EXTRA_CLUB_IDS[x.clubKey];
  const owner = x.club ? x.club.owner : extraOwner(ci);
  const eventId = uuid("e1", 6 + i);
  const sessionId = uuid("f1", 6 + i);
  const past = x.day < 0;
  const [h, m] = x.hour.split(":").map(Number);
  const hh = (n: number) =>
    `${String(Math.min(23, Math.max(0, n))).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  const pos = {
    lat: ANAM.lat + ((ci % 5) - 2) * 0.0011,
    lng: ANAM.lng + ((ci % 4) - 1.5) * 0.0013,
  };
  events.push({
    id: eventId,
    club_id: clubId,
    partnership_id: x.partnershipId ?? null,
    title: x.title,
    description: null,
    starts_at: rel(x.day, x.hour),
    ends_at: rel(x.day, hh(h + 2)),
    place_name: club.place,
    visibility: "public",
    is_demo: true,
    created_by: owner,
  });
  bumpSessions.push({
    id: sessionId,
    club_id: clubId,
    event_id: eventId,
    partnership_id: x.partnershipId ?? null,
    title: x.title,
    place_name: club.place,
    center_lat: Number(pos.lat.toFixed(6)),
    center_lng: Number(pos.lng.toFixed(6)),
    radius_m: 120,
    max_accuracy_m: 100,
    opens_at: rel(x.day, hh(h - 0)),
    closes_at: rel(x.day, hh(h + 1)),
    expected_participants: Math.round(club.members * 0.7),
    status: past ? "ended" : "scheduled",
    started_at: past ? rel(x.day, x.hour) : null,
    ended_at: past ? rel(x.day, hh(h + 1)) : null,
    is_demo: true,
    created_by: owner,
  });
  if (past && x.ratio)
    extraCheckinPlan.push([sessionId, clubId, x.day, hh(h), x.ratio]);
});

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
for (const [sessionId, clubId, day, hour, ratio] of extraCheckinPlan) {
  addCheckins(
    sessionId,
    clubId,
    day,
    hour.replace(
      /:(\d\d)$/,
      (_, mm) => `:${String(Math.min(59, Number(mm) + 4)).padStart(2, "0")}`,
    ),
    ratio,
    0,
  );
}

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
    body: "영하의 날씨에도 14명이 나왔습니다. 다음 주부터는 6시 40분 출발로 바뀌어요.",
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
    body: "겨울방학 학습 캠프 멘토 모임에 9명이 모였어요. 1월 둘째 주부터 성북구 지역아동센터 세 곳에서 진행합니다.",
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

// Phase 4 확장 게시물 — 동아리마다 운영진이 쓴 자연스러운 소식
const EXTRA_POSTS: [string, string, number, string][] = [
  [
    "tennis",
    "오늘 아침 랠리반 15명 나왔어요. 바람이 세서 공이 자꾸 날아갔지만 다들 끝까지 쳤습니다. 금요일 입문반은 라켓 빌려드리니 빈손으로 오셔도 돼요.",
    -2,
    "09:10",
  ],
  [
    "tennis",
    "그린코트에 평일 오전 대관 제휴를 신청했어요. 결과 나오면 바로 공지할게요.",
    -1,
    "21:40",
  ],
  [
    "dance",
    "쇼케이스 D-17. 힙합팀 2절 동선 바꿨으니 영상 꼭 보고 오세요. 연습 끝나고 다 같이 먹은 떡볶이가 오늘의 하이라이트.",
    -1,
    "23:20",
  ],
  [
    "dance",
    "무브 스튜디오랑 야간 연습실 제휴가 확정됐어요! 다음 주 목요일 밤부터 거울 넓은 곳에서 연습합니다.",
    -3,
    "19:00",
  ],
  [
    "startup",
    "데모데이 리허설 끝. 세 팀 모두 발표 시간이 길어서 5분으로 줄이는 중입니다. 피드백 주신 선배님들 감사해요.",
    -4,
    "22:30",
  ],
  [
    "reading",
    "12월 책은 단편집이라 다들 좋아하는 작품이 달라서 이야기가 길어졌어요. 1월 책 후보는 투표 링크로 올려둘게요.",
    -6,
    "22:00",
  ],
  [
    "climbing",
    "토요 볼더링 9명 참여! 처음 온 두 분이 초록 문제를 완등했어요. 손바닥 까진 분들은 다음엔 초크 넉넉히 챙기세요.",
    -3,
    "18:20",
  ],
  [
    "swim",
    "목요 훈련 자유형 인터벌 10세트 완주. 봄 마스터즈 대회 계주 팀을 다음 주에 정합니다.",
    -5,
    "21:00",
  ],
  [
    "cycling",
    "한강 40km 라이딩 무사히 다녀왔어요. 반포에서 잠깐 쉬고 돌아오는 코스였는데 날씨가 딱 좋았습니다.",
    -3,
    "13:00",
  ],
  [
    "baduk",
    "화요 대국 결과 공유합니다. 이번 학기 리그 1위는 아직 안갯속이에요. 다음 주는 9줄 바둑 입문 시간도 있어요.",
    -2,
    "21:30",
  ],
  [
    "choir",
    "성탄 연주회 리허설 마쳤습니다. 테너 파트 고음 정말 좋아졌어요. 연주회 당일은 5시까지 음악관으로 와 주세요.",
    -1,
    "21:10",
  ],
  [
    "film",
    "감상반 상영회 끝나고 결말 해석으로 한 시간 넘게 이야기했어요. 제작반은 겨울방학 단편 시나리오를 받고 있습니다.",
    -8,
    "23:00",
  ],
  [
    "dev",
    "중간 발표 다섯 팀 모두 데모까지 성공! 해커톤 주제는 '캠퍼스 생활 불편 하나 해결하기'로 정했습니다.",
    -2,
    "22:40",
  ],
  [
    "debate",
    "이번 주 주제는 대학 등록금 동결 유지였어요. 반대 측 마지막 반론이 인상적이었습니다.",
    -4,
    "21:00",
  ],
  [
    "baking",
    "크리스마스 쿠키 120개 구워서 절반은 성북구 아동센터에 전달했어요. 오븐 두 대로 네 시간 걸렸습니다.",
    -5,
    "19:30",
  ],
  [
    "hiking",
    "백운대 정상 찍고 왔어요. 바위 구간이 얼어 있어서 천천히 내려왔습니다. 다음 산행은 관악산이에요.",
    -7,
    "17:40",
  ],
  [
    "badminton",
    "화요 경기 A·B조 결과 정리했어요. 교내 대회 신청은 다음 주 월요일까지 받습니다.",
    -2,
    "22:00",
  ],
  [
    "plogging",
    "성북천 2km 걸으며 쓰레기 봉투 6개 채웠어요. 담배꽁초가 제일 많았습니다.",
    -6,
    "13:30",
  ],
  [
    "animal",
    "보호소 강아지 열두 마리 산책시키고 왔어요. 겨울 담요 기부 받습니다. 동아리방에 두고 가셔도 돼요.",
    -7,
    "16:00",
  ],
  [
    "english",
    "이번 주 토크라운지에 교환학생 여섯 명이 함께했어요. 주제는 각 나라의 연말 풍경이었습니다.",
    -1,
    "19:00",
  ],
  [
    "jazz",
    "분기 공연 셋리스트 맞추는 중입니다. 이번엔 보사노바 곡을 하나 넣어 봤어요.",
    -9,
    "23:30",
  ],
  [
    "cooking",
    "자취 반찬 세 가지 만들었어요. 메추리알 장조림이 제일 반응 좋았고, 레시피는 공지에 올렸습니다.",
    -4,
    "21:20",
  ],
];
// 기존 동아리 추가 소식
const MORE_POSTS: [string, string, string, number, string][] = [
  [
    CLUB.fairway,
    DEMO_ACCOUNTS.clubStaff.id,
    "겨울방학 필드 라운딩 수요 조사합니다. 1월 셋째 주 평일로 생각하고 있어요. 신입 부원도 같이 가요.",
    -9,
    "20:30",
  ],
  [
    CLUB.futsal,
    uuid("ab", 1),
    "목요 정기 경기는 체육관 사정으로 30분 늦게 시작합니다. 7시 반까지 오세요.",
    -1,
    "12:10",
  ],
  [
    CLUB.running,
    uuid("ab", 2),
    "다음 주 수요일 러닝 후 아침은 학교 앞 국밥집이에요. 처음 오시는 분도 환영합니다.",
    -2,
    "22:15",
  ],
  [
    CLUB.invest,
    uuid("ab", 5),
    "모의투자 대회 최종 순위 나왔습니다. 수익률보다 리포트 논리로 평가받은 팀이 1등을 했어요.",
    -12,
    "18:00",
  ],
  [
    CLUB.volunteer,
    uuid("ab", 7),
    "캠프 교재 인쇄를 마쳤어요. 멘토 오리엔테이션은 다음 주 월요일 저녁입니다.",
    -10,
    "19:40",
  ],
  [
    CLUB.boardgame,
    uuid("ab", 6),
    "새로 들어온 협력 게임 두 개 테이블에 올려뒀어요. 규칙 설명은 운영진이 해 드립니다.",
    -3,
    "18:30",
  ],
];
let postSeq = 9;
EXTRA_POSTS.forEach(([key, body, day, time]) => {
  posts.push({
    id: uuid("9a", postSeq++),
    club_id: EXTRA_CLUB_IDS[key],
    author_id: extraOwner(EXTRA_CLUBS.findIndex((c) => c.key === key)),
    event_id: null,
    body,
    visibility: "public",
    is_demo: true,
    created_at: rel(day, time),
  });
});
MORE_POSTS.forEach(([clubId, authorId, body, day, time]) => {
  posts.push({
    id: uuid("9a", postSeq++),
    club_id: clubId,
    author_id: authorId,
    event_id: null,
    body,
    visibility: "public",
    is_demo: true,
    created_at: rel(day, time),
  });
});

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
