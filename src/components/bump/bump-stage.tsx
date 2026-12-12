"use client";

import { BumpGlyph } from "@/components/brand/bump-glyph";
import { cn } from "@/lib/utils";

export const CHARGE_TARGET = 3;

/**
 * Bump 하는 순간의 무대. 흔들 때마다 링이 한 칸씩 차고, 다 차면 Bump!
 * 가운데 원은 언제나 눌러서도 Bump 할 수 있다(흔들기 어려운 사람·센서 없는 기기).
 */
export function BumpStage({
  mode,
  sensor,
  charge,
  clubName,
  shakeAllowed,
  onStart,
  onTap,
  onQr,
}: {
  mode: "intro" | "shake" | "locating";
  sensor: "ok" | "denied" | "none";
  charge: number;
  clubName: string;
  shakeAllowed: boolean;
  onStart: () => void;
  onTap: () => void;
  onQr: () => void;
}) {
  const filled =
    mode === "locating" ? CHARGE_TARGET : Math.min(charge, CHARGE_TARGET);
  const title =
    mode === "locating"
      ? "거의 다 왔어요"
      : !shakeAllowed
        ? "오늘은 QR로 Bump 해요"
        : mode === "intro"
          ? "흔들어서 Bump!"
          : sensor !== "ok"
            ? "가운데를 눌러 Bump!"
            : (["지금 흔들어요!", "좋아요, 두 번 더", "한 번 더!"][filled] ??
              "Bump!");
  const sub =
    mode === "locating"
      ? "활동 장소에 와 있는지 살짝 확인하고 있어요"
      : !shakeAllowed
        ? "운영진이 이번 활동은 QR로 모으기로 했어요"
        : mode === "intro"
          ? `폰을 세 번 흔들면 ${clubName}에 +10점`
          : sensor === "ok"
            ? "흔들 때마다 링이 차올라요"
            : "이 기기에서는 흔들림을 느낄 수 없어요";
  const press = !shakeAllowed ? onQr : mode === "intro" ? onStart : onTap;
  const label = !shakeAllowed
    ? "QR로 Bump 하기"
    : mode === "intro"
      ? "흔들어서 Bump 시작"
      : "눌러서 Bump 하기";

  return (
    <div className="flex flex-col items-center py-4 text-center">
      <div className="relative size-[208px]">
        <ChargeRing
          filled={filled}
          active={mode !== "intro"}
          pulsing={mode === "locating"}
        />
        <button
          type="button"
          onClick={press}
          disabled={mode === "locating"}
          aria-label={label}
          className={cn(
            "absolute inset-[22px] flex items-center justify-center rounded-full bg-brand-600 text-white shadow-[0_18px_40px_-18px_rgb(0_84_233/0.8)] transition-transform active:scale-95",
            mode === "intro" && shakeAllowed && "shake-wiggle",
            mode === "locating" && "bump-ring",
          )}
        >
          <span
            key={filled}
            className={cn(
              "flex flex-col items-center gap-1",
              filled > 0 && "bump-pop",
            )}
          >
            <BumpGlyph className="size-14" />
          </span>
        </button>
      </div>
      <p
        aria-live="polite"
        className="mt-5 text-heading font-bold text-gray-900"
      >
        {title}
      </p>
      <p className="mt-1 text-label text-gray-600">{sub}</p>
      {mode === "shake" && sensor === "ok" && (
        <button
          type="button"
          onClick={onTap}
          className="mt-3 text-label text-gray-500 underline underline-offset-2"
        >
          흔들기 어려우면 눌러서 Bump
        </button>
      )}
    </div>
  );
}

function ChargeRing({
  filled,
  active,
  pulsing,
}: {
  filled: number;
  active: boolean;
  pulsing: boolean;
}) {
  // 3칸으로 나눈 원 (칸 사이 간격 10도)
  const r = 96;
  const c = 2 * Math.PI * r;
  const seg = c / CHARGE_TARGET;
  const gap = (10 / 360) * c;
  return (
    <svg
      viewBox="0 0 208 208"
      className={cn("absolute inset-0 -rotate-90", pulsing && "animate-pulse")}
      aria-hidden
    >
      {Array.from({ length: CHARGE_TARGET }, (_, i) => (
        <circle
          key={i}
          cx="104"
          cy="104"
          r={r}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          className={cn(
            "transition-colors duration-200",
            i < filled
              ? "stroke-brand-500"
              : active
                ? "stroke-brand-100"
                : "stroke-gray-150",
          )}
          strokeDasharray={`${seg - gap} ${c - seg + gap}`}
          strokeDashoffset={-i * seg - gap / 2}
        />
      ))}
    </svg>
  );
}
