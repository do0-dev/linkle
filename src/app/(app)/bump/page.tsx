import { CircleCheck, Clock, MapPinCheck } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { LoginPrompt } from "@/components/shared/login-prompt";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Section } from "@/components/ui/section";
import { ListSkeleton } from "@/components/ui/skeleton";
import { formatDate, formatTime } from "@/lib/utils";
import {
  getMyBumpStats,
  listMySessions,
  type SessionSummary,
} from "@/server/queries/member";
import { getViewer } from "@/server/viewer";
import { DemoBumpHome } from "@/components/demo/bump-home";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "Bump" };

export default function BumpPage() {
  return (
    <>
      <AppHeader title="Bump" />
      <Suspense fallback={<ListSkeleton rows={4} />}>
        <BumpContent />
      </Suspense>
    </>
  );
}

async function BumpContent() {
  if (!isSupabaseConfigured()) return <DemoBumpHome />;
  const viewer = await getViewer();
  if (!viewer) {
    return (
      <div className="bg-white">
        <LoginPrompt
          next="/bump"
          title="로그인하고 Bump 하세요"
          description="동아리 활동 현장에서 QR과 위치로 참여를 인증하고, 내 활동 기록을 쌓을 수 있어요."
        />
      </div>
    );
  }
  const [sessions, stats] = await Promise.all([
    listMySessions(viewer),
    getMyBumpStats(viewer),
  ]);
  const live = sessions.filter((s) => s.phase === "live");
  const upcoming = sessions
    .filter((s) => s.phase === "upcoming")
    .sort((a, b) => a.opensAt.localeCompare(b.opensAt));
  const past = sessions.filter((s) => s.phase === "past");

  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 py-5">
        <dl className="grid grid-cols-2 divide-x divide-gray-100">
          <div className="pr-4">
            <dt className="text-caption text-gray-500">누적 Bump</dt>
            <dd className="mt-0.5 text-display font-bold text-gray-900 tabular">
              {stats.total}
            </dd>
          </div>
          <div className="pl-4">
            <dt className="text-caption text-gray-500">최근 30일</dt>
            <dd className="mt-0.5 text-display font-bold text-gray-900 tabular">
              {stats.last30}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-caption text-gray-500">
          Bump는 활동 현장에서 운영진 화면의 QR과 현재 위치로 참여를 확인해요.
          위치는 인증 순간에만 쓰고 좌표는 저장하지 않아요.
        </p>
      </section>

      <Section title="지금 진행 중" flush>
        {live.length === 0 ? (
          <EmptyState
            icon={MapPinCheck}
            title="진행 중인 Bump 세션이 없어요"
            description="운영진이 활동 현장에서 세션을 시작하면 여기에 표시돼요."
            className="py-8"
          />
        ) : (
          <SessionList sessions={live} />
        )}
      </Section>

      {upcoming.length > 0 && (
        <Section title="예정된 활동" flush>
          <SessionList sessions={upcoming} />
        </Section>
      )}

      <Section title="최근 30일 기록" flush>
        {past.length === 0 ? (
          <EmptyState title="최근 기록이 없어요" className="py-8" />
        ) : (
          <SessionList sessions={past} />
        )}
      </Section>

      {viewer.clubs.filter((c) => c.status === "approved").length === 0 && (
        <div className="bg-white px-5 py-5">
          <p className="text-label text-gray-600">
            동아리에 가입하면 활동 현장에서 Bump 할 수 있어요.
          </p>
          <Button asChild variant="secondary" className="mt-3">
            <Link href="/explore?tab=clubs&recruiting=1">
              모집 중인 동아리 보기
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}

function SessionList({ sessions }: { sessions: SessionSummary[] }) {
  return (
    <ul className="divide-y divide-gray-100">
      {sessions.map((s) => (
        <li key={s.id} className="flex items-center gap-3 px-5 py-3.5">
          <div className="min-w-0 flex-1">
            <p className="truncate text-body font-semibold text-gray-900">
              {s.title}
            </p>
            <p className="mt-0.5 truncate text-caption text-gray-500">
              {s.clubName} · {formatDate(s.opensAt)} {formatTime(s.opensAt)}
              {s.placeName ? ` · ${s.placeName}` : ""}
            </p>
          </div>
          {s.myCheckin ? (
            <Badge tone="success" size="md">
              <CircleCheck className="size-3.5" aria-hidden />
              {s.myCheckin.method === "manual" ? "수동 인증" : "인증 완료"}
            </Badge>
          ) : s.active ? (
            <Badge tone="brand" size="md">
              진행 중
            </Badge>
          ) : s.status === "scheduled" ? (
            <Badge size="md">
              <Clock className="size-3.5" aria-hidden />
              예정
            </Badge>
          ) : (
            <Badge tone="outline" size="md">
              미참여
            </Badge>
          )}
        </li>
      ))}
    </ul>
  );
}
