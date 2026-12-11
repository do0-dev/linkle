import { Search, SearchX, X } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import {
  BusinessRow,
  CampaignRow,
  ClubRow,
  RowList,
} from "@/components/shared/list-items";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { ListSkeleton, Skeleton } from "@/components/ui/skeleton";
import {
  BUSINESS_CATEGORIES,
  BUSINESS_CATEGORY_LABEL,
  CLUB_CATEGORIES,
  CLUB_CATEGORY_LABEL,
  type BusinessCategory,
  type ClubCategory,
  type PartnershipType,
} from "@/lib/domain/labels";
import { cn } from "@/lib/utils";
import {
  listBusinesses,
  listClubs,
  listOpenCampaigns,
} from "@/server/queries/public";
import { DemoCreatedCampaigns } from "@/components/demo/demo-org";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { DemoRoleGate } from "@/components/demo/role-gate";
import {
  DemoClubResults,
  type ClubSort,
} from "@/components/demo/explore-clubs";

export const metadata = { title: "탐색" };

type Tab = "clubs" | "campaigns" | "businesses";
type Params = {
  tab: Tab;
  q?: string;
  category?: string;
  type?: PartnershipType;
  recruiting?: boolean;
  sort: ClubSort;
};

function parse(sp: Record<string, string | string[] | undefined>): Params {
  const one = (k: string) =>
    typeof sp[k] === "string" ? (sp[k] as string) : undefined;
  const tab = one("tab");
  const type = one("type");
  return {
    tab: tab === "campaigns" || tab === "businesses" ? tab : "clubs",
    q: one("q")?.slice(0, 40),
    category: one("category"),
    type:
      type === "product_sponsorship" || type === "venue_partnership"
        ? type
        : undefined,
    recruiting: one("recruiting") === "1",
    sort:
      one("sort") === "bump" || one("sort") === "recent"
        ? (one("sort") as ClubSort)
        : "members",
  };
}

function href(p: Params, patch: Partial<Params>) {
  const next = { ...p, ...patch };
  const s = new URLSearchParams();
  s.set("tab", next.tab);
  if (next.q) s.set("q", next.q);
  if (next.category) s.set("category", next.category);
  if (next.type && next.tab === "campaigns") s.set("type", next.type);
  if (next.recruiting && next.tab === "clubs") s.set("recruiting", "1");
  if (next.sort !== "members" && next.tab === "clubs") s.set("sort", next.sort);
  return `/explore?${s.toString()}`;
}

