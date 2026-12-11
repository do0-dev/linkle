// 체험 모드 Bump League 데이터
// = 시연용 과거 활동 기록(LEAGUE_SEED, 가상 예시) + 이 기기에서 실제로 생긴 Bump 인증(state.checkins)
// 이 기기에서 Bump 하면 바로 점수·순위에 반영된다. 다른 기기의 Bump 는 합쳐지지 않는다.

import {
  buildLeague,
  type ClubPeriodStats,
  type LeagueMode,
  type LeagueRow,
  monthStartKst,
  POINTS_PER_BUMP,
  sizeOf,
  weekStartKst,
} from "@/lib/domain/league";
import type { ClubCategory } from "@/lib/domain/labels";
import { CLUB } from "@/lib/demo/fixtures";
import { CLUBS, MEMBER_ID, resolvedFixture } from "./directory";
import type { DCheckin, DemoState } from "./types";

type Base = { b: number; p: number; s: number };
// 기기 안 기록(state.checkins)에 더해지는 가상의 기본 활동량
const LEAGUE_SEED: Record<
  string,
  { week: Base; prev: Base; month: Base; streakBefore: number }
> = {
  [CLUB.fairway]: {
    week: { b: 4, p: 4, s: 1 },
    prev: { b: 6, p: 6, s: 1 },
    month: { b: 10, p: 9, s: 2 },
    streakBefore: 3,
  },
  [CLUB.futsal]: {
    week: { b: 34, p: 17, s: 2 },
    prev: { b: 41, p: 18, s: 3 },
    month: { b: 75, p: 19, s: 5 },
    streakBefore: 9,
  },
  [CLUB.running]: {
    week: { b: 38, p: 14, s: 4 },
    prev: { b: 30, p: 12, s: 4 },
    month: { b: 68, p: 15, s: 8 },
    streakBefore: 14,
  },
  [CLUB.band]: {
    week: { b: 9, p: 9, s: 1 },
    prev: { b: 16, p: 10, s: 2 },
    month: { b: 25, p: 10, s: 3 },
    streakBefore: 2,
  },
  [CLUB.photo]: {
    week: { b: 12, p: 12, s: 1 },
    prev: { b: 14, p: 13, s: 1 },
    month: { b: 26, p: 13, s: 2 },
    streakBefore: 5,
  },
  [CLUB.invest]: {
    week: { b: 22, p: 15, s: 1 },
    prev: { b: 24, p: 16, s: 1 },
    month: { b: 46, p: 17, s: 2 },
    streakBefore: 11,
  },
  [CLUB.boardgame]: {
    week: { b: 19, p: 9, s: 3 },
    prev: { b: 11, p: 8, s: 2 },
    month: { b: 30, p: 9, s: 5 },
    streakBefore: 1,
  },
  [CLUB.volunteer]: {
    week: { b: 16, p: 9, s: 2 },
    prev: { b: 21, p: 11, s: 3 },
    month: { b: 37, p: 12, s: 5 },
    streakBefore: 7,
  },
};

type Seed = { week: Base; prev: Base; month: Base; streakBefore: number };
// 확장 동아리(Phase 4)는 id 로부터 결정적으로 만든 가상 기본값을 쓴다 (모든 기기에서 같은 값)
function hash(id: string) {
  let h = 2166136261;
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return h;
}
const generated = new Map<string, Seed>();
function seedOf(clubId: string): Seed {
  const fixed = LEAGUE_SEED[clubId];
  if (fixed) return fixed;
  const hit = generated.get(clubId);
  if (hit) return hit;
  const h = hash(clubId);
  const r = (k: number) => ((h >>> (k * 4)) & 0xf) / 15; // 0..1
  const week = {
    b: 6 + Math.round(r(0) * 26),
    p: 4 + Math.round(r(1) * 10),
    s: 1 + Math.round(r(2) * 2),
  };
  // 지난주는 이번 주와 크게 다르지 않게 (순위 변동이 과장되지 않도록)
  const prev = {
    b: Math.max(4, week.b + Math.round((r(3) - 0.5) * 10)),
    p: Math.max(3, week.p + Math.round((r(4) - 0.5) * 4)),
    s: week.s,
  };
  const seed: Seed = {
    week,
    prev,
    month: {
      b: week.b + prev.b + Math.round(r(6) * 10),
      p: Math.max(week.p, prev.p) + 1,
      s: week.s + prev.s + 1,
    },
    streakBefore: Math.round(r(7) * 12),
  };
  generated.set(clubId, seed);
  return seed;
}

