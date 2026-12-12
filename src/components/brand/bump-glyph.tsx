import { cn } from "@/lib/utils";

/** Bump 심볼: 로고의 맞물린 고리 + 반짝임을 단순화한 글리프. currentColor 사용 */
export function BumpGlyph({
  className,
  sparks = true,
}: {
  className?: string;
  sparks?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      className={cn("size-6", className)}
    >
      <circle cx="12" cy="18" r="7" stroke="currentColor" strokeWidth="3.2" />
      <circle
        cx="20"
        cy="15"
        r="7"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="3.2"
      />
      {sparks && (
        <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M25.5 3.5 24.6 6.6" />
          <path d="M29.2 6.8 27 8.8" />
          <path d="M30 11.6 27.2 12.3" />
        </g>
      )}
    </svg>
  );
}
