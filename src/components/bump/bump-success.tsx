"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BumpGlyph } from "@/components/brand/bump-glyph";
import { PersonAvatar } from "@/components/shared/org-avatar";
import { Button } from "@/components/ui/button";
import { personName } from "@/demo/directory";
import { POINTS_PER_BUMP } from "@/lib/domain/league";

export type BumpSuccessInfo = {
  clubName: string;
  sessionTitle: string;
  rankBefore: number | null;
  rankAfter: number | null;
  pointsBefore: number;
  pointsAfter: number;
  gapToNext: number | null;
  friendIds: string[];
  detail: string;
};

/** 숫자가 부드럽게 올라가는 표시 */
function useCountUp(from: number, to: number, ms = 700) {
  const [v, setV] = useState(from);
  useEffect(() => {
    let raf = 0;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(() => setV(to));
      return () => cancelAnimationFrame(raf);
    }
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    const start = window.setTimeout(
      () => (raf = requestAnimationFrame(tick)),
      450,
    );
    return () => {
      window.clearTimeout(start);
      cancelAnimationFrame(raf);
    };
  }, [from, to, ms]);
  return v;
}

export function BumpSuccess({ info }: { info: BumpSuccessInfo }) {
  const plus = useCountUp(0, POINTS_PER_BUMP, 500);
  const total = useCountUp(info.pointsBefore, info.pointsAfter, 900);

  useEffect(() => {
    // 지원 기기에서만 짧은 진동 (iOS Safari 는 지원하지 않음)
    try {
      navigator.vibrate?.([18, 50, 30]);
    } catch {
      /* 무시 */
    }
  }, []);

  const up =
    info.rankBefore != null && info.rankAfter != null
      ? info.rankBefore - info.rankAfter
      : 0;
  const friends = info.friendIds.slice(0, 5);

  return (
    <div className="flex flex-col items-center pt-4 text-center">
      <div
        className="bump-hit relative flex size-28 items-center justify-center"
        aria-hidden
      >
        <span className="bump-hit-l absolute size-16 rounded-full border-[6px] border-brand-600" />
        <span className="bump-hit-r absolute size-16 rounded-full border-[6px] border-brand-200" />
        <BumpGlyph className="bump-hit-glyph absolute size-14 text-brand-600" />
      </div>
      <p className="mt-2 text-heading font-bold text-gray-900">Bump!</p>
      <p className="mt-0.5 text-label text-gray-600">
        {info.clubName} · {info.sessionTitle}
      </p>
      <p
        className="mt-4 text-[40px] font-bold leading-none tabular text-brand-600"
        aria-live="polite"
      >
        +{plus}
        <span className="ml-0.5 text-title">점</span>
      </p>

      <div className="mt-6 w-full rounded-lg border border-gray-150 px-4 py-3.5 text-left">
        <p className="text-caption text-gray-500">
          {info.clubName} 이번 주 Bump League
        </p>
        <div className="mt-1 flex items-baseline justify-between">
          <p className="text-body font-bold text-gray-900">
            {info.rankAfter ?? "-"}위
            {up > 0 && (
              <span className="ml-1.5 text-label font-bold text-[#e5484d]">
                ▲{up}
              </span>
            )}
          </p>
          <p className="text-body font-bold tabular text-gray-900">
            {total.toLocaleString("ko-KR")}점
          </p>
        </div>
        <p className="mt-0.5 text-caption text-gray-500">
          {up > 0
            ? `${info.rankBefore}위에서 ${info.rankAfter}위로 올랐어요`
            : info.gapToNext == null
              ? "1위를 지키고 있어요"
              : `${(info.rankAfter ?? 2) - 1}위까지 ${info.gapToNext}점 남았어요`}
        </p>
      </div>

      {friends.length > 0 && (
        <div className="mt-3 flex w-full items-center gap-3 rounded-lg bg-gray-50 px-4 py-3 text-left">
          <span className="flex -space-x-2">
            {friends.map((id) => (
              <PersonAvatar
                key={id}
                name={personName(id)}
                seed={id}
                className="size-8 ring-2 ring-gray-50"
              />
            ))}
          </span>
          <p className="min-w-0 flex-1 text-label text-gray-700">
            <b className="text-gray-900">{personName(friends[0])}</b>
            {info.friendIds.length > 1
              ? ` 외 ${info.friendIds.length - 1}명과`
              : "님과"}{" "}
            함께 Bump 했어요
          </p>
        </div>
      )}

      <p className="mt-3 text-caption text-gray-400">{info.detail}</p>

      <div className="mt-5 grid w-full grid-cols-2 gap-2">
        <Button asChild variant="outline" size="lg">
          <Link href="/bump">내 Bump 기록</Link>
        </Button>
        <Button asChild size="lg">
          <Link href="/bump/league">리그 순위 보기</Link>
        </Button>
      </div>
    </div>
  );
}
