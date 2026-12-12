import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import {
  CONTEXT_COOKIE,
  parseContext,
  resolveContext,
  type ActiveContext,
} from "@/lib/domain/context";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Data Access Layer: 현재 사용자와 권한(조직별 역할)을 한 번에 읽어 요청 단위로 캐시한다.
// 클라이언트로 넘기는 값은 화면에 필요한 최소 정보로 제한한다(토큰·이메일 외 개인정보 제외).

export type ViewerClub = {
  clubId: string;
  slug: string;
  name: string;
  category: string;
  role: "owner" | "manager" | "member";
  status: "pending" | "approved";
};

export type ViewerBusiness = {
  businessId: string;
  slug: string;
  name: string;
  role: "owner" | "manager" | "staff";
};

export type Viewer = {
  userId: string;
  email: string | null;
  displayName: string;
  intent: "member" | "business" | null;
  onboarded: boolean;
  schoolId: string | null;
  isAdmin: boolean;
  clubs: ViewerClub[];
  businesses: ViewerBusiness[];
  context: ActiveContext;
  /** 현재 컨텍스트 조직 이름 (부원 모드면 null) */
  contextName: string | null;
  unreadNotifications: number;
};

export const getViewer = cache(async (): Promise<Viewer | null> => {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;
  if (!userId) return null;
  const email =
    typeof claimsData.claims.email === "string"
      ? claimsData.claims.email
      : null;

  const [profileRes, clubsRes, bizRes, adminRes, unreadRes, cookieStore] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("display_name, intent, onboarded_at, school_id")
        .eq("id", userId)
        .maybeSingle(),
      supabase
        .from("club_memberships")
        .select("role, status, clubs!inner(id, slug, name, category)")
        .eq("user_id", userId)
        .in("status", ["approved", "pending"])
        .order("created_at"),
      supabase
        .from("business_memberships")
        .select("role, businesses!inner(id, slug, name)")
        .eq("user_id", userId)
        .order("created_at"),
      supabase
        .from("platform_admins")
        .select("user_id")
        .eq("user_id", userId)
        .maybeSingle(),
      supabase
        .from("notifications")
        .select("id", { count: "exact", head: true })
        .eq("user_id", userId)
        .is("read_at", null),
      cookies(),
    ]);

  const clubs: ViewerClub[] = (clubsRes.data ?? []).map((m) => ({
    clubId: m.clubs.id,
    slug: m.clubs.slug,
    name: m.clubs.name,
    category: m.clubs.category,
    role: m.role,
    status: m.status as "pending" | "approved",
  }));
  const businesses: ViewerBusiness[] = (bizRes.data ?? []).map((m) => ({
    businessId: m.businesses.id,
    slug: m.businesses.slug,
    name: m.businesses.name,
    role: m.role,
  }));

  const staffClubIds = clubs
    .filter((c) => c.status === "approved" && c.role !== "member")
    .map((c) => c.clubId);
  const intent = profileRes.data?.intent ?? null;
  const context = resolveContext(
    parseContext(cookieStore.get(CONTEXT_COOKIE)?.value),
    {
      staffClubIds,
      businessIds: businesses.map((b) => b.businessId),
      intent,
    },
  );

  const contextName =
    context.kind === "club"
      ? (clubs.find((c) => c.clubId === context.clubId)?.name ?? null)
      : context.kind === "business"
        ? (businesses.find((b) => b.businessId === context.businessId)?.name ??
          null)
        : null;

  return {
    userId,
    email,
    displayName: profileRes.data?.display_name ?? "사용자",
    intent,
    onboarded: Boolean(profileRes.data?.onboarded_at),
    schoolId: profileRes.data?.school_id ?? null,
    isAdmin: Boolean(adminRes.data),
    clubs,
    businesses,
    context,
    contextName,
    unreadNotifications: unreadRes.count ?? 0,
  };
});

/** 클라이언트 컴포넌트(내비게이션 등)에 넘길 최소 정보 */
export type NavViewer = Pick<
  Viewer,
  "displayName" | "context" | "contextName" | "isAdmin" | "unreadNotifications"
> & {
  staffClubs: { clubId: string; name: string; category: string }[];
  businesses: { businessId: string; name: string }[];
};

export function toNavViewer(v: Viewer | null): NavViewer | null {
  if (!v) return null;
  return {
    displayName: v.displayName,
    context: v.context,
    contextName: v.contextName,
    isAdmin: v.isAdmin,
    unreadNotifications: v.unreadNotifications,
    staffClubs: v.clubs
      .filter((c) => c.status === "approved" && c.role !== "member")
      .map((c) => ({ clubId: c.clubId, name: c.name, category: c.category })),
    businesses: v.businesses.map((b) => ({
      businessId: b.businessId,
      name: b.name,
    })),
  };
}
