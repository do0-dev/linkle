import { BadgeCheck, Users } from "lucide-react";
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
import { CLUB_CATEGORY_LABEL } from "@/lib/domain/labels";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { formatDate } from "@/lib/utils";
import { clubPhoto } from "@/lib/demo/media";
import { FeedCard } from "@/components/shared/feed";
import { FillPhoto, PhotoCredit } from "@/components/shared/photo";
import {
  getClubActivityStats,
  getClubBySlug,
  listClubPosts,
  type ClubDetail,
} from "@/server/queries/public";
import { getViewer } from "@/server/viewer";
import { JoinSheet } from "./join-cta";
import { DemoClubCta } from "@/components/demo/demo-ctas";
import { DemoClubProfile } from "@/components/demo/club-profile";

export default function ClubPage({ params }: PageProps<"/clubs/[slug]">) {
  return (
    <>
      <AppHeader backHref="/explore?tab=clubs" title="동아리" />
      <Suspense fallback={<DetailSkeleton />}>
        <ClubContent params={params} />
      </Suspense>
    </>
  );
}

export async function generateMetadata({ params }: PageProps<"/clubs/[slug]">) {
  const club = await getClubBySlug((await params).slug);
  return { title: club?.name ?? "동아리" };
}

async function ClubContent({
  params,
}: {
  params: PageProps<"/clubs/[slug]">["params"];
}) {
  const { slug } = await params;
  const club = await getClubBySlug(slug);
  if (!club) notFound();

  const cover = club.isDemo ? clubPhoto(club.slug) : null;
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
            name={club.name}
            tone={club.category}
            size="lg"
            className={
              cover ? "relative z-10 -mt-12 ring-4 ring-white" : undefined
            }
          />
          <div className="min-w-0 flex-1 pt-0.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-heading font-bold text-gray-900">
                {club.name}
              </h2>
              {club.verified && (
                <BadgeCheck
                  className="size-5 text-brand-600"
                  aria-label="인증된 동아리"
                />
              )}
              {club.isDemo && <DemoBadge />}
            </div>
            <p className="mt-0.5 text-label text-gray-600">
              {CLUB_CATEGORY_LABEL[club.category]} ·{" "}
              {club.isIntercollegiate
                ? `연합동아리 · ${club.region}`
                : (club.schoolName ?? club.region)}
            </p>
          </div>
        </div>
        <p className="mt-4 text-body text-gray-800">{club.shortDescription}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {club.isRecruiting && (
            <Badge tone="brand" size="md">
              부원 모집 중
            </Badge>
          )}
          {club.openToPartnerships && (
            <Badge tone="success" size="md">
              제휴 제안 받는 중
            </Badge>
          )}
          {club.tags.map((t) => (
            <Badge key={t} size="md">
              #{t}
            </Badge>
          ))}
        </div>
      </section>

      {isSupabaseConfigured() ? (
        <>
          <Suspense fallback={<Skeleton className="mx-5 my-2 h-24" />}>
            <ActivityStats club={club} />
          </Suspense>

          {club.description && (
            <Section title="소개" className="mt-2">
              <p className="whitespace-pre-line text-body text-gray-700">
                {club.description}
              </p>
              {club.foundedYear && (
                <p className="mt-3 text-label text-gray-500">
                  {club.foundedYear}년 창립
                </p>
              )}
            </Section>
          )}

          <Suspense fallback={null}>
            <RecentPosts clubId={club.id} />
          </Suspense>
        </>
      ) : (
        <DemoClubProfile
          club={{
            id: club.id,
            name: club.name,
            category: club.category,
            description: club.description,
            foundedYear: club.foundedYear,
            memberCount: club.memberCount,
            region: club.region,
            schoolName: club.schoolName,
            isIntercollegiate: club.isIntercollegiate,
            tags: club.tags,
          }}
        />
      )}
      <Suspense fallback={null}>
        <JoinArea club={club} />
      </Suspense>
    </>
  );
}

async function ActivityStats({ club }: { club: ClubDetail }) {
  const s = await getClubActivityStats(club.id);
  const items = [
    { label: "부원", value: `${club.memberCount}명` },
    { label: "최근 90일 활동", value: `${s.sessions90d}회` },
    {
      label: "평균 참여",
      value: s.avgParticipants == null ? "–" : `${s.avgParticipants}명`,
    },
  ];
  return (
    <section
      className="mt-2 bg-white px-5 py-4"
      aria-labelledby="activity-title"
    >
      <h2 id="activity-title" className="sr-only">
        활동 지표
      </h2>
      <dl className="grid grid-cols-3 divide-x divide-gray-100">
        {items.map((i) => (
          <div key={i.label} className="px-2 text-center first:pl-0 last:pr-0">
            <dt className="text-caption text-gray-500">{i.label}</dt>
            <dd className="mt-0.5 text-title font-bold text-gray-900 tabular">
              {i.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-caption text-gray-500">
        활동·참여 수치는 현장 Bump 인증 기록을 집계한 값이에요.
        {s.lastActivityAt && ` 마지막 활동 ${formatDate(s.lastActivityAt)}.`}
      </p>
    </section>
  );
}

async function RecentPosts({ clubId }: { clubId: string }) {
  const posts = await listClubPosts(clubId, 3);
  if (posts.length === 0) return null;
  return (
    <Section title="최근 활동" className="mt-2" flush>
      <ul className="flex flex-col gap-3 px-5">
        {posts.map((p) => (
          <li key={p.id}>
            <FeedCard post={p} showClub={false} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

async function JoinArea({ club }: { club: ClubDetail }) {
  if (!isSupabaseConfigured())
    return (
      <DemoClubCta
        clubId={club.id}
        clubName={club.name}
        recruiting={club.isRecruiting}
      />
    );
  const viewer = await getViewer();
  if (!viewer) {
    return (
      <StickyCta>
        <Button asChild size="lg" block>
          <Link href={`/login?next=/clubs/${club.slug}`}>
            로그인하고 가입 신청하기
          </Link>
        </Button>
      </StickyCta>
    );
  }
  const membership = viewer.clubs.find((c) => c.clubId === club.id);
  if (membership?.status === "approved") {
    return (
      <StickyCta>
        <p className="flex h-12 items-center justify-center gap-1.5 rounded-md bg-gray-100 text-label font-semibold text-gray-700">
          <Users className="size-4" aria-hidden />
          {membership.role === "member"
            ? "가입한 동아리예요"
            : "운영 중인 동아리예요"}
        </p>
      </StickyCta>
    );
  }
  if (membership?.status === "pending") {
    return (
      <StickyCta>
        <p className="flex h-12 items-center justify-center rounded-md bg-brand-50 text-label font-semibold text-brand-700">
          가입 신청을 검토하고 있어요
        </p>
      </StickyCta>
    );
  }
  if (!club.isRecruiting) {
    return (
      <StickyCta>
        <p className="text-center text-label text-gray-500">
          지금은 부원을 모집하지 않아요. 모집이 열리면 신청할 수 있어요.
        </p>
      </StickyCta>
    );
  }
  return (
    <StickyCta>
      <JoinSheet clubId={club.id} slug={club.slug} clubName={club.name} />
    </StickyCta>
  );
}

function DetailSkeleton() {
  return (
    <div className="bg-white px-5 py-5">
      <div className="flex gap-4">
        <Skeleton className="size-16 rounded-xl" />
        <div className="flex flex-1 flex-col gap-2 pt-1">
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
      <Skeleton className="mt-5 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-4/5" />
    </div>
  );
}
