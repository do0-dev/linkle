// 데모 데이터의 날짜는 "오늘 기준 상대값"으로 정의한다. 시드 SQL과 미리보기 모드가 같은 규칙을 쓴다.
// 기준 시간대는 Asia/Seoul.

export type RelativeTime = { __rel: true; days: number; time?: string };

export function rel(days: number, time?: string): RelativeTime {
  return { __rel: true, days, time };
}

export function isRelative(value: unknown): value is RelativeTime {
  return (
    typeof value === "object" &&
    value !== null &&
    (value as RelativeTime).__rel === true
  );
}

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** 미리보기 모드: 실제 값(ISO 문자열)로 변환 */
export function resolveRelative(
  value: RelativeTime,
  now: Date = new Date(),
): string {
  const kst = new Date(now.getTime() + KST_OFFSET_MS);
  const base = Date.UTC(
    kst.getUTCFullYear(),
    kst.getUTCMonth(),
    kst.getUTCDate() + value.days,
  );
  const d = new Date(base);
  const ymd = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
  if (!value.time) return ymd;
  return new Date(`${ymd}T${value.time}:00+09:00`).toISOString();
}

/** 시드 SQL: 적용 시점 기준으로 계산되는 SQL 표현식 */
export function relativeToSql(value: RelativeTime): string {
  const day = `((now() at time zone 'Asia/Seoul')::date + ${value.days})`;
  if (!value.time) return day;
  return `((${day} + time '${value.time}') at time zone 'Asia/Seoul')`;
}