// 확장 동아리의 시드 인증 기록(fixtures)이 이번 주에 몰리면 순위 변동이 과장된다.
// 생성된 기본값을 쓰는 동아리는 지난주 기본값에 그 수만큼 더해 균형을 맞춘다.
let fxCache: { key: string; counts: Map<string, number> } | null = null;
function fixtureBumpsSince(clubId: string, from: Date, now: Date): number {
  const key = `${from.toISOString()}|${now.toISOString().slice(0, 13)}`;
  if (!fxCache || fxCache.key !== key) {
    const counts = new Map<string, number>();
    for (const c of resolvedFixture("bump_checkins", now)) {
      const at = new Date(String(c.server_received_at));
      if (at >= from && at <= now)
        counts.set(String(c.club_id), (counts.get(String(c.club_id)) ?? 0) + 1);
    }
    fxCache = { key, counts };
  }
  return fxCache.counts.get(clubId) ?? 0;
}

export type LeaguePeriod = "week" | "month";
export type LeagueFilter =
  | { kind: "all" }
  | { kind: "category"; category: ClubCategory }
  | { kind: "size"; size: "small" | "large" };

function memberCount(state: DemoState, clubId: string) {
  return state.memberships.filter(
    (m) => m.clubId === clubId && m.status === "approved",
  ).length;
}

function stats(
  state: DemoState,
  clubId: string,
  from: Date,
  to: Date | null,
  base: Base,
): ClubPeriodStats {
  const members = memberCount(state, clubId);
  const list = state.checkins.filter(
    (c) =>
      c.clubId === clubId &&
      new Date(c.at) >= from &&
      (!to || new Date(c.at) < to),
  );
  const users = new Set(list.map((c) => c.userId));
  const sessions = new Set(list.map((c) => c.sessionId));
  return {
    clubId,
    members,
    bumps: base.b + list.length,
    participants: Math.min(members, base.p + users.size),
    sessions: base.s + sessions.size,
  };
}

export function leagueRows(
  state: DemoState,
  now: Date,
  period: LeaguePeriod,
  mode: LeagueMode,
  filter: LeagueFilter = { kind: "all" },
): LeagueRow[] {
  const ws = weekStartKst(now);
  const prevWs = new Date(ws.getTime() - 7 * 86400_000);
  const ms = monthStartKst(now);
  const prevMs = monthStartKst(new Date(ms.getTime() - 86400_000));
  const clubs = CLUBS.filter((c) => {
    if (filter.kind === "category") return c.category === filter.category;
    if (filter.kind === "size")
      return sizeOf(memberCount(state, c.id)) === filter.size;
    return true;
  });
  const cur = clubs.map((c) => {
    const seed = seedOf(c.id);
    return period === "week"
      ? stats(state, c.id, ws, null, seed.week)
      : stats(state, c.id, ms, null, seed.month);
  });
  const prev = clubs.map((c) => {
    const seed = seedOf(c.id);
    // 지난 기간: 주간은 직전 주, 월간은 직전 달(지난주 기록의 4배로 근사한 가상 예시)
    const balance = LEAGUE_SEED[c.id] ? 0 : fixtureBumpsSince(c.id, ws, now);
    return period === "week"
      ? stats(state, c.id, prevWs, ws, {
          ...seed.prev,
          b: seed.prev.b + balance,
        })
      : stats(state, c.id, prevMs, ms, {
          b: seed.prev.b * 4,
          p: seed.prev.p,
          s: seed.prev.s * 4,
        });
  });
  return buildLeague(cur, prev, mode);
}

export function clubStreak(
  state: DemoState,
  clubId: string,
  now: Date,
): number {
  const seed = seedOf(clubId);
  const thisWeek =
    stats(state, clubId, weekStartKst(now), null, seed.week).bumps > 0;
  return seed.streakBefore + (thisWeek ? 1 : 0);
}

/** 부원 개인 Bump 기록 */
export function myBumpStats(state: DemoState, now: Date, userId = MEMBER_ID) {
  const mine = state.checkins
    .filter((c) => c.userId === userId)
    .sort((a, b) => b.at.localeCompare(a.at));
  const ws = weekStartKst(now);
  const thisWeek = mine.filter((c) => new Date(c.at) >= ws).length;
  // 연속 주: 이번 주부터 거꾸로
  let streak = 0;
  for (let k = 0; k < 52; k++) {
    const from = new Date(ws.getTime() - k * 7 * 86400_000);
    const to = new Date(from.getTime() + 7 * 86400_000);
    const any = mine.some((c) => new Date(c.at) >= from && new Date(c.at) < to);
    if (any) streak++;
    else if (k > 0 || thisWeek > 0) break;
  }
  return {
    total: mine.length,
    thisWeek,
    points: thisWeek * POINTS_PER_BUMP,
    streak,
    recent: mine,
  };
}

/** 같은 세션에서 함께 Bump 한 사람들 */
export function bumpedWith(
  state: DemoState,
  sessionId: string,
  exceptUser = MEMBER_ID,
): DCheckin[] {
  return state.checkins.filter(
    (c) => c.sessionId === sessionId && c.userId !== exceptUser,
  );
}
