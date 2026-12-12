"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useNow } from "@/components/demo/use-now";
import { OrgAvatar } from "@/components/shared/org-avatar";
import { BottomSheet } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { clubById, MEMBER_ID } from "@/demo/directory";
import {
  clubStreak,
  type LeagueFilter,
  type LeaguePeriod,
  leagueRows,
} from "@/demo/league";
import { useDemo } from "@/demo/store";
import type { DemoState } from "@/demo/types";
import { CLUB_CATEGORY_LABEL } from "@/lib/domain/labels";
import {
  type LeagueMode,
  type LeagueRow,
  POINTS_PER_BUMP,
  rankDelta,
  SMALL_CLUB_MAX,
} from "@/lib/domain/league";
import { cn } from "@/lib/utils";

/** 현재 역할 기준 '내 동아리' (부원: 소속 동아리, 운영진: 운영 동아리) */
export function myClubIds(state: DemoState): string[] {
  if (state.role.kind === "club") return [state.role.clubId];
  if (state.role.kind === "member")
    return state.memberships
      .filter((m) => m.userId === MEMBER_ID && m.status === "approved")
      .map((m) => m.clubId);
  return [];
}

function Delta({ row }: { row: LeagueRow }) {
  const d = rankDelta(row);
  if (d == null || d === 0)
    return <span className="w-6 text-center text-[11px] text-gray-300">–</span>;
  return (
    <span
      className={cn(
        "w-6 text-center text-[11px] font-bold tabular",
        d > 0 ? "text-[#e5484d]" : "text-brand-600",
      )}
    >
      {d > 0 ? "▲" : "▼"}
      {Math.abs(d)}
    </span>
  );
}

const valueOf = (r: LeagueRow, mode: LeagueMode) =>
  mode === "points"
    ? `${r.points.toLocaleString("ko-KR")}점`
    : `${Math.round(r.rate * 100)}%`;

/** 홈·Bump 탭에 들어가는 작은 리그 카드: 내 동아리 순위 + 다음 순위까지 */
export function LeagueMini({
  title = "이번 주 Bump League",
}: {
  title?: string;
}) {
  const { state } = useDemo();
  const now = useNow(15000);
  const rows = useMemo(
    () => (state ? leagueRows(state, new Date(now), "week", "points") : []),
    [state, now],
  );
  if (!state) return <Skeleton className="mx-5 h-28" />;
  const mine = myClubIds(state);
  const myRows = rows.filter((r) => mine.includes(r.clubId)).slice(0, 2);
  const top = rows.slice(0, 3);
  return (
    <section className="bg-white px-5 py-5">
      <div className="flex items-baseline justify-between">
        <h2 className="text-title font-bold text-gray-900">{title}</h2>
        <Link
          href="/bump/league"
          className="flex items-center text-label font-medium text-gray-500 hover:text-gray-800"
        >
          전체 순위
          <ChevronRight className="size-4" aria-hidden />
        </Link>
      </div>
      <ol className="mt-3 flex gap-2">
        {top.map((r) => {
          const c = clubById(r.clubId);
          return (
            <li
              key={r.clubId}
              className="min-w-0 flex-1 rounded-lg bg-gray-50 px-3 py-3"
            >
              <p className="text-[11px] font-bold text-gray-500">{r.rank}위</p>
              <div className="mt-1.5 flex items-center gap-2">
                <OrgAvatar
                  name={c?.name ?? ""}
                  tone={c?.category}
                  size="sm"
                  className="size-7 rounded-full"
                />
                <span className="truncate text-label font-semibold text-gray-900">
                  {c?.name}
                </span>
              </div>
              <p className="mt-1.5 text-label font-bold tabular text-gray-900">
                {r.points.toLocaleString("ko-KR")}점
              </p>
            </li>
          );
        })}
      </ol>
      {myRows.map((r) => {
        const c = clubById(r.clubId);
        return (
          <Link
            key={r.clubId}
            href="/bump/league"
            className="mt-2 flex items-center gap-3 rounded-lg border border-brand-100 bg-brand-50 px-3.5 py-3"
          >
            <span className="w-7 text-center text-body font-bold tabular text-brand-700">
              {r.rank}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-label font-semibold text-gray-900">
                {c?.name}{" "}
                <span className="font-normal text-gray-500">
                  · {r.points.toLocaleString("ko-KR")}점
                </span>
              </span>
              <span className="block text-caption text-brand-700">
                {r.gapToNext == null
                  ? "이번 주 1위를 지키고 있어요"
                  : `${r.rank - 1}위까지 ${r.gapToNext}점 · Bump ${Math.ceil(r.gapToNext / POINTS_PER_BUMP)}번`}
              </span>
            </span>
            <Delta row={r} />
          </Link>
        );
      })}
    </section>
  );
}

