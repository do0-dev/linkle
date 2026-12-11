import "server-only";
import { connection } from "next/server";
import { demoTable, type Row } from "@/lib/demo/fixtures";
import { isRelative, resolveRelative } from "@/lib/demo/relative-time";
import type {
  BusinessCategory,
  ClubCategory,
  PartnershipType,
} from "@/lib/domain/labels";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// 공개 탐색용 조회. Supabase 가 연결되지 않은 미리보기 모드에서는 같은 구조의 데모 데이터를 반환한다.
// 모든 조회는 요청 시점에 실행된다(connection) — 마감일·D-day 계산이 현재 시각에 의존하기 때문.

export type ClubListItem = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  category: ClubCategory;
  region: string;
  schoolName: string | null;
  isIntercollegiate: boolean;
  isRecruiting: boolean;
  openToPartnerships: boolean;
  memberCount: number;
  verified: boolean;
  isDemo: boolean;
  tags: string[];
};

export type ClubDetail = ClubListItem & {
  description: string | null;
  foundedYear: number | null;
  instagramUrl: string | null;
};

export type ActivityStats = {
  sessions90d: number;
  checkins90d: number;
  avgParticipants: number | null;
  lastActivityAt: string | null;
};

export type CampaignListItem = {
  id: string;
  title: string;
  type: PartnershipType;
  summary: string;
  offerItems: string;
  offerValueKrw: number | null;
  applyDeadline: string | null;
  status: "open" | "closed" | "draft" | "archived";
  slots: number | null;
  targetCategories: ClubCategory[];
  targetRegions: string[];
  business: { id: string; slug: string; name: string };
  isDemo: boolean;
};

export type CampaignDetail = CampaignListItem & {
  description: string | null;
  quantity: number | null;
  minMembers: number | null;
  targetParticipants: number | null;
  snsPostsRequired: number;
  productPhotosRequired: number;
  activityStart: string | null;
  activityEnd: string | null;
  business: {
    id: string;
    slug: string;
    name: string;
    category: BusinessCategory;
    region: string;
    verified: boolean;
  };
};

export type BusinessListItem = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  category: BusinessCategory;
  region: string;
  verified: boolean;
  openToPartnerships: boolean;
  isDemo: boolean;
};

export type BusinessDetail = BusinessListItem & {
  description: string | null;
  address: string | null;
  websiteUrl: string | null;
  instagramUrl: string | null;
};

export type PublicPost = {
  id: string;
  body: string;
  createdAt: string;
  clubName: string;
  clubSlug: string;
  clubCategory: ClubCategory;
  isDemo: boolean;
  /** 체험 모드에서 사용자가 올린 사진(data URL) */
  image?: string | null;
};

export type ClubFilters = {
  q?: string;
  category?: ClubCategory;
  region?: string;
  recruiting?: boolean;
};
export type CampaignFilters = {
  q?: string;
  type?: PartnershipType;
  category?: ClubCategory;
};

