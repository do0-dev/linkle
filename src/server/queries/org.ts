import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { PartnershipStatus, PartySide } from "@/lib/domain/partnership";
import type { PartnershipType } from "@/lib/domain/labels";

// 운영진·업체 컨텍스트 전용 조회. 호출 전 컨텍스트 권한은 getViewer() 가 검증했고,
// 데이터 범위는 RLS 가 다시 한 번 제한한다.

export type PartnershipListItem = {
  id: string;
  title: string;
  type: PartnershipType;
  status: PartnershipStatus;
  initiatedBy: PartySide;
  counterpartName: string;
  updatedAt: string;
  awaitingMyResponse: boolean;
};

export async function listPartnerships(
  side: PartySide,
  orgId: string,
): Promise<PartnershipListItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("partnerships")
    .select(
      "id, title, type, status, initiated_by, updated_at, clubs!inner(name), businesses!inner(name), partnership_terms!partnership_terms_partnership_id_fkey(status, proposed_by)",
    )
    .eq(side === "club" ? "club_id" : "business_id", orgId)
    .order("updated_at", { ascending: false })
    .limit(100);
  if (error) throw new Error(error.message);
  return (data ?? []).map((p) => ({
    id: p.id,
    title: p.title,
    type: p.type,
    status: p.status,
    initiatedBy: p.initiated_by,
    counterpartName: side === "club" ? p.businesses.name : p.clubs.name,
    updatedAt: p.updated_at,
    awaitingMyResponse: p.partnership_terms.some(
      (t) => t.status === "proposed" && t.proposed_by !== side,
    ),
  }));
}

export type ClubDashboard = {
  memberCount: number;
  pendingApplications: number;
  partnershipCounts: Partial<Record<PartnershipStatus, number>>;
  recentSessions: {
    id: string;
    title: string;
    opensAt: string;
    status: string;
    checkins: number;
    expected: number | null;
  }[];
};

export async function getClubDashboard(
  clubId: string,
): Promise<ClubDashboard | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const [club, pending, partnerships, sessions] = await Promise.all([
    supabase.from("clubs").select("member_count").eq("id", clubId).single(),
    supabase
      .from("club_memberships")
      .select("id", { count: "exact", head: true })
      .eq("club_id", clubId)
      .eq("status", "pending"),
    supabase.from("partnerships").select("status").eq("club_id", clubId),
    supabase
      .from("bump_sessions")
      .select(
        "id, title, opens_at, status, expected_participants, bump_checkins(count)",
      )
      .eq("club_id", clubId)
      .order("opens_at", { ascending: false })
      .limit(5),
  ]);
  const counts: Partial<Record<PartnershipStatus, number>> = {};
  for (const p of partnerships.data ?? [])
    counts[p.status] = (counts[p.status] ?? 0) + 1;
  return {
    memberCount: club.data?.member_count ?? 0,
    pendingApplications: pending.count ?? 0,
    partnershipCounts: counts,
    recentSessions: (sessions.data ?? []).map((s) => ({
      id: s.id,
      title: s.title,
      opensAt: s.opens_at,
      status: s.status,
      checkins:
        (s.bump_checkins as unknown as { count: number }[])[0]?.count ?? 0,
      expected: s.expected_participants,
    })),
  };
}

export type BusinessDashboard = {
  campaigns: {
    id: string;
    title: string;
    status: string;
    applyDeadline: string | null;
  }[];
  partnershipCounts: Partial<Record<PartnershipStatus, number>>;
};

export async function getBusinessDashboard(
  businessId: string,
): Promise<BusinessDashboard | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const [campaigns, partnerships] = await Promise.all([
    supabase
      .from("campaigns")
      .select("id, title, status, apply_deadline")
      .eq("business_id", businessId)
      .neq("status", "archived")
      .order("created_at", { ascending: false }),
    supabase
      .from("partnerships")
      .select("status")
      .eq("business_id", businessId),
  ]);
  const counts: Partial<Record<PartnershipStatus, number>> = {};
  for (const p of partnerships.data ?? [])
    counts[p.status] = (counts[p.status] ?? 0) + 1;
  return {
    campaigns: (campaigns.data ?? []).map((c) => ({
      id: c.id,
      title: c.title,
      status: c.status,
      applyDeadline: c.apply_deadline,
    })),
    partnershipCounts: counts,
  };
}
