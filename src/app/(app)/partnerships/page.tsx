import { Gift, Handshake } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { LoginPrompt } from "@/components/shared/login-prompt";
import { PartnershipStatusBadge } from "@/components/shared/partnership-status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Section } from "@/components/ui/section";
import { ListSkeleton } from "@/components/ui/skeleton";
import { PARTNERSHIP_TYPE_LABEL } from "@/lib/domain/labels";
import { isTerminal } from "@/lib/domain/partnership";
import { formatDate, relativeTime } from "@/lib/utils";
import { listMyBenefits } from "@/server/queries/member";
import {
  listPartnerships,
  type PartnershipListItem,
} from "@/server/queries/org";
import { getViewer } from "@/server/viewer";
import { DemoPartnerships } from "@/components/demo/demo-partnerships";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "제휴" };

export default function PartnershipsPage() {
  return (
    <>
      <AppHeader title="제휴" />
      <Suspense fallback={<ListSkeleton rows={4} />}>
        <Content />
      </Suspense>
    </>
  );
}

async function Content() {
  if (!isSupabaseConfigured()) return <DemoPartnerships />;
  const viewer = await getViewer();
  if (!viewer) {
    return (
      <div className="bg-white">
        <LoginPrompt
          next="/partnerships"
          title="로그인이 필요해요"
          description="소속 동아리의 협찬 혜택과 제휴 현황을 확인할 수 있어요."
        />
      </div>
    );
  }
  if (viewer.context.kind === "member") return <MemberBenefits />;
  const side = viewer.context.kind === "club" ? "club" : "business";
  const orgId =
    viewer.context.kind === "club"
      ? viewer.context.clubId
      : viewer.context.businessId;
  const items = await listPartnerships(side, orgId);
  return (
    <OrgPartnerships
      items={items}
      side={side}
      orgName={viewer.contextName ?? ""}
    />
  );
}

async function MemberBenefits() {
  const benefits = await listMyBenefits();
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
          description="소속 동아리가 업체와 제휴를 맺으면 이곳에서 혜택을 확인할 수 있어요."
          action={
            <Button asChild variant="secondary">
              <Link href="/explore?tab=campaigns">진행 중인 캠페인 보기</Link>
            </Button>
          }
        />
      ) : (
        <ul className="divide-y divide-gray-100">
          {benefits.map((b) => (
            <li key={b.partnershipId} className="px-5 py-4">
              <div className="flex items-center gap-1.5 text-caption text-gray-500">
                <span className="font-semibold text-gray-700">
                  {b.clubName}
                </span>
                <span aria-hidden className="text-gray-300">
                  ·
                </span>
                <span>{PARTNERSHIP_TYPE_LABEL[b.type]}</span>
              </div>
              <p className="mt-1 text-body font-semibold text-gray-900">
                {b.sponsoredItems}
              </p>
              <p className="mt-0.5 text-label text-gray-600">
                <Link
                  href={`/businesses/${b.businessSlug}`}
                  className="underline-offset-2 hover:underline"
                >
                  {b.businessName}
                </Link>
                {b.activityDate && ` · 활동일 ${formatDate(b.activityDate)}`}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

function OrgPartnerships({
  items,
  side,
  orgName,
}: {
  items: PartnershipListItem[];
  side: "club" | "business";
  orgName: string;
}) {
  const needsAction = items.filter(
    (p) => p.awaitingMyResponse && !isTerminal(p.status),
  );
  const active = items.filter(
    (p) => !p.awaitingMyResponse && !isTerminal(p.status),
  );
  const closed = items.filter((p) => isTerminal(p.status));

  if (items.length === 0) {
    return (
      <div className="bg-white">
        <EmptyState
          icon={Handshake}
          title={`${orgName}의 제휴가 아직 없어요`}
          description={
            side === "club"
              ? "업체와 캠페인을 둘러보고 제휴를 시작해 보세요."
              : "제휴 제안을 기다리는 동아리를 찾아보세요."
          }
          action={
            <Button asChild variant="secondary">
              <Link
                href={
                  side === "club"
                    ? "/explore?tab=campaigns"
                    : "/explore?tab=clubs"
                }
              >
                {side === "club" ? "캠페인 둘러보기" : "동아리 찾기"}
              </Link>
            </Button>
          }
        />
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-2">
      {needsAction.length > 0 && (
        <Section
          title="응답이 필요해요"
          description="상대가 보낸 제안·조건에 답해 주세요"
          flush
        >
          <List items={needsAction} />
        </Section>
      )}
      {active.length > 0 && (
        <Section title="진행 중" flush>
          <List items={active} />
        </Section>
      )}
      {closed.length > 0 && (
        <Section title="종료" flush>
          <List items={closed} />
        </Section>
      )}
    </div>
  );
}

function List({ items }: { items: PartnershipListItem[] }) {
  return (
    <ul className="divide-y divide-gray-100">
      {items.map((p) => (
        <li key={p.id} className="px-5 py-4">
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-caption text-gray-500">
                {p.counterpartName} · {PARTNERSHIP_TYPE_LABEL[p.type]}
              </p>
              <p className="mt-0.5 line-clamp-2 text-body font-semibold text-gray-900">
                {p.title}
              </p>
              <p className="mt-1 text-caption text-gray-500">
                {relativeTime(p.updatedAt)} 업데이트
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <PartnershipStatusBadge status={p.status} />
              {p.awaitingMyResponse && <Badge tone="danger">응답 필요</Badge>}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
