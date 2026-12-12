// Bump League — 순수 규칙 (React/Supabase 의존 없음)
//
// 점수: Bump 인증 1건 = 10점. 같은 세션은 1인 1회만 인정된다(인증 단계에서 중복 차단).
// 동아리 규모 보정: '참여율' 리그는 이번 기간 1회 이상 Bump 한 부원 수 ÷ 전체 부원 수로 순위를 매긴다.
// 운영진 수동 승인 인증도 1건으로 센다(리포트에서는 따로 표시).

export const POINTS_PER_BUMP = 10;

export type LeagueMode = "points" | "rate";
export type LeagueSize = "small" | "large";
export const SMALL_CLUB_MAX = 15;

export type ClubPeriodStats = {
  clubId: string;
  members: number;
  bumps: number;
  participants: number;
  sessions: number;
};

export type LeagueRow = ClubPeriodStats & {
  points: number;
  rate: number; // 0~1
  rank: number;
  prevRank: number | null;
  /** 바로 위 순위까지 필요한 점수(포인트 리그) 또는 참여 부원 수(참여율 리그). 1위면 null */
  gapToNext: number | null;
};

export const sizeOf = (members: number): LeagueSize =>
  members <= SMALL_CLUB_MAX ? "small" : "large";

export function participationRate(
  s: Pick<ClubPeriodStats, "participants" | "members">,
): number {
  if (s.members <= 0) return 0;
  return Math.min(1, s.participants / s.members);
}

function sortKey(mode: LeagueMode) {
  return (a: ClubPeriodStats, b: ClubPeriodStats) => {
    if (mode === "rate") {
      const d = participationRate(b) - participationRate(a);
      if (Math.abs(d) > 1e-9) return d;
    }
    const p = b.bumps - a.bumps;
    if (p !== 0) return p;
    return a.clubId.localeCompare(b.clubId);
  };
}

/** 이번 기간과 직전 기간 기록으로 순위표를 만든다. 같은 점수는 같은 순위가 아니라 안정적인 순서로 나눈다. */
export function buildLeague(
  current: ClubPeriodStats[],
  previous: ClubPeriodStats[],
  mode: LeagueMode,
): LeagueRow[] {
  const prevOrder = [...previous].sort(sortKey(mode)).map((s) => s.clubId);
  const sorted = [...current].sort(sortKey(mode));
  return sorted.map((s, i) => {
    const above = sorted[i - 1];
    let gap: number | null = null;
    if (above) {
      if (mode === "points")
        gap = (above.bumps - s.bumps) * POINTS_PER_BUMP + POINTS_PER_BUMP;
      else {
        // 위 동아리의 참여율을 넘으려면 몇 명이 더 참여해야 하는지
        const need =
          Math.floor(participationRate(above) * s.members) + 1 - s.participants;
        gap = Math.max(1, Math.min(need, s.members - s.participants)) || null;
      }
    }
    const pi = prevOrder.indexOf(s.clubId);
    return {
      ...s,
      points: s.bumps * POINTS_PER_BUMP,
      rate: participationRate(s),
      rank: i + 1,
      prevRank: pi >= 0 ? pi + 1 : null,
      gapToNext: gap,
    };
  });
}

/** 순위 변화: 양수면 상승 */
export const rankDelta = (
  r: Pick<LeagueRow, "rank" | "prevRank">,
): number | null => (r.prevRank == null ? null : r.prevRank - r.rank);

/** 연속 활동 주 수(최근 주부터 거꾸로, 그 주에 Bump 가 1건 이상이면 이어짐) */
export function streakWeeks(weeklyBumps: number[]): number {
  let n = 0;
  for (let i = weeklyBumps.length - 1; i >= 0; i--) {
    if (weeklyBumps[i] > 0) n++;
    else break;
  }
  return n;
}

/** 한국 시간 기준 이번 주 월요일 0시 (UTC Date) */
export function weekStartKst(now: Date): Date {
  const kst = new Date(now.getTime() + 9 * 3600_000);
  const day = (kst.getUTCDay() + 6) % 7; // 월=0
  const start =
    Date.UTC(kst.getUTCFullYear(), kst.getUTCMonth(), kst.getUTCDate() - day) -
    9 * 3600_000;
  return new Date(start);
}

/** 한국 시간 기준 이번 달 1일 0시 (UTC Date) */
export function monthStartKst(now: Date): Date {
  const kst = new Date(now.getTime() + 9 * 3600_000);
  return new Date(
    Date.UTC(kst.getUTCFullYear(), kst.getUTCMonth(), 1) - 9 * 3600_000,
  );
}
