"use client";

import { useEffect, useState } from "react";

/** 렌더 중 Date.now() 대신 쓰는 현재 시각 (주기적으로 갱신) */
export function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(t);
  }, [intervalMs]);
  return now;
}
