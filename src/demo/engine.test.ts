import { describe, expect, it } from "vitest";
import { BIZ, CAMPAIGN, CLUB, PARTNERSHIP } from "@/lib/demo/fixtures";
import { fixtureCampaigns, MEMBER_ID } from "./directory";
import * as E from "./engine";
import { createInitialState, DEMO_TRY_SESSION_ID } from "./initial";
import { actorName } from "./viewer";

const asMember = () => E.setRole(createInitialState(), { kind: "member" });
import { issueToken, verifyToken } from "./token";
import type { TermsInput } from "./types";

const T: TermsInput = {
  sponsoredItems: "스터디룸 무료 대관",
  quantity: null,
  valueKrw: 50000,
  activityDate: "2027-01-10",
  targetParticipants: 10,
  snsPosts: 1,
  productPhotos: 0,
  otherConditions: null,
  submissionDeadline: "2027-01-20",
  note: null,
};
const club = (id: string) => ({ kind: "club" as const, clubId: id });
const biz = (id: string) => ({ kind: "business" as const, businessId: id });

describe("체험 모드 시작 상태", () => {
  it("첫 접속은 페어웨이 운영진(김도영) 관점이다", () => {
    const s = createInitialState();
    expect(s.role).toEqual(club(CLUB.fairway));
    expect(actorName(s)).toBe("김도영");
    expect(actorName(E.setRole(s, { kind: "member" }))).toBe("이지훈");
    expect(actorName(E.setRole(s, biz(BIZ.swinglab)))).toBe("최서은");
  });
});

describe("체험 모드 엔진 · 제휴 전체 흐름 (DB 규칙과 동일)", () => {
  it("제안 → 수정 제안 → 합의 → 세션 → Bump → 리포트 → 수정요청 → 재제출 → 승인", () => {
    let s = createInitialState();
    const campaign = fixtureCampaigns(new Date()).find(
      (c) => c.id === CAMPAIGN.morningbrewStudy,
    )!;
    s = E.setRole(s, club(CLUB.boardgame));
    s = E.propose(
      s,
      {
        clubId: CLUB.boardgame,
        businessId: BIZ.morningbrew,
        campaignId: campaign.id,
        type: campaign.type,
        title: "주사위 × 모닝브루",
        message: null,
        terms: T,
      },
      campaign,
    );
    const pid = s.partnerships[0].id;
    expect(() =>
      E.propose(
        s,
        {
          clubId: CLUB.boardgame,
          businessId: BIZ.morningbrew,
          campaignId: campaign.id,
          type: campaign.type,
          title: "두 번째",
          message: null,
          terms: T,
        },
        campaign,
      ),
    ).toThrow("DUPLICATE_ACTIVE");
    const v1 = E.pendingTerms(s, pid)!;
    expect(() => E.acceptTerms(s, pid, v1.id)).toThrow(
      "CANNOT_ACCEPT_OWN_TERMS",
    );

    s = E.setRole(s, biz(BIZ.morningbrew));
    expect(
      s.notifications.some((n) => n.to === `business:${BIZ.morningbrew}`),
    ).toBe(true);
    s = E.counter(s, pid, { ...T, snsPosts: 2 });
    expect(() => E.counter(s, pid, T)).toThrow("AWAITING_COUNTERPARTY");

    s = E.setRole(s, club(CLUB.boardgame));
    const v2 = E.pendingTerms(s, pid)!;
    s = E.acceptTerms(s, pid, v2.id);
    expect(s.partnerships[0].status).toBe("confirmed");

    // 다른 동아리 역할은 접근 불가
    expect(() =>
      E.startPartnership(E.setRole(s, club(CLUB.fairway)), pid),
    ).toThrow("FORBIDDEN");
    s = E.startPartnership(s, pid);
    expect(() => E.submitReport(s, pid)).toThrow("REPORT_INCOMPLETE");
    s = E.saveReport(s, pid, {
      summary: "금요 정기모임 3회 진행했어요.",
      selfReach: 1000,
      selfNote: null,
    });
    s = E.submitReport(s, pid);

    s = E.setRole(s, biz(BIZ.morningbrew));
    expect(() => E.reviewReport(s, pid, false, "")).toThrow(
      "FEEDBACK_REQUIRED",
    );
    s = E.reviewReport(s, pid, false, "사진을 추가해 주세요");
    s = E.setRole(s, club(CLUB.boardgame));
    s = E.submitReport(s, pid);
    s = E.setRole(s, biz(BIZ.morningbrew));
    s = E.reviewReport(s, pid, true, "감사합니다");
    expect(s.partnerships[0].status).toBe("completed");
    expect(
      s.history.filter((h) => h.partnershipId === pid).map((h) => h.to),
    ).toEqual([
      "proposed",
      "negotiating",
      "confirmed",
      "in_progress",
      "report_submitted",
      "revision_requested",
      "report_submitted",
      "completed",
    ]);
    expect(() => E.cancel(s, pid, null)).toThrow("INVALID_TRANSITION");
  });

  it("합의 후 변경 요청은 상대가 거절하면 기존 조건 유지", () => {
    let s = E.setRole(createInitialState(), biz(BIZ.swinglab));
    const before = s.partnerships.find(
      (p) => p.id === PARTNERSHIP.fairwaySwinglab,
    )!.currentTermsId;
    s = E.counter(s, PARTNERSHIP.fairwaySwinglab, {
      ...T,
      sponsoredItems: "할인율 20%로 조정",
    });
    s = E.setRole(s, club(CLUB.fairway));
    s = E.rejectTerms(
      s,
      PARTNERSHIP.fairwaySwinglab,
      E.pendingTerms(s, PARTNERSHIP.fairwaySwinglab)!.id,
    );
    expect(
      s.partnerships.find((p) => p.id === PARTNERSHIP.fairwaySwinglab)!
        .currentTermsId,
    ).toBe(before);
  });

  it("거절은 받은 측만", () => {
    let s = E.setRole(createInitialState(), biz(BIZ.fiton));
    expect(() => E.decline(s, PARTNERSHIP.runningFiton, null)).toThrow(
      "FORBIDDEN",
    );
    s = E.setRole(s, club(CLUB.running));
    s = E.decline(s, PARTNERSHIP.runningFiton, "일정이 맞지 않아요");
    expect(
      s.partnerships.find((p) => p.id === PARTNERSHIP.runningFiton)!.status,
    ).toBe("declined");
  });
});

