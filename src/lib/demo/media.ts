// 데모 화면용 사진. 모두 Unsplash License(무료) 사진이며, 실제 동아리·인물과 관계없는 이미지예요.
// 이미지 파일은 저장소에 두지 않고 Unsplash CDN 에서 불러온다 (Unsplash 권장 방식).
// 실서비스 데이터(is_demo = false)에는 쓰지 않는다.

export type DemoPhoto = {
  /** images.unsplash.com 의 사진 경로 (쿼리 없이) */
  src: string;
  alt: string;
  photographer: string;
  /** Unsplash 사진 페이지 */
  page: string;
};

const photo = (
  id: string,
  unsplashId: string,
  alt: string,
  photographer: string,
): DemoPhoto => ({
  src: `https://images.unsplash.com/${id}`,
  alt,
  photographer,
  page: `https://unsplash.com/photos/${unsplashId}`,
});

const P = {
  golf: photo(
    "photo-1632347639583-b77941b7282a",
    "80zLWijMVR4",
    "골프장 그린에서 퍼팅 연습을 하는 사람들",
    "Deanna Wong",
  ),
  futsal: photo(
    "photo-1630420598913-44208d36f9af",
    "LSOTmGcdaKQ",
    "실내 풋살장에서 경기하는 사람들",
    "Falaq Lazuardi",
  ),
  dawnRun: photo(
    "photo-1552674605-db6ffd4facb5",
    "oGv9xIl7DkY",
    "새벽 햇빛을 등지고 함께 달리는 러너들",
    "Fitsum Admasu",
  ),
  groupRun: photo(
    "photo-1739368732843-800f36a9b7d0",
    "k27fjLXCuuo",
    "강변 산책로를 함께 달리는 러닝크루",
    "Joshua Tsu",
  ),
  band: photo(
    "photo-1748282370444-9192da5d263e",
    "4ZDXuaI7y2U",
    "푸른 조명 아래 공연하는 밴드와 관객",
    "Baruk Granda",
  ),
  camera: photo(
    "photo-1562750129-d26f92f180dd",
    "J7X3D3RAr9Q",
    "서울 남산골 한옥마을에서 카메라로 촬영하는 사람",
    "Cyprien Delaporte",
  ),
  palace: photo(
    "photo-1724322727370-da4b1fcd8fc0",
    "zToMRvih7fs",
    "경복궁 근정전 앞에 모인 한복 차림의 사람들",
    "Paul Bill",
  ),
  seminar: photo(
    "photo-1758270704524-596810e891b5",
    "NGLWZV4xOPg",
    "강의실에서 세미나를 듣는 학생들",
    "Vitaly Gariev",
  ),
  boardgame: photo(
    "photo-1676385816437-51db716d18b2",
    "7gagNAbWocg",
    "간식을 두고 보드게임을 하는 사람들",
    "2H Media",
  ),
  hands: photo(
    "photo-1582213782179-e0d53f98f2ca",
    "Zyx1bK9mqmA",
    "둥글게 모여 손을 포갠 사람들",
    "Hannah Busing",
  ),
  // 업체
  putting: photo(
    "photo-1763111529348-311859d51d22",
    "xTVd_Hh9sj4",
    "실내 퍼팅 연습 매트와 골프공",
    "Chiputt Golf",
  ),
  pourOver: photo(
    "photo-1764555470026-68c2bd8e200e",
    "K_fBw528-Bg",
    "드리퍼로 커피를 내리는 모습",
    "juan saav",
  ),
  protein: photo(
    "photo-1775199603318-7f8a9a63b40d",
    "PSiWzYyLwuQ",
    "단백질 보충제 통과 셰이커",
    "Alex Saks",
  ),
  sportswear: photo(
    "photo-1615387085385-f3c37037cde6",
    "E-HfF2S0S8E",
    "펼쳐 놓은 운동복",
    "Munbaik Cycling Clothing",
  ),
  pens: photo(
    "photo-1774878520736-6cacbcce1b7b",
    "ddAn2tozJvk",
    "진열대에 꽂힌 색색의 펜",
    "Caroline",
  ),
  banchan: photo(
    "photo-1562571708-527276a391ac",
    "NOAzwcMzZJA",
    "용기에 담긴 반찬과 도시락",
    "Kim Deachul",
  ),
  // Phase 4 확장 동아리
  danceStage: photo(
    "photo-1621976360623-004223992275",
    "xJFbvG1edaM",
    "무대에서 함께 춤추는 댄스 크루",
    "Maick Maciel",
  ),
  laptopTable: photo(
    "photo-1522071820081-009f0129c71c",
    "QckxruozjRg",
    "한 테이블에 모여 노트북으로 작업하는 사람들",
    "Annie Spratt",
  ),
  booksTable: photo(
    "photo-1763896081109-ed6bf56ae955",
    "7C2JUQRJ5hE",
    "테이블에 둘러앉아 책을 펼친 손들",
    "Bill Ringer",
  ),
  bouldering: photo(
    "photo-1564769662533-4f00a87b4056",
    "NY1D4Zni7fc",
    "실내 암장에서 볼더링 하는 사람",
    "Yns Plt",
  ),
  swimLane: photo(
    "photo-1792704757081-2905af0440d6",
    "BGoAu7rBHYk",
    "실내 수영장 레인에서 자유형으로 헤엄치는 사람",
    "Thomas Rodriguez",
  ),
  cyclists: photo(
    "photo-1735216228027-fe31c23474ce",
    "dsIyg_6406g",
    "해 질 녘 자전거 도로를 달리는 라이더들",
    "David Dvořáček",
  ),
  baduk: photo(
    "photo-1727597900959-f33a05f89aa6",
    "gHCz2FS3PsU",
    "마루에 앉아 바둑을 두는 두 사람",
    "sq lim",
  ),
  singers: photo(
    "photo-1548795835-264877304664",
    "ZhTYr3YKgqQ",
    "붉은 조명 아래 노래하는 합창단",
    "Joshua Hanson",
  ),
  filmSet: photo(
    "photo-1632187981988-40f3cbaeef5e",
    "xKfS7Hll0Ck",
    "카메라와 조명을 세워 촬영하는 사람들",
    "Jakob Owens",
  ),
  codingRoom: photo(
    "photo-1504384308090-c894fdcc538d",
    "QBpZGqEMsKg",
    "넓은 공간에서 노트북으로 작업하는 사람들",
    "Alex Kotliarskyi",
  ),
  discussion: photo(
    "photo-1515187029135-18ee286d815b",
    "cw-cj_nFa14",
    "둘러앉아 의견을 나누는 사람들",
    "Antenna",
  ),
  cookies: photo(
    "photo-1499636136210-6f4ee915583e",
    "OfdDiqx8Cz8",
    "갓 구운 초콜릿 칩 쿠키",
    "Jennifer Pallian",
  ),
  hikers: photo(
    "photo-1627545987039-1a9ab41214d8",
    "uTEUQ2b5iI4",
    "배낭을 메고 숲길을 걷는 사람들",
    "Lukas Allspach",
  ),
  badminton: photo(
    "photo-1626224583764-f87db24ac4ea",
    "rjWfNR_AC5g",
    "실내 코트에서 점프 스매시를 하는 배드민턴 선수",
    "Muktasim Azlan",
  ),
  cleanup: photo(
    "photo-1758599669406-d5179ccefcb9",
    "NGdaKKVt4w0",
    "쓰레기 봉투를 들고 모인 봉사자들",
    "Vitaly Gariev",
  ),
  puppy: photo(
    "photo-1594004844563-536a03a6e532",
    "O3L9n7_QI70",
    "사람 손에 턱을 기댄 강아지",
    "Madeline Bowen",
  ),
  cafeTalk: photo(
    "photo-1543269865-cbf427effbad",
    "-uHVRvDr7pg",
    "카페 테이블에서 웃으며 대화하는 사람들",
    "Brooke Cagle",
  ),
  saxophone: photo(
    "photo-1415201364774-f6f0bb35f28f",
    "dBWvUqBoOU8",
    "무대 조명 아래 색소폰 연주",
    "Jens Thekkeveettil",
  ),
  kitchen: photo(
    "photo-1556911261-6bd341186b2f",
    "n4ymhyyFY7A",
    "주방에서 함께 요리하는 두 사람",
    "Jason Briscoe",
  ),
  // Phase 4 확장 업체
  courtAerial: photo(
    "photo-1711290453815-43c5651e8ac8",
    "32-ViL_rAEk",
    "위에서 내려다본 테니스 코트",
    "Julius Hildebrandt",
  ),
  mirrorStudio: photo(
    "photo-1524594152303-9fd13543fe6e",
    "3ckWUnaCxzc",
    "거울 앞 연습실에서 춤추는 사람들",
    "Danielle Cerullo",
  ),
  seminarRoom: photo(
    "photo-1563461660947-507ef49e9c47",
    "XZkk5xT8Xrk",
    "세미나실에 모여 노트북을 펼친 사람들",
    "Product School",
  ),
  bookCafe: photo(
    "photo-1787813583720-74334b9c63e1",
    "90TKN9SIxCc",
    "책장과 둥근 테이블이 있는 책방 카페",
    "JAEGON LEE",
  ),
  climbingWall: photo(
    "photo-1659666287295-7da26c3f80d4",
    "e5Xx0A7Vbng",
    "알록달록한 홀드가 붙은 클라이밍 벽",
    "Se. Tsuchiya",
  ),
  breadShelf: photo(
    "photo-1568254183919-78a4f43a2877",
    "go3DT3PpIw4",
    "진열장에 놓인 갓 구운 빵",
    "Yeh Xintong",
  ),
  // Phase 4 게시물
  racket: photo(
    "photo-1723980839963-59b4a79f5b9a",
    "OJei-luZvO4",
    "코트 위에 놓인 테니스 라켓과 공",
    "Denis Zelenykh",
  ),
  cookieRack: photo(
    "photo-1767339300211-00be83435c63",
    "QoAjF_FKG1s",
    "식힘망 위의 초콜릿 칩 쿠키",
    "Stanley Kustamin",
  ),
  rangeBalls: photo(
    "photo-1656799273164-3e499b47cded",
    "1oZamY4tkbw",
    "연습장 잔디 위에 쏟아진 골프공과 아이언",
    "Daniel Stenholm",
  ),
  tutoring: photo(
    "photo-1554721299-e0b8aa7666ce",
    "zRwXf6PizEo",
    "책을 펴고 함께 공부하는 아이들",
    "Andrew Ebrahim",
  ),
  boardMap: photo(
    "photo-1585504198199-20277593b94f",
    "NrS53eUKgiE",
    "테이블 위에 펼친 전략 보드게임",
    "Karthik Balakrishnan",
  ),
  meetingChairs: photo(
    "photo-1628062699790-7c45262b82b4",
    "RNsKphkdBTk",
    "세미나실 테이블과 의자",
    "Michael Fousert",
  ),
  // 게시물 사진 (모두 직접 열어 보고 고름)
  bandRooftop: photo(
    "photo-1571175420116-85215701a9cf",
    "brtzcBHt8e8",
    "야외에서 합주하는 밴드",
    "Mohamed Jamil Latrach",
  ),
  danceBlur: photo(
    "photo-1568557412756-7d219873dd11",
    "drIebcFZqpE",
    "붉은 조명 아래 춤추는 사람들",
    "jurien huggins",
  ),
  pitchStage: photo(
    "photo-1505373877841-8d25f7d46678",
    "bzdhc5b3Bxs",
    "큰 화면 앞에서 발표하는 사람과 청중",
    "Teemu Paananen",
  ),
  picnicReading: photo(
    "photo-1460518451285-97b6aa326961",
    "omeaHbEFlN4",
    "나무 테이블에서 책을 읽고 메모하는 사람들",
    "Alexis Brown",
  ),
  ropeClimb: photo(
    "photo-1501450626433-39bbf117090e",
    "G2QYE9czCEw",
    "실내 암벽을 오르는 사람",
    "roya ann miller",
  ),
  laneSwim: photo(
    "photo-1519315901367-f34ff9154487",
    "ZbbhkQ0M2AM",
    "레인을 따라 자유형으로 헤엄치는 사람",
    "Marcus Ng",
  ),
  parkRide: photo(
    "photo-1710307388336-aba025a0e93d",
    "n4R3CBxjxWw",
    "나무 사이 도로를 달리는 라이더들",
    "QZheng W",
  ),
  choirHall: photo(
    "photo-1686724641874-155f7153af1c",
    "3amOzyfE41M",
    "무대에 서서 노래하는 합창단",
    "Alex Cooper",
  ),
  cinemaScreen: photo(
    "photo-1688678004647-945d5aaf91c1",
    "3OJHargMpX8",
    "어두운 상영관에서 화면을 보는 사람들",
    "Zhyar Ibrahim",
  ),
  whiteboard: photo(
    "photo-1532622785990-d2c36a76f5a6",
    "26MJGnCM0Wc",
    "화이트보드에 화면 구성을 그리는 손",
    "Kaleidico",
  ),
  shuttles: photo(
    "photo-1748323850985-80e5cd0a1b4e",
    "sURl3RaOAzU",
    "라켓 위에 놓인 셔틀콕",
    "Tony Chen",
  ),
  trashPick: photo(
    "photo-1758599668426-1cf242bb7667",
    "0tPD48uD9Fk",
    "장갑을 끼고 쓰레기를 줍는 사람",
    "Vitaly Gariev",
  ),
  dogWalk: photo(
    "photo-1782218948504-2fe2efd680a7",
    "XQRTTqqYjOI",
    "공원 길에서 강아지를 산책시키는 사람들",
    "Age Cymru",
  ),
  mingle: photo(
    "photo-1751139846116-8c4bc6b64eea",
    "bCMpeLcfWPw",
    "웃으며 대화하는 사람들",
    "Dwayne joe",
  ),
  jazzStage: photo(
    "photo-1541804627596-3b5b9ef58c93",
    "FU1KddSIIR4",
    "무대에서 연주하는 재즈 밴드",
    "Alex Zamora",
  ),
  chopping: photo(
    "photo-1653233797467-1a528819fd4f",
    "S2Eql9vHN3o",
    "도마 위에서 채소를 써는 손",
    "Or Hakim",
  ),
  ridge: photo(
    "photo-1684067381786-f9e0ea1891a0",
    "DsNsmCB3bvc",
    "바위 능선이 이어진 산",
    "Sung Jin Cho",
  ),
};

