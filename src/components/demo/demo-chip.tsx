"use client";

import { toast } from "@/components/ui/toast";
import { Info, LogIn, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BottomSheet } from "@/components/ui/sheet";
import { setDemoLoggedIn } from "@/demo/session";
import { useDemo } from "@/demo/store";
import { actorName } from "@/demo/viewer";

/** 체험 모드 표시와 설정을 한곳에: 헤더의 작은 칩 → 시트 */
export function DemoChip() {
  const { state, reset } = useDemo();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return (
    <BottomSheet
      open={open}
      onOpenChange={setOpen}
      title="체험 모드"
      description="실제 회원 시스템과 분리된 시연용 계정이에요."
      trigger={
        <button
          type="button"
          aria-label="체험 모드 설정"
          className="flex h-7 items-center rounded-md border border-gray-200 px-2 text-[11px] font-semibold text-gray-600 hover:bg-gray-50"
        >
          체험
        </button>
      }
    >
      <div className="px-5 pb-6">
        {state && (
          <p className="rounded-md bg-gray-50 px-4 py-3 text-label text-gray-700">
            지금 <b className="text-gray-900">{actorName(state)}</b> 계정으로
            보고 있어요. 상단 역할 버튼으로 언제든 바꿀 수 있어요.
          </p>
        )}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              setDemoLoggedIn(false);
              setOpen(false);
              router.push("/login");
            }}
            className="flex h-12 items-center justify-center gap-1.5 rounded-md border border-gray-200 text-label font-semibold text-gray-800 hover:bg-gray-50"
          >
            <LogIn className="size-4" aria-hidden />
            로그인 화면으로
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm("체험 데이터를 처음 상태로 되돌릴까요?")) {
                reset();
                toast("체험 데이터를 처음 상태로 되돌렸어요");
                setOpen(false);
                router.push("/");
              }
            }}
            className="flex h-12 items-center justify-center gap-1.5 rounded-md border border-gray-200 text-label font-semibold text-gray-800 hover:bg-gray-50"
          >
            <RotateCcw className="size-4" aria-hidden />
            데이터 초기화
          </button>
        </div>
        <ul className="mt-4 flex flex-col gap-2 text-caption text-gray-600">
          {[
            "데이터는 이 기기의 브라우저에만 저장돼요. 다른 기기와 실시간으로 공유되지 않아요.",
            "Bump 인증은 이 기기 안에서 판정해요. 실서비스에서는 서버가 QR 서명과 위치를 검증해요.",
            "동아리·업체·인물은 모두 가상의 예시예요. 사진은 Unsplash 무료 사진이에요.",
          ].map((t) => (
            <li key={t} className="flex gap-2">
              <Info
                className="mt-0.5 size-3.5 shrink-0 text-gray-400"
                aria-hidden
              />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </BottomSheet>
  );
}
