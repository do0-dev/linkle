"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useNow } from "@/components/demo/use-now";
import { OrgAvatar } from "@/components/shared/org-avatar";
import { FillPhoto } from "@/components/shared/photo";
import { allCampaigns, businessById, clubById } from "@/demo/directory";
import type { DCampaign, DemoState } from "@/demo/types";
import { businessPhoto } from "@/lib/demo/media";
import { cn } from "@/lib/utils";

// 운영진이 고르는 기준은 '어떤 혜택을 받나'라서 혜택 유형으로 묶는다.
export const MARKET_TAGS = [
  "시설·공간",
  "식음료",
  "단체 할인",
  "스포츠용품",
  "활동 지원",
  "제품 협찬",
  "문화·교육",
] as const;
type MarketTag = (typeof MARKET_TAGS)[number];

export function marketTags(c: DCampaign): MarketTag[] {
  const b = businessById(c.businessId);
  const tags = new Set<MarketTag>();
  if (c.type === "venue_partnership") tags.add("시설·공간");
  else tags.add("제품 협찬");
  if (b?.category === "food_beverage") tags.add("식음료");
  if (b?.category === "sports_leisure" || b?.category === "health_fitness")
    tags.add("스포츠용품");
  if (b?.category === "education_books") tags.add("문화·교육");
  if (/할인|%/.test(`${c.offerItems} ${c.summary}`)) tags.add("단체 할인");
  if (/지원|무료/.test(`${c.title} ${c.offerItems}`)) tags.add("활동 지원");
  return [...tags];
}

const dDay = (deadline: string | null, now: number) => {
  if (!deadline) return null;
  const d = Math.ceil((new Date(deadline).getTime() - now) / 86400_000);
  return d < 0 ? "마감" : d === 0 ? "오늘 마감" : `D-${d}`;
};

const conditions = (c: DCampaign) =>
  [
    c.minMembers ? `최소 ${c.minMembers}명` : null,
    c.snsPostsRequired ? `SNS 게시 ${c.snsPostsRequired}건` : null,
    c.slots ? `${c.slots}곳 모집` : null,
  ]
    .filter(Boolean)
    .join(" · ");

/** 협찬 마켓플레이스 (동아리 운영진) */
export function Marketplace({
  state,
  clubId,
}: {
  state: DemoState;
  clubId: string;
}) {
  const now = useNow(60000);
  const [tag, setTag] = useState<MarketTag | "전체">("전체");
  const club = clubById(clubId);
  const list = useMemo(
    () =>
      allCampaigns(state.campaigns, new Date(now)).filter(
        (c) =>
          c.status === "open" &&
          (!c.applyDeadline || new Date(c.applyDeadline).getTime() > now),
      ),
    [state.campaigns, now],
  );
  const applied = new Set(
    state.partnerships
      .filter((p) => p.clubId === clubId)
      .map((p) => p.campaignId),
  );
  const forUs = list.filter(
    (c) =>
      club &&
      (c.targetCategories.length === 0 ||
        c.targetCategories.includes(club.category)),
  );
  const filtered =
    tag === "전체" ? list : list.filter((c) => marketTags(c).includes(tag));

  return (
    <div className="flex flex-col gap-2">
      {forUs.length > 0 && (
        <section className="bg-white py-5">
          <h2 className="px-5 text-title font-bold text-gray-900">
            {club?.name}에 맞는 협찬
          </h2>
          <p className="mt-0.5 px-5 text-label text-gray-500">
            활동 분야와 지역이 맞는 캠페인이에요
          </p>
          <ul className="no-scrollbar mt-3 flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5 pb-1">
            {forUs.map((c) => {
              const b = businessById(c.businessId);
              const photo = businessPhoto(b?.slug);
              return (
                <li
                  key={c.id}
                  className="w-[72%] max-w-[280px] shrink-0 snap-start"
                >
                  <Link href={`/campaigns/${c.id}`} className="block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
                      {photo && <FillPhoto photo={photo} sizes="280px" />}
                      <span className="absolute left-2.5 top-2.5 rounded-sm bg-white px-1.5 py-0.5 text-[11px] font-bold text-gray-900">
                        {dDay(c.applyDeadline, now) ?? "상시"}
                      </span>
                      {applied.has(c.id) && (
                        <span className="absolute right-2.5 top-2.5 rounded-sm bg-gray-900/80 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                          신청함
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 text-caption font-semibold text-gray-500">
                      {b?.name}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-body font-bold text-gray-900">
                      {c.title}
                    </p>
                    <p className="mt-1 line-clamp-1 text-label text-brand-700">
                      {c.offerItems}
                    </p>
                    <p className="mt-0.5 text-caption text-gray-500">
                      {conditions(c)}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="bg-white pb-2 pt-5">
        <div className="flex items-baseline justify-between px-5">
          <h2 className="text-title font-bold text-gray-900">모집 중인 협찬</h2>
          <span className="text-label text-gray-500">{filtered.length}개</span>
        </div>
        <div
          className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto px-5"
          role="group"
          aria-label="혜택 유형"
        >
          {(["전체", ...MARKET_TAGS] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(t)}
              className={cn(
                "h-8 shrink-0 rounded-md border px-3 text-label font-medium",
                tag === t
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        {filtered.length === 0 ? (
          <p className="px-5 py-10 text-center text-label text-gray-500">
            이 유형의 캠페인이 지금은 없어요.
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-gray-100">
            {filtered.map((c) => {
              const b = businessById(c.businessId);
              const photo = businessPhoto(b?.slug);
              const dd = dDay(c.applyDeadline, now);
              return (
                <li key={c.id}>
                  <Link
                    href={`/campaigns/${c.id}`}
                    className="flex gap-3.5 px-5 py-4 hover:bg-gray-50"
                  >
                    <div className="relative size-[84px] shrink-0 overflow-hidden rounded-md bg-gray-100">
                      {photo ? (
                        <FillPhoto photo={photo} sizes="84px" />
                      ) : (
                        <OrgAvatar
                          name={b?.name ?? ""}
                          tone="business"
                          size="lg"
                          className="size-full rounded-none"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1.5 text-caption text-gray-500">
                        <span className="truncate font-semibold">
                          {b?.name}
                        </span>
                        {dd && (
                          <span
                            className={cn(
                              "shrink-0 font-bold",
                              dd.startsWith("D-") && Number(dd.slice(2)) <= 7
                                ? "text-[#e5484d]"
                                : "text-gray-700",
                            )}
                          >
                            {dd}
                          </span>
                        )}
                        {applied.has(c.id) && (
                          <span className="shrink-0 font-semibold text-gray-700">
                            · 신청함
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-body font-bold text-gray-900">
                        {c.title}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-label text-brand-700">
                        {c.offerItems}
                      </p>
                      <p className="mt-0.5 truncate text-caption text-gray-500">
                        {conditions(c)}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
        <p className="px-5 pb-3 pt-1 text-caption text-gray-400">
          혜택과 조건은 업체가 등록한 내용이에요. 신청하면 조건을 함께 조정할 수
          있어요.
        </p>
      </section>
    </div>
  );
}
