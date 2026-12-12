import { ArrowRight, MapPinCheck } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { CampaignRow, ClubRow, RowList } from "@/components/shared/list-items";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { ListSkeleton, Skeleton } from "@/components/ui/skeleton";
import {
  listClubs,
  listFeedPosts,
  listOpenCampaigns,
} from "@/server/queries/public";
import { FeedCarousel } from "@/components/shared/feed";
import { ClubCarousel } from "@/components/shared/club-carousel";
import { LeagueMini } from "@/components/bump/league";
import { DemoRoleGate, type RoleKind } from "@/components/demo/role-gate";
import { getMemberHome } from "@/server/queries/member";
import { getViewer } from "@/server/viewer";
import { DemoGreeting } from "@/components/demo/demo-greeting";
import { DemoFeed } from "@/components/demo/demo-feed";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { formatDate, formatTime } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      <AppHeader showLogo />
      <Suspense fallback={<Skeleton className="m-5 h-20" />}>
        <Greeting />
      </Suspense>
      <div className="flex flex-col gap-2">
        {!isSupabaseConfigured() && (
          <DemoRoleGate roles={["club"]}>
            <LeagueMini title="우리 동아리 리그 순위" />
          </DemoRoleGate>
        )}
        <RoleSection roles={["guest", "club"]}>
          <Section
            title="마감 임박 협찬·제휴"
            description="업체가 지금 함께할 동아리를 찾고 있어요"
            moreHref="/partnerships"
            flush
          >
            <Suspense fallback={<ListSkeleton rows={3} />}>
              <Campaigns />
            </Suspense>
          </Section>
        </RoleSection>
        <RoleSection roles={["business"]}>
          <Section
            title="제휴 제안을 받는 동아리"
            description="활동 기록을 보고 직접 제안할 수 있어요"
            moreHref="/explore?tab=clubs"
            flush
          >
            <Suspense fallback={<ListSkeleton rows={4} />}>
              <PartnerClubs />
            </Suspense>
          </Section>
        </RoleSection>
        <RoleSection roles={["guest", "member"]}>
          <Section
            title="이런 동아리는 어때요"
            moreHref="/explore?tab=clubs"
            flush
          >
            <Suspense fallback={<Skeleton className="mx-5 h-56" />}>
              <RecruitingClubs />
            </Suspense>
          </Section>
        </RoleSection>
        <Section
          title="동아리 소식"
          description="내 동아리 소식이 먼저 보여요"
          flush
        >
          <Suspense fallback={<Skeleton className="mx-5 h-72" />}>
            <Feed />
          </Suspense>
        </Section>
      </div>
    </>
  );
}

/** 역할별로 필요한 섹션만 보여준다. 부원에게 협찬 캠페인은 보이지 않는다. */
function RoleSection({
  roles,
  children,
}: {
  roles: RoleKind[];
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured())
    return <DemoRoleGate roles={roles}>{children}</DemoRoleGate>;
  return (
    <Suspense fallback={null}>
      <ServerRoleGate roles={roles}>{children}</ServerRoleGate>
    </Suspense>
  );
}

async function ServerRoleGate({
  roles,
  children,
}: {
  roles: RoleKind[];
  children: React.ReactNode;
}) {
  const viewer = await getViewer();
  const kind: RoleKind = viewer ? viewer.context.kind : "guest";
  return roles.includes(kind) ? <>{children}</> : null;
}

async function Feed() {
  const posts = await listFeedPosts(8);
  if (posts.length === 0)
    return (
      <p className="px-5 text-label text-gray-500">
        아직 올라온 소식이 없어요.
      </p>
    );
  if (!isSupabaseConfigured()) return <DemoFeed posts={posts} />;
  return <FeedCarousel posts={posts} />;
}

async function PartnerClubs() {
  const clubs = (await listClubs({}, 12))
    .filter((c) => c.openToPartnerships)
    .slice(0, 4);
  return (
    <RowList>
      {clubs.map((c) => (
        <ClubRow key={c.id} club={c} />
      ))}
    </RowList>
  );
}

async function Greeting() {
  if (!isSupabaseConfigured()) return <DemoGreeting />;
  const viewer = await getViewer();
  if (!viewer) {
    return (
      <section className="border-b border-gray-150 bg-white px-5 pb-5 pt-4">
        <p className="text-heading font-bold text-navy-900">
          동아리와 업체를 잇고,
          <br />
          협찬의 실행을 증명합니다.
        </p>
        <p className="mt-2 text-label text-gray-600">
          가입하지 않아도 동아리와 협찬 캠페인을 둘러볼 수 있어요. 가입 신청과
          Bump 인증은 로그인 후 이용할 수 있어요.
        </p>
        <div className="mt-4 flex gap-2">
          <Button asChild>
            <Link href="/signup">시작하기</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/login">로그인</Link>
          </Button>
        </div>
      </section>
    );
  }

  const home = await getMemberHome(viewer);
  return (
    <section className="border-b border-gray-150 bg-white px-5 pb-5 pt-4">
      <p className="text-heading font-bold text-navy-900">
        {viewer.displayName}님, 안녕하세요
      </p>
      {!viewer.onboarded && (
        <Link
          href="/onboarding"
          className="mt-3 flex items-center justify-between rounded-md bg-brand-50 px-4 py-3 text-label font-semibold text-brand-700"
        >
          프로필을 완성하고 동아리 활동을 시작하세요
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      )}
      {home.nextSession ? (
        <Link
          href="/bump"
          className="mt-3 flex items-center gap-3 rounded-md border border-gray-200 px-4 py-3 hover:bg-gray-50"
        >
          <MapPinCheck className="size-5 shrink-0 text-brand-600" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-label font-semibold text-gray-900">
              {home.nextSession.title}
            </span>
            <span className="block text-caption text-gray-500">
              {home.nextSession.clubName} ·{" "}
              {formatDate(home.nextSession.opensAt)}{" "}
              {formatTime(home.nextSession.opensAt)}
            </span>
          </span>
          <span className="text-caption font-semibold text-brand-700">
            {home.nextSession.active ? "지금 Bump" : "예정"}
          </span>
        </Link>
      ) : (
        <p className="mt-1 text-label text-gray-600">
          {home.clubCount > 0
            ? `소속 동아리 ${home.clubCount}곳 · 예정된 Bump 세션이 없어요`
            : "아직 소속 동아리가 없어요. 관심 있는 동아리를 찾아보세요."}
        </p>
      )}
    </section>
  );
}

async function Campaigns() {
  const campaigns = await listOpenCampaigns({}, 3);
  const now = new Date();
  return (
    <RowList>
      {campaigns.map((c) => (
        <CampaignRow key={c.id} campaign={c} now={now} />
      ))}
    </RowList>
  );
}

async function RecruitingClubs() {
  const clubs = await listClubs({}, 12);
  // 모집 중인 동아리를 앞에
  const sorted = [...clubs].sort(
    (a, b) => Number(b.isRecruiting) - Number(a.isRecruiting),
  );
  return <ClubCarousel clubs={sorted.slice(0, 8)} label="추천 동아리" />;
}
