"use client";

import { CalendarClock, Handshake } from "lucide-react";
import Link from "next/link";
import { OrgAvatar } from "@/components/shared/org-avatar";
import { Badge } from "@/components/ui/badge";
import { businessById } from "@/demo/directory";
import { isSessionOpen, partnershipStats } from "@/demo/engine";
import { DEMO_TRY_SESSION_ID } from "@/demo/initial";
import { useDemo } from "@/demo/store";
import { PARTNERSHIP_TYPE_LABEL } from "@/lib/domain/labels";
import { formatDate, formatTime } from "@/lib/utils";

/** 동아리 페이지(체험 모드): 다가오는 활동과 함께한 업체 — 업체가 제안 전에 보는 신뢰 신호 */
export function DemoClubActivity({ clubId }: { clubId: string }) {
  const { state } = useDemo();
  if (!state) return null;
  const upcoming = state.sessions
    .filter(
      (s) =>
        s.clubId === clubId &&
        s.id !== DEMO_TRY_SESSION_ID &&
        (s.status === "scheduled" || isSessionOpen(s)),
    )
    .sort((a, b) => a.opensAt.localeCompare(b.opensAt))
    .slice(0, 3);
  const partners = state.partnerships.filter(
    (p) =>
      p.clubId === clubId &&
      [
        "confirmed",
        "in_progress",
        "report_submitted",
        "revision_requested",
        "completed",
      ].includes(p.status),
  );
  if (upcoming.length === 0 && partners.length === 0) return null;

  return (
    <>
      {upcoming.length > 0 && (
        <section className="mt-2 bg-white px-5 py-5">
          <h2 className="text-title font-bold text-gray-900">다가오는 활동</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {upcoming.map((s) => (
              <li
                key={s.id}
                className="flex items-center gap-3 rounded-md border border-gray-150 px-3.5 py-3"
              >
                <span className="flex size-10 shrink-0 flex-col items-center justify-center rounded-md bg-brand-50 text-brand-700">
                  <CalendarClock className="size-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-label font-semibold text-gray-900">
                    {s.title}
                  </span>
                  <span className="block truncate text-caption text-gray-500">
                    {formatDate(s.opensAt)} {formatTime(s.opensAt)}
                    {s.placeName ? ` · ${s.placeName}` : ""}
                  </span>
                </span>
                {isSessionOpen(s) ? (
                  <Badge tone="brand">진행 중</Badge>
                ) : (
                  <Badge>예정</Badge>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      {partners.length > 0 && (
        <section className="mt-2 bg-white px-5 py-5">
          <h2 className="text-title font-bold text-gray-900">함께한 업체</h2>
          <p className="mt-0.5 text-label text-gray-500">
            LINKLE에서 확정된 제휴와 현장 참여 인증 기록이에요.
          </p>
          <ul className="mt-3 divide-y divide-gray-100">
            {partners.map((p) => {
              const b = businessById(p.businessId);
              const st = partnershipStats(state, p.id);
              return (
                <li key={p.id}>
                  <Link
                    href={`/businesses/${b?.slug}`}
                    className="flex items-center gap-3 py-3"
                  >
                    <OrgAvatar
                      name={b?.name ?? "업체"}
                      tone="business"
                      size="sm"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-label font-semibold text-gray-900">
                        {b?.name}
                      </span>
                      <span className="block truncate text-caption text-gray-500">
                        {PARTNERSHIP_TYPE_LABEL[p.type]} · 세션{" "}
                        {st.sessions.length}회 · 인증 {st.checkinCount}건
                      </span>
                    </span>
                    <Badge
                      tone={p.status === "completed" ? "success" : "outline"}
                    >
                      <Handshake className="mr-0.5 size-3" aria-hidden />
                      {p.status === "completed" ? "완료" : "진행 중"}
                    </Badge>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
