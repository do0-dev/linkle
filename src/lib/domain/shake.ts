// 흔들기 감지 (순수 함수). 가속도 샘플을 넣으면 "peak"(한 번 흔듦) / "shake"(Bump!) / "none" 을 돌려준다.
// 중력을 뺀 가속도 크기가 threshold 를 넘는 순간(피크)이 windowMs 안에 hits 번 이상이면 Bump.
// 흔들기는 Bump 를 즐기는 동작이다. 기록의 공정성은 세션 시간·위치 확인이 맡는다.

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

export type ShakeSignal =
  { kind: "none" } | { kind: "peak"; count: number } | { kind: "shake" };

export function createShakeDetector(opts: ShakeOptions = DEFAULT_SHAKE) {
  let peaks: number[] = [];
  let lastPeakAt = -Infinity;
  let lastShakeAt = -Infinity;
  const none: ShakeSignal = { kind: "none" };
  return (s: MotionSample): ShakeSignal => {
    if (![s.x, s.y, s.z, s.t].every(Number.isFinite)) return none;
    if (s.t - lastShakeAt < opts.cooldownMs) return none;
    if (motionMagnitude(s) < opts.threshold) return none;
    // 같은 흔들림의 연속 샘플은 한 번의 피크로 센다
    if (s.t - lastPeakAt < 120) return none;
    lastPeakAt = s.t;
    peaks = [...peaks.filter((p) => s.t - p <= opts.windowMs), s.t];
    if (peaks.length >= opts.hits) {
      peaks = [];
      lastShakeAt = s.t;
      return { kind: "shake" };
    }
    return { kind: "peak", count: peaks.length };
  };
}
