import Image from "next/image";
import { cn } from "@/lib/utils";

/** 공식 로고 (public/brand). 가로형: 심볼 + Linkle 워드마크 */
export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "md" | "lg";
}) {
  const h = size === "lg" ? 34 : 26;
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <Image
        src="/brand/linkle-mark.png"
        alt=""
        width={Math.round((h * 194) / 144)}
        height={h}
        priority
        unoptimized
      />
      <Image
        src="/brand/linkle-wordmark.png"
        alt="Linkle"
        width={Math.round((h * 0.74 * 336) / 96)}
        height={Math.round(h * 0.74)}
        priority
        unoptimized
      />
    </span>
  );
}

/** 세로형 로고 (심볼 위, 워드마크 아래). lang="ko" 면 '링클' 표기 */
export function LogoLockup({
  className,
  width = 160,
  lang = "en",
}: {
  className?: string;
  width?: number;
  lang?: "en" | "ko";
}) {
  const [src, w, h] =
    lang === "ko"
      ? ["/brand/linkle-lockup-ko.png", 408, 477]
      : ["/brand/linkle-lockup.png", 480, 467];
  return (
    <Image
      src={src}
      alt={lang === "ko" ? "링클" : "Linkle"}
      width={width}
      height={Math.round((width * h) / w)}
      className={className}
      unoptimized
    />
  );
}
