import { CalendarClock, Handshake, UserPlus, Users } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Section } from "@/components/ui/section";
import { ListSkeleton } from "@/components/ui/skeleton";
import { formatDate, formatTime } from "@/lib/utils";
import { getClubDashboard } from "@/server/queries/org";
import { getViewer } from "@/server/viewer";
import { DemoManage } from "@/components/demo/demo-org";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "동아리 운영" };

export default function ManagePage() {
  return (
    <>
      <AppHeader title="동아리 운영" />
      <Suspense fallback={<ListSkeleton rows={5} />}>
        <Content />
      </Suspense>
    </>
  );
}

async function Content() {
  if (!isSupabaseConfigured()) return <DemoManage />;
  const viewer = await getViewer();
  if (!viewer) redirect("/login?next=/manage");
  if (viewer.context.kind !== "club") {
    const staff = viewer.clubs.filter(
      (c) => c.status === "approved" && c.role !== "member",
    );
    return (
      <div className="bg-white">
        <EmptyState
          icon={Users}
          title={
            staff.length
              ? "운영 모드로 전환해 주세요"
              : "운영 중인 동아리가 없어요"
          }
          description={
            staff.length
              ? "상단의 모드 전환에서 운영할 동아리를 선택하면 대시보드를 볼 수 있어요."
              : "동아리 운영진으로 임명되면 이곳에서 부원, Bump, 제휴를 관리할 수 있어요."
          }
        />
      </div>
    );
  }
  const d = await getClubDashboard(viewer.context.clubId);
  if (!d) return null;
  const inNegotiation =
    (d.partnershipCounts.proposed ?? 0) +
    (d.partnershipCounts.negotiating ?? 0);
  const running =
    (d.partnershipCounts.confirmed ?? 0) +
    (d.partnershipCounts.in_progress ?? 0);
  const reviewing =
    (d.partnershipCounts.report_submitted ?? 0) +
    (d.partnershipCounts.revision_requested ?? 0);

  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 py-5">
        <p className="text-caption font-semibold text-brand-700">운영 중</p>
        <h2 className="text-heading font-bold text-gray-900">
          {viewer.contextName}
        </h2>
        <dl className="mt-4 grid grid-cols-2 gap-2">
          <Tile icon={Users} label="부원" value={`${d.memberCount}명`} />
          <Tile
            icon={UserPlus}
            label="가입 신청 대기"
            value={`${d.pendingApplications}건`}
            highlight={d.pendingApplications > 0}
          />
          <Tile
            icon={Handshake}
            label="협의 중 제휴"
            value={`${inNegotiation}건`}
            highlight={inNegotiation > 0}
            href="/partnerships"
          />
          <Tile
            icon={CalendarClock}
            label="진행·검토 중 제휴"
            value={`${running + reviewing}건`}
            href="/partnerships"
          />
        </dl>
      </section>

      <Section title="최근 Bump 세션" description="세션별 참여 인증 인원" flush>
        {d.recentSessions.length === 0 ? (
          <EmptyState
            title="아직 Bump 세션이 없어요"
            description="활동 현장에서 Bump 세션을 열면 참여 인원이 자동으로 집계돼요."
            className="py-8"
          />
        ) : (
          <ul className="divide-y divide-gray-100">
            {d.recentSessions.map((s) => {
              const rate = s.expected
                ? Math.round((s.checkins / s.expected) * 100)
                : null;
              return (
                <li key={s.id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-body font-semibold text-gray-900">
                      {s.title}
                    </p>
                    <p className="mt-0.5 text-caption text-gray-500">
                      {formatDate(s.opensAt)} {formatTime(s.opensAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-body font-bold text-gray-900 tabular">
                      {s.checkins}
                      {s.expected ? (
                        <span className="font-normal text-gray-400">
                          /{s.expected}
                        </span>
                      ) : null}
                      명
                    </p>
                    {s.status === "scheduled" ? (
                      <Badge>예정</Badge>
                    ) : (
                      rate !== null && (
                        <p className="text-caption text-gray-500 tabular">
                          목표 대비 {rate}%
                        </p>
                      )
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Section>
      <p className="px-5 py-3 text-caption text-gray-500">
        부원 승인, Bump 세션 생성, 제휴 협의 화면은 다음 업데이트에서 순서대로
        열려요.
      </p>
    </div>
  );
}

function Tile({
  icon: Icon,
  label,
  value,
  highlight,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  highlight?: boolean;
  href?: string;
}) {
  const inner = (
    <>
      <dt className="flex items-center gap-1.5 text-caption text-gray-500">
        <Icon className="size-3.5" aria-hidden />
        {label}
      </dt>
      <dd
        className={`mt-1 text-title font-bold tabular ${highlight ? "text-brand-700" : "text-gray-900"}`}
      >
        {value}
      </dd>
    </>
  );
  return href ? (
    <Link
      href={href}
      className="rounded-md bg-gray-50 px-4 py-3 hover:bg-gray-100"
    >
      {inner}
    </Link>
  ) : (
    <div className="rounded-md bg-gray-50 px-4 py-3">{inner}</div>
  );
}