// -----------------------------------------------------------------------------
// 유틸
// -----------------------------------------------------------------------------
/** PostgREST 필터 문법에 쓰이는 문자를 제거한 검색어 */
export function sanitizeSearch(q: string | undefined): string | null {
  const cleaned = (q ?? "")
    .replace(/[%,()*\\:."'`]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40);
  return cleaned.length > 0 ? cleaned : null;
}

function fx(table: string): Row[] {
  return demoTable(table).map((r) =>
    Object.fromEntries(
      Object.entries(r).map(([k, v]) => [
        k,
        isRelative(v) ? resolveRelative(v) : v,
      ]),
    ),
  );
}

const str = (v: unknown) => (v == null ? null : String(v));
const today = () => resolveRelative({ __rel: true, days: 0 });

function fixtureClubs(): ClubListItem[] {
  const schools = fx("schools");
  const memberships = fx("club_memberships");
  return fx("clubs").map((c) => ({
    id: String(c.id),
    slug: String(c.slug),
    name: String(c.name),
    shortDescription: String(c.short_description),
    category: c.category as ClubCategory,
    region: String(c.region),
    schoolName: (() => {
      const s = schools.find((x) => x.id === c.school_id);
      return s ? `${s.name}${s.campus ? ` ${s.campus}` : ""}` : null;
    })(),
    isIntercollegiate: Boolean(c.is_intercollegiate),
    isRecruiting: Boolean(c.is_recruiting),
    openToPartnerships: Boolean(c.open_to_partnerships),
    memberCount: new Set(
      memberships
        .filter((m) => m.club_id === c.id && m.status === "approved")
        .map((m) => m.user_id),
    ).size,
    verified: c.verification_status === "verified",
    isDemo: true,
    tags: (c.tags as string[]) ?? [],
  }));
}

function fixtureBusinesses(): BusinessDetail[] {
  return fx("businesses").map((b) => ({
    id: String(b.id),
    slug: String(b.slug),
    name: String(b.name),
    shortDescription: String(b.short_description),
    category: b.category as BusinessCategory,
    region: String(b.region),
    verified: b.verification_status === "verified",
    openToPartnerships: Boolean(b.open_to_partnerships),
    isDemo: true,
    description: str(b.description),
    address: str(b.address),
    websiteUrl: str(b.website_url),
    instagramUrl: str(b.instagram_url),
  }));
}

function fixtureCampaigns(): CampaignDetail[] {
  const businesses = fixtureBusinesses();
  return fx("campaigns").map((c) => {
    const b = businesses.find((x) => x.id === c.business_id)!;
    return {
      id: String(c.id),
      title: String(c.title),
      type: c.type as PartnershipType,
      summary: String(c.summary),
      offerItems: String(c.offer_items),
      offerValueKrw: (c.offer_value_krw as number | null) ?? null,
      applyDeadline: str(c.apply_deadline),
      status: c.status as CampaignListItem["status"],
      slots: (c.slots as number | null) ?? null,
      targetCategories: (c.target_categories as ClubCategory[]) ?? [],
      targetRegions: (c.target_regions as string[]) ?? [],
      isDemo: true,
      description: str(c.description),
      quantity: (c.quantity as number | null) ?? null,
      minMembers: (c.min_members as number | null) ?? null,
      targetParticipants: (c.target_participants as number | null) ?? null,
      snsPostsRequired: Number(c.sns_posts_required ?? 0),
      productPhotosRequired: Number(c.product_photos_required ?? 0),
      activityStart: str(c.activity_start),
      activityEnd: str(c.activity_end),
      business: {
        id: b.id,
        slug: b.slug,
        name: b.name,
        category: b.category,
        region: b.region,
        verified: b.verified,
      },
    };
  });
}

function matches(text: string[], q: string | null) {
  if (!q) return true;
  const needle = q.toLowerCase();
  return text.some((t) => t.toLowerCase().includes(needle));
}

// -----------------------------------------------------------------------------
// 동아리
// -----------------------------------------------------------------------------
const CLUB_LIST_SELECT =
  "id, slug, name, short_description, category, region, is_intercollegiate, is_recruiting, open_to_partnerships, member_count, verification_status, is_demo, tags, schools(name, campus)";

type ClubRow = {
  id: string;
  slug: string;
  name: string;
  short_description: string;
  category: ClubCategory;
  region: string;
  is_intercollegiate: boolean;
  is_recruiting: boolean;
  open_to_partnerships: boolean;
  member_count: number;
  verification_status: string;
  is_demo: boolean;
  tags: string[];
  schools: { name: string; campus: string | null } | null;
};

function mapClub(r: ClubRow): ClubListItem {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    shortDescription: r.short_description,
    category: r.category,
    region: r.region,
    schoolName: r.schools
      ? `${r.schools.name}${r.schools.campus ? ` ${r.schools.campus}` : ""}`
      : null,
    isIntercollegiate: r.is_intercollegiate,
    isRecruiting: r.is_recruiting,
    openToPartnerships: r.open_to_partnerships,
    memberCount: r.member_count,
    verified: r.verification_status === "verified",
    isDemo: r.is_demo,
    tags: r.tags ?? [],
  };
}

export async function listClubs(
  filters: ClubFilters = {},
  limit = 50,
): Promise<ClubListItem[]> {
  await connection();
  const q = sanitizeSearch(filters.q);
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return fixtureClubs()
      .filter(
        (c) =>
          (!filters.category || c.category === filters.category) &&
          (!filters.region || c.region === filters.region),
      )
      .filter((c) => (filters.recruiting ? c.isRecruiting : true))
      .filter((c) =>
        matches(
          [c.name, c.shortDescription, c.region, c.schoolName ?? "", ...c.tags],
          q,
        ),
      )
      .sort((a, b) => b.memberCount - a.memberCount)
      .slice(0, limit);
  }
  let query = supabase
    .from("clubs")
    .select(CLUB_LIST_SELECT)
    .eq("visibility", "public");
  if (filters.category) query = query.eq("category", filters.category);
  if (filters.region) query = query.eq("region", filters.region);
  if (filters.recruiting) query = query.eq("is_recruiting", true);
  if (q) query = query.or(`name.ilike.%${q}%,short_description.ilike.%${q}%`);
  const { data, error } = await query
    .order("member_count", { ascending: false })
    .limit(limit);
  if (error) throw new Error(`clubs: ${error.message}`);
  return (data as unknown as ClubRow[]).map(mapClub);
}

