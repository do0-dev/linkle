import { describe, expect, it } from "vitest";
import {
  createShakeDetector as make,
  motionMagnitude,
  type MotionSample,
} from "./shake";

// 테스트에서는 Bump(shake) 순간만 true 로 본다
const createShakeDetector = () => {
  const d = make();
  return (s: MotionSample) => d(s).kind === "shake";
};

const sample = (t: number, a: number, includesGravity = false) => ({
  x: a,
  y: 0,
  z: includesGravity ? 9.81 : 0,
  t,
  includesGravity,
});

describe("흔들기 감지", () => {
  it("흔들 때마다 몇 번째인지 알려준다", () => {
    const d = make();
    expect(d(sample(0, 15))).toEqual({ kind: "peak", count: 1 });
    expect(d(sample(300, 15))).toEqual({ kind: "peak", count: 2 });
    expect(d(sample(600, 15))).toEqual({ kind: "shake" });
  });

  it("1.2초 안에 강한 움직임이 세 번이면 흔들기", () => {
    const d = createShakeDetector();
    expect(d(sample(0, 15))).toBe(false);
    expect(d(sample(300, 16))).toBe(false);
    expect(d(sample(600, 14))).toBe(true);
  });

  it("약한 움직임, 너무 느린 움직임, 같은 피크의 연속 샘플은 세지 않는다", () => {
    const d = createShakeDetector();
    expect([0, 300, 600, 900].map((t) => d(sample(t, 5)))).not.toContain(true);
    const slow = createShakeDetector();
    expect([0, 1000, 2000, 3000].map((t) => slow(sample(t, 15)))).not.toContain(
      true,
    );
    const burst = createShakeDetector();
    expect([0, 20, 40, 60].map((t) => burst(sample(t, 15)))).not.toContain(
      true,
    );
  });

  it("한 번 감지하면 잠시 쉬었다가 다시 감지한다", () => {
    const d = createShakeDetector();
    [0, 300].forEach((t) => d(sample(t, 15)));
    expect(d(sample(600, 15))).toBe(true);
    expect([900, 1200, 1500].map((t) => d(sample(t, 15)))).not.toContain(true);
    expect([3300, 3600, 3900].map((t) => d(sample(t, 15)))).toContain(true);
  });

  it("중력이 포함된 값은 중력을 빼고 잰다, 잘못된 값은 무시", () => {
    expect(motionMagnitude(sample(0, 0, true))).toBeCloseTo(0, 1);
    const d = createShakeDetector();
    expect(d({ x: NaN, y: 0, z: 0, t: 0, includesGravity: false })).toBe(false);
  });
});
