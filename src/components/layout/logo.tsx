import { cn } from "@/lib/utils";

/**
 * 임시 워드마크. 공식 로고 파일이 전달되면 이 컴포넌트만 교체한다. (docs/DESIGN_SYSTEM.md)
 * 'i' 대신 두 원이 맞닿은 표식 — 오프라인에서 만나 연결되는 순간(Bump)을 단순화한 형태.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[19px] font-extrabold tracking-[-0.02em] text-navy-900", className)}>
      <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden>
        <circle cx="7" cy="7" r="6" fill="#1C60EF" />
        <circle cx="15" cy="7" r="6" fill="#182B49" fillOpacity="0.9" />
        <path d="M11 2.2a6 6 0 0 1 0 9.6a6 6 0 0 1 0-9.6Z" fill="#8FB2F7" />
      </svg>
      LINKLE
    </span>
  );
}
