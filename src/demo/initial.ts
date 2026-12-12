import {
  CLUB,
  DEMO_ACCOUNTS,
  PARTNERSHIP,
  PARTNERSHIP_CURRENT_TERMS,
} from "@/lib/demo/fixtures";
import type { PartnershipStatus, PartySide } from "@/lib/domain/partnership";
import type { PartnershipType } from "@/lib/domain/labels";
import { MEMBER_ID, resolvedFixture } from "./directory";
import type { DemoState, DHistory, DSession } from "./types";

const num = (v: unknown) => (v == null ? null : Number(v));
const str = (v: unknown) => (v == null ? null : String(v));

export const DEMO_TRY_SESSION_ID = "f1000000-0000-4000-8000-0000000000aa";

export function createInitialState(now: Date = new Date()): DemoState {
  const iso = now.toISOString();
  const rows = (t: string) => resolvedFixture(t, now);

  const memberships = rows("club_memberships").map((m) => ({
    id: String(m.id),
    clubId: String(m.club_id),
    userId: String(m.user_id),
    role: m.role as "owner" | "manager" | "member",
    status: m.status as "pending" | "approved",
    message: str(m.message),
    at: str(m.joined_at) ?? iso,
  }));

  const partnerships = rows("partnerships").map((p) => ({
    id: String(p.id),
    clubId: String(p.club_id),
    businessId: String(p.business_id),
    campaignId: str(p.campaign_id),
    type: p.type as PartnershipType,
    title: String(p.title),
    message: str(p.message),
    initiatedBy: p.initiated_by as PartySide,
    status: p.status as PartnershipStatus,
    currentTermsId: PARTNERSHIP_CURRENT_TERMS[String(p.id)] ?? null,
    confirmedAt: str(p.confirmed_at),
    completedAt: null,
    closedReason: null,
    createdAt: new Date(now.getTime() - 20 * 86400000).toISOString(),
    updatedAt:
      str(p.confirmed_at) ??
      new Date(now.getTime() - 2 * 86400000).toISOString(),
  }));

  const terms = rows("partnership_terms").map((t) => ({
    id: String(t.id),
    partnershipId: String(t.partnership_id),
    version: Number(t.version),
    proposedBy: t.proposed_by as PartySide,
    status: t.status as "proposed" | "accepted" | "superseded",
    sponsoredItems: String(t.sponsored_items),
    quantity: num(t.quantity),
    valueKrw: num(t.sponsorship_value_krw),
    activityDate: str(t.activity_date),
    targetParticipants: num(t.target_participants),
    snsPosts: Number(t.sns_posts_required ?? 0),
    productPhotos: Number(t.product_photos_required ?? 0),
    otherConditions: str(t.other_conditions),
    submissionDeadline: str(t.submission_deadline),
    note: str(t.note),
    createdAt: new Date(
      now.getTime() - (t.version === 2 ? 2 : 15) * 86400000,
    ).toISOString(),
    respondedAt: str(t.responded_at),
  }));

  const history: DHistory[] = partnerships.flatMap((p, i) => {
    const h = (
      suffix: string,
      from: PartnershipStatus | null,
      to: PartnershipStatus,
      side: PartySide,
      note: string | null,
      at: string,
    ): DHistory => ({
      id: `h${i}${suffix}`,
      partnershipId: p.id,
      from,
      to,
      side,
      note,
      at,
    });
    const list = [h("a", null, "proposed", p.initiatedBy, null, p.createdAt)];
    if (p.status === "negotiating")
      list.push(
        h(
          "b",
          "proposed",
          "negotiating",
          "business",
          "조건 수정 제안",
          p.updatedAt,
        ),
      );
    if (p.status === "in_progress") {
      list.push(
        h(
          "c",
          "proposed",
          "confirmed",
          "business",
          "조건 합의",
          p.confirmedAt ?? p.updatedAt,
        ),
      );
      list.push(
        h(
          "d",
          "confirmed",
          "in_progress",
          "club",
          "Bump 세션 시작",
          new Date(now.getTime() - 5 * 86400000).toISOString(),
        ),
      );
    }
    return list;
  });

  const sessions: DSession[] = rows("bump_sessions").map((s) => ({
    id: String(s.id),
    clubId: String(s.club_id),
    partnershipId: str(s.partnership_id),
    title: String(s.title),
    placeName: str(s.place_name),
    lat: num(s.center_lat),
    lng: num(s.center_lng),
    radiusM: Number(s.radius_m),
    maxAccuracyM: Number(s.max_accuracy_m),
    opensAt: String(s.opens_at),
    closesAt: String(s.closes_at),
    expected: num(s.expected_participants),
    status: s.status as DSession["status"],
    startedAt: str(s.started_at),
    endedAt: str(s.ended_at),
    anchorOnFirstCheckin: false,
    external: false,
  }));
  // 발표·체험용으로 언제나 열려 있는 세션 (첫 위치 측정 지점을 활동 장소로 사용함을 화면에 표시)
  sessions.unshift({
    id: DEMO_TRY_SESSION_ID,
    clubId: CLUB.fairway,
    partnershipId: null,
    title: "Bump 체험 세션",
    placeName: "지금 계신 곳",
    lat: null,
    lng: null,
    radiusM: 100,
    maxAccuracyM: 100,
    opensAt: new Date(now.getTime() - 10 * 60000).toISOString(),
    closesAt: new Date(now.getTime() + 11 * 3600000).toISOString(),
    expected: 20,
    status: "active",
    startedAt: new Date(now.getTime() - 10 * 60000).toISOString(),
    endedAt: null,
    anchorOnFirstCheckin: true,
    external: false,
  });

  const checkins = rows("bump_checkins").map((c, i) => ({
    id: `ck${i}`,
    sessionId: String(c.session_id),
    clubId: String(c.club_id),
    userId: String(c.user_id),
    method: c.method as "qr_gps" | "shake_gps" | "manual",
    distanceM: num(c.distance_m),
    accuracyM: num(c.accuracy_m),
    at: String(c.server_received_at),
    manualReason: str(c.manual_reason),
    approvedBy: str(c.approved_by),
  }));

  // 부원(이지훈)의 지난 Bump 기록: 제휴와 연결되지 않은 새벽달리기 정기 러닝에 참여 (가상 예시)
  const pastRun = sessions.find(
    (x) =>
      x.clubId === CLUB.running && x.status === "ended" && !x.partnershipId,
  );
  if (
    pastRun &&
    !checkins.some(
      (c) => c.sessionId === pastRun.id && c.userId === DEMO_ACCOUNTS.member.id,
    )
  ) {
    checkins.push({
      id: "ck-member-1",
      sessionId: pastRun.id,
      clubId: CLUB.running,
      userId: DEMO_ACCOUNTS.member.id,
      method: "qr_gps",
      distanceM: 24,
      accuracyM: 12,
      at: new Date(
        new Date(pastRun.opensAt).getTime() + 6 * 60_000,
      ).toISOString(),
      manualReason: null,
      approvedBy: null,
    });
  }

  return {
    v: 2,
    createdAt: iso,
    role: { kind: "club", clubId: CLUB.fairway },
    memberships,
    partnerships,
    terms,
    history,
    reports: [
      {
        partnershipId: PARTNERSHIP.fairwaySwinglab,
        status: "draft",
        summary: "",
        selfReach: null,
        selfNote: null,
        feedback: null,
        revisionCount: 0,
        submittedAt: null,
        reviewedAt: null,
      },
    ],
    evidence: [],
    messages: [
      {
        id: "m1",
        partnershipId: PARTNERSHIP.fairwaySwinglab,
        side: "business",
        author: DEMO_ACCOUNTS.business.name,
        body: "1회차 클리닉 반응이 좋았다고 들었어요. 단체 사진은 리포트에 꼭 넣어주세요!",
        at: new Date(now.getTime() - 4 * 86400000).toISOString(),
      },
    ],
    sessions,
    checkins,
    manualRequests: [],
    campaigns: [],
    posts: rows("posts").map((p) => ({
      id: String(p.id),
      clubId: String(p.club_id),
      authorId: String(p.author_id),
      body: String(p.body),
      image: null,
      createdAt: String(p.created_at),
      editedAt: null,
      isDemo: true,
    })),
    favorites: {},
    ...seedReactions(rows("posts"), memberships, checkins),
    notifications: [
      {
        id: "n1",
        to: `club:${CLUB.running}`,
        title: "새 제휴 제안이 도착했어요",
        body: "새벽달리기 × 핏온 러닝데이 시음",
        link: `/partnerships/${PARTNERSHIP.runningFiton}`,
        at: new Date(now.getTime() - 86400000).toISOString(),
        read: false,
      },
      {
        id: "n2",
        to: `club:${CLUB.futsal}`,
        title: "제휴 조건 수정 제안이 왔어요",
        body: "안암 FC × 온더코트 유니폼",
        link: `/partnerships/${PARTNERSHIP.futsalOncourt}`,
        at: new Date(now.getTime() - 2 * 86400000).toISOString(),
        read: false,
      },
      {
        id: "n3",
        to: `club:${CLUB.photo}`,
        title: "새 가입 신청이 있어요",
        body: `${DEMO_ACCOUNTS.member.name}님`,
        link: "/manage",
        at: new Date(now.getTime() - 3 * 86400000).toISOString(),
        read: false,
      },
    ],
    seq: 1,
  };
}