describe("체험 모드 엔진 · 가입과 Bump", () => {
  it("가입 신청 → 운영진 승인", () => {
    let s = E.applyToClub(asMember(), CLUB.futsal, "풋살 좋아해요");
    expect(() => E.applyToClub(s, CLUB.futsal, null)).toThrow(
      "ALREADY_APPLIED",
    );
    const m = s.memberships.find(
      (x) => x.clubId === CLUB.futsal && x.userId === MEMBER_ID,
    )!;
    expect(() => E.decideMembership(s, m.id, true)).toThrow("FORBIDDEN");
    s = E.decideMembership(E.setRole(s, club(CLUB.futsal)), m.id, true);
    expect(E.isApprovedMember(s, CLUB.futsal)).toBe(true);
  });

  it("체험 세션은 첫 측정 지점을 기준으로 삼고, 재인증은 막는다", () => {
    let s = asMember();
    const pos = {
      lat: 37.5864,
      lng: 127.0291,
      accuracyM: 20,
      measuredAt: Date.now(),
    };
    const r1 = E.checkin(s, DEMO_TRY_SESSION_ID, pos);
    expect(r1.outcome).toMatchObject({ status: "success", anchored: true });
    s = r1.state;
    expect(E.checkin(s, DEMO_TRY_SESSION_ID, pos).outcome.status).toBe(
      "already_checked_in",
    );
    const ck = s.checkins.at(-1)!;
    expect(Object.keys(ck)).not.toContain("lat");
  });

  it("운영진 세션: 위치 판정과 토큰 검증", async () => {
    let s = E.setRole(createInitialState(), club(CLUB.fairway));
    const nowIso = new Date().toISOString();
    const created = E.createSession(s, {
      title: "정기 라운딩",
      placeName: "스윙랩",
      lat: 37.5864,
      lng: 127.0291,
      radiusM: 100,
      maxAccuracyM: 100,
      opensAt: nowIso,
      closesAt: new Date(Date.now() + 3600000).toISOString(),
      expected: 10,
      partnershipId: PARTNERSHIP.fairwaySwinglab,
    });
    s = E.startSession(created.state, created.id);
    const ses = s.sessions.find((x) => x.id === created.id)!;
    const { token } = await issueToken(ses);
    expect((await verifyToken(token)).ok).toBe(true);
    expect(await verifyToken(token, Date.now() + 120000)).toEqual({
      ok: false,
      code: "expired_token",
    });
    expect(
      await verifyToken(
        token.slice(0, -2) + (token.endsWith("00") ? "11" : "00"),
      ),
    ).toEqual({ ok: false, code: "invalid_token" });
    expect(token.length).toBeLessThan(160);

    s = E.setRole(s, { kind: "member" });
    const north = (m: number) => 37.5864 + m / 111195;
    const t = Date.now();
    expect(
      E.checkin(s, ses.id, {
        lat: north(800),
        lng: 127.0291,
        accuracyM: 20,
        measuredAt: t,
      }).outcome.status,
    ).toBe("too_far");
    expect(
      E.checkin(s, ses.id, {
        lat: north(130),
        lng: 127.0291,
        accuracyM: 50,
        measuredAt: t,
      }).outcome.status,
    ).toBe("uncertain");
    expect(
      E.checkin(s, ses.id, {
        lat: north(10),
        lng: 127.0291,
        accuracyM: 300,
        measuredAt: t,
      }).outcome.status,
    ).toBe("low_accuracy");
    expect(
      E.checkin(s, ses.id, {
        lat: north(10),
        lng: 127.0291,
        accuracyM: 10,
        measuredAt: t - 120000,
      }).outcome.status,
    ).toBe("stale_location");
    const ok = E.checkin(s, ses.id, {
      lat: north(10),
      lng: 127.0291,
      accuracyM: 10,
      measuredAt: t,
    });
    expect(ok.outcome.status).toBe("success");
    expect(
      E.partnershipStats(ok.state, PARTNERSHIP.fairwaySwinglab).autoCount,
    ).toBeGreaterThan(0);
  });

  it("흔들어서 Bump: 위치 판정은 같고 방식은 shake_gps, 운영진이 끄면 막힌다", () => {
    const pos = {
      lat: 37.5864,
      lng: 127.0291,
      accuracyM: 20,
      measuredAt: Date.now(),
    };
    const r = E.checkin(
      asMember(),
      DEMO_TRY_SESSION_ID,
      pos,
      new Date(),
      "shake_gps",
    );
    expect(r.outcome.status).toBe("success");
    expect(r.state.checkins.at(-1)?.method).toBe("shake_gps");

    let s = E.setRole(createInitialState(), club(CLUB.fairway));
    expect(() =>
      E.setAllowShake(
        E.setRole(s, club(CLUB.futsal)),
        DEMO_TRY_SESSION_ID,
        false,
      ),
    ).toThrow("FORBIDDEN");
    s = E.setRole(E.setAllowShake(s, DEMO_TRY_SESSION_ID, false), {
      kind: "member",
    });
    expect(
      E.checkin(s, DEMO_TRY_SESSION_ID, pos, new Date(), "shake_gps").outcome
        .status,
    ).toBe("shake_not_allowed");
    expect(
      E.checkin(s, DEMO_TRY_SESSION_ID, pos, new Date(), "qr_gps").outcome
        .status,
    ).toBe("success");
  });

  it("수동 승인: 요청 → 운영진 승인 → manual 로 기록", () => {
    let s = E.requestManual(
      asMember(),
      DEMO_TRY_SESSION_ID,
      "지하라 GPS가 안 잡혀요",
    );
    const req = s.manualRequests[0];
    s = E.setRole(s, club(CLUB.fairway));
    s = E.decideManual(s, req.id, true, "현장 확인", "staff");
    expect(
      s.checkins.find((c) => c.sessionId === DEMO_TRY_SESSION_ID),
    ).toMatchObject({
      method: "manual",
      manualReason: "지하라 GPS가 안 잡혀요",
    });
  });
});

