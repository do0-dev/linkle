"use client";

import Link from "next/link";
import { OrgAvatar } from "@/components/shared/org-avatar";
import { Section } from "@/components/ui/section";
import { clubById } from "@/demo/directory";
import { partnershipStats } from "@/demo/engine";
import { useDemo } from "@/demo/store";

/** 업체 페이지: 이 업체와 함께한 동아리 (확정 이후 제휴) */
export function DemoBusinessPartners({ businessId }: { businessId: string }) {
  const { state } = useDemo();
  if (!state) return null;
  const ps = state.partnerships.filter(
    (p) =>
      p.businessId === businessId &&
      [
        "confirmed",
        "in_progress",
        "report_submitted",
        "revision_requested",
        "completed",
      ].includes(p.status),
  );
  if (ps.length === 0) return null;
  return (
    <Section
      title="함께한 동아리"
      description="링클에서 확정된 제휴와 현장 참여 인증 기록이에요"
      className="mt-2"
      flush
    >
      <ul className="divide-y divide-gray-100">
        {ps.map((p) => {
          const c = clubById(p.clubId);
          const st = partnershipStats(state, p.id);
          return (
            <li key={p.id}>
              <Link
                href={`/clubs/${c?.slug}`}
                className="flex items-center gap-3 px-5 py-3.5"
              >
                <OrgAvatar name={c?.name ?? ""} tone={c?.category} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-label font-semibold text-gray-900">
                    {c?.name}
                  </span>
                  <span className="block truncate text-caption text-gray-500">
                    {p.title} · 인증 {st.checkinCount}건
                  </span>
                </span>
                <span className="text-caption font-semibold text-gray-600">
                  {p.status === "completed" ? "완료" : "진행 중"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
