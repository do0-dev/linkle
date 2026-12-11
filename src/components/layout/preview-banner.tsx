import { Info } from "lucide-react";

/** Supabase 환경변수가 없을 때만 표시: 데모 데이터를 읽기 전용으로 보여주고 있음을 분명히 알린다. */
export function PreviewBanner() {
  return (
    <div role="note" className="flex items-start gap-2 bg-navy-900 px-4 py-2.5 text-label text-white">
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p>
        미리보기 모드 — 데이터베이스가 연결되지 않아 가상 데모 데이터를 읽기 전용으로 보여주고 있어요.{" "}
        <span className="text-white/70">가입·신청·인증은 Supabase 연결 후 동작합니다.</span>
      </p>
    </div>
  );
}
