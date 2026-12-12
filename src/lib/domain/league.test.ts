import { describe, expect, it } from "vitest";
import {
  buildLeague,
  participationRate,
  rankDelta,
  streakWeeks,
  weekStartKst,
} from "./league";

const s = (
  clubId: string,
  members: number,
  bumps: number,
  participants: number,
) => ({ clubId, members, bumps, participants, sessions: 1 });

describe("Bump League", () => {
  const cur = [s("a", 40, 60, 25), s("b", 10, 30, 10), s("c", 20, 45, 12)];
  const prev = [s("a", 40, 20, 10), s("b", 10, 35, 10), s("c", 20, 40, 15)];

  it("총점 리그: 인증 수×10, 위 순위까지 필요한 점수", () => {
    const rows = buildLeague(cur, prev, "points");
    expect(rows.map((r) => r.clubId)).toEqual(["a", "c", "b"]);
    expect(rows[0].points).toBe(600);
    expect(rows[0].gapToNext).toBeNull();
    expect(rows[1].gapToNext).toBe(160); // (60-45)*10 + 10
    expect(rankDelta(rows[0])).toBe(2); // 지난주 3위 → 1위
  });

  it("참여율 리그: 작은 동아리도 1위가 될 수 있다", () => {
    const rows = buildLeague(cur, prev, "rate");
    expect(rows[0].clubId).toBe("b");
    expect(rows[0].rate).toBe(1);
    expect(participationRate({ participants: 30, members: 20 })).toBe(1);
  });

  it("연속 활동 주와 주 시작(한국 시간 월요일)", () => {
    expect(streakWeeks([3, 0, 2, 5, 1])).toBe(3);
    expect(streakWeeks([1, 0])).toBe(0);
    // 2026-12-12(토) 한국 오후 → 2026-12-07(월) 00:00 KST = 12-06 15:00 UTC
    expect(weekStartKst(new Date("2026-12-12T06:00:00Z")).toISOString()).toBe(
      "2026-12-06T15:00:00.000Z",
    );
  });
});
