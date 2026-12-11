"use client";

import { Suspense } from "react";
import { FirstVisitRedirect } from "@/components/demo/first-visit";

/**
 * 체험 모드(Supabase 미연결) 전역 처리. 표시와 설정은 헤더의 '체험' 칩(DemoChip)으로 모았다.
 * 여기서는 로그인 화면을 거치지 않은 첫 방문자만 로그인 화면으로 보낸다.
 */
export function PreviewBanner() {
  return (
    <Suspense fallback={null}>
      <FirstVisitRedirect />
    </Suspense>
  );
}