// -----------------------------------------------------------------------------
// 예시 게시물 반응: 그 동아리 부원(가상)이 누른 좋아요와 남긴 댓글.
// 숫자를 따로 지어내지 않고, 실제 부원 명단에서 결정적으로 골라 만든다.

const ACTIVITY_COMMENTS = [
  "오늘 진짜 재밌었어요!",
  "수고 많으셨어요",
  "다음 일정도 꼭 갈게요",
  "분위기 너무 좋았어요",
  "처음 갔는데 다들 반겨 주셔서 좋았어요",
  "다음엔 친구도 데려갈게요",
  "준비해 주신 운영진 감사해요",
];
const NOTICE_COMMENTS = ["확인했어요!", "공지 감사해요", "기대할게요"];

function hash(s: string) {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return h;
}

function seedReactions(
  posts: Record<string, unknown>[],
  memberships: {
    clubId: string;
    userId: string;
    status: string;
    role: string;
  }[],
  checkins: { clubId: string; at: string }[],
): Pick<DemoState, "likes" | "comments"> {
  const kst = (iso: string) =>
    new Date(new Date(iso).getTime() + 9 * 3600000).toISOString().slice(0, 10);
  const likes: DemoState["likes"] = {};
  const comments: DemoState["comments"] = [];
  for (const p of posts) {
    const id = String(p.id);
    const clubId = String(p.club_id);
    const at = String(p.created_at);
    const members = memberships
      .filter(
        (m) =>
          m.clubId === clubId && m.status === "approved" && m.role !== "owner",
      )
      .map((m) => m.userId)
      .filter((u) => u !== MEMBER_ID);
    const h = hash(id);
    const ratio = 0.25 + (h % 40) / 100; // 25~64%
    const start = h % Math.max(1, members.length);
    const n = Math.round(members.length * ratio);
    likes[id] = Array.from(
      { length: n },
      (_, i) => `u:${members[(start + i) % members.length]}`,
    );
    const activity = checkins.some(
      (c) => c.clubId === clubId && kst(c.at) === kst(at),
    );
    const pool = activity ? ACTIVITY_COMMENTS : NOTICE_COMMENTS;
    const count = activity ? 1 + ((h >> 5) % 3) : (h >> 5) % 2; // 활동 1~3개, 공지 0~1개
    for (let i = 0; i < count && members.length > 0; i++) {
      const author = members[(start + 3 + i * 5) % members.length];
      comments.push({
        id: `seed-c-${id.slice(-4)}-${i}`,
        postId: id,
        authorId: author,
        authorKey: `u:${author}`,
        body: pool[(h + i * 3) % pool.length],
        createdAt: new Date(
          new Date(at).getTime() + (i + 1) * 47 * 60000,
        ).toISOString(),
      });
    }
  }
  return { likes, comments };
}
