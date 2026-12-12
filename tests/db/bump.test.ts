import { afterAll, describe, expect, it } from "vitest";
import { CLUB, DEMO_ACCOUNTS, SESSION } from "@/lib/demo/fixtures";
import { closePool, createUser, hasDb, tx, type Tx } from "./helpers";

const STAFF = DEMO_ACCOUNTS.clubStaff.id;
const MEMBER = DEMO_ACCOUNTS.member.id;
const CENTER = { lat: 37.5864, lng: 127.0291 };
// 위도 1도 ≈ 111.2km → 북쪽으로 d 미터 이동한 위도
const north = (m: number) => CENTER.lat + m / 111195;

type Claim = { status: string; claim_id?: string };
type Result = { status: string; distance_m?: number };

async function activeSession(t: Tx, opts: { radius?: number } = {}) {
  await t.as(STAFF);
  const { id } = await t.one<{ id: string }>(
    `insert into bump_sessions (club_id, title, center_lat, center_lng, radius_m, opens_at, closes_at)
     values ($1, '테스트 라운딩', $2, $3, $4, now() - interval '1 minute', now() + interval '1 hour') returning id`,
    [CLUB.fairway, CENTER.lat, CENTER.lng, opts.radius ?? 100],
  );
  await t.q(`select bump_start_session($1)`, [id]);
  const { bump_issue_qr_token: qr } = await t.one<{
    bump_issue_qr_token: { token: string };
  }>(`select bump_issue_qr_token($1)`, [id]);
  return { id, token: qr.token };
}

async function claim(t: Tx, user: string, token: string) {
  await t.as(user);
  return (
    await t.one<{ bump_claim_qr: Claim }>(`select bump_claim_qr($1)`, [token])
  ).bump_claim_qr;
}

async function checkin(
  t: Tx,
  claimId: string,
  lat: number,
  lng: number,
  accuracy: number,
  measuredSql = "now()",
) {
  return (
    await t.one<{ bump_checkin: Result }>(
      `select bump_checkin($1, $2, $3, $4, ${measuredSql})`,
      [claimId, lat, lng, accuracy],
    )
  ).bump_checkin;
}

describe.skipIf(!hasDb)("Bump · QR 토큰", () => {
  afterAll(closePool);

  it("운영진만 토큰을 발급할 수 있고, 토큰에는 개인정보가 없다", () =>
    tx(async (t) => {
      const { id, token } = await activeSession(t);
      expect(token).toMatch(/^L1\.[0-9a-f]{32}\.\d+\.[0-9a-f]{32}$/);
      expect(token).not.toContain(STAFF.replace(/-/g, ""));
      await t.as(MEMBER);
      expect(await t.fails(`select bump_issue_qr_token('${id}')`)).toMatch(
        /FORBIDDEN/,
      );
    }));

  it("변조된 토큰, 형식이 틀린 토큰은 거부된다", () =>
    tx(async (t) => {
      const { token } = await activeSession(t);
      const tampered = token.slice(0, -1) + (token.endsWith("0") ? "1" : "0");
      expect((await claim(t, MEMBER, tampered)).status).toBe("invalid_token");
      expect((await claim(t, MEMBER, "https://evil.example/qr")).status).toBe(
        "invalid_token",
      );
      // 다른 윈도 번호로 바꾸면 서명이 맞지 않는다
      const parts = token.split(".");
      const shifted = [
        parts[0],
        parts[1],
        String(Number(parts[2]) + 1),
        parts[3],
      ].join(".");
      expect((await claim(t, MEMBER, shifted)).status).toBe("invalid_token");
    }));

  it("오래된 캡처 이미지(이전 윈도 토큰)는 만료된다", () =>
    tx(async (t) => {
      const { id } = await activeSession(t);
      await t.su();
      // 서버가 2분 전에 발급했을 토큰을 같은 비밀키로 재현
      const { token } = await t.one<{ token: string }>(
        `select 'L1.' || replace($1::text, '-', '') || '.' || w || '.' || private.bump_qr_sign($1::uuid, w) as token
           from (select private.bump_window(clock_timestamp() - interval '2 minutes') as w) x`,
        [id],
      );
      expect((await claim(t, MEMBER, token)).status).toBe("expired_token");
    }));

  it("다른 동아리 부원은 인증할 수 없다", () =>
    tx(async (t) => {
      const { token } = await activeSession(t);
      const outsider = await createUser(t);
      expect((await claim(t, outsider, token)).status).toBe("not_member");
    }));

  it("세션 종료 후에는 인증할 수 없다", () =>
    tx(async (t) => {
      const { id, token } = await activeSession(t);
      await t.as(STAFF);
      await t.q(`select bump_end_session($1, '활동 종료')`, [id]);
      expect((await claim(t, MEMBER, token)).status).toBe("session_not_active");
    }));
});

