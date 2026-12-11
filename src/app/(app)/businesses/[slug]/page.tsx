import { BadgeCheck, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import {
  CampaignRow,
  DemoBadge,
  RowList,
} from "@/components/shared/list-items";
import { OrgAvatar } from "@/components/shared/org-avatar";
import { FillPhoto, PhotoCredit } from "@/components/shared/photo";
import { businessPhoto } from "@/lib/demo/media";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Section } from "@/components/ui/section";
import { ListSkeleton, Skeleton } from "@/components/ui/skeleton";
import { BUSINESS_CATEGORY_LABEL } from "@/lib/domain/labels";
import {
  getBusinessBySlug,
  listBusinessCampaigns,
} from "@/server/queries/public";
import { DemoBusinessCta } from "@/components/demo/demo-ctas";
import { DemoBusinessPartners } from "@/components/demo/business-partners";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export default function BusinessPage({
  params,
}: PageProps<"/businesses/[slug]">) {
  return (
    <>
      <AppHeader backHref="/explore?tab=businesses" title="업체" />
      <Suspense fallback={<Skeleton className="m-5 h-40" />}>
        <BusinessContent params={params} />
      </Suspense>
    </>
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/businesses/[slug]">) {
  const b = await getBusinessBySlug((await params).slug);
  return { title: b?.name ?? "업체" };
}

async function BusinessContent({
  params,
}: {
  params: PageProps<"/businesses/[slug]">["params"];
}) {
  const { slug } = await params;
  const b = await getBusinessBySlug(slug);
  if (!b) notFound();
  const cover = b.isDemo ? businessPhoto(b.slug) : null;
  return (
    <>
      {cover && (
        <div className="relative aspect-[16/9] max-h-72 w-full bg-gray-100">
          <FillPhoto
            photo={cover}
            sizes="(max-width: 640px) 100vw, 640px"
            priority
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent"
          />
          <PhotoCredit
            photo={cover}
            tone="onImage"
            className="absolute bottom-2 right-2"
          />
        </div>
      )}
      <section className="bg-white px-5 pb-5 pt-5">
        <div className="flex items-start gap-4">
          <OrgAvatar
            name={b.name}
            tone="business"
            size="lg"
            className={
              cover ? "relative z-10 -mt-12 ring-4 ring-white" : undefined
            }
          />
          <div className="min-w-0 flex-1 pt-0.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-heading font-bold text-gray-900">{b.name}</h2>
              {b.verified && (
                <BadgeCheck
                  className="size-5 text-brand-600"
                  aria-label="사업자 확인 업체"
                />
              )}
              {b.isDemo && <DemoBadge />}
            </div>
            <p className="mt-0.5 text-label text-gray-600">
              {BUSINESS_CATEGORY_LABEL[b.category]} · {b.region}
            </p>
          </div>
        </div>
        <p className="mt-4 text-body text-gray-800">{b.shortDescription}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {b.openToPartnerships && (
            <Badge tone="success" size="md">
              동아리 제안 받는 중
            </Badge>
          )}
          {!b.verified && (
            <Badge size="md" title="사업자 정보 확인 전">
              사업자 확인 전
            </Badge>
          )}
        </div>
        {b.description && (
          <p className="mt-4 whitespace-pre-line text-body text-gray-700">
            {b.description}
          </p>
        )}
        {(b.address || b.websiteUrl) && (
          <dl className="mt-4 flex flex-col gap-1.5 text-label">
            {b.address && (
              <div className="flex gap-3">
                <dt className="w-12 text-gray-500">주소</dt>
                <dd className="text-gray-800">{b.address}</dd>
              </div>
            )}
            {b.websiteUrl && (
              <div className="flex gap-3">
                <dt className="w-12 text-gray-500">웹사이트</dt>
                <dd>
                  <a
                    href={b.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="inline-flex items-center gap-1 text-brand-700 underline-offset-2 hover:underline"
                  >
                    바로가기 <ExternalLink className="size-3.5" aria-hidden />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        )}
      </section>
      <Section title="진행 중인 캠페인" className="mt-2" flush>
        <Suspense fallback={<ListSkeleton rows={2} />}>
          <Campaigns businessId={b.id} />
        </Suspense>
      </Section>
      {!isSupabaseConfigured() && <DemoBusinessPartners businessId={b.id} />}
      {!isSupabaseConfigured() && (
        <DemoBusinessCta businessId={b.id} businessName={b.name} />
      )}
    </>
  );
}

async function Campaigns({ businessId }: { businessId: string }) {
  const all = await listBusinessCampaigns(businessId);
  const open = all.filter((c) => c.status === "open");
  if (open.length === 0)
    return (
      <EmptyState
        title="진행 중인 캠페인이 없어요"
        description="새 캠페인이 열리면 이곳에 표시돼요."
        className="py-8"
      />
    );
  const now = new Date();
  return (
    <RowList>
      {open.map((c) => (
        <CampaignRow key={c.id} campaign={c} now={now} />
      ))}
    </RowList>
  );
}
