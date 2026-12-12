import { afterAll, describe, expect, it } from "vitest";
import {
  BIZ,
  CLUB,
  DEMO_ACCOUNTS,
  demoTable,
  PARTNERSHIP,
} from "@/lib/demo/fixtures";
import { closePool, createUser, hasDb, tx } from "./helpers";

const MEMBER = DEMO_ACCOUNTS.member.id;
const STAFF = DEMO_ACCOUNTS.clubStaff.id;
const BUSINESS = DEMO_ACCOUNTS.business.id;
const ADMIN = DEMO_ACCOUNTS.admin.id;

describe.skipIf(!hasDb)("RLS · 비로그인(anon)", () => {
  afterAll(closePool);

  it("공개 동아리·공개 캠페인·업체는 볼 수 있다", () =>
    tx(async (t) => {
      await t.as(null);
      expect((await t.q("select id from clubs")).length).toBe(
        demoTable("clubs").length,
      );
      const campaigns = await t.q<{ status: string }>(
        "select status from campaigns",
      );
      expect(campaigns.length).toBeGreaterThan(0);
      expect(
        campaigns.every((c) => c.status === "open" || c.status === "closed"),
      ).toBe(true);
      expect((await t.q("select id from businesses")).length).toBe(
        demoTable("businesses").length,
      );
    }));

  it("제휴·멤버십·프로필·Bump 기록에는 접근할 수 없다", () =>
    tx(async (t) => {
      await t.as(null);
      for (const table of [
        "partnerships",
        "club_memberships",
        "profiles",
        "bump_checkins",
        "business_private_info",
      ]) {
        expect(await t.fails(`select * from ${table}`)).toMatch(
          /permission denied/,
        );
      }
    }));

  it("동아리를 만들 수 없다", () =>
    tx(async (t) => {
      await t.as(null);
      expect(
        await t.fails(
          `insert into clubs (slug, name, short_description, region, category) values ('anon-club', '익명', '설명입니다', '서울', 'hobby')`,
        ),
      ).toMatch(/permission denied/);
    }));
});