export async function getClubBySlug(slug: string): Promise<ClubDetail | null> {
  await connection();
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    const base = fixtureClubs().find((c) => c.slug === slug);
    if (!base) return null;
    const raw = fx("clubs").find((c) => c.slug === slug)!;
    return {
      ...base,
      description: str(raw.description),
      foundedYear: (raw.founded_year as number) ?? null,
      instagramUrl: str(raw.instagram_url),
    };
  }
  const { data, error } = await supabase
    .from("clubs")
    .select(`${CLUB_LIST_SELECT}, description, founded_year, instagram_url`)
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(`club: ${error.message}`);
  if (!data) return null;
  const r = data as unknown as ClubRow & {
    description: string | null;
    founded_year: number | null;
    instagram_url: string | null;
  };
  return {
    ...mapClub(r),
    description: r.description,
    foundedYear: r.founded_year,
    instagramUrl: r.instagram_url,
  };
}

export async function getClubActivityStats(
  clubId: string,
): Promise<ActivityStats> {
  await connection();
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    const now = Date.now();
    const sessions = fx("bump_sessions").filter(
      (s) =>
        s.club_id === clubId &&
        s.status === "ended" &&
        now - new Date(String(s.opens_at)).getTime() < 90 * 86400000,
    );
    const checkins = fx("bump_checkins").filter((c) =>
      sessions.some((s) => s.id === c.session_id),
    );
    return {
      sessions90d: sessions.length,
      checkins90d: checkins.length,
      avgParticipants: sessions.length
        ? Math.round((checkins.length / sessions.length) * 10) / 10
        : null,
      lastActivityAt:
        sessions
          .map((s) => String(s.opens_at))
          .sort()
          .at(-1) ?? null,
    };
  }
  const { data, error } = await supabase.rpc("club_activity_stats", {
    p_club_id: clubId,
  });
  if (error) throw new Error(`club_activity_stats: ${error.message}`);
  const r = data?.[0];
  return {
    sessions90d: r?.sessions_90d ?? 0,
    checkins90d: r?.checkins_90d ?? 0,
    avgParticipants:
      r?.avg_participants == null ? null : Number(r.avg_participants),
    lastActivityAt: r?.last_activity_at ?? null,
  };
}

export async function listClubPosts(
  clubId: string,
  limit = 5,
): Promise<PublicPost[]> {
  return listPosts({ clubId, limit });
}

/** 홈 피드: 공개 게시물 최신순 */
export async function listFeedPosts(limit = 8): Promise<PublicPost[]> {
  return listPosts({ limit });
}

async function listPosts({
  clubId,
  limit,
}: {
  clubId?: string;
  limit: number;
}): Promise<PublicPost[]> {
  await connection();
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    const clubs = fx("clubs");
    return fx("posts")
      .filter(
        (p) => p.visibility === "public" && (!clubId || p.club_id === clubId),
      )
      .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
      .slice(0, limit)
      .map((p) => {
        const club = clubs.find((c) => c.id === p.club_id);
        return {
          id: String(p.id),
          body: String(p.body),
          createdAt: String(p.created_at),
          clubName: String(club?.name),
          clubSlug: String(club?.slug),
          clubCategory: club?.category as ClubCategory,
          isDemo: Boolean(p.is_demo),
        };
      });
  }
  let query = supabase
    .from("posts")
    .select("id, body, created_at, is_demo, clubs!inner(name, slug, category)")
    .eq("visibility", "public")
    .is("deleted_at", null)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (clubId) query = query.eq("club_id", clubId);
  const { data, error } = await query;
  if (error) throw new Error(`posts: ${error.message}`);
  return (data ?? []).map((p) => ({
    id: p.id,
    body: p.body,
    createdAt: p.created_at,
    clubName: p.clubs.name,
    clubSlug: p.clubs.slug,
    clubCategory: p.clubs.category,
    isDemo: p.is_demo,
  }));
}

