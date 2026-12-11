"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { isDemoLoggedIn } from "@/demo/session";

/** 체험 모드: 로그인 화면을 거치지 않은 첫 방문자는 홈에서 로그인 화면으로 보낸다. (딥링크·QR 인증 링크는 그대로) */
export function FirstVisitRedirect() {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    if (pathname === "/" && !isDemoLoggedIn()) router.replace("/login");
  }, [pathname, router]);
  return null;
}
