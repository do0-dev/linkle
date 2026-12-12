// 체험 모드 상태. 실서비스 DB 스키마(supabase/migrations)를 화면에 필요한 만큼 단순화한 구조다.
// 데이터는 방문자 기기(localStorage)에만 저장되며 서버로 전송되지 않는다.
import type { ActiveContext } from "@/lib/domain/context";
import type {
  BusinessCategory,
  ClubCategory,
  PartnershipType,
} from "@/lib/domain/labels";
import type { PartnershipStatus, PartySide } from "@/lib/domain/partnership";

export type DMembership = {
  id: string;
  clubId: string;
  userId: string;
  role: "owner" | "manager" | "member";
  status: "pending" | "approved" | "rejected" | "left";
  message: string | null;
  at: string;
};

export type DPartnership = {
  id: string;
  clubId: string;
  businessId: string;
  campaignId: string | null;
  type: PartnershipType;
  title: string;
  message: string | null;
  initiatedBy: PartySide;
  status: PartnershipStatus;
  currentTermsId: string | null;
  confirmedAt: string | null;
  completedAt: string | null;
  closedReason: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TermsInput = {
  sponsoredItems: string;
  quantity: number | null;
  valueKrw: number | null;
  activityDate: string | null;
  targetParticipants: number | null;
  snsPosts: number;
  productPhotos: number;
  otherConditions: string | null;
  submissionDeadline: string | null;
  note: string | null;
};

export type DTerms = TermsInput & {
  id: string;
  partnershipId: string;
  version: number;
  proposedBy: PartySide;
  status: "proposed" | "accepted" | "rejected" | "superseded";
  createdAt: string;
  respondedAt: string | null;
};

export type DHistory = {
  id: string;
  partnershipId: string;
  from: PartnershipStatus | null;
  to: PartnershipStatus;
  side: PartySide | null;
  note: string | null;
  at: string;
};

export type DReport = {
  partnershipId: string;
  status: "draft" | "submitted" | "revision_requested" | "approved";
  summary: string;
  selfReach: number | null;
  selfNote: string | null;
  feedback: string | null;
  revisionCount: number;
  submittedAt: string | null;
  reviewedAt: string | null;
};

export type DEvidence = {
  id: string;
  partnershipId: string;
  type: "product_photo" | "group_photo" | "sns_post";
  url: string | null;
  image: string | null; // 축소한 data URL (기기 내 저장)
  caption: string | null;
  at: string;
};

export type DMessage = {
  id: string;
  partnershipId: string;
  side: PartySide;
  author: string;
  body: string;
  at: string;
};

export type DSession = {
  id: string;
  clubId: string;
  partnershipId: string | null;
  title: string;
  placeName: string | null;
  lat: number | null;
  lng: number | null;
  radiusM: number;
  maxAccuracyM: number;
  opensAt: string;
  closesAt: string;
  expected: number | null;
  status: "scheduled" | "active" | "ended" | "cancelled";
  startedAt: string | null;
  endedAt: string | null;
  /** 체험용: 활동 장소 좌표가 없으면 첫 위치 측정 지점을 활동 장소로 사용 (화면에 명시) */
  anchorOnFirstCheckin: boolean;
  /** 다른 기기의 운영진 QR로 알게 된 세션 */
  external: boolean;
  /** 흔들어서 Bump(QR 없이 위치만 확인) 허용 여부. 없으면 허용 */
  allowShake?: boolean;
};

export type DCheckin = {
  id: string;
  sessionId: string;
  clubId: string;
  userId: string;
  /** qr_gps: QR+위치, shake_gps: 흔들기+위치(QR 없음), manual: 운영진 수동 승인 */
  method: "qr_gps" | "shake_gps" | "manual";
  distanceM: number | null;
  accuracyM: number | null;
  at: string;
  manualReason: string | null;
  approvedBy: string | null;
};

export type DManualRequest = {
  id: string;
  sessionId: string;
  clubId: string;
  userId: string;
  reason: string;
  status: "pending" | "approved" | "rejected";
  at: string;
  decidedAt: string | null;
  note: string | null;
};

export type DCampaign = {
  id: string;
  businessId: string;
  title: string;
  type: PartnershipType;
  summary: string;
  description: string | null;
  offerItems: string;
  offerValueKrw: number | null;
  quantity: number | null;
  targetCategories: ClubCategory[];
  targetRegions: string[];
  minMembers: number | null;
  targetParticipants: number | null;
  snsPostsRequired: number;
  productPhotosRequired: number;
  slots: number | null;
  applyDeadline: string | null;
  activityStart: string | null;
  activityEnd: string | null;
  status: "open" | "closed";
  createdAt: string;
};

export type DNotification = {
  id: string;
  to: string;
  title: string;
  body: string | null;
  link: string | null;
  at: string;
  read: boolean;
};

export type DemoState = {
  v: 2;
  createdAt: string;
  role: ActiveContext;
  memberships: DMembership[];
  partnerships: DPartnership[];
  terms: DTerms[];
  history: DHistory[];
  reports: DReport[];
  evidence: DEvidence[];
  messages: DMessage[];
  sessions: DSession[];
  checkins: DCheckin[];
  manualRequests: DManualRequest[];
  campaigns: DCampaign[];
  notifications: DNotification[];
  /** 동아리 활동 게시물 (예시 게시물 포함, 운영진이 작성·수정·삭제) */
  posts: DPost[];
  /** 관심 저장: 계정(역할 문자열)별 동아리·업체 id */
  favorites: Record<string, { clubs: string[]; businesses: string[] }>;
  /** 게시물 좋아요: 게시물 id → 누른 사람 키 (체험 계정은 역할 문자열, 예시 부원은 "u:<id>") */
  likes: Record<string, string[]>;
  /** 게시물 댓글 */
  comments: DComment[];
  seq: number;
};

export type DComment = {
  id: string;
  postId: string;
  authorId: string;
  /** 쓴 사람 키 (likes 와 같은 규칙). 자기 댓글만 지울 수 있다 */
  authorKey: string;
  body: string;
  createdAt: string;
};

export type DPost = {
  id: string;
  clubId: string;
  authorId: string;
  body: string;
  /** 사용자가 올린 사진(축소된 data URL). 예시 게시물 사진은 media.ts 의 postPhoto(id) */
  image: string | null;
  createdAt: string;
  editedAt: string | null;
  isDemo: boolean;
};

export type OrgRef = {
  id: string;
  slug: string;
  name: string;
  category: ClubCategory | BusinessCategory;
  region: string;
};
