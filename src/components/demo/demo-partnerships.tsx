"use client";

import { Gift, Handshake, Plus } from "lucide-react";
import Link from "next/link";
import { PartnershipStatusBadge } from "@/components/shared/partnership-status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Section } from "@/components/ui/section";
import { ListSkeleton } from "@/components/ui/skeleton";
import { businessById, clubById, MEMBER_ID } from "@/demo/directory";
import { pendingTerms } from "@/demo/engine";
import { useDemo } from "@/demo/store";
import { useState } from "react";
import { Marketplace } from "@/components/partnership/marketplace";
import { cn } from "@/lib/utils";
import { MemberPassButton } from "./member-pass";
import type { DemoState, DPartnership } from "@/demo/types";
import { PARTNERSHIP_TYPE_LABEL } from "@/lib/domain/labels";
import { isTerminal } from "@/lib/domain/partnership";
import { formatDate, relativeTime } from "@/lib/utils";

/** 제휴 상태별로 '지금 무엇을 하면 되는지' 한 줄 */
export function nextStep(
  s: DemoState,
  p: DPartnership,
  side: "club" | "business",
): string | null {
  if (isTerminal(p.status)) return null;
  const t = pendingTerms(s, p.id);
  if (t)
    return t.proposedBy === side
      ? "상대가 조건을 검토하고 있어요"
      : "조건 제안에 답해 주세요";
  switch (p.status) {
    case "confirmed":
      return side === "club"
        ? "활동을 시작하고 Bump 세션을 열어 주세요"
        : "동아리가 활동을 준비하고 있어요";
    case "in_progress":
      return side === "club"
        ? "활동이 끝나면 성과 리포트를 제출해 주세요"
        : "활동이 진행 중이에요";
    case "report_submitted":
      return side === "business"
        ? "제출된 성과 리포트를 검토해 주세요"
        : "업체가 리포트를 검토하고 있어요";
    case "revision_requested":
      return side === "club"
        ? "수정 요청을 반영해 다시 제출해 주세요"
        : "동아리가 리포트를 고치고 있어요";
    default:
      return null;
  }
}

function needsMe(s: DemoState, p: DPartnership, side: "club" | "business") {
  if (isTerminal(p.status)) return false;
  const t = pendingTerms(s, p.id);
  if (t && t.proposedBy !== side) return true;
  if (side === "business" && p.status === "report_submitted") return true;
  if (
    side === "club" &&
    (p.status === "revision_requested" || p.status === "confirmed")
  )
    return true;
  return false;
}

