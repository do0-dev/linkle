"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/layout/logo";
import { BottomSheet } from "@/components/ui/sheet";
import { StartAsList } from "./start-as";

export const INTRO_KEY = "linkle-intro-v1";

/** 첫 방문(홈)에서 한 번만: 어떤 역할로 체험할지 고르게 한다. QR로 들어온 청중용. */
export function WelcomeSheet() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    let seen = true;
    try {
      seen = window.localStorage.getItem(INTRO_KEY) === "1";
    } catch {
      seen = true;
    }
    if (!seen) {
      const t = window.setTimeout(() => setOpen(true), 300);
      return () => window.clearTimeout(t);
    }
  }, [pathname]);

  const close = (v: boolean) => {
    setOpen(v);
    if (!v) {
      try {
        window.localStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* 저장할 수 없으면 다음에 다시 보여준다 */
      }
    }
  };

  return (
    <BottomSheet
      open={open}
      onOpenChange={close}
      title="링클 체험에 오신 걸 환영해요"
      description="동아리와 업체를 잇고, 협찬의 실행을 Bump로 증명하는 서비스예요. 어떤 역할로 둘러볼까요?"
    >
      <div className="px-5 pb-6">
        <div className="mb-3 flex items-center gap-2 rounded-lg bg-brand-50 px-4 py-3">
          <Logo />
          <span className="text-caption font-semibold text-brand-700">동아리 × 제휴업체</span>
        </div>
        <StartAsList onPicked={() => close(false)} />
        <Link
          href="/about"
          onClick={() => close(false)}
          className="mt-4 block text-center text-label font-semibold text-gray-600 underline-offset-2 hover:underline"
        >
          서비스 소개 먼저 보기
        </Link>
      </div>
    </BottomSheet>
  );
}