// -----------------------------------------------------------------------------
// 캠페인
// -----------------------------------------------------------------------------
const CAMPAIGN_SELECT =
  "id, title, type, summary, offer_items, offer_value_krw, apply_deadline, status, slots, target_categories, target_regions, is_demo, description, quantity, min_members, target_participants, sns_posts_required, product_photos_required, activity_start, activity_end, businesses!inner(id, slug, name, category, region, verification_status)";

type CampaignRow = {
  id: string;
  title: string;
  type: PartnershipType;
  summary: string;
  offer_items: string;
  offer_value_krw: number | null;
  apply_deadline: string | null;
  status: CampaignListItem["status"];
  slots: number | null;
  target_categories: ClubCategory[];
  target_regions: string[];
  is_demo: boolean;
  description: string | null;
  quantity: number | null;
  min_members: number | null;
  target_participants: number | null;
  sns_posts_required: number;
  product_photos_required: number;
  activity_start: string | null;
  activity_end: string | null;
  businesses: {
    id: string;
    slug: string;
    name: string;
    category: BusinessCategory;
    region: string;
    verification_status: string;
  };
};

function mapCampaign(r: CampaignRow): CampaignDetail {
  return {
    id: r.id,
    title: r.title,
    type: r.type,
    summary: r.summary,
    offerItems: r.offer_items,
    offerValueKrw: r.offer_value_krw,
    applyDeadline: r.apply_deadline,
    status: r.status,
    slots: r.slots,
    targetCategories: r.target_categories ?? [],
    targetRegions: r.target_regions ?? [],
    isDemo: r.is_demo,
    description: r.description,
    quantity: r.quantity,
    minMembers: r.min_members,
    targetParticipants: r.target_participants,
    snsPostsRequired: r.sns_posts_required,
    productPhotosRequired: r.product_photos_required,
    activityStart: r.activity_start,
    activityEnd: r.activity_end,
    business: {
      id: r.businesses.id,
      slug: r.businesses.slug,
      name: r.businesses.name,
      category: r.businesses.category,
      region: r.businesses.region,
      verified: r.businesses.verification_status === "verified",
    },
  };
}

/** 모집 중(open)이고 마감 전인 캠페인, 마감 임박 순 */
export async function listOpenCampaigns(
  filters: CampaignFilters = {},
  limit = 50,
): Promise<CampaignDetail[]> {
  await connection();
  const q = sanitizeSearch(filters.q);
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    const t = today();
    return fixtureCampaigns()
      .filter(
        (c) =>
          c.status === "open" && (!c.applyDeadline || c.applyDeadline >= t),
      )
      .filter(
        (c) =>
          (!filters.type || c.type === filters.type) &&
          (!filters.category || c.targetCategories.includes(filters.category)),
      )
      .filter((c) =>
        matches([c.title, c.summary, c.offerItems, c.business.name], q),
      )
      .sort((a, b) =>
        (a.applyDeadline ?? "9999").localeCompare(b.applyDeadline ?? "9999"),
      )
      .slice(0, limit);
  }
  let query = supabase
    .from("campaigns")
    .select(CAMPAIGN_SELECT)
    .eq("status", "open");
  if (filters.type) query = query.eq("type", filters.type);
  if (filters.category)
    query = query.contains("target_categories", [filters.category]);
  if (q)
    query = query.or(
      `title.ilike.%${q}%,summary.ilike.%${q}%,offer_items.ilike.%${q}%`,
    );
  const { data, error } = await query
    .order("apply_deadline", { ascending: true, nullsFirst: false })
    .limit(200);
  if (error) throw new Error(`campaigns: ${error.message}`);
  // 마감일 필터는 서버 시각(KST) 기준으로 여기서 적용한다 (PostgREST or 조건 중복 회피)
  const t = today();
  return (data as unknown as CampaignRow[])
    .filter((c) => !c.apply_deadline || c.apply_deadline >= t)
    .slice(0, limit)
    .map(mapCampaign);
}

