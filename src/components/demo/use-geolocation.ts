"use client";

import { BUMP_GEOLOCATION_OPTIONS } from "@/lib/domain/geo";
import {
  geolocationErrorCode,
  type GeolocationFailure,
} from "@/lib/domain/bump";

export type Measured = {
  lat: number;
  lng: number;
  accuracyM: number;
  measuredAt: number;
};

/** Bump 인증 순간에만 한 번 측정한다. 상시 추적(watchPosition)은 쓰지 않는다. */
export function measurePosition(): Promise<Measured> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("geolocation" in navigator))
      return reject("unsupported" satisfies GeolocationFailure);
    if (!window.isSecureContext)
      return reject("insecure_context" satisfies GeolocationFailure);
    navigator.geolocation.getCurrentPosition(
      (p) =>
        resolve({
          lat: p.coords.latitude,
          lng: p.coords.longitude,
          accuracyM: p.coords.accuracy,
          // 일부 브라우저는 캐시 시각을 주므로 서버(엔진) 측 신선도 검사와 함께 쓴다
          measuredAt: Math.min(p.timestamp || Date.now(), Date.now()),
        }),
      (err) => reject(geolocationErrorCode(err.code)),
      BUMP_GEOLOCATION_OPTIONS,
    );
  });
}
