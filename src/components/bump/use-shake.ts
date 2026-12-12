"use client";

import { useEffect, useRef, useState } from "react";
import { createShakeDetector, type MotionSample } from "@/lib/domain/shake";

export type MotionSupport = "unsupported" | "needs-permission" | "ready";

type PermissionedMotion = typeof DeviceMotionEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

/** iOS Safari 는 버튼을 누른 직후에만 동작 센서 권한을 물을 수 있다 */
export function motionSupport(): MotionSupport {
  if (typeof window === "undefined" || typeof DeviceMotionEvent === "undefined")
    return "unsupported";
  return typeof (DeviceMotionEvent as PermissionedMotion).requestPermission ===
    "function"
    ? "needs-permission"
    : "ready";
}

export async function requestMotionPermission(): Promise<boolean> {
  const M =
    typeof DeviceMotionEvent === "undefined"
      ? undefined
      : (DeviceMotionEvent as PermissionedMotion);
  if (!M) return false;
  if (typeof M.requestPermission !== "function") return true;
  try {
    return (await M.requestPermission()) === "granted";
  } catch {
    return false;
  }
}

/** enabled 인 동안 흔들기를 감지해 onShake(Bump!) 를 부른다. onPeak 는 흔들 때마다 몇 번째인지 */
export function useShake(
  enabled: boolean,
  onShake: () => void,
  onPeak?: (count: number) => void,
) {
  const cb = useRef(onShake);
  const peakCb = useRef(onPeak);
  useEffect(() => {
    cb.current = onShake;
    peakCb.current = onPeak;
  });
  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    const detect = createShakeDetector();
    const handler = (e: DeviceMotionEvent) => {
      const a = e.acceleration;
      const g = e.accelerationIncludingGravity;
      const useA = a && a.x != null && a.y != null && a.z != null;
      const src = useA ? a : g;
      if (!src || src.x == null || src.y == null || src.z == null) return;
      const s: MotionSample = {
        x: src.x,
        y: src.y,
        z: src.z,
        t: performance.now(),
        includesGravity: !useA,
      };
      const r = detect(s);
      if (r.kind === "none") return;
      if (typeof navigator !== "undefined" && "vibrate" in navigator)
        navigator.vibrate?.(r.kind === "shake" ? 60 : 15);
      if (r.kind === "peak") peakCb.current?.(r.count);
      else cb.current();
    };
    window.addEventListener("devicemotion", handler);
    return () => window.removeEventListener("devicemotion", handler);
  }, [enabled]);
}

/** 실제 센서 값이 한 번이라도 들어왔는지 (권한·센서가 있는 기기인지) */
export function useMotionSeen(enabled: boolean): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!enabled || seen || typeof window === "undefined") return;
    const handler = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity ?? e.acceleration;
      if (a && a.x != null && a.y != null && a.z != null) setSeen(true);
    };
    window.addEventListener("devicemotion", handler);
    return () => window.removeEventListener("devicemotion", handler);
  }, [enabled, seen]);
  return seen;
}