describe("게시물·관심 저장", () => {
  it("운영진만 자기 동아리 게시물을 작성·수정·삭제한다", () => {
    let s = createInitialState(); // 페어웨이 운영진
    const before = s.posts.length;
    s = E.createPost(s, {
      clubId: CLUB.fairway,
      body: "이번 주 라운딩 모집합니다",
      image: null,
    });
    expect(s.posts.length).toBe(before + 1);
    const id = s.posts[0].id;
    s = E.updatePost(s, id, "이번 주 라운딩 마감했어요");
    expect(s.posts[0].body).toBe("이번 주 라운딩 마감했어요");
    expect(s.posts[0].editedAt).not.toBeNull();
    expect(() =>
      E.createPost(s, {
        clubId: CLUB.running,
        body: "다른 동아리 글",
        image: null,
      }),
    ).toThrow("FORBIDDEN");
    expect(() =>
      E.createPost(s, { clubId: CLUB.fairway, body: "짧", image: null }),
    ).toThrow("POST_TOO_SHORT");
    const asMemberState = E.setRole(s, { kind: "member" });
    expect(() => E.deletePost(asMemberState, id)).toThrow("FORBIDDEN");
    s = E.deletePost(s, id);
    expect(s.posts.some((p) => p.id === id)).toBe(false);
  });

  it("관심 저장은 계정(역할)별로 따로 저장된다", () => {
    let s = asMember();
    s = E.toggleFavorite(s, "clubs", CLUB.band);
    expect(E.isFavorite(s, "clubs", CLUB.band)).toBe(true);
    const asClub = E.setRole(s, club(CLUB.fairway));
    expect(E.isFavorite(asClub, "clubs", CLUB.band)).toBe(false);
    s = E.toggleFavorite(s, "clubs", CLUB.band);
    expect(E.isFavorite(s, "clubs", CLUB.band)).toBe(false);
  });
});

