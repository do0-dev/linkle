"use client";

import {
  ArrowRight,
  ChevronRight,
  FileText,
  Handshake,
  MapPinCheck,
  QrCode,
  Users,
} from "lucide-react";
import Link from "next/link";
import { ClubThumb } from "@/components/shared/club-thumb";
import { FillPhoto } from "@/components/shared/photo";
import { Skeleton } from "@/components/ui/skeleton";
import { businessById, CLUBS, clubById, MEMBER_ID } from "@/demo/directory";
import { isSessionOpen, pendingTerms } from "@/demo/engine";
import { DEMO_TRY_SESSION_ID } from "@/demo/initial";
import { useDemo } from "@/demo/store";
import type { DemoState } from "@/demo/types";
import { actorName } from "@/demo/viewer";
import { clubPhoto } from "@/lib/demo/media";
import { cn } from "@/lib/utils";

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
  const name = actorName(state);
  const myClubIds = state.memberships
    .filter((m) => m.userId === MEMBER_ID && m.status === "approved")
    .map((m) => m.clubId);
  const myClubs = CLUBS.filter((c) => myClubIds.includes(c.id));
  const live = state.sessions.filter(
    (s) => myClubIds.includes(s.clubId) && isSessionOpen(s),
  );
  const done = state.checkins.some(
    (c) => c.sessionId === DEMO_TRY_SESSION_ID && c.userId === MEMBER_ID,
  );
  const myCheckins = state.checkins.filter(
    (c) => c.userId === MEMBER_ID,
  ).length;

  return (
    <section className="border-b border-gray-150 bg-white px-5 pb-5 pt-4">
      <p className="text-caption font-semibold text-brand-700">일반 부원</p>
      <p className="text-heading font-bold text-navy-900">
        {name}님, 안녕하세요
      </p>
      <p className="mt-1 text-label text-gray-600">
        소속 동아리 {myClubs.length}곳 · Bump 참여 {myCheckins}회
      </p>

      {live.length > 0 && (
        <Link
          href={`/bump/check/${live[0].id}`}
          className="mt-4 flex items-center gap-3 rounded-lg bg-brand-600 px-4 py-4 text-white shadow-sm transition-colors hover:bg-brand-700"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15">
            <MapPinCheck className="size-5" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-body font-bold">
              {done && live[0].id === DEMO_TRY_SESSION_ID
                ? "Bump 완료! 기록 보기"
                : "지금 Bump 해보기"}
            </span>
            <span className="block truncate text-caption text-white/80">
              {live[0].title} · 현장 QR과 위치로 참여 인증
            </span>
          </span>
          <ArrowRight className="size-4 shrink-0" aria-hidden />
        </Link>
      )}

      {myClubs.length > 0 && (
        <ul className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5">
          {myClubs.map((c) => (
            <li key={c.id}>
              <Link
                href={`/clubs/${c.slug}`}
                className="flex items-center gap-2 rounded-full border border-gray-200 py-1 pl-1 pr-3 text-label font-semibold text-gray-800 hover:bg-gray-50"
              >
                <ClubThumb
                  slug={c.slug}
                  name={c.name}
                  category={c.category}
                  size="sm"
                  round
                  className="size-7"
                />
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Guide />
    </section>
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
        <Guide />
      </div>
    </section>
  );
}

function Guide() {
  return (
    <details className="group mt-3 rounded-md border border-gray-200 px-4 py-3 text-label text-gray-700">
      <summary className="cursor-pointer list-none font-semibold text-gray-900 marker:hidden">
        체험 가이드{" "}
        <span className="font-normal text-gray-500">
          — 역할 버튼으로 바꿔가며 해보세요
        </span>
      </summary>
      <ol className="mt-2 flex list-decimal flex-col gap-1.5 pl-4">
        <li>
          <b>페어웨이 운영진(김도영)</b>: 할 일 → “스윙랩 겨울 정기 라운딩”
          리포트 작성·제출
        </li>
        <li>
          <b>스윙랩 스크린골프(최서은)</b>: 제출된 리포트 검토 → 승인 또는 수정
          요청
        </li>
        <li>
          <b>부원(이지훈)</b>: 홈의 “지금 Bump 해보기” → 위치 확인 → QR 확인 →
          참여 인증
        </li>
        <li>
          <b>새벽달리기 운영진</b>: 핏온의 제안을 수락하거나 조건을 수정해 협의
        </li>
        <li>
          <b>운영진</b>: Bump 세션 열기 → 발표 화면에 QR 띄우기 → 휴대폰으로
          스캔
        </li>
      </ol>
      <p className="mt-2 flex gap-3 text-caption">
        <Link href="/about" className="font-semibold text-brand-700 underline-offset-2 hover:underline">
          서비스 소개
        </Link>
        <Link href="/about/bump" className="font-semibold text-brand-700 underline-offset-2 hover:underline">
          Bump 인증 방식
        </Link>
      </p>
    </details>
  );
}