export function DemoPartnerships() {
  const { state } = useDemo();
  if (!state) return <ListSkeleton rows={4} />;
  const role = state.role;

  if (role.kind === "member") {
    const myClubs = state.memberships
      .filter((m) => m.userId === MEMBER_ID && m.status === "approved")
      .map((m) => m.clubId);
    const benefits = state.partnerships.filter(
      (p) =>
        myClubs.includes(p.clubId) &&
        [
          "confirmed",
          "in_progress",
          "report_submitted",
          "revision_requested",
          "completed",
        ].includes(p.status),
    );
    return (
      <Section
        title="우리 동아리 협찬·제휴 혜택"
        description="소속 동아리가 업체와 확정한 제휴예요"
        className="min-h-[50dvh]"
        flush
      >
        {benefits.length === 0 ? (
          <EmptyState
            icon={Gift}
            title="아직 확정된 혜택이 없어요"
            description="소속 동아리가 업체와 제휴를 맺으면 이곳에 표시돼요."
          />
        ) : (
          <ul className="divide-y divide-gray-100">
            {benefits.map((p) => {
              const t = state.terms.find((x) => x.id === p.currentTermsId);
              const b = businessById(p.businessId);
              return (
                <li key={p.id} className="px-5 py-4">
                  <div className="flex items-center gap-1.5 text-caption text-gray-500">
                    <span className="font-semibold text-gray-700">
                      {clubById(p.clubId)?.name}
                    </span>
                    <span aria-hidden className="text-gray-300">
                      ·
                    </span>
                    <span>{PARTNERSHIP_TYPE_LABEL[p.type]}</span>
                  </div>
                  <p className="mt-1 text-body font-semibold text-gray-900">
                    {t?.sponsoredItems ?? p.title}
                  </p>
                  <p className="mt-0.5 text-label text-gray-600">
                    <Link
                      href={`/businesses/${b?.slug}`}
                      className="underline-offset-2 hover:underline"
                    >
                      {b?.name}
                    </Link>
                    {t?.activityDate &&
                      ` · 활동일 ${formatDate(t.activityDate)}`}
                  </p>
                  {p.type === "venue_partnership" && b && (
                    <MemberPassButton
                      clubId={p.clubId}
                      businessName={b.name}
                      benefit={t?.sponsoredItems ?? p.title}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        )}
        <p className="px-5 pt-3 text-caption text-gray-500">
          제휴 협의와 리포트는 동아리 운영진·업체 역할에서 볼 수 있어요.
        </p>
      </Section>
    );
  }

  const side = role.kind === "club" ? "club" : "business";
  const orgId = role.kind === "club" ? role.clubId : role.businessId;
  const items = state.partnerships
    .filter((p) =>
      side === "club" ? p.clubId === orgId : p.businessId === orgId,
    )
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const action = items.filter((p) => needsMe(state, p, side));
  const active = items.filter(
    (p) => !needsMe(state, p, side) && !isTerminal(p.status),
  );
  const closed = items.filter((p) => isTerminal(p.status));

  const newHref = "/partnerships/new";
  const manage = (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between bg-white px-5 py-3">
        <p className="text-label text-gray-600">
          {side === "club"
            ? "업체 캠페인에 신청하거나 업체에 직접 제안할 수 있어요."
            : "동아리에 먼저 제안하거나 캠페인으로 신청을 받아요."}
        </p>
        <Button asChild size="sm">
          <Link href={side === "club" ? "/explore?tab=campaigns" : newHref}>
            <Plus aria-hidden />
            {side === "club" ? "캠페인 찾기" : "제안하기"}
          </Link>
        </Button>
      </div>
      {items.length === 0 && (
        <div className="bg-white">
          <EmptyState
            icon={Handshake}
            title="아직 제휴가 없어요"
            description={
              side === "club"
                ? "업체 탭에서 업체를 골라 직접 제안하거나, 캠페인에 신청해 보세요."
                : "동아리 찾기에서 동아리를 골라 제안해 보세요."
            }
          />
        </div>
      )}
      {action.length > 0 && (
        <Section title="내 응답이 필요해요" flush>
          <List s={state} items={action} side={side} highlight />
        </Section>
      )}
      {active.length > 0 && (
        <Section title="진행 중" flush>
          <List s={state} items={active} side={side} />
        </Section>
      )}
      {closed.length > 0 && (
        <Section title="종료" flush>
          <List s={state} items={closed} side={side} />
        </Section>
      )}
    </div>
  );
  if (side === "business") return manage;
  return (
    <ClubPartnershipTabs
      state={state}
      clubId={orgId}
      manage={manage}
      pending={action.length}
      total={items.length}
    />
  );
}

function List({
  s,
  items,
  side,
  highlight,
}: {
  s: DemoState;
  items: DPartnership[];
  side: "club" | "business";
  highlight?: boolean;
}) {
  return (
    <ul className="divide-y divide-gray-100">
      {items.map((p) => (
        <li key={p.id}>
          <Link
            href={`/partnerships/${p.id}`}
            className="flex items-start gap-3 px-5 py-4 hover:bg-gray-50"
          >
            <div className="min-w-0 flex-1">
              <p className="text-caption text-gray-500">
                {side === "club"
                  ? businessById(p.businessId)?.name
                  : clubById(p.clubId)?.name}{" "}
                · {PARTNERSHIP_TYPE_LABEL[p.type]}
              </p>
              <p className="mt-0.5 line-clamp-2 text-body font-semibold text-gray-900">
                {p.title}
              </p>
              {nextStep(s, p, side) && (
                <p
                  className={
                    highlight
                      ? "mt-1 text-label font-semibold text-brand-700"
                      : "mt-1 text-label text-gray-700"
                  }
                >
                  {nextStep(s, p, side)}
                </p>
              )}
              <p className="mt-0.5 text-caption text-gray-500">
                {relativeTime(p.updatedAt)} 업데이트
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <PartnershipStatusBadge status={p.status} />
              {highlight && <Badge tone="danger">응답 필요</Badge>}
              {pendingTerms(s, p.id)?.proposedBy === side && (
                <Badge>상대 응답 대기</Badge>
              )}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ClubPartnershipTabs({
  state,
  clubId,
  manage,
  pending,
  total,
}: {
  state: DemoState;
  clubId: string;
  manage: React.ReactNode;
  pending: number;
  total: number;
}) {
  const [tab, setTab] = useState<"market" | "mine">(
    pending > 0 ? "mine" : "market",
  );
  return (
    <>
      <div
        role="tablist"
        aria-label="제휴"
        className="sticky top-[var(--header-height,56px)] z-20 flex border-b border-gray-150 bg-white px-2"
      >
        {(
          [
            ["market", "협찬 마켓"],
            ["mine", `내 제휴 ${total}`],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn(
              "relative h-12 flex-1 text-body font-semibold",
              tab === k ? "text-gray-900" : "text-gray-400",
            )}
          >
            {l}
            {k === "mine" && pending > 0 && (
              <span
                className="ml-1 inline-flex size-2 rounded-full bg-[#e5484d] align-middle"
                aria-label="응답 필요"
              />
            )}
            {tab === k && (
              <span
                aria-hidden
                className="absolute inset-x-6 bottom-0 h-0.5 rounded-full bg-gray-900"
              />
            )}
          </button>
        ))}
      </div>
      <div className="pt-2">
        {tab === "market" ? (
          <Marketplace state={state} clubId={clubId} />
        ) : (
          manage
        )}
      </div>
    </>
  );
}