/** 동아리 slug → 대표 사진 */
const CLUB_PHOTOS: Record<string, DemoPhoto> = {
  "fairway-golf": P.golf,
  "anam-fc": P.futsal,
  "anam-dawn-run": P.dawnRun,
  "seoul-howling": P.band,
  "anam-bitdam": P.camera,
  "anam-invest": P.seminar,
  "seoul-dice": P.boardgame,
  "anam-ongi": P.hands,
  "anam-second-serve": P.racket,
  "seoul-groove": P.danceStage,
  "anam-launchpad": P.laptopTable,
  "anam-bookmark": P.booksTable,
  "seoul-hold": P.bouldering,
  "anam-mulgyeol": P.swimLane,
  "seoul-pedal": P.cyclists,
  "anam-sudam": P.baduk,
  "anam-ullim": P.singers,
  "anam-filmlog": P.filmSet,
  "anam-commit": P.codingRoom,
  "anam-nongaek": P.discussion,
  "seoul-banjuk": P.cookies,
  "anam-neungseon": P.hikers,
  "anam-shuttle": P.badminton,
  "seoul-jupging": P.cleanup,
  "anam-daon": P.puppy,
  "anam-talk-lounge": P.cafeTalk,
  "seoul-moderato": P.saxophone,
  "anam-hansot": P.kitchen,
};