type FilterKey =
  | "all"
  | "sports"
  | "culture_arts"
  | "academic"
  | "hobby"
  | "volunteer"
  | "small"
  | "large";
const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "sports", label: CLUB_CATEGORY_LABEL.sports },
  { key: "culture_arts", label: CLUB_CATEGORY_LABEL.culture_arts },
  { key: "academic", label: CLUB_CATEGORY_LABEL.academic },
  { key: "hobby", label: CLUB_CATEGORY_LABEL.hobby },
  { key: "volunteer", label: CLUB_CATEGORY_LABEL.volunteer },
  { key: "small", label: `${SMALL_CLUB_MAX}명 이하` },
  { key: "large", label: `${SMALL_CLUB_MAX + 1}명 이상` },
];
const toFilter = (k: FilterKey): LeagueFilter =>
  k === "all"
    ? { kind: "all" }
    : k === "small" || k === "large"
      ? { kind: "size", size: k }
      : { kind: "category", category: k };

/** /bump/league 전체 순위표 */
export function LeagueBoard() {
  const { state } = useDemo();
  const now = useNow(15000);
  const [period, setPeriod] = useState<LeaguePeriod>("week");
  const [mode, setMode] = useState<LeagueMode>("points");
  const [filter, setFilter] = useState<FilterKey>("all");
  const rows = useMemo(
    () =>
      state
        ? leagueRows(state, new Date(now), period, mode, toFilter(filter))
        : [],
    [state, now, period, mode, filter],
  );
  if (!state) return <Skeleton className="m-5 h-96" />;
  const mine = myClubIds(state);
  const myRow = rows.find((r) => mine.includes(r.clubId));

  return (
    <div className="pb-24">
      <div className="bg-white px-5 pb-4 pt-4">
        <div className="flex items-center justify-between gap-3">
          <Segmented
            value={period}
            onChange={setPeriod}
            options={[
              ["week", "주간"],
              ["month", "월간"],
            ]}
            label="기간"
          />
          <Segmented
            value={mode}
            onChange={setMode}
            options={[
              ["points", "총점"],
              ["rate", "참여율"],
            ]}
            label="순위 기준"
          />
        </div>
        <div
          className="no-scrollbar -mx-5 mt-3 flex gap-1.5 overflow-x-auto px-5"
          role="group"
          aria-label="리그 구분"
        >
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "h-8 shrink-0 rounded-md border px-3 text-label font-medium",
                filter === f.key
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-caption text-gray-500">
          {mode === "points"
            ? "Bump 한 번에 10점. 같은 활동에서는 한 사람당 한 번만 점수가 들어가요."
            : "이번 기간에 한 번 이상 Bump 한 부원 비율이에요. 부원 수가 적은 동아리도 1위를 할 수 있어요."}{" "}
          <RulesSheet />
        </p>
      </div>

      {rows.length === 0 ? (
        <p className="px-5 py-10 text-center text-label text-gray-500">
          이 구분에 해당하는 동아리가 없어요.
        </p>
      ) : (
        <>
          <ol
            className="mt-2 grid grid-cols-3 gap-2 bg-white px-5 py-5"
            aria-label="상위 3개 동아리"
          >
            {rows.slice(0, 3).map((r) => {
              const c = clubById(r.clubId);
              return (
                <li key={r.clubId}>
                  <Link
                    href={`/clubs/${c?.slug}`}
                    className="flex flex-col items-center text-center"
                  >
                    <span className="relative">
                      <OrgAvatar
                        name={c?.name ?? ""}
                        tone={c?.category}
                        size="lg"
                        className={cn(
                          "rounded-full",
                          r.rank === 1 &&
                            "size-[72px] ring-2 ring-brand-600 ring-offset-2",
                        )}
                      />
                      <span
                        className={cn(
                          "absolute -bottom-1 left-1/2 flex size-6 -translate-x-1/2 items-center justify-center rounded-full text-caption font-bold ring-2 ring-white",
                          r.rank === 1
                            ? "bg-brand-600 text-white"
                            : "bg-gray-900 text-white",
                        )}
                      >
                        {r.rank}
                      </span>
                    </span>
                    <span className="mt-2.5 w-full truncate text-label font-semibold text-gray-900">
                      {c?.name}
                    </span>
                    <span className="text-label font-bold tabular text-gray-900">
                      {valueOf(r, mode)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <ol className="mt-2 divide-y divide-gray-100 bg-white">
            {rows.map((r) => {
              const c = clubById(r.clubId);
              const isMine = mine.includes(r.clubId);
              const streak = clubStreak(state, r.clubId, new Date(now));
              return (
                <li key={r.clubId}>
                  <Link
                    href={`/clubs/${c?.slug}`}
                    className={cn(
                      "flex items-center gap-3 px-5 py-3",
                      isMine && "bg-brand-50",
                    )}
                    aria-current={isMine ? "true" : undefined}
                  >
                    <span
                      className={cn(
                        "w-5 text-center text-body font-bold tabular",
                        r.rank <= 3 ? "text-gray-900" : "text-gray-500",
                      )}
                    >
                      {r.rank}
                    </span>
                    <Delta row={r} />
                    <OrgAvatar
                      name={c?.name ?? ""}
                      tone={c?.category}
                      size="sm"
                      className="rounded-full"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-label font-semibold text-gray-900">
                          {c?.name}
                        </span>
                        {isMine && (
                          <span className="shrink-0 text-[11px] font-semibold text-brand-700">
                            내 동아리
                          </span>
                        )}
                      </span>
                      <span className="block truncate text-caption text-gray-500">
                        부원 {r.members}명 · 참여 {r.participants}명
                        {streak >= 4 ? ` · ${streak}주 연속` : ""}
                      </span>
                    </span>
                    <span className="text-right">
                      <span className="block text-label font-bold tabular text-gray-900">
                        {valueOf(r, mode)}
                      </span>
                      <span className="block text-[11px] tabular text-gray-400">
                        {mode === "points"
                          ? `Bump ${r.bumps}`
                          : `${r.points.toLocaleString("ko-KR")}점`}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <p className="px-5 py-4 text-caption text-gray-400">
            순위표에는 예시 동아리들의 가상 기록과 이 기기에서 한 Bump가 함께
            반영돼요.
          </p>
        </>
      )}

      {myRow && (
        <div className="fixed inset-x-0 bottom-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom))] z-30 border-t border-gray-150 bg-white/95 px-5 py-3 backdrop-blur-sm lg:bottom-0">
          <div className="mx-auto flex max-w-2xl items-center gap-3">
            <OrgAvatar
              name={clubById(myRow.clubId)?.name ?? ""}
              tone={clubById(myRow.clubId)?.category}
              size="sm"
              className="rounded-full"
            />
            <p className="min-w-0 flex-1 text-label">
              <b className="text-gray-900">
                {clubById(myRow.clubId)?.name} {myRow.rank}위
              </b>
              <span className="block truncate text-caption text-gray-500">
                {myRow.gapToNext == null
                  ? "1위예요. 다음 활동에서도 함께 Bump 하세요"
                  : mode === "points"
                    ? `${myRow.rank - 1}위까지 ${myRow.gapToNext}점 남았어요`
                    : `${myRow.rank - 1}위까지 ${myRow.gapToNext}명이 더 참여하면 돼요`}
              </span>
            </p>
            <Link
              href="/bump"
              className="flex h-10 items-center rounded-md bg-brand-600 px-4 text-label font-semibold text-white hover:bg-brand-700"
            >
              Bump 하기
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: [T, string][];
  label: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="flex rounded-md bg-gray-100 p-0.5"
    >
      {options.map(([v, l]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className={cn(
            "h-8 rounded-[5px] px-3.5 text-label font-semibold",
            value === v ? "bg-white text-gray-900 shadow-sm" : "text-gray-500",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function RulesSheet() {
  const [open, setOpen] = useState(false);
  return (
    <BottomSheet
      open={open}
      onOpenChange={setOpen}
      title="Bump League 점수 규칙"
      trigger={
        <button
          type="button"
          className="font-semibold text-gray-700 underline underline-offset-2"
        >
          점수 규칙
        </button>
      }
    >
      <ul className="flex list-disc flex-col gap-2 px-5 pb-6 pl-9 text-label text-gray-700">
        <li>
          동아리 활동 현장에서 Bump 한 번 = 10점이에요. 위치가 잘 안 잡혀
          운영진이 확인해 준 Bump도 똑같이 들어가요.
        </li>
        <li>
          같은 활동에서는 한 사람당 한 번만 점수가 들어가요. 여러 번 흔들어도
          점수는 그대로예요.
        </li>
        <li>
          공정하게 겨루도록 활동 시간 안에, 활동 장소 근처에서만 Bump 돼요. 위치
          정보는 조작될 수 있어서 완벽한 증명은 아니에요.
        </li>
        <li>
          참여율 순위는 기간 중 한 번 이상 Bump 한 부원 수 ÷ 전체 부원 수예요.
          규모가 큰 동아리만 유리하지 않도록 따로 보여줘요.
        </li>
        <li>주간 리그는 매주 월요일 0시(한국 시간)에 새로 시작해요.</li>
      </ul>
    </BottomSheet>
  );
}
