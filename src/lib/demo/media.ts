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
};

/** 동아리 slug → 대표 사진 */
const CLUB_PHOTOS: Record<string, DemoPhoto> = {
  "fairway-golf": P.golf,
  "anam-fc": P.futsal,
  "anam-dawn-run": P.dawnRun,
  "seoul-sorimadang": P.band,
  "anam-bitdam": P.camera,
  "anam-invest": P.seminar,
  "seoul-dice": P.boardgame,
  "anam-ongi": P.hands,
};

/** 게시물 id → 사진 */
const POST_PHOTOS: Record<string, DemoPhoto> = {
  "9a000000-0000-4000-8000-000000000001": P.golf,
  "9a000000-0000-4000-8000-000000000002": P.groupRun,
  "9a000000-0000-4000-8000-000000000003": P.band,
  "9a000000-0000-4000-8000-000000000004": P.palace,
  "9a000000-0000-4000-8000-000000000005": P.futsal,
  "9a000000-0000-4000-8000-000000000006": P.hands,
  "9a000000-0000-4000-8000-000000000007": P.seminar,
  "9a000000-0000-4000-8000-000000000008": P.boardgame,
};

export const clubPhoto = (slug: string | null | undefined): DemoPhoto | null =>
  (slug && CLUB_PHOTOS[slug]) || null;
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
