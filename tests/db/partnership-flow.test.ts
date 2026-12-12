import { afterAll, describe, expect, it } from "vitest";
import {
  BIZ,
  CAMPAIGN,
  CLUB,
  DEMO_ACCOUNTS,
  PARTNERSHIP,
} from "@/lib/demo/fixtures";
import { closePool, createUser, hasDb, tx, type Tx } from "./helpers";

// 주사위(보드게임) owner, 모닝브루 owner — fixtures 규칙과 동일
const DICE_OWNER = "ab000000-0000-4000-8000-000000000006";
const BREW_OWNER = "ab000000-0000-4000-8000-000000000041";
const MEMBER = DEMO_ACCOUNTS.member.id;

const terms = (over: Record<string, unknown> = {}) =>
  JSON.stringify({
    sponsored_items: "스터디룸 무료 대관",
    target_participants: 10,
    sns_posts_required: 1,
    product_photos_required: 0,
    activity_date: "2027-01-10",
    submission_deadline: "2027-01-20",
    ...over,
  });

async function propose(t: Tx) {
  await t.as(DICE_OWNER);
  const { id } = await t.one<{ id: string }>(
    `select partnership_propose('club', $1, $2, $3, '주사위 × 모닝브루 스터디룸', '금요일 저녁 정기모임 장소가 필요해요', $4::jsonb) as id`,
    [CLUB.boardgame, BIZ.morningbrew, CAMPAIGN.morningbrewStudy, terms()],
  );
  return id;
}

async function pendingTerms(t: Tx, partnershipId: string) {
  await t.su();
  return t.one<{ id: string; version: number; proposed_by: string }>(
    `select id, version, proposed_by from partnership_terms where partnership_id = $1 and status = 'proposed'`,
    [partnershipId],
  );
}