describe.skipIf(!hasDb)("RLS · 조직별 권한 분리", () => {
  it("일반 부원은 동아리 정보를 수정할 수 없다 (0행 갱신)", () =>
    tx(async (t) => {
      await t.as(MEMBER);
      const rows = await t.q(
        `update clubs set short_description = '탈취 시도' where id = $1 returning id`,
        [CLUB.fairway],
      );
      expect(rows).toHaveLength(0);
    }));

  it("운영진은 자기 동아리만 수정할 수 있다", () =>
    tx(async (t) => {
      await t.as(STAFF);
      expect(
        await t.q(
          `update clubs set short_description = '운영진 수정' where id = $1 returning id`,
          [CLUB.fairway],
        ),
      ).toHaveLength(1);
      expect(
        await t.q(
          `update clubs set short_description = '남의 동아리' where id = $1 returning id`,
          [CLUB.futsal],
        ),
      ).toHaveLength(0);
    }));

  it("운영진도 보호 컬럼(member_count, is_demo, verification_status)은 직접 바꿀 수 없다", () =>
    tx(async (t) => {
      await t.as(STAFF);
      for (const col of [
        "member_count = 999",
        "is_demo = false",
        "verification_status = 'verified'",
      ]) {
        expect(
          await t.fails(`update clubs set ${col} where id = '${CLUB.fairway}'`),
        ).toMatch(/permission denied/);
      }
    }));

  it("자기 멤버십 권한을 올리거나 관리자 테이블에 자신을 넣을 수 없다", () =>
    tx(async (t) => {
      await t.as(MEMBER);
      expect(
        await t.fails(
          `update club_memberships set role = 'owner' where user_id = auth.uid()`,
        ),
      ).toMatch(/permission denied/);
      expect(
        await t.fails(
          `insert into club_memberships (club_id, user_id, role, status) values ('${CLUB.futsal}', auth.uid(), 'owner', 'approved')`,
        ),
      ).toMatch(/permission denied/);
      expect(
        await t.fails(
          `insert into platform_admins (user_id) values (auth.uid())`,
        ),
      ).toMatch(/permission denied/);
      expect(
        await t.fails(`select private.bump_qr_sign('${CLUB.fairway}', 1)`),
      ).toMatch(/permission denied/);
    }));

  it("가입하지 않은 사용자는 다른 사람의 프로필을 볼 수 없고, 같은 동아리 부원은 볼 수 있다", () =>
    tx(async (t) => {
      const outsider = await createUser(t);
      await t.as(outsider);
      expect(
        await t.q(`select id from profiles where id = $1`, [STAFF]),
      ).toHaveLength(0);
      expect(
        await t.q(`select id from profiles where id = $1`, [outsider]),
      ).toHaveLength(1);
      await t.as(MEMBER);
      expect(
        await t.q(`select id from profiles where id = $1`, [STAFF]),
      ).toHaveLength(1);
    }));

  it("업체 사업자 정보는 해당 업체 구성원만 볼 수 있다", () =>
    tx(async (t) => {
      await t.as(MEMBER);
      expect(
        await t.q(
          `select * from business_private_info where business_id = $1`,
          [BIZ.swinglab],
        ),
      ).toHaveLength(0);
      await t.as(BUSINESS);
      expect(
        await t.q(
          `select * from business_private_info where business_id = $1`,
          [BIZ.swinglab],
        ),
      ).toHaveLength(1);
    }));

  it("제휴 내용은 당사자(동아리 운영진·업체)와 관리자만 볼 수 있다", () =>
    tx(async (t) => {
      await t.as(MEMBER); // 페어웨이 일반 부원
      expect(
        await t.q(`select id from partnerships where id = $1`, [
          PARTNERSHIP.fairwaySwinglab,
        ]),
      ).toHaveLength(0);
      await t.as(STAFF);
      expect(
        await t.q(`select id from partnerships where id = $1`, [
          PARTNERSHIP.fairwaySwinglab,
        ]),
      ).toHaveLength(1);
      await t.as(BUSINESS);
      expect(
        await t.q(`select id from partnerships where id = $1`, [
          PARTNERSHIP.fairwaySwinglab,
        ]),
      ).toHaveLength(1);
      expect(
        await t.q(`select id from partnerships where id = $1`, [
          PARTNERSHIP.runningFiton,
        ]),
      ).toHaveLength(0);
      await t.as(ADMIN);
      expect((await t.q(`select id from partnerships`)).length).toBe(
        demoTable("partnerships").length,
      );
    }));

  it("업체는 Bump 개인 기록 대신 집계만 받는다", () =>
    tx(async (t) => {
      await t.as(BUSINESS);
      expect(await t.q(`select * from bump_checkins`)).toHaveLength(0);
      const [s] = await t.q<{
        checkin_count: number;
        auto_count: number;
        manual_count: number;
      }>(`select * from partnership_bump_summary($1)`, [
        PARTNERSHIP.fairwaySwinglab,
      ]);
      expect(s.checkin_count).toBeGreaterThan(0);
      expect(s.auto_count + s.manual_count).toBe(s.checkin_count);
      await t.as(MEMBER);
      expect(
        await t.fails(
          `select * from partnership_bump_summary('${PARTNERSHIP.fairwaySwinglab}')`,
        ),
      ).toMatch(/FORBIDDEN/);
    }));

  it("인증 기록·시도 기록 테이블에는 원본 좌표 컬럼이 없다", () =>
    tx(async (t) => {
      const cols = await t.q<{ column_name: string }>(
        `select column_name from information_schema.columns
          where table_schema in ('public', 'private') and table_name in ('bump_checkins', 'bump_attempts', 'bump_scan_claims')`,
      );
      const names = cols.map((c) => c.column_name);
      expect(names).not.toContain("lat");
      expect(names).not.toContain("lng");
      expect(names.some((n) => /latitude|longitude|_lat$|_lng$/.test(n))).toBe(
        false,
      );
    }));

  it("클라이언트는 Bump 인증 기록을 직접 만들거나 고칠 수 없다", () =>
    tx(async (t) => {
      await t.as(MEMBER);
      expect(
        await t.fails(
          `insert into bump_checkins (session_id, club_id, user_id, method) select id, club_id, auth.uid(), 'qr_gps' from bump_sessions limit 1`,
        ),
      ).toMatch(/permission denied/);
      await t.as(STAFF);
      expect(
        await t.fails(`update bump_checkins set method = 'qr_gps'`),
      ).toMatch(/permission denied/);
      await t.su();
      expect(await t.fails(`update bump_checkins set distance_m = 1`)).toMatch(
        /IMMUTABLE_RECORD/,
      );
    }));
});

