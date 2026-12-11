import { BadgeCheck, ChevronRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { StickyCta } from "@/components/layout/sticky-cta";
import { DemoBadge } from "@/components/shared/list-items";
import { OrgAvatar } from "@/components/shared/org-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Skeleton } from "@/components/ui/skeleton";
import { BUSINESS_CATEGORY_LABEL, CLUB_CATEGORY_LABEL, formatKrw, PARTNERSHIP_TYPE_LABEL } from "@/lib/domain/labels";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { formatDate, formatDday } from "@/lib/utils";
import { getCampaign, type CampaignDetail } from "@/server/queries/public";
import { getViewer } from "@/server/viewer";
import { DemoCampaignCta } from "@/components/demo/demo-ctas";
import { DemoCreatedCampaign } from "@/components/demo/demo-org";

export default function CampaignPage({ params }: PageProps<"/campaigns/[id]">) {
  return (
    <>
      <AppHeader backHref="/explore?tab=campaigns" title="협찬·제휴" />
      <Suspense fallback={<Skeleton className="m-5 h-64" />}>
        <CampaignContent params={params} />
      </Suspense>
    </>
  );
}

export async function generateMetadata({ params }: PageProps<"/campaigns/[id]">) {
  const c = await getCampaign((await params).id);
  return { title: c?.title ?? "캠페인" };
}

async function CampaignContent({ params }: { params: PageProps<"/campaigns/[id]">["params"] }) {
  const { id } = await params;
  const c = await getCampaign(id);
  if (!c && !isSupabaseConfigured()) return <DemoCreatedCampaign id={id} />;
  if (!c) notFound();
  const dday = formatDday(c.applyDeadline);
  const closed = c.status !== "open" || dday === "마감";

  const facts: [string, string | null][] = [
    ["제공 내용", c.offerItems],
    ["제공 가치", formatKrw(c.offerValueKrw) ? `${formatKrw(c.offerValueKrw)} 상당 (업체 제시)` : null],
    ["제공 수량", c.quantity ? `${c.quantity.toLocaleString("ko-KR")}개` : null],
    ["모집 동아리", c.slots ? `${c.slots}곳` : null],
    ["대상 분야", c.targetCategories.length ? c.targetCategories.map((x) => CLUB_CATEGORY_LABEL[x]).join(", ") : "제한 없음"],
    ["대상 지역", c.targetRegions.length ? c.targetRegions.join(", ") : "전국"],
    ["최소 부원 수", c.minMembers ? `${c.minMembers}명 이상` : null],
    ["활동 기간", c.activityStart && c.activityEnd ? `${formatDate(c.activityStart)} ~ ${formatDate(c.activityEnd)}` : null],
    ["신청 마감", c.applyDeadline ? `${formatDate(c.applyDeadline)}${dday ? ` (${dday})` : ""}` : "상시"],
  ];

  const obligations = [
    c.targetParticipants ? `활동 참여 인원 ${c.targetParticipants}명 (Bump 인증)` : "활동 참여 인원 Bump 인증",
    c.snsPostsRequired > 0 ? `SNS 홍보 게시물 ${c.snsPostsRequired}건` : null,
    c.productPhotosRequired > 0 ? `제품 사용 사진 ${c.productPhotosRequired}장` : null,
    "활동 후 성과 리포트 제출",
  ].filter(Boolean) as string[];

  return (
    <>
      <section className="bg-white px-5 pb-5 pt-5">
        <div className="flex items-center gap-1.5">
          <Badge tone={c.type === "venue_partnership" ? "success" : "brand"} size="md">
            {PARTNERSHIP_TYPE_LABEL[c.type]}
          </Badge>
          {closed ? <Badge size="md">모집 마감</Badge> : dday && <Badge tone="danger" size="md">{dday}</Badge>}
          {c.isDemo && <DemoBadge />}
        </div>
        <h2 className="mt-3 text-heading font-bold text-gray-900">{c.title}</h2>
        <p className="mt-1.5 text-body text-gray-700">{c.summary}</p>
      </section>

      <Link
        href={`/businesses/${c.business.slug}`}
        className="mt-px flex items-center gap-3 bg-white px-5 py-3.5 hover:bg-gray-50"
      >
        <OrgAvatar name={c.business.name} tone="business" size="sm" />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1 text-body font-semibold text-gray-900">
            {c.business.name}
            {c.business.verified && <BadgeCheck className="size-4 text-brand-600" aria-label="사업자 확인 업체" />}
          </span>
          <span className="block text-caption text-gray-500">
            {BUSINESS_CATEGORY_LABEL[c.business.category]} · {c.business.region}
          </span>
        </span>
        <ChevronRight className="size-5 text-gray-400" aria-hidden />
      </Link>

      <Section title="제휴 조건" className="mt-2">
        <dl className="divide-y divide-gray-100">
          {facts
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k} className="flex gap-4 py-2.5">
                <dt className="w-24 shrink-0 text-label text-gray-500">{k}</dt>
                <dd className="min-w-0 flex-1 text-label font-medium text-gray-900">{v}</dd>
              </div>
            ))}
        </dl>
      </Section>

      <Section title="동아리가 이행할 내용" description="제휴 확정 후 협의로 조정할 수 있어요" className="mt-2">
        <ul className="flex flex-col gap-2">
          {obligations.map((o) => (
            <li key={o} className="flex items-start gap-2 text-body text-gray-800">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden />
              {o}
            </li>
          ))}
        </ul>
      </Section>

      {c.description && (
        <Section title="상세 설명" className="mt-2">
          <p className="whitespace-pre-line text-body text-gray-700">{c.description}</p>
        </Section>
      )}

      {!isSupabaseConfigured() ? (
        <DemoCampaignCta campaignId={c.id} businessId={c.business.id} closed={closed} />
      ) : (
        !closed && (
          <Suspense fallback={null}>
            <ApplyArea campaign={c} />
          </Suspense>
        )
      )}
    </>
  );
}

async function ApplyArea({ campaign }: { campaign: CampaignDetail }) {
  if (!isSupabaseConfigured()) return null;
  const viewer = await getViewer();
  if (!viewer) {
    return (
      <StickyCta>
        <Button asChild size="lg" block>
          <Link href={`/login?next=/campaigns/${campaign.id}`}>로그인하고 신청 정보 보기</Link>
        </Button>
      </StickyCta>
    );
  }
  const isStaff = viewer.clubs.some((c) => c.status === "approved" && c.role !== "member");
  return (
    <StickyCta>
      <p className="text-center text-label text-gray-600">
        {isStaff
          ? "캠페인 신청서 작성 기능을 준비하고 있어요. 열리면 운영 중인 동아리로 바로 신청할 수 있어요."
          : "제휴 신청은 동아리 운영진 계정으로 할 수 있어요."}
      </p>
    </StickyCta>
  );
}
