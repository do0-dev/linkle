"use client";

import { Info, LogIn, RotateCcw } from "lucide-react";
import { Suspense, useState } from "react";
import { useDemo } from "@/demo/store";
import Link from "next/link";
import { FirstVisitRedirect } from "@/components/demo/first-visit";
import { setDemoLoggedIn } from "@/demo/session";

/**
 * Supabase 미연결 시: 로그인 없이 모든 기능을 써보는 체험 모드.
 * 데이터는 방문자 기기에만 저장되며, 언제든 처음 상태로 되돌릴 수 있다.
 */
export function PreviewBanner() {
  const { reset } = useDemo();
  const [done, setDone] = useState(false);
  return (
    <>
      <Suspense fallback={null}>
        <FirstVisitRedirect />
      </Suspense>
      <div
        role="note"
        className="flex items-center gap-2 bg-navy-900 px-4 py-2 text-label text-white"
      >
        <Info className="size-4 shrink-0" aria-hidden />
        <p className="min-w-0 flex-1 leading-5">
          <span className="font-semibold">체험 모드</span>
          <span className="text-white/75">
            {" "}
            · 비밀번호 없이 모든 기능을 써볼 수 있어요. 데이터는 이 기기에만
            저장돼요.
          </span>
        </p>
        <Link
          href="/login"
          onClick={() => setDemoLoggedIn(false)}
          className="flex h-8 shrink-0 items-center gap-1 rounded-md bg-white/10 px-2.5 text-caption font-semibold text-white hover:bg-white/20"
        >
          <LogIn className="size-3.5" aria-hidden />
          로그인
        </Link>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("체험 데이터를 처음 상태로 되돌릴까요?")) {
              reset();
              setDone(true);
              window.setTimeout(() => setDone(false), 2000);
            }
          }}
          className="flex h-8 shrink-0 items-center gap-1 rounded-md px-2 text-caption font-semibold text-white/90 hover:bg-white/10"
        >
          <RotateCcw className="size-3.5" aria-hidden />
          {done ? "초기화됨" : "초기화"}
        </button>
      </div>
    </>
  );
}