describe.skipIf(!hasDb)("가입 신청 흐름", () => {
  it("신청 → 중복 신청 차단 → 운영진 승인 → 부원 수 반영", () =>
    tx(async (t) => {
      const user = await createUser(t, "신입");
      await t.as(user);
      const before = await t.one<{ member_count: number }>(
        `select member_count from clubs where id = $1`,
        [CLUB.fairway],
      );
      const { apply_to_club: id } = await t.one<{ apply_to_club: string }>(
        `select apply_to_club($1, '골프 처음이에요')`,
        [CLUB.fairway],
      );
      expect(await t.fails(`select apply_to_club('${CLUB.fairway}')`)).toMatch(
        /ALREADY_APPLIED/,
      );
      expect(await t.fails(`select decide_membership('${id}', true)`)).toMatch(
        /FORBIDDEN/,
      );

      await t.as(MEMBER); // 일반 부원은 승인 불가
      expect(await t.fails(`select decide_membership('${id}', true)`)).toMatch(
        /FORBIDDEN/,
      );

      await t.as(STAFF);
      await t.q(`select decide_membership($1, true)`, [id]);
      const after = await t.one<{ member_count: number }>(
        `select member_count from clubs where id = $1`,
        [CLUB.fairway],
      );
      expect(after.member_count).toBe(before.member_count + 1);

      await t.as(user);
      const notes = await t.q(
        `select title from notifications where user_id = auth.uid()`,
      );
      expect(notes.length).toBe(1);
    }));

  it("owner 는 탈퇴할 수 없고, 운영진 임명은 owner 만 할 수 있다", () =>
    tx(async (t) => {
      await t.as(STAFF);
      expect(await t.fails(`select leave_club('${CLUB.fairway}')`)).toMatch(
        /OWNER_CANNOT_LEAVE/,
      );
      await t.su();
      const { id } = await t.one<{ id: string }>(
        `select id from club_memberships where club_id = $1 and user_id = $2`,
        [CLUB.fairway, MEMBER],
      );
      await t.as(MEMBER);
      expect(
        await t.fails(`select set_member_role('${id}', 'manager')`),
      ).toMatch(/FORBIDDEN/);
      await t.as(STAFF);
      await t.q(`select set_member_role($1, 'manager')`, [id]);
      await t.as(MEMBER);
      const { is: isStaff } = await t.one<{ is: boolean }>(
        `select private.is_club_staff($1) as is`,
        [CLUB.fairway],
      );
      expect(isStaff).toBe(true);
    }));
});

describe.skipIf(!hasDb)("Storage 정책", () => {
  it("동아리 미디어는 해당 동아리 운영진만 업로드할 수 있다", () =>
    tx(async (t) => {
      await t.as(STAFF);
      await t.q(
        `insert into storage.objects (bucket_id, name) values ('club-media', $1)`,
        [`${CLUB.fairway}/cover.jpg`],
      );
      expect(
        await t.fails(
          `insert into storage.objects (bucket_id, name) values ('club-media', '${CLUB.futsal}/cover.jpg')`,
        ),
      ).toMatch(/row-level security/);
      await t.as(MEMBER);
      expect(
        await t.fails(
          `insert into storage.objects (bucket_id, name) values ('club-media', '${CLUB.fairway}/x.jpg')`,
        ),
      ).toMatch(/row-level security/);
      expect(
        await t.fails(
          `insert into storage.objects (bucket_id, name) values ('club-media', 'not-a-uuid/x.jpg')`,
        ),
      ).toMatch(/row-level security/);
    }));

  it("리포트 증빙(비공개)은 제휴 당사자만 읽는다", () =>
    tx(async (t) => {
      await t.su();
      await t.q(
        `insert into storage.objects (bucket_id, name) values ('report-evidence', $1)`,
        [`${PARTNERSHIP.fairwaySwinglab}/group.jpg`],
      );
      await t.as(BUSINESS);
      expect(
        await t.q(
          `select name from storage.objects where bucket_id = 'report-evidence'`,
        ),
      ).toHaveLength(1);
      await t.as(MEMBER);
      expect(
        await t.q(
          `select name from storage.objects where bucket_id = 'report-evidence'`,
        ),
      ).toHaveLength(0);
      await t.as(BUSINESS); // 업체는 증빙을 올릴 수 없다
      expect(
        await t.fails(
          `insert into storage.objects (bucket_id, name) values ('report-evidence', '${PARTNERSHIP.fairwaySwinglab}/b.jpg')`,
        ),
      ).toMatch(/row-level security/);
    }));
});

describe.skipIf(!hasDb)("부원 협찬 혜택 조회", () => {
  it("소속 동아리의 확정된 제휴만 최소 정보로 보인다", () =>
    tx(async (t) => {
      await t.as(MEMBER);
      const rows = await t.q<{ club_name: string; status: string }>(
        `select club_name, status from my_club_benefits()`,
      );
      expect(rows).toEqual([{ club_name: "페어웨이", status: "in_progress" }]);
      const outsider = await createUser(t);
      await t.as(outsider);
      expect(await t.q(`select * from my_club_benefits()`)).toHaveLength(0);
      await t.as(null);
      expect(await t.fails(`select * from my_club_benefits()`)).toMatch(
        /permission denied/,
      );
    }));
});

describe.skipIf(!hasDb)("공개 활동 지표", () => {
  it("비로그인도 동아리의 최근 90일 Bump 집계를 볼 수 있다 (개인 정보 없음)", () =>
    tx(async (t) => {
      await t.as(null);
      const s = await t.one<{
        sessions_90d: number;
        checkins_90d: number;
        avg_participants: string;
      }>(`select * from club_activity_stats($1)`, [CLUB.fairway]);
      expect(s.sessions_90d).toBe(3);
      expect(s.checkins_90d).toBeGreaterThan(30);
      expect(Number(s.avg_participants)).toBeGreaterThan(10);
    }));
});