/** 업체 slug → 대표 사진 */
const BUSINESS_PHOTOS: Record<string, DemoPhoto> = {
  "swinglab-anam": P.putting,
  "morning-brew": P.pourOver,
  "fiton-protein": P.protein,
  "on-the-court": P.sportswear,
  "book-and-note": P.pens,
  "haru-hanki": P.banchan,
  "green-court": P.courtAerial,
  "move-studio": P.mirrorStudio,
  "moimteo-anam": P.seminarRoom,
  "book-afternoon": P.bookCafe,
  boulderie: P.climbingWall,
  "bread-lab": P.breadShelf,
};

/** 프로필 사진(아바타)은 이름으로 찾는다 — 데모 동아리·업체 이름은 겹치지 않는다 */
const BY_NAME: Record<string, DemoPhoto> = {
  페어웨이: P.golf,
  "안암 FC": P.futsal,
  새벽달리기: P.dawnRun,
  하울링: P.band,
  빛담: P.camera,
  "안암 투자연구회": P.seminar,
  주사위: P.boardgame,
  온기: P.hands,
  "스윙랩 스크린골프": P.putting,
  "모닝브루 커피": P.pourOver,
  "핏온 프로틴": P.protein,
  온더코트: P.sportswear,
  북앤노트: P.pens,
  하루한끼: P.banchan,
  세컨드서브: P.racket,
  그루브: P.danceStage,
  론치패드: P.laptopTable,
  책갈피: P.booksTable,
  홀드: P.bouldering,
  물결: P.swimLane,
  페달: P.cyclists,
  수담: P.baduk,
  울림: P.singers,
  필름로그: P.filmSet,
  커밋: P.codingRoom,
  논객: P.discussion,
  반죽: P.cookies,
  능선: P.hikers,
  셔틀: P.badminton,
  줍깅: P.cleanup,
  다온: P.puppy,
  토크라운지: P.cafeTalk,
  모데라토: P.saxophone,
  한솥: P.kitchen,
  "그린코트 실내테니스": P.courtAerial,
  "무브 댄스스튜디오": P.mirrorStudio,
  "모임터 안암": P.seminarRoom,
  "책방 오후": P.bookCafe,
  "볼더리 클라이밍": P.climbingWall,
  브레드랩: P.breadShelf,
};