describe("게시물 반응과 이날 Bump", () => {
  it("좋아요는 계정마다 한 번, 다시 누르면 취소", () => {
    let s = asMember();
    const id = s.posts[0].id;
    const base = (s.likes[id] ?? []).length;
    s = E.toggleLike(s, id);
    expect(E.isLiked(s, id)).toBe(true);
    expect(s.likes[id].length).toBe(base + 1);
    // 다른 역할(운영진)은 따로 센다
    const staff = E.toggleLike(E.setRole(s, club(CLUB.fairway)), id);
    expect(staff.likes[id].length).toBe(base + 2);
    s = E.toggleLike(s, id);
    expect(E.isLiked(s, id)).toBe(false);
    expect(s.likes[id].length).toBe(base);
  });

  it("댓글: 빈 내용·300자 초과는 막고, 자기 댓글이나 그 동아리 운영진만 지운다", () => {
    let s = asMember();
    const post = s.posts.find((p) => p.clubId === CLUB.fairway)!;
    expect(() => E.addComment(s, post.id, "   ")).toThrow("COMMENT_EMPTY");
    expect(() => E.addComment(s, post.id, "가".repeat(301))).toThrow(
      "COMMENT_TOO_LONG",
    );
    s = E.addComment(s, post.id, "다음엔 저도 갈게요");
    const mine = s.comments.at(-1)!;
    expect(mine.authorId).toBe(MEMBER_ID);
    // 다른 동아리 운영진은 못 지운다
    expect(() =>
      E.deleteComment(E.setRole(s, club(CLUB.futsal)), mine.id),
    ).toThrow("FORBIDDEN");
    // 그 동아리 운영진은 지울 수 있다
    const byStaff = E.deleteComment(E.setRole(s, club(CLUB.fairway)), mine.id);
    expect(byStaff.comments.some((c) => c.id === mine.id)).toBe(false);
    // 본인도 지울 수 있다
    expect(
      E.deleteComment(s, mine.id).comments.some((c) => c.id === mine.id),
    ).toBe(false);
  });

  it("이날 Bump 수는 그날 그 동아리의 인증 기록에서만 센다", () => {
    const s = createInitialState();
    for (const p of s.posts) {
      const day = (iso: string) =>
        new Date(new Date(iso).getTime() + 9 * 3600000)
          .toISOString()
          .slice(0, 10);
      const expected = s.checkins.filter(
        (c) => c.clubId === p.clubId && day(c.at) === day(p.createdAt),
      ).length;
      expect(E.bumpsOnPostDay(s, p.id)).toBe(expected);
    }
    // 활동 게시물은 대부분 그날 기록이 있다
    expect(
      s.posts.filter((p) => E.bumpsOnPostDay(s, p.id) > 0).length,
    ).toBeGreaterThanOrEqual(25);
  });

  it("게시물을 지우면 댓글·좋아요도 함께 지운다", () => {
    let s = createInitialState(); // 페어웨이 운영진
    const post = s.posts.find((p) => p.clubId === CLUB.fairway)!;
    s = E.addComment(E.toggleLike(s, post.id), post.id, "공지 확인했어요");
    s = E.deletePost(s, post.id);
    expect(s.comments.some((c) => c.postId === post.id)).toBe(false);
    expect(s.likes[post.id]).toBeUndefined();
  });
});