describe.skipIf(!hasDb)("Bump · 위치 판정", () => {
  it("반경 안 + 정확도 양호 → 자동 인증, 같은 활동 재인증은 불가", () =>
    tx(async (t) => {
      const { token } = await activeSession(t);
      const c = await claim(t, MEMBER, token);
      expect(c.status).toBe("ok");
      const r = await checkin(t, c.claim_id!, north(40), CENTER.lng, 15);
      expect(r).toMatchObject({ status: "success" });
      expect(r.distance_m).toBeGreaterThan(35);
      expect(r.distance_m).toBeLessThan(45);
      // 재스캔해도 already, claim 재사용도 불가
      expect((await claim(t, MEMBER, token)).status).toBe("already_checked_in");
      expect(
        (await checkin(t, c.claim_id!, north(40), CENTER.lng, 15)).status,
      ).toBe("claim_invalid");
      await t.su();
      const rows = await t.q(
        `select method, distance_m, accuracy_m from bump_checkins where user_id = $1 and session_id in (select id from bump_sessions where title = '테스트 라운딩')`,
        [MEMBER],
      );
      expect(rows).toHaveLength(1);
    }));

  it("멀리 있으면 too_far, 경계에서 불확실하면 uncertain, 정확도가 낮으면 low_accuracy", () =>
    tx(async (t) => {
      const { token } = await activeSession(t);
      const c = await claim(t, MEMBER, token);
      expect(
        (await checkin(t, c.claim_id!, north(800), CENTER.lng, 20)).status,
      ).toBe("too_far");
      expect(
        (await checkin(t, c.claim_id!, north(130), CENTER.lng, 50)).status,
      ).toBe("uncertain");
      expect(
        (await checkin(t, c.claim_id!, north(10), CENTER.lng, 350)).status,
      ).toBe("low_accuracy");
      // 실패는 기록을 만들지 않는다 → 이후 정상 위치에서 성공
      expect(
        (await checkin(t, c.claim_id!, north(5), CENTER.lng, 10)).status,
      ).toBe("success");
    }));

  it("오래된 위치값(45초 초과)과 잘못된 좌표는 거부된다", () =>
    tx(async (t) => {
      const { token } = await activeSession(t);
      const c = await claim(t, MEMBER, token);
      expect(
        (
          await checkin(
            t,
            c.claim_id!,
            north(5),
            CENTER.lng,
            10,
            "now() - interval '2 minutes'",
          )
        ).status,
      ).toBe("stale_location");
      expect((await checkin(t, c.claim_id!, 120, CENTER.lng, 10)).status).toBe(
        "invalid_location",
      );
      expect(
        (await checkin(t, c.claim_id!, north(5), CENTER.lng, 0)).status,
      ).toBe("invalid_location");
    }));

  it("다른 사람의 claim 은 사용할 수 없다", () =>
    tx(async (t) => {
      const { token } = await activeSession(t);
      const c = await claim(t, MEMBER, token);
      await t.as(STAFF);
      expect(
        (await checkin(t, c.claim_id!, north(5), CENTER.lng, 10)).status,
      ).toBe("claim_invalid");
    }));

  it("반복 시도는 10분에 30회로 제한된다", () =>
    tx(async (t) => {
      const { token } = await activeSession(t);
      await t.su();
      await t.q(
        `insert into bump_attempts (user_id, stage, result) select $1, 'claim', 'invalid_token' from generate_series(1, 30)`,
        [MEMBER],
      );
      expect((await claim(t, MEMBER, token)).status).toBe("rate_limited");
    }));
});

describe.skipIf(!hasDb)("Bump · 세션 기준 잠금과 수동 승인", () => {
  it("세션 시작 후에는 기준 위치·반경을 바꿀 수 없다", () =>
    tx(async (t) => {
      const { id } = await activeSession(t);
      await t.as(STAFF);
      // RLS: 시작된 세션은 운영진도 수정 대상에서 제외
      expect(
        await t.q(
          `update bump_sessions set center_lat = 37.0 where id = $1 returning id`,
          [id],
        ),
      ).toHaveLength(0);
      // 트리거: 권한을 우회해도 잠금 유지
      await t.su();
      expect(
        await t.fails(
          `update bump_sessions set radius_m = 300 where id = '${id}'`,
        ),
      ).toMatch(/SESSION_CRITERIA_LOCKED/);
    }));

  it("수동 승인: 부원 요청 → 운영진 승인 → manual 로 구분 저장, 사유 보존", () =>
    tx(async (t) => {
      const { id } = await activeSession(t);
      await t.as(MEMBER);
      const { bump_request_manual: rid } = await t.one<{
        bump_request_manual: string;
      }>(
        `select bump_request_manual($1, '지하 타석이라 GPS가 잡히지 않아요')`,
        [id],
      );
      expect(
        await t.fails(`select bump_decide_manual('${rid}', true)`),
      ).toMatch(/FORBIDDEN/);
      await t.as(STAFF);
      await t.q(`select bump_decide_manual($1, true, '현장 확인')`, [rid]);
      await t.as(MEMBER);
      const row = await t.one<{
        method: string;
        manual_reason: string;
        approved_by: string;
      }>(
        `select method, manual_reason, approved_by from bump_checkins where session_id = $1`,
        [id],
      );
      expect(row).toEqual({
        method: "manual",
        manual_reason: "지하 타석이라 GPS가 잡히지 않아요",
        approved_by: STAFF,
      });
      await t.su();
      const audit = await t.q(
        `select action from audit_logs where entity_id = $1`,
        [rid],
      );
      expect(audit).toEqual([{ action: "bump.manual_approve" }]);
    }));

  it("운영진은 자기 자신의 수동 인증을 승인할 수 없다", () =>
    tx(async (t) => {
      const { id } = await activeSession(t);
      await t.as(STAFF);
      const { bump_request_manual: rid } = await t.one<{
        bump_request_manual: string;
      }>(`select bump_request_manual($1, '본인 요청')`, [id]);
      expect(
        await t.fails(`select bump_decide_manual('${rid}', true)`),
      ).toMatch(/CANNOT_APPROVE_SELF/);
    }));

  it("종료된 데모 세션의 기록은 그대로 집계된다", () =>
    tx(async (t) => {
      await t.as(STAFF);
      const rows = await t.q(
        `select method from bump_checkins where session_id = $1`,
        [SESSION.fairway2],
      );
      expect(rows.length).toBeGreaterThan(10);
    }));
});
