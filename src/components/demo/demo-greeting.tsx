"use client";

import {
  ArrowRight,
  ChevronRight,
  FileText,
  Handshake,
  QrCode,
  UserRoundPen,
  Users,
} from "lucide-react";
import Link from "next/link";
import { BumpGlyph } from "@/components/brand/bump-glyph";
import { LeagueMini } from "@/components/bump/league";
import { OrgAvatar } from "@/components/shared/org-avatar";
import { FillPhoto } from "@/components/shared/photo";
import { Skeleton } from "@/components/ui/skeleton";
import { businessById, CLUBS, clubById, MEMBER_ID } from "@/demo/directory";
import { isSessionOpen, pendingTerms } from "@/demo/engine";
import { DEMO_TRY_SESSION_ID } from "@/demo/initial";
import { useDemo } from "@/demo/store";
import type { DemoState } from "@/demo/types";
import { actorName } from "@/demo/viewer";
import { clubPhoto } from "@/lib/demo/media";
import { cn, formatDate, formatTime } from "@/lib/utils";
import { leagueRows } from "@/demo/league";
import { useNow } from "./use-now";

type Todo = {
  href: string;
  title: string;
  sub: string;
  icon: React.ReactNode;
  tone?: "brand";
};

export function DemoGreeting() {
  const { state } = useDemo();
  if (!state) return <Skeleton className="m-5 h-40" />;
  if (state.role.kind === "member") return <MemberGreeting state={state} />;
  return <OrgGreeting state={state} />;
}

