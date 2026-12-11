"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ClubThumb } from "@/components/shared/club-thumb";
import { FavoriteButton } from "@/components/shared/favorite-button";
import { ClubRow, RowList } from "@/components/shared/list-items";
import { leagueRows } from "@/demo/league";
import { useDemo } from "@/demo/store";
import type { ClubListItem } from "@/server/queries/public";
import { cn } from "@/lib/utils";
import { useNow } from "./use-now";

export type ClubSort = "members" | "bump" | "recent";
export const CLUB_SORTS: [ClubSort, string][] = [
  ["members", "부원 많은 순"],
  ["bump", "이번 주 Bump 순"],
  ["recent", "최근 소식 순"],
];

/** 체험 모드 동아리 탐색 결과: 기기 상태(Bump·게시물·관심)로 정렬하고 하트를 붙인다 */
export function DemoClubResults({
  items,
  sort,
  showTop,
  sortHref,
}: {
  items: ClubListItem[];
  sort: ClubSort;
  showTop: boolean;
  sortHref: Record<ClubSort, string>;
}) {
  const { state } = useDemo();
  const now = useNow(30000);
  const league = useMemo(
    () => (state ? leagueRows(state, new Date(now), "week", "points") : []),
    [state, now],
  );
  const points = new Map(league.map((r) => [r.clubId, r]));
  const lastPost = new Map<string, string>();
  for (const p of state?.posts ?? []) {
    const prev = lastPost.get(p.clubId);
    if (!prev || p.createdAt > prev) lastPost.set(p.clubId, p.createdAt);
  }
  const sorted = [...items].sort((a, b) => {
    if (sort === "bump")
      return (points.get(b.id)?.points ?? 0) - (points.get(a.id)?.points ?? 0);
    if (sort === "recent")
      return (lastPost.get(b.id) ?? "").localeCompare(lastPost.get(a.id) ?? "");
    return b.memberCount - a.memberCount;
  });
  const byId = new Map(items.map((c) => [c.id, c]));
  const top = league.filter((r) => byId.has(r.clubId)).slice(0, 5);

  return (
    <>
      {showTop && top.length > 0 && (
        <section
          aria-labelledby="explore-top"
          className="border-b border-gray-100 pb-4 pt-4"
        >
          <div className="flex items-baseline justify-between px-5">
            <h2 id="explore-top" className="text-label font-bold text-gray-900">
              이번 주 Bump 상위 동아리
            </h2>
            <Link
              href="/bump/league"
              className="text-caption font-semibold text-gray-500"
            >
              리그 전체
            </Link>
          </div>
          <ol className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-5">
            {top.map((r) => {
              const c = byId.get(r.clubId)!;
              return (
                <li key={r.clubId} className="w-[104px] shrink-0">
                  <Link href={`/clubs/${c.slug}`} className="block">
                    <span className="relative block">
                      <ClubThumb
                        slug={c.slug}
                        name={c.name}
                        category={c.category}
                        className="size-[104px] rounded-lg"
                      />
                      <span className="absolute left-1.5 top-1.5 flex size-6 items-center justify-center rounded-full bg-gray-900 text-caption font-bold text-white">
                        {r.rank}
                      </span>
                    </span>
                    <span className="mt-1.5 block truncate text-label font-semibold text-gray-900">
                      {c.name}
                    </span>
                    <span className="block text-caption tabular text-gray-500">
                      {r.points.toLocaleString("ko-KR")}점
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      )}
      <div className="flex items-center justify-between px-5 pb-1 pt-4">
        <p className="text-label text-gray-500">
          <span className="font-semibold tabular text-gray-800">
            {items.length}
          </span>
          개 동아리
        </p>
        <nav aria-label="정렬" className="flex gap-3">
          {CLUB_SORTS.map(([k, l]) => (
            <Link
              key={k}
              href={sortHref[k]}
              replace
              scroll={false}
              aria-current={sort === k ? "true" : undefined}
              className={cn(
                "text-caption",
                sort === k ? "font-bold text-gray-900" : "text-gray-400",
              )}
            >
              {l}
            </Link>
          ))}
        </nav>
      </div>
      <RowList>
        {sorted.map((c) => {
          const r = points.get(c.id);
          return (
            <ClubRow
              key={c.id}
              club={c}
              note={
                sort === "bump" && r
                  ? `이번 주 Bump ${r.points.toLocaleString("ko-KR")}점 · ${r.rank}위`
                  : undefined
              }
              trailing={
                <FavoriteButton
                  kind="clubs"
                  id={c.id}
                  name={c.name}
                  variant="plain"
                />
              }
            />
          );
        })}
      </RowList>
    </>
  );
}
