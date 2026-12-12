import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { PartnershipStatus } from "@/lib/domain/partnership";
import type { PartnershipType } from "@/lib/domain/labels";
import type { Viewer } from "@/server/viewer";

// 로그인 사용자 전용 조회. 행 범위는 모두 RLS 가 결정한다.

export type SessionSummary = {
  id: string;
  title: string;
  clubName: string;
  placeName: string | null;
  opensAt: string;
  closesAt: string;
  status: "scheduled" | "active" | "ended" | "cancelled";
  active: boolean;
  /** 서버 시각 기준 분류 */
  phase: "live" | "upcoming" | "past";
  myCheckin: { method: "qr_gps" | "manual"; at: string } | null;
};

function approvedClubIds(viewer: Viewer) {
  return viewer.clubs
    .filter((c) => c.status === "approved")
    .map((c) => c.clubId);
}

export async function listMySessions(
  viewer: Viewer,
): Promise<SessionSummary[]> {
  const supabase = await createSupabaseServerClient();
  const clubIds = approvedClubIds(viewer);
  if (!supabase || clubIds.length === 0) return [];
  const since = new Date(Date.now() - 30 * 86400000).toISOString();
  const until = new Date(Date.now() + 14 * 86400000).toISOString();
  const [sessionsRes, checkinsRes] = await Promise.all([
    supabase
      .from("bump_sessions")
      .select(
        "id, title, place_name, opens_at, closes_at, status, clubs!inner(name)",
      )
      .in("club_id", clubIds)
      .neq("status", "cancelled")
      .gte("closes_at", since)
      .lte("opens_at", until)
      .order("opens_at", { ascending: false })
      .limit(30),
    supabase
      .from("bump_checkins")
      .select("session_id, method, created_at")
      .eq("user_id", viewer.userId)
      .gte("created_at", since),
  ]);
  if (sessionsRes.error) throw new Error(sessionsRes.error.message);
  const mine = new Map((checkinsRes.data ?? []).map((c) => [c.session_id, c]));
  const now = Date.now();
  return (sessionsRes.data ?? []).map((s) => {
    const c = mine.get(s.id);
    const opens = new Date(s.opens_at).getTime();
    const closes = new Date(s.closes_at).getTime();
    const active = s.status === "active" && opens <= now && closes > now;
    const phase: SessionSummary["phase"] = active
      ? "live"
      : s.status === "scheduled" && opens > now
        ? "upcoming"
        : closes <= now
          ? "past"
          : "upcoming";
    return {
      id: s.id,
      title: s.title,
      clubName: s.clubs.name,
      placeName: s.place_name,
      opensAt: s.opens_at,
      closesAt: s.closes_at,
      status: s.status,
      active,
      phase,
      myCheckin: c ? { method: c.method, at: c.created_at } : null,
    };
  });
}

export async function getMemberHome(viewer: Viewer) {
  const sessions = await listMySessions(viewer);
  const now = Date.now();
  const upcoming = sessions
    .filter(
      (s) =>
        s.active ||
        (s.status === "scheduled" && new Date(s.opensAt).getTime() > now),
    )
    .sort(
      (a, b) =>
        Number(b.active) - Number(a.active) ||
        a.opensAt.localeCompare(b.opensAt),
    );
  return {
    clubCount: approvedClubIds(viewer).length,
    nextSession: upcoming[0] ?? null,
  };
}

export async function getMyBumpStats(viewer: Viewer) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { total: 0, last30: 0 };
  const since = new Date(Date.now() - 30 * 86400000).toISOString();
  const [all, recent] = await Promise.all([
    supabase
      .from("bump_checkins")
      .select("id", { count: "exact", head: true })
      .eq("user_id", viewer.userId),
    supabase
      .from("bump_checkins")
      .select("id", { count: "exact", head: true })
      .eq("user_id", viewer.userId)
      .gte("created_at", since),
  ]);
  return { total: all.count ?? 0, last30: recent.count ?? 0 };
}

export type Benefit = {
  partnershipId: string;
  clubName: string;
  businessName: string;
  businessSlug: string;
  type: PartnershipType;
  title: string;
  sponsoredItems: string;
  activityDate: string | null;
  status: PartnershipStatus;
};

export async function listMyBenefits(): Promise<Benefit[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const { data, error } = await supabase.rpc("my_club_benefits");
  if (error) throw new Error(error.message);
  return (data ?? []).map((b) => ({
    partnershipId: b.partnership_id,
    clubName: b.club_name,
    businessName: b.business_name,
    businessSlug: b.business_slug,
    type: b.type,
    title: b.title,
    sponsoredItems: b.sponsored_items,
    activityDate: b.activity_date,
    status: b.status,
  }));
}

export type NotificationItem = {
  id: string;
  title: string;
  body: string | null;
  link: string | null;
  createdAt: string;
  read: boolean;
};

export async function listNotifications(
  viewer: Viewer,
): Promise<NotificationItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("notifications")
    .select("id, title, body, link, created_at, read_at")
    .eq("user_id", viewer.userId)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) throw new Error(error.message);
  return (data ?? []).map((n) => ({
    id: n.id,
    title: n.title,
    body: n.body,
    link: n.link,
    createdAt: n.created_at,
    read: n.read_at !== null,
  }));
}