function MemberGreeting({ state }: { state: DemoState }) {
  const now = useNow(15000);
  const myClubIds = state.memberships
    .filter((m) => m.userId === MEMBER_ID && m.status === "approved")
    .map((m) => m.clubId);
  const myClubs = CLUBS.filter((c) => myClubIds.includes(c.id));
  const rows = leagueRows(state, new Date(now), "week", "points");
  const bumped = new Set(
    state.checkins
      .filter((c) => c.userId === MEMBER_ID)
      .map((c) => c.sessionId),
  );
  const mySessions = state.sessions
    .filter((x) => myClubIds.includes(x.clubId) && x.status !== "cancelled")
    .sort((a, b) => a.opensAt.localeCompare(b.opensAt));
  const available = mySessions.filter(
    (x) => isSessionOpen(x, new Date(now)) && !bumped.has(x.id),
  );
  const schedule = mySessions
    .filter(
      (x) =>
        x.id !== DEMO_TRY_SESSION_ID &&
        new Date(x.closesAt).getTime() > now &&
        x.status !== "ended",
    )
    .slice(0, 3);
  const benefits = state.partnerships.filter(
    (p) =>
      myClubIds.includes(p.clubId) &&
      [
        "confirmed",
        "in_progress",
        "report_submitted",
        "revision_requested",
      ].includes(p.status),
  );

  return (
    <>
      <section className="bg-white pb-5 pt-4">
        <div className="px-5">
          <p className="text-heading font-bold text-gray-900">
            {actorName(state)}님, 안녕하세요
          </p>
        </div>

        {available[0] && (
          <Link
            href={`/bump/check/${available[0].id}`}
            className="mx-5 mt-3 flex items-center gap-3 rounded-lg bg-brand-600 px-4 py-3.5 text-white transition-colors hover:bg-brand-700"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15">
              <BumpGlyph className="size-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-body font-bold">
                지금 Bump 할 수 있어요
              </span>
              <span className="block truncate text-caption text-white/80">
                {clubById(available[0].clubId)?.name} · {available[0].title}
              </span>
            </span>
            <ArrowRight className="size-4 shrink-0" aria-hidden />
          </Link>
        )}

        <h2 className="mt-5 px-5 text-title font-bold text-gray-900">
          내 동아리
        </h2>
        {myClubs.length === 0 ? (
          <p className="mx-5 mt-2 rounded-md bg-gray-50 px-4 py-3 text-label text-gray-600">
            아직 소속 동아리가 없어요. 아래에서 모집 중인 동아리를 찾아보세요.
          </p>
        ) : (
          <ul className="no-scrollbar mt-3 flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5">
            {myClubs.map((c) => {
              const r = rows.find((x) => x.clubId === c.id);
              const next = mySessions.find(
                (x) => x.clubId === c.id && new Date(x.opensAt).getTime() > now,
              );
              const photo = clubPhoto(c.slug);
              return (
                <li
                  key={c.id}
                  className="w-[78%] max-w-[300px] shrink-0 snap-start"
                >
                  <Link
                    href={`/clubs/${c.slug}`}
                    className="block overflow-hidden rounded-lg border border-gray-150"
                  >
                    <div className="relative h-28 bg-gray-100">
                      {photo && <FillPhoto photo={photo} sizes="300px" />}
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent"
                      />
                      <p className="absolute bottom-2.5 left-3.5 text-title font-bold text-white">
                        {c.name}
                      </p>
                    </div>
                    <div className="px-3.5 py-3">
                      <p className="text-label text-gray-800">
                        이번 주{" "}
                        <b className="text-gray-900">{r?.rank ?? "-"}위</b> ·{" "}
                        {r?.points.toLocaleString("ko-KR") ?? 0}점
                      </p>
                      <p className="mt-0.5 truncate text-caption text-gray-500">
                        {next
                          ? `다음 활동 ${formatDate(next.opensAt)} ${formatTime(next.opensAt)} · ${next.title}`
                          : "예정된 활동이 아직 없어요"}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {schedule.length > 0 && (
        <section className="mt-2 bg-white px-5 py-5">
          <h2 className="text-title font-bold text-gray-900">다가오는 일정</h2>
          <ul className="mt-3 flex flex-col gap-3">
            {schedule.map((x) => {
              const d = new Date(x.opensAt);
              const live = isSessionOpen(x, new Date(now));
              return (
                <li key={x.id}>
                  <Link
                    href={
                      live
                        ? `/bump/check/${x.id}`
                        : `/clubs/${clubById(x.clubId)?.slug}`
                    }
                    className="flex items-center gap-3.5"
                  >
                    <span className="flex w-11 shrink-0 flex-col items-center rounded-md bg-gray-50 py-1.5">
                      <span className="text-[11px] font-semibold text-gray-500">
                        {d.toLocaleDateString("ko-KR", {
                          month: "numeric",
                          timeZone: "Asia/Seoul",
                        })}
                      </span>
                      <span className="text-title font-bold leading-tight tabular text-gray-900">
                        {d
                          .toLocaleDateString("ko-KR", {
                            day: "numeric",
                            timeZone: "Asia/Seoul",
                          })
                          .replace("일", "")}
                      </span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-label font-semibold text-gray-900">
                        {x.title}
                      </span>
                      <span className="block truncate text-caption text-gray-500">
                        {clubById(x.clubId)?.name} · {formatTime(x.opensAt)}
                        {x.placeName ? ` · ${x.placeName}` : ""}
                      </span>
                    </span>
                    {live && (
                      <span className="text-caption font-bold text-brand-700">
                        진행 중
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <LeagueMini />

      {benefits.length > 0 && (
        <section className="mt-2 bg-white px-5 py-5">
          <div className="flex items-baseline justify-between">
            <h2 className="text-title font-bold text-gray-900">
              우리 동아리 혜택
            </h2>
            <Link
              href="/partnerships"
              className="text-label font-medium text-gray-500 hover:text-gray-800"
            >
              전체
            </Link>
          </div>
          <ul className="mt-3 flex flex-col gap-2">
            {benefits.map((p) => {
              const b = businessById(p.businessId);
              const t = state.terms.find((x) => x.id === p.currentTermsId);
              return (
                <li key={p.id}>
                  <Link
                    href="/partnerships"
                    className="flex items-center gap-3 rounded-lg border border-gray-150 px-3.5 py-3"
                  >
                    <OrgAvatar name={b?.name ?? ""} tone="business" size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-label font-semibold text-gray-900">
                        {t?.sponsoredItems ?? p.title}
                      </span>
                      <span className="block truncate text-caption text-gray-500">
                        {b?.name} · {clubById(p.clubId)?.name} 부원 혜택
                      </span>
                    </span>
                    <ChevronRight
                      className="size-4 shrink-0 text-gray-400"
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}

function OrgGreeting({ state }: { state: DemoState }) {
  const role = state.role;
  const isClub = role.kind === "club";
  const side = isClub ? "club" : "business";
  const name = actorName(state);
  const club = role.kind === "club" ? clubById(role.clubId) : null;
  const biz = role.kind === "business" ? businessById(role.businessId) : null;
  const orgName = club?.name ?? biz?.name ?? "";
  const photo = club ? clubPhoto(club.slug) : null;

  const mine = state.partnerships.filter((p) =>
    role.kind === "club"
      ? p.clubId === role.clubId
      : role.kind === "business" && p.businessId === role.businessId,
  );
  const counterpart = (p: (typeof mine)[number]) =>
    (isClub ? businessById(p.businessId)?.name : clubById(p.clubId)?.name) ??
    "상대";

  const todos: Todo[] = [];
  for (const p of mine) {
    const t = pendingTerms(state, p.id);
    if (t && t.proposedBy !== side) {
      todos.push({
        href: `/partnerships/${p.id}`,
        title: `${counterpart(p)}의 조건 제안에 답해주세요`,
        sub: p.title,
        icon: <Handshake className="size-4" aria-hidden />,
        tone: "brand",
      });
      continue;
    }
    if (
      isClub &&
      (p.status === "in_progress" || p.status === "revision_requested")
    ) {
      const r = state.reports.find((x) => x.partnershipId === p.id);
      todos.push({
        href: `/partnerships/${p.id}`,
        title:
          p.status === "revision_requested"
            ? "수정 요청받은 리포트를 고쳐 다시 제출하세요"
            : r?.status === "draft"
              ? "작성 중인 성과 리포트를 마무리하세요"
              : "성과 리포트를 작성하세요",
        sub: `${counterpart(p)} · ${p.title}`,
        icon: <FileText className="size-4" aria-hidden />,
      });
    }
    if (!isClub && p.status === "report_submitted") {
      todos.push({
        href: `/partnerships/${p.id}/report`,
        title: `${counterpart(p)}의 성과 리포트를 검토하세요`,
        sub: p.title,
        icon: <FileText className="size-4" aria-hidden />,
        tone: "brand",
      });
    }
  }
  const pendingApps =
    role.kind === "club"
      ? state.memberships.filter(
          (m) => m.clubId === role.clubId && m.status === "pending",
        ).length
      : 0;
  if (pendingApps > 0)
    todos.push({
      href: "/manage",
      title: `가입 신청 ${pendingApps}건을 검토하세요`,
      sub: "승인하면 Bump 세션에 참여할 수 있어요",
      icon: <Users className="size-4" aria-hidden />,
    });
  const liveSession =
    role.kind === "club"
      ? state.sessions.find(
          (s) =>
            s.clubId === role.clubId &&
            s.status === "active" &&
            s.id !== DEMO_TRY_SESSION_ID,
        )
      : null;
  if (liveSession)
    todos.unshift({
      href: `/bump/sessions/${liveSession.id}`,
      title: "진행 중인 Bump 세션의 QR을 띄우세요",
      sub: liveSession.title,
      icon: <QrCode className="size-4" aria-hidden />,
      tone: "brand",
    });

  const active = mine.filter((p) =>
    [
      "confirmed",
      "in_progress",
      "report_submitted",
      "revision_requested",
    ].includes(p.status),
  ).length;
  const negotiating = mine.filter(
    (p) => p.status === "proposed" || p.status === "negotiating",
  ).length;
  const members =
    role.kind === "club"
      ? state.memberships.filter(
          (m) => m.clubId === role.clubId && m.status === "approved",
        ).length
      : null;

  const stats = [
    { label: "진행 중 제휴", value: `${active}건` },
    { label: "협의 중", value: `${negotiating}건` },
    members != null
      ? { label: "부원", value: `${members}명` }
      : {
          label: "완료",
          value: `${mine.filter((p) => p.status === "completed").length}건`,
        },
  ];

  return (
    <section className="border-b border-gray-150 bg-white pb-5">
      {photo ? (
        <div className="relative h-40 w-full overflow-hidden bg-navy-900">
          <FillPhoto
            photo={photo}
            sizes="(max-width: 640px) 100vw, 640px"
            priority
            className="opacity-80"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/40 to-transparent"
          />
          <div className="absolute inset-x-5 bottom-4 text-white">
            <p className="text-caption font-semibold text-white/80">
              {orgName} 운영진
            </p>
            <p className="text-heading font-bold">{name}님, 안녕하세요</p>
          </div>
        </div>
      ) : (
        <div className="px-5 pt-4">
          <p className="text-caption font-semibold text-brand-700">
            {isClub ? `${orgName} 운영진` : `${orgName} · 제휴업체`}
          </p>
          <p className="text-heading font-bold text-navy-900">
            {name}님, 안녕하세요
          </p>
        </div>
      )}

      {isClub && club ? (
        <nav
          aria-label="동아리 관리"
          className="mx-5 mt-4 grid grid-cols-4 gap-1"
        >
          {[
            {
              href: "/manage",
              label: "부원 관리",
              icon: <Users className="size-5" aria-hidden />,
              badge: pendingApps,
            },
            {
              href: `/clubs/${club.slug}`,
              label: "프로필",
              icon: <UserRoundPen className="size-5" aria-hidden />,
              badge: 0,
            },
            {
              href: "/bump",
              label: "Bump 세션",
              icon: <QrCode className="size-5" aria-hidden />,
              badge: 0,
            },
            {
              href: "/partnerships",
              label: "제휴 관리",
              icon: <Handshake className="size-5" aria-hidden />,
              badge: negotiating,
            },
          ].map((q) => (
            <Link
              key={q.label}
              href={q.href}
              className="relative flex flex-col items-center gap-1.5 rounded-md py-2.5 text-caption font-medium text-gray-700 hover:bg-gray-50"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-gray-100 text-gray-700">
                {q.icon}
              </span>
              {q.label}
              {q.badge > 0 && (
                <span className="absolute right-3 top-1.5 flex min-w-4 items-center justify-center rounded-full bg-[#e5484d] px-1 text-[10px] font-bold text-white">
                  {q.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>
      ) : (
        <dl className="mx-5 mt-4 grid grid-cols-3 divide-x divide-gray-100 rounded-lg border border-gray-150 py-3">
          {stats.map((s) => (
            <div key={s.label} className="px-2 text-center">
              <dt className="text-caption text-gray-500">{s.label}</dt>
              <dd className="mt-0.5 text-title font-bold text-gray-900 tabular">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-4 px-5">
        <h2 className="text-label font-bold text-gray-900">
          지금 할 일{" "}
          {todos.length > 0 && (
            <span className="text-brand-700">{todos.length}</span>
          )}
        </h2>
        {todos.length === 0 ? (
          <p className="mt-2 rounded-md bg-gray-50 px-4 py-3 text-label text-gray-600">
            밀린 일이 없어요. 새 협찬 캠페인을 둘러보세요.
          </p>
        ) : (
          <ul className="mt-2 flex flex-col gap-2">
            {todos.slice(0, 4).map((t) => (
              <li key={t.href + t.title}>
                <Link
                  href={t.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md border px-3.5 py-3 transition-colors",
                    t.tone === "brand"
                      ? "border-brand-100 bg-brand-50 hover:bg-brand-100"
                      : "border-gray-150 hover:bg-gray-50",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full",
                      t.tone === "brand"
                        ? "bg-brand-600 text-white"
                        : "bg-gray-100 text-gray-600",
                    )}
                  >
                    {t.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-label font-semibold text-gray-900">
                      {t.title}
                    </span>
                    <span className="block truncate text-caption text-gray-500">
                      {t.sub}
                    </span>
                  </span>
                  <ChevronRight
                    className="size-4 shrink-0 text-gray-400"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
        {isClub && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href="/bump/sessions/new"
              className="flex h-11 items-center justify-center gap-1.5 rounded-md bg-navy-900 text-label font-semibold text-white hover:bg-navy-800"
            >
              <QrCode className="size-4" aria-hidden />
              Bump 세션 열기
            </Link>
            <Link
              href="/explore?tab=campaigns"
              className="flex h-11 items-center justify-center gap-1.5 rounded-md border border-gray-200 text-label font-semibold text-gray-800 hover:bg-gray-50"
            >
              <Handshake className="size-4" aria-hidden />
              협찬 찾기
            </Link>
          </div>
        )}
        {!isClub && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href="/biz/campaigns/new"
              className="flex h-11 items-center justify-center rounded-md bg-navy-900 text-label font-semibold text-white hover:bg-navy-800"
            >
              캠페인 등록하기
            </Link>
            <Link
              href="/explore?tab=clubs"
              className="flex h-11 items-center justify-center rounded-md border border-gray-200 text-label font-semibold text-gray-800 hover:bg-gray-50"
            >
              동아리 찾기
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
