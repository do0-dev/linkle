import { Megaphone, Store } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Section } from "@/components/ui/section";
import { ListSkeleton } from "@/components/ui/skeleton";
import { formatDday } from "@/lib/utils";
import { getBusinessDashboard } from "@/server/queries/org";
import { getViewer } from "@/server/viewer";
import { DemoBiz } from "@/components/demo/demo-org";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "업체 대시보드" };

const CAMPAIGN_STATUS = {
  open: "모집 중",
  closed: "마감",
  draft: "작성 중",
  archived: "보관",
} as const;

export default function BizPage() {
  return (
    <>
      <AppHeader title="업체 대시보드" />
      <Suspense fallback={<ListSkeleton rows={4} />}>
        <Content />
      </Suspense>
    </>
  );
}

async function Content() {
  if (!isSupabaseConfigured()) return <DemoBiz />;
  const viewer = await getViewer();
  if (!viewer) redirect("/login?next=/biz");
  if (viewer.context.kind !== "business") {
    return (
      <div className="bg-white">
        <EmptyState
          icon={Store}
          title={
            viewer.businesses.length
              ? "업체 모드로 전환해 주세요"
              : "등록된 업체가 없어요"
          }
          description={
            viewer.businesses.length
              ? "상단의 모드 전환에서 업체를 선택하면 캠페인과 제휴를 관리할 수 있어요."
              : "업체 프로필 등록은 다음 업데이트에서 열려요. 먼저 동아리와 캠페인을 둘러보세요."
          }
          action={
            <Button asChild variant="secondary">
              <Link href="/explore?tab=clubs">동아리 둘러보기</Link>
            </Button>
          }
        />
      </div>
    );
  }
  const d = await getBusinessDashboard(viewer.context.businessId);
  if (!d) return null;
  const c = d.partnershipCounts;
  const tiles = [
    { label: "새 제안·협의", value: (c.proposed ?? 0) + (c.negotiating ?? 0) },
    { label: "진행 중", value: (c.confirmed ?? 0) + (c.in_progress ?? 0) },
    { label: "리포트 검토", value: c.report_submitted ?? 0 },
    { label: "완료", value: c.completed ?? 0 },
  ];
  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 py-5">
        <p className="text-caption font-semibold text-brand-700">제휴업체</p>
        <h2 className="text-heading font-bold text-gray-900">
          {viewer.contextName}
        </h2>
        <dl className="mt-4 grid grid-cols-4 divide-x divide-gray-100 rounded-md bg-gray-50 py-3">
          {tiles.map((t) => (
            <Link key={t.label} href="/partnerships" className="text-center">
              <dt className="text-caption text-gray-500">{t.label}</dt>
              <dd className="mt-0.5 text-title font-bold text-gray-900 tabular">
                {t.value}
              </dd>
            </Link>
          ))}
        </dl>
      </section>
      <Section title="내 캠페인" flush>
        {d.campaigns.length === 0 ? (
          <EmptyState
            icon={Megaphone}
            title="등록한 캠페인이 없어요"
            description="캠페인 등록 화면은 다음 업데이트에서 열려요."
            className="py-8"
          />
        ) : (
          <ul className="divide-y divide-gray-100">
            {d.campaigns.map((cp) => (
              <li key={cp.id}>
                <Link
                  href={`/campaigns/${cp.id}`}
                  className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50"
                >
                  <span className="min-w-0 flex-1 truncate text-body font-medium text-gray-900">
                    {cp.title}
                  </span>
                  {cp.status === "open" && cp.applyDeadline && (
                    <span className="text-caption text-gray-500 tabular">
                      {formatDday(cp.applyDeadline)}
                    </span>
                  )}
                  <Badge tone={cp.status === "open" ? "brand" : "neutral"}>
                    {CAMPAIGN_STATUS[cp.status as keyof typeof CAMPAIGN_STATUS]}
                  </Badge>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </div>
  );
}