export default function ExplorePage({ searchParams }: PageProps<"/explore">) {
  return (
    <>
      <AppHeader title="탐색" />
      <Suspense fallback={<ControlsSkeleton />}>
        <Controls searchParams={searchParams} />
      </Suspense>
      <div className="bg-white">
        <Suspense fallback={<ListSkeleton rows={6} />}>
          <Results searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}

const TABS: { key: Tab; label: string }[] = [
  { key: "clubs", label: "동아리" },
  { key: "campaigns", label: "협찬·제휴" },
  { key: "businesses", label: "업체" },
];

async function Controls({
  searchParams,
}: {
  searchParams: PageProps<"/explore">["searchParams"];
}) {
  const p = parse(await searchParams);
  const chips: { key: string | undefined; label: string; href: string }[] =
    p.tab === "businesses"
      ? [
          {
            key: undefined,
            label: "전체",
            href: href(p, { category: undefined }),
          },
          ...BUSINESS_CATEGORIES.map((c) => ({
            key: c,
            label: BUSINESS_CATEGORY_LABEL[c],
            href: href(p, { category: c }),
          })),
        ]
      : [
          {
            key: undefined,
            label: "전체",
            href: href(p, { category: undefined }),
          },
          ...CLUB_CATEGORIES.map((c) => ({
            key: c,
            label: CLUB_CATEGORY_LABEL[c],
            href: href(p, { category: c }),
          })),
        ];

  return (
    <div className="sticky top-[calc(var(--top-bar-height)+env(safe-area-inset-top))] z-20 border-b border-gray-150 bg-white">
      <form action="/explore" className="px-5 pt-3" role="search">
        <input type="hidden" name="tab" value={p.tab} />
        {p.sort !== "members" && (
          <input type="hidden" name="sort" value={p.sort} />
        )}
        <label htmlFor="explore-q" className="sr-only">
          검색어
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-gray-400"
            aria-hidden
          />
          <Input
            id="explore-q"
            name="q"
            type="search"
            enterKeyHint="search"
            defaultValue={p.q}
            placeholder={
              p.tab === "clubs"
                ? "동아리 이름, 학교, 지역, 키워드"
                : p.tab === "campaigns"
                  ? "제품, 업체, 혜택"
                  : "업체 이름"
            }
            className="h-11 border-transparent bg-gray-100 pl-10 pr-10 hover:border-transparent focus:bg-white"
            maxLength={40}
          />
          {p.q && (
            <Link
              href={href(p, { q: undefined })}
              aria-label="검색어 지우기"
              className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600"
            >
              <X className="size-4" aria-hidden />
            </Link>
          )}
        </div>
      </form>
      <nav aria-label="탐색 대상" className="mt-2 flex px-3">
        {TABS.map((t) => {
          const link = (
            <Link
              key={t.key}
              href={href(p, {
                tab: t.key,
                category: undefined,
                type: undefined,
                recruiting: false,
                sort: "members",
              })}
              aria-current={p.tab === t.key ? "page" : undefined}
              className={cn(
                "relative flex h-11 flex-1 items-center justify-center text-body font-semibold transition-colors",
                p.tab === t.key
                  ? "text-gray-900"
                  : "text-gray-400 hover:text-gray-600",
              )}
            >
              {t.label}
              {p.tab === t.key && (
                <span
                  className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-gray-900"
                  aria-hidden
                />
              )}
            </Link>
          );
          // 협찬·제휴 캠페인은 동아리 운영진과 업체를 위한 화면이라 체험 모드의 부원에게는 숨긴다.
          return t.key === "campaigns" && !isSupabaseConfigured() ? (
            <DemoRoleGate key={t.key} roles={["club", "business"]}>
              {link}
            </DemoRoleGate>
          ) : (
            link
          );
        })}
      </nav>
      <div className="scrollbar-none flex gap-1.5 overflow-x-auto border-t border-gray-100 px-5 py-2.5">
        {p.tab === "clubs" && (
          <Chip
            href={href(p, { recruiting: !p.recruiting })}
            active={Boolean(p.recruiting)}
          >
            모집 중
          </Chip>
        )}
        {p.tab === "campaigns" && (
          <>
            <Chip
              href={href(p, {
                type:
                  p.type === "product_sponsorship"
                    ? undefined
                    : "product_sponsorship",
              })}
              active={p.type === "product_sponsorship"}
            >
              물품 협찬
            </Chip>
            <Chip
              href={href(p, {
                type:
                  p.type === "venue_partnership"
                    ? undefined
                    : "venue_partnership",
              })}
              active={p.type === "venue_partnership"}
            >
              시설 제휴
            </Chip>
            <span className="mx-1 w-px shrink-0 bg-gray-200" aria-hidden />
          </>
        )}
        {chips.map((c) => (
          <Chip key={c.label} href={c.href} active={p.category === c.key}>
            {c.label}
          </Chip>
        ))}
      </div>
    </div>
  );
}

function Chip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-pressed={active}
      className={cn(
        "flex h-8 shrink-0 items-center rounded-full border px-3 text-label font-medium transition-colors",
        active
          ? "border-gray-900 bg-gray-900 text-white"
          : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50",
      )}
    >
      {children}
    </Link>
  );
}

function ControlsSkeleton() {
  return (
    <div className="border-b border-gray-150 bg-white px-5 py-3">
      <Skeleton className="h-11 w-full" />
      <Skeleton className="mt-3 h-8 w-full" />
    </div>
  );
}