export async function getCampaign(id: string): Promise<CampaignDetail | null> {
  await connection();
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const supabase = await createSupabaseServerClient();
  if (!supabase) return fixtureCampaigns().find((c) => c.id === id) ?? null;
  const { data, error } = await supabase
    .from("campaigns")
    .select(CAMPAIGN_SELECT)
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`campaign: ${error.message}`);
  return data ? mapCampaign(data as unknown as CampaignRow) : null;
}

export async function listBusinessCampaigns(
  businessId: string,
): Promise<CampaignDetail[]> {
  await connection();
  const supabase = await createSupabaseServerClient();
  if (!supabase)
    return fixtureCampaigns().filter(
      (c) => c.business.id === businessId && c.status !== "draft",
    );
  const { data, error } = await supabase
    .from("campaigns")
    .select(CAMPAIGN_SELECT)
    .eq("business_id", businessId)
    .in("status", ["open", "closed"])
    .order("created_at", { ascending: false });
  if (error) throw new Error(`business campaigns: ${error.message}`);
  return (data as unknown as CampaignRow[]).map(mapCampaign);
}

// -----------------------------------------------------------------------------
// 업체
// -----------------------------------------------------------------------------
const BUSINESS_SELECT =
  "id, slug, name, short_description, category, region, verification_status, open_to_partnerships, is_demo, description, address, website_url, instagram_url";

type BusinessRow = {
  id: string;
  slug: string;
  name: string;
  short_description: string;
  category: BusinessCategory;
  region: string;
  verification_status: string;
  open_to_partnerships: boolean;
  is_demo: boolean;
  description: string | null;
  address: string | null;
  website_url: string | null;
  instagram_url: string | null;
};

function mapBusiness(r: BusinessRow): BusinessDetail {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    shortDescription: r.short_description,
    category: r.category,
    region: r.region,
    verified: r.verification_status === "verified",
    openToPartnerships: r.open_to_partnerships,
    isDemo: r.is_demo,
    description: r.description,
    address: r.address,
    websiteUrl: r.website_url,
    instagramUrl: r.instagram_url,
  };
}

export async function listBusinesses(
  filters: { q?: string; category?: BusinessCategory } = {},
  limit = 50,
): Promise<BusinessListItem[]> {
  await connection();
  const q = sanitizeSearch(filters.q);
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return fixtureBusinesses()
      .filter((b) => !filters.category || b.category === filters.category)
      .filter((b) => matches([b.name, b.shortDescription], q))
      .slice(0, limit);
  }
  let query = supabase.from("businesses").select(BUSINESS_SELECT);
  if (filters.category) query = query.eq("category", filters.category);
  if (q) query = query.or(`name.ilike.%${q}%,short_description.ilike.%${q}%`);
  const { data, error } = await query
    .order("open_to_partnerships", { ascending: false })
    .order("created_at")
    .limit(limit);
  if (error) throw new Error(`businesses: ${error.message}`);
  return (data as unknown as BusinessRow[]).map(mapBusiness);
}

export async function getBusinessBySlug(
  slug: string,
): Promise<BusinessDetail | null> {
  await connection();
  const supabase = await createSupabaseServerClient();
  if (!supabase)
    return fixtureBusinesses().find((b) => b.slug === slug) ?? null;
  const { data, error } = await supabase
    .from("businesses")
    .select(BUSINESS_SELECT)
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(`business: ${error.message}`);
  return data ? mapBusiness(data as unknown as BusinessRow) : null;
}

// -----------------------------------------------------------------------------
// 학교
// -----------------------------------------------------------------------------
export async function listSchools(): Promise<{ id: string; label: string }[]> {
  await connection();
  const supabase = await createSupabaseServerClient();
  const rows = supabase
    ? ((await supabase.from("schools").select("id, name, campus").order("name"))
        .data ?? [])
    : fx("schools").map((s) => ({
        id: String(s.id),
        name: String(s.name),
        campus: str(s.campus),
      }));
  return rows.map((s) => ({
    id: s.id,
    label: `${s.name}${s.campus ? ` ${s.campus}` : ""}`,
  }));
}
