import { ChevronRight, LogOut, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { LoginPrompt } from "@/components/shared/login-prompt";
import { OrgAvatar, PersonAvatar } from "@/components/shared/org-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { ListSkeleton } from "@/components/ui/skeleton";
import { signOut } from "@/server/actions/auth";
import { getMyBumpStats } from "@/server/queries/member";
import { getViewer } from "@/server/viewer";
import { DemoMy } from "@/components/demo/demo-my";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "MY" };

const ROLE_LABEL = {
  owner: "회장",
  manager: "운영진",
  member: "부원",
} as const;
const BIZ_ROLE_LABEL = {
  owner: "대표",
  manager: "매니저",
  staff: "담당자",
} as const;

export default function MyPage() {
  return (
    <>
      <AppHeader title="MY" />
      <Suspense fallback={<ListSkeleton rows={5} />}>
        <Content />
      </Suspense>
    </>
  );
}

async function Content() {
  if (!isSupabaseConfigured()) return <DemoMy />;
  const viewer = await getViewer();
  if (!viewer) {
    return (
      <div className="bg-white">
        <LoginPrompt
          next="/my"
          title="로그인이 필요해요"
          description="내 동아리, 활동 기록, 알림을 한곳에서 확인할 수 있어요."
        />
      </div>
    );
  }
  const stats = await getMyBumpStats(viewer);
  const approved = viewer.clubs.filter((c) => c.status === "approved");
  const pending = viewer.clubs.filter((c) => c.status === "pending");

  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 py-5">
        <div className="flex items-center gap-3">
          <PersonAvatar
            name={viewer.displayName}
            className="size-14 text-title"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-title font-bold text-gray-900">
                {viewer.displayName}
              </p>
              {viewer.isAdmin && (
                <Badge tone="navy">
                  <ShieldCheck className="size-3" aria-hidden />
                  관리자
                </Badge>
              )}
            </div>
            <p className="truncate text-label text-gray-500">{viewer.email}</p>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link href="/my/profile">프로필 수정</Link>
          </Button>
        </div>
        {!viewer.onboarded && (
          <Link
            href="/onboarding"
            className="mt-4 block rounded-md bg-brand-50 px-4 py-3 text-label font-semibold text-brand-700"
          >
            프로필 설정을 마치면 동아리 가입 신청과 Bump를 시작할 수 있어요 →
          </Link>
        )}
        <dl className="mt-5 grid grid-cols-3 divide-x divide-gray-100 rounded-md bg-gray-50 py-3">
          <Stat label="소속 동아리" value={approved.length} />
          <Stat label="누적 Bump" value={stats.total} />
          <Stat label="최근 30일" value={stats.last30} />
        </dl>
      </section>

      <Section title="내 동아리" flush>
        {approved.length + pending.length === 0 ? (
          <div className="px-5 pb-1">
            <p className="text-label text-gray-500">
              아직 소속 동아리가 없어요.
            </p>
            <Button asChild variant="secondary" size="sm" className="mt-3">
              <Link href="/explore?tab=clubs&recruiting=1">
                모집 중인 동아리 찾기
              </Link>
            </Button>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {[...approved, ...pending].map((c) => (
              <li key={c.clubId}>
                <Link
                  href={`/clubs/${c.slug}`}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50"
                >
                  <OrgAvatar name={c.name} tone={c.category} size="sm" />
                  <span className="min-w-0 flex-1 truncate text-body font-medium text-gray-900">
                    {c.name}
                  </span>
                  {c.status === "pending" ? (
                    <Badge tone="warning">승인 대기</Badge>
                  ) : (
                    <Badge tone={c.role === "member" ? "neutral" : "brand"}>
                      {ROLE_LABEL[c.role]}
                    </Badge>
                  )}
                  <ChevronRight className="size-4 text-gray-400" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>

      {viewer.businesses.length > 0 && (
        <Section title="내 업체" flush>
          <ul className="divide-y divide-gray-100">
            {viewer.businesses.map((b) => (
              <li key={b.businessId}>
                <Link
                  href={`/businesses/${b.slug}`}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50"
                >
                  <OrgAvatar name={b.name} tone="business" size="sm" />
                  <span className="min-w-0 flex-1 truncate text-body font-medium text-gray-900">
                    {b.name}
                  </span>
                  <Badge>{BIZ_ROLE_LABEL[b.role]}</Badge>
                  <ChevronRight className="size-4 text-gray-400" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section flush>
        <ul className="divide-y divide-gray-100">
          <MenuLink href="/notifications" label="알림" />
          <MenuLink href="/legal/terms" label="이용약관" />
          <MenuLink
            href="/legal/privacy"
            label="개인정보 처리방침 · 위치정보 안내"
          />
        </ul>
        <form action={signOut} className="px-5 pt-3">
          <Button
            type="submit"
            variant="ghost"
            size="sm"
            className="-ml-2 text-gray-500"
          >
            <LogOut aria-hidden />
            로그아웃
          </Button>
        </form>
      </Section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="text-center">
      <dt className="text-caption text-gray-500">{label}</dt>
      <dd className="mt-0.5 text-title font-bold text-gray-900 tabular">
        {value}
      </dd>
    </div>
  );
}

function MenuLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="flex h-12 items-center justify-between px-5 text-body text-gray-800 hover:bg-gray-50"
      >
        {label}
        <ChevronRight className="size-4 text-gray-400" aria-hidden />
      </Link>
    </li>
  );
}