/** 게시물 id → 사진 */
const POST_PHOTOS: Record<string, DemoPhoto> = {
  "9a000000-0000-4000-8000-000000000001": P.rangeBalls,
  "9a000000-0000-4000-8000-000000000002": P.groupRun,
  "9a000000-0000-4000-8000-000000000004": P.palace,
  "9a000000-0000-4000-8000-000000000006": P.tutoring,
  "9a000000-0000-4000-8000-000000000007": P.meetingChairs,
  "9a000000-0000-4000-8000-000000000008": P.boardMap,
  "9a000000-0000-4000-8000-000000000023": P.cookieRack,
  "9a000000-0000-4000-8000-000000000024": P.ridge,
  "9a000000-0000-4000-8000-000000000003": P.bandRooftop,
  "9a000000-0000-4000-8000-000000000011": P.danceBlur,
  "9a000000-0000-4000-8000-000000000013": P.pitchStage,
  "9a000000-0000-4000-8000-000000000014": P.picnicReading,
  "9a000000-0000-4000-8000-000000000015": P.ropeClimb,
  "9a000000-0000-4000-8000-000000000016": P.laneSwim,
  "9a000000-0000-4000-8000-000000000017": P.parkRide,
  "9a000000-0000-4000-8000-000000000019": P.choirHall,
  "9a000000-0000-4000-8000-000000000020": P.cinemaScreen,
  "9a000000-0000-4000-8000-000000000021": P.whiteboard,
  "9a000000-0000-4000-8000-000000000025": P.shuttles,
  "9a000000-0000-4000-8000-000000000026": P.trashPick,
  "9a000000-0000-4000-8000-000000000027": P.dogWalk,
  "9a000000-0000-4000-8000-000000000028": P.mingle,
  "9a000000-0000-4000-8000-000000000029": P.jazzStage,
  "9a000000-0000-4000-8000-000000000030": P.chopping,
};

export const clubPhoto = (slug: string | null | undefined): DemoPhoto | null =>
  (slug && CLUB_PHOTOS[slug]) || null;
export const businessPhoto = (
  slug: string | null | undefined,
): DemoPhoto | null => (slug && BUSINESS_PHOTOS[slug]) || null;
export const orgPhotoByName = (name: string): DemoPhoto | null =>
  BY_NAME[name.trim()] ?? null;
export const postPhoto = (id: string): DemoPhoto | null =>
  POST_PHOTOS[id] ?? null;

/** next/image loader — Unsplash(imgix) 가 크기·포맷을 맞춰준다. */
export function unsplashLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  return `${src}?w=${width}&q=${quality ?? 70}&auto=format&fit=crop`;
}
