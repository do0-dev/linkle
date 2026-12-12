// 변하지 않는 참조 데이터(동아리·업체·캠페인·사람 이름). fixtures.ts 에서 읽는다.
import {
  DEMO_ACCOUNTS,
  demoTable,
  demoUsers,
  type Row,
} from "@/lib/demo/fixtures";
import { isRelative, resolveRelative } from "@/lib/demo/relative-time";
import type {
  BusinessCategory,
  ClubCategory,
  PartnershipType,
} from "@/lib/domain/labels";
import type { DCampaign } from "./types";

function resolved(table: string, now: Date): Row[] {
  return demoTable(table).map((r) =>
    Object.fromEntries(
      Object.entries(r).map(([k, v]) => [
        k,
        isRelative(v) ? resolveRelative(v, now) : v,
      ]),
    ),
  );
}

export type DClub = {
  id: string;
  slug: string;
  name: string;
  category: ClubCategory;
  region: string;
  ownerId: string;
  schoolName: string | null;
};
export type DBusiness = {
  id: string;
  slug: string;
  name: string;
  category: BusinessCategory;
  region: string;
  ownerId: string;
};

const schools = demoTable("schools");

export const CLUBS: DClub[] = demoTable("clubs").map((c) => ({
  id: String(c.id),
  slug: String(c.slug),
  name: String(c.name),
  category: c.category as ClubCategory,
  region: String(c.region),
  ownerId: String(c.created_by),
  schoolName:
    (schools.find((s) => s.id === c.school_id)?.name as string | undefined) ??
    null,
}));

export const BUSINESSES: DBusiness[] = demoTable("businesses").map((b) => ({
  id: String(b.id),
  slug: String(b.slug),
  name: String(b.name),
  category: b.category as BusinessCategory,
  region: String(b.region),
  ownerId: String(b.created_by),
}));

export function fixtureCampaigns(now: Date): DCampaign[] {
  return resolved("campaigns", now).map((c) => ({
    id: String(c.id),
    businessId: String(c.business_id),
    title: String(c.title),
    type: c.type as PartnershipType,
    summary: String(c.summary),
    description: (c.description as string | null) ?? null,
    offerItems: String(c.offer_items),
    offerValueKrw: (c.offer_value_krw as number | null) ?? null,
    quantity: (c.quantity as number | null) ?? null,
    targetCategories: (c.target_categories as ClubCategory[]) ?? [],
    targetRegions: (c.target_regions as string[]) ?? [],
    minMembers: (c.min_members as number | null) ?? null,
    targetParticipants: (c.target_participants as number | null) ?? null,
    snsPostsRequired: Number(c.sns_posts_required ?? 0),
    productPhotosRequired: Number(c.product_photos_required ?? 0),
    slots: (c.slots as number | null) ?? null,
    applyDeadline: (c.apply_deadline as string | null) ?? null,
    activityStart: (c.activity_start as string | null) ?? null,
    activityEnd: (c.activity_end as string | null) ?? null,
    status: c.status === "open" ? "open" : "closed",
    createdAt: resolveRelative({ __rel: true, days: -30, time: "10:00" }, now),
  }));
}

export { resolved as resolvedFixture };

const NAMES = new Map(demoUsers.map((u) => [u.id, u.display_name]));
export const MEMBER_ID = DEMO_ACCOUNTS.member.id;
export const MEMBER_NAME = DEMO_ACCOUNTS.member.name;

export function personName(id: string | null | undefined): string {
  return (id && NAMES.get(id)) || "알 수 없음";
}

export const clubById = (id: string) => CLUBS.find((c) => c.id === id);
export const businessById = (id: string) => BUSINESSES.find((b) => b.id === id);

let cache: { day: string; list: DCampaign[] } | null = null;
/** 데모 캠페인 전체 = 기본 캠페인 + 이 기기에서 만든 캠페인 */
export function allCampaigns(
  created: DCampaign[],
  now: Date = new Date(),
): DCampaign[] {
  const day = now.toISOString().slice(0, 10);
  if (!cache || cache.day !== day) cache = { day, list: fixtureCampaigns(now) };
  return [...created, ...cache.list];
}
