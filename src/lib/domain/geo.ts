// 지리 계산과 Bump 위치 판정 규칙.
// 권위 있는 판정은 DB 함수(private.haversine_m, private.classify_location)가 한다.
// 이 모듈은 클라이언트 안내 문구(예: "약 300m 떨어져 있어요")와 테스트에 쓴다.

const EARTH_RADIUS_M = 6371008.8;
const toRad = (deg: number) => (deg * Math.PI) / 180;

export type LatLng = { lat: number; lng: number };

export function haversineMeters(a: LatLng, b: LatLng): number {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(h));
}

export type LocationVerdict =
  "success" | "low_accuracy" | "uncertain" | "too_far";

/**
 * - 정확도가 허용치보다 나쁘면 판단하지 않는다 → 재측정
 * - 측정 지점이 반경 안 → 성공
 * - 측정 지점은 밖이지만 오차 원이 반경과 겹친다 → 불확실(재측정 또는 수동 승인)
 * - 오차를 감안해도 밖 → 너무 멂
 */
export function classifyLocation(
  distanceM: number,
  accuracyM: number,
  radiusM: number,
  maxAccuracyM: number,
): LocationVerdict {
  if (accuracyM > maxAccuracyM) return "low_accuracy";
  if (distanceM <= radiusM) return "success";
  if (distanceM - accuracyM <= radiusM) return "uncertain";
  return "too_far";
}

/** Bump 위치 측정 옵션: 캐시된 위치를 쓰지 않고(maximumAge 0) 고정밀로 15초까지 기다린다 */
export const BUMP_GEOLOCATION_OPTIONS: PositionOptions = {
  enableHighAccuracy: true,
  maximumAge: 0,
  timeout: 15000,
};

/** 서버 허용 범위(45초)보다 짧게 잡아 경계에서 실패하지 않게 한다 */
export const CLIENT_LOCATION_MAX_AGE_MS = 30000;

export function formatDistance(m: number): string {
  if (m < 1000) return `${Math.round(m)}m`;
  return `${(m / 1000).toFixed(1)}km`;
}