async function Results({
  searchParams,
}: {
  searchParams: PageProps<"/explore">["searchParams"];
}) {
  const p = parse(await searchParams);
  const suggestions =
    p.tab === "businesses"
      ? ["카페", "대관", "인쇄", "클라이밍"]
      : p.tab === "campaigns"
        ? ["대관", "음료", "간식", "장비"]
        : ["테니스", "댄스", "창업", "독서", "고려대학교", "연합"];
  const empty = (
    <div className="pb-8">
      <EmptyState
        icon={SearchX}
        title="조건에 맞는 결과가 없어요"
        description={
          p.q
            ? `'${p.q}' 검색 결과가 없어요. 다른 키워드로 찾아보세요.`
            : "필터를 바꿔 다시 찾아보세요."
        }
      />
      <div className="flex flex-wrap justify-center gap-1.5 px-5">
        {suggestions.map((k) => (
          <Link
            key={k}
            href={href(p, { q: k, category: undefined, recruiting: false })}
            className="flex h-8 items-center rounded-full border border-gray-200 bg-white px-3 text-label text-gray-700 hover:bg-gray-50"
          >
            {k}
          </Link>
        ))}
      </div>
    </div>
  );

  if (p.tab === "campaigns") {
    const items = await listOpenCampaigns({
      q: p.q,
      type: p.type,
      category: CLUB_CATEGORIES.includes(p.category as ClubCategory)
        ? (p.category as ClubCategory)
        : undefined,
    });
    if (items.length === 0) return empty;
    const now = new Date();
    const list = (
      <>
        {!isSupabaseConfigured() && <DemoCreatedCampaigns />}
        <ResultCount n={items.length} unit="개 캠페인" />
        <RowList>
          {items.map((c) => (
            <CampaignRow key={c.id} campaign={c} now={now} />
          ))}
        </RowList>
      </>
    );
    if (isSupabaseConfigured()) return list;
    return (
      <DemoRoleGate
        roles={["club", "business"]}
        fallback={
          <EmptyState
            icon={SearchX}
            title="협찬·제휴는 운영진 화면이에요"
            description="부원은 동아리가 받은 협찬 혜택을 제휴 탭에서 볼 수 있어요. 위의 역할 버튼으로 운영진이 되어 둘러보세요."
          />
        }
      >
        {list}
      </DemoRoleGate>
    );
  }
  if (p.tab === "businesses") {
    const items = await listBusinesses({
      q: p.q,
      category: BUSINESS_CATEGORIES.includes(p.category as BusinessCategory)
        ? (p.category as BusinessCategory)
        : undefined,
    });
    if (items.length === 0) return empty;
    return (
      <>
        <ResultCount n={items.length} unit="개 업체" />
        <RowList>
          {items.map((b) => (
            <BusinessRow key={b.id} business={b} />
          ))}
        </RowList>
      </>
    );
  }
  const items = await listClubs({
    q: p.q,
    recruiting: p.recruiting,
    category: CLUB_CATEGORIES.includes(p.category as ClubCategory)
      ? (p.category as ClubCategory)
      : undefined,
  });
  if (items.length === 0) return empty;
  if (!isSupabaseConfigured()) {
    return (
      <DemoClubResults
        items={items}
        sort={p.sort}
        showTop={!p.q && !p.category && !p.recruiting}
        sortHref={{
          members: href(p, { sort: "members" }),
          bump: href(p, { sort: "bump" }),
          recent: href(p, { sort: "recent" }),
        }}
      />
    );
  }
  return (
    <>
      <ResultCount n={items.length} unit="개 동아리" />
      <RowList>
        {items.map((c) => (
          <ClubRow key={c.id} club={c} />
        ))}
      </RowList>
    </>
  );
}

function ResultCount({ n, unit }: { n: number; unit: string }) {
  return (
    <p className="px-5 pb-1 pt-4 text-label text-gray-500">
      <span className="font-semibold text-gray-800 tabular">{n}</span>
      {unit}
    </p>
  );
}
