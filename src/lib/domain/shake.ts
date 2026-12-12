// 흔들기 감지 (순수 함수). 가속도 샘플을 넣으면 "흔들었다"고 판단한 순간 true 를 돌려준다.
// 중력을 뺀 가속도 크기가 threshold 를 넘는 순간(피크)이 windowMs 안에 hits 번 이상이면 흔들기.
// 흔들기는 인증 수단이 아니라 Bump 를 시작하는 동작이다 — 판정은 위치 확인이 한다.

export type MotionSample = {
  x: number;
  y: number;
  z: number;
  t: number;
  includesGravity: boolean;
};
export type ShakeOptions = {
  threshold: number;
  hits: number;
  windowMs: number;
  cooldownMs: number;
};

export const DEFAULT_SHAKE: ShakeOptions = {
  threshold: 12,
  hits: 3,
  windowMs: 1200,
  cooldownMs: 2500,
};
const G = 9.81;

export function motionMagnitude(s: MotionSample): number {
  const m = Math.hypot(s.x, s.y, s.z);
  return s.includesGravity ? Math.abs(m - G) : m;
}

export function createShakeDetector(opts: ShakeOptions = DEFAULT_SHAKE) {
  let peaks: number[] = [];
  let lastPeakAt = -Infinity;
  let lastShakeAt = -Infinity;
  return (s: MotionSample): boolean => {
    if (![s.x, s.y, s.z, s.t].every(Number.isFinite)) return false;
    if (s.t - lastShakeAt < opts.cooldownMs) return false;
    if (motionMagnitude(s) < opts.threshold) return false;
    // 같은 흔들림의 연속 샘플은 한 번의 피크로 센다
    if (s.t - lastPeakAt < 120) return false;
    lastPeakAt = s.t;
    peaks = [...peaks.filter((p) => s.t - p <= opts.windowMs), s.t];
    if (peaks.length >= opts.hits) {
      peaks = [];
      lastShakeAt = s.t;
      return true;
    }
    return false;
  };
}