describe.skipIf(!hasDb)("제휴: 제안부터 완료까지", () => {
  afterAll(closePool);

  it("권한 없는 사용자는 제안할 수 없다", () =>
    tx(async (t) => {
      await t.as(MEMBER); // 주사위 운영진이 아님
      expect(
        await t.fails(
          `select partnership_propose('club', '${CLUB.boardgame}', '${BIZ.morningbrew}', '${CAMPAIGN.morningbrewStudy}', '제목입니다', null, '${terms()}'::jsonb)`,
        ),
      ).toMatch(/FORBIDDEN/);
      // 업체 측으로 위장
      expect(
        await t.fails(
          `select partnership_propose('business', '${CLUB.fairway}', '${BIZ.morningbrew}', null, '제목입니다', null, '${terms()}'::jsonb)`,
        ),
      ).toMatch(/FORBIDDEN/);
    }));

  it("같은 캠페인에 같은 동아리가 진행 중 제휴를 중복으로 만들 수 없다", () =>
    tx(async (t) => {
      await propose(t);
      expect(
        await t.fails(
          `select partnership_propose('club', '${CLUB.boardgame}', '${BIZ.morningbrew}', '${CAMPAIGN.morningbrewStudy}', '두 번째 제안', null, '${terms()}'::jsonb)`,
        ),
      ).toMatch(/partnerships_one_active_per_campaign/);
    }));

  it("마감된 캠페인에는 신청할 수 없다", () =>
    tx(async (t) => {
      await t.as(DEMO_ACCOUNTS.clubStaff.id);
      expect(
        await t.fails(
          `select partnership_propose('club', '${CLUB.fairway}', '${BIZ.swinglab}', '${CAMPAIGN.swinglabAutumn}', '마감 캠페인', null, '${terms()}'::jsonb)`,
        ),
      ).toMatch(/CAMPAIGN_CLOSED/);
    }));

  it("전체 흐름: 제안 → 협의 → 합의 → 진행 → Bump → 리포트 → 수정요청 → 재제출 → 승인", () =>
    tx(async (t) => {
      const pid = await propose(t);

      // 제안자는 자기 조건을 수락할 수 없다 (일방적 합의 방지)
      const v1 = await pendingTerms(t, pid);
      await t.as(DICE_OWNER);
      expect(
        await t.fails(`select partnership_accept_terms('${pid}', '${v1.id}')`),
      ).toMatch(/CANNOT_ACCEPT_OWN_TERMS/);

      // 업체 알림 수신
      await t.as(BREW_OWNER);
      expect(
        (
          await t.q(
            `select type from notifications where type = 'partnership.proposed'`,
          )
        ).length,
      ).toBe(1);

      // 업체가 조건 수정 제안 → negotiating
      await t.q(`select partnership_counter($1, $2::jsonb)`, [
        pid,
        terms({ sns_posts_required: 2, note: "게시물 2건 부탁드려요" }),
      ]);
      expect(
        await t.fails(
          `select partnership_counter('${pid}', '${terms()}'::jsonb)`,
        ),
      ).toMatch(/AWAITING_COUNTERPARTY/);
      await t.su();
      expect(
        (
          await t.one<{ status: string }>(
            `select status from partnerships where id = $1`,
            [pid],
          )
        ).status,
      ).toBe("negotiating");

      // 양측 화면이 같은 레코드를 본다
      await t.as(DICE_OWNER);
      const clubView = await t.one(
        `select status, current_terms_id from partnerships where id = $1`,
        [pid],
      );
      await t.as(BREW_OWNER);
      const bizView = await t.one(
        `select status, current_terms_id from partnerships where id = $1`,
        [pid],
      );
      expect(clubView).toEqual(bizView);

      // 동아리가 v2 수락 → confirmed + 이행 항목 생성
      const v2 = await pendingTerms(t, pid);
      expect(v2.version).toBe(2);
      await t.as(DICE_OWNER);
      await t.q(`select partnership_accept_terms($1, $2)`, [pid, v2.id]);
      await t.su();
      const confirmed = await t.one<{
        status: string;
        current_terms_id: string;
      }>(`select status, current_terms_id from partnerships where id = $1`, [
        pid,
      ]);
      expect(confirmed).toEqual({
        status: "confirmed",
        current_terms_id: v2.id,
      });
      const deliverables = await t.q<{ kind: string; required_count: number }>(
        `select kind, required_count from partnership_deliverables where partnership_id = $1 order by kind`,
        [pid],
      );
      expect(deliverables).toEqual([
        { kind: "participants", required_count: 10 },
        { kind: "sns_post", required_count: 2 },
      ]);

      // 합의된 조건 내용은 DB 수준에서도 수정 불가
      expect(
        await t.fails(
          `update partnership_terms set sponsored_items = '몰래 변경' where id = '${v2.id}'`,
        ),
      ).toMatch(/TERMS_IMMUTABLE/);

      // 합의 이후 변경 요청 → 상대가 거절하면 기존 합의 유지
      await t.as(BREW_OWNER);
      await t.q(`select partnership_counter($1, $2::jsonb)`, [
        pid,
        terms({ sponsored_items: "대관 시간 단축" }),
      ]);
      const amend = await pendingTerms(t, pid);
      await t.as(DICE_OWNER);
      await t.q(
        `select partnership_reject_terms($1, $2, '기존 조건 유지 희망')`,
        [pid, amend.id],
      );
      await t.su();
      expect(
        (
          await t.one<{ current_terms_id: string }>(
            `select current_terms_id from partnerships where id = $1`,
            [pid],
          )
        ).current_terms_id,
      ).toBe(v2.id);

      // 진행 시작은 동아리만
      await t.as(BREW_OWNER);
      expect(await t.fails(`select partnership_start('${pid}')`)).toMatch(
        /FORBIDDEN/,
      );

      // 동아리 측 부원 1명 준비 + Bump 세션(제휴 연결) 시작 → in_progress 자동 전환
      const member = await createUser(t, "주사위 부원");
      await t.su();
      await t.q(
        `insert into club_memberships (club_id, user_id, role, status, joined_at) values ($1, $2, 'member', 'approved', now())`,
        [CLUB.boardgame, member],
      );
      await t.as(DICE_OWNER);
      const { id: sid } = await t.one<{ id: string }>(
        `insert into bump_sessions (club_id, partnership_id, title, center_lat, center_lng, opens_at, closes_at)
         values ($1, $2, '금요 정기모임', 37.5600, 126.9400, now() - interval '1 minute', now() + interval '2 hours') returning id`,
        [CLUB.boardgame, pid],
      );
      await t.q(`select bump_start_session($1)`, [sid]);
      const { bump_issue_qr_token: qr } = await t.one<{
        bump_issue_qr_token: { token: string };
      }>(`select bump_issue_qr_token($1)`, [sid]);
      await t.su();
      expect(
        (
          await t.one<{ status: string }>(
            `select status from partnerships where id = $1`,
            [pid],
          )
        ).status,
      ).toBe("in_progress");

      await t.as(member);
      const { bump_claim_qr: claim } = await t.one<{
        bump_claim_qr: { status: string; claim_id: string };
      }>(`select bump_claim_qr($1)`, [qr.token]);
      expect(claim.status).toBe("ok");
      const { bump_checkin: res } = await t.one<{
        bump_checkin: { status: string };
      }>(`select bump_checkin($1, 37.5601, 126.9401, 15, now())`, [
        claim.claim_id,
      ]);
      expect(res.status).toBe("success");

      // 업체 리포트 화면용 집계
      await t.as(BREW_OWNER);
      const summary = await t.one<{
        checkin_count: number;
        auto_count: number;
      }>(`select * from partnership_bump_summary($1)`, [pid]);
      expect(summary).toMatchObject({ checkin_count: 1, auto_count: 1 });

      // 리포트: 내용 부족 시 제출 불가 → 작성 후 제출
      await t.as(DICE_OWNER);
      expect(
        await t.fails(`select partnership_submit_report('${pid}')`),
      ).toMatch(/REPORT_INCOMPLETE/);
      await t.q(
        `select partnership_save_report($1, '금요 정기모임 3회 진행, 매회 10명 내외 참석했습니다.', 1200, '인스타그램 인사이트 기준 (직접 입력)')`,
        [pid],
      );
      await t.q(`select partnership_submit_report($1)`, [pid]);

      // 업체: 사유 없는 수정 요청 불가 → 수정 요청
      await t.as(BREW_OWNER);
      expect(
        await t.fails(
          `select partnership_review_report('${pid}', false, null)`,
        ),
      ).toMatch(/FEEDBACK_REQUIRED/);
      await t.q(
        `select partnership_review_report($1, false, '단체 사진을 추가해 주세요')`,
        [pid],
      );

      // 동아리: 수정 후 재제출
      await t.as(DICE_OWNER);
      await t.q(
        `select partnership_save_report($1, '금요 정기모임 3회 진행, 단체 사진 추가했습니다.', 1200, null)`,
        [pid],
      );
      await t.q(`select partnership_submit_report($1)`, [pid]);

      // 업체 승인 → completed
      await t.as(BREW_OWNER);
      await t.q(`select partnership_review_report($1, true, '감사합니다')`, [
        pid,
      ]);
      await t.su();
      const done = await t.one<{ status: string; completed_at: string | null }>(
        `select status, completed_at from partnerships where id = $1`,
        [pid],
      );
      expect(done.status).toBe("completed");
      expect(done.completed_at).not.toBeNull();
      const report = await t.one<{ status: string; revision_count: number }>(
        `select status, revision_count from partnership_reports where partnership_id = $1`,
        [pid],
      );
      expect(report).toEqual({ status: "approved", revision_count: 1 });

      // 상태 이력이 모두 남는다
      const history = await t.q<{ to_status: string }>(
        `select to_status from partnership_status_history where partnership_id = $1 order by id`,
        [pid],
      );
      expect(history.map((h) => h.to_status)).toEqual([
        "proposed",
        "negotiating",
        "confirmed",
        "in_progress",
        "report_submitted",
        "revision_requested",
        "report_submitted",
        "completed",
      ]);

      // 완료 후에는 어떤 전이도 불가
      await t.as(DICE_OWNER);
      expect(await t.fails(`select partnership_cancel('${pid}')`)).toMatch(
        /INVALID_TRANSITION/,
      );
    }));

  it("거절은 제안받은 측만, 철회는 양측 모두", () =>
    tx(async (t) => {
      const pid = await propose(t);
      await t.as(DICE_OWNER);
      expect(await t.fails(`select partnership_decline('${pid}')`)).toMatch(
        /USE_CANCEL/,
      );
      await t.as(BREW_OWNER);
      await t.q(`select partnership_decline($1, '해당 기간 대관 불가')`, [pid]);
      await t.su();
      expect(
        (
          await t.one<{ status: string }>(
            `select status from partnerships where id = $1`,
            [pid],
          )
        ).status,
      ).toBe("declined");
    }));

  it("확정 전 상태에서 진행(in_progress)으로 건너뛸 수 없다", () =>
    tx(async (t) => {
      await t.as(DEMO_ACCOUNTS.clubStaff.id);
      // 데모 데이터의 '협의 중' 제휴는 페어웨이 소관이 아니므로 권한부터 막힌다
      expect(
        await t.fails(
          `select partnership_start('${PARTNERSHIP.futsalOncourt}')`,
        ),
      ).toMatch(/FORBIDDEN/);
      const pid = await propose(t);
      await t.as(DICE_OWNER);
      expect(await t.fails(`select partnership_start('${pid}')`)).toMatch(
        /INVALID_TRANSITION/,
      );
    }));
});
