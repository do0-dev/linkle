"use client";

import { CircleCheck, Clock, MapPinCheck, Plus } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Section } from "@/components/ui/section";
import { ListSkeleton } from "@/components/ui/skeleton";
import { clubById, MEMBER_ID } from "@/demo/directory";
import { isSessionOpen } from "@/demo/engine";
import { useDemo } from "@/demo/store";
import type { DemoState, DSession } from "@/demo/types";
import { formatDate, formatTime } from "@/lib/utils";
import { SwitchRoleButton } from "./partnership-detail";
import { useNow } from "./use-now";

function phaseOf(s: DSession, now: number) {
  if (isSessionOpen(s, new Date(now))) return "live";
  if (s.status === "scheduled" && new Date(s.closesAt).getTime() > now)
    return "upcoming";
  return "past";
}

export function DemoBumpHome() {
  const { state } = useDemo();
  if (!state) return <ListSkeleton rows={4} />;
  if (state.role.kind === "club")
    return <StaffBump s={state} clubId={state.role.clubId} />;
  if (state.role.kind === "business") {
    return (
      <div className="bg-white">
        <EmptyState
          icon={MapPinCheck}
          title="Bump는 동아리 활동 현장 인증이에요"
          description="업체는 제휴 리포트에서 참여 인원 집계(자동·수동 구분)만 확인해요. 개인 위치나 명단은 제공되지 않아요."
          action={
            <SwitchRoleButton
              ctx={{ kind: "member" }}
              label="부원으로 Bump 체험하기"
            />
          }
        />
      </div>
    );
  }
  return <MemberBump s={state} />;
}

function MemberBump({ s }: { s: DemoState }) {
  const now = useNow();
  const myClubs = s.memberships
    .filter((m) => m.userId === MEMBER_ID && m.status === "approved")
    .map((m) => m.clubId);
  const sessions = s.sessions
    .filter((x) => myClubs.includes(x.clubId) && x.status !== "cancelled")
    .sort((a, b) => b.opensAt.localeCompare(a.opensAt));
  const mine = s.checkins.filter((c) => c.userId === MEMBER_ID);
  const live = sessions.filter((x) => phaseOf(x, now) === "live");
  const upcoming = sessions.filter((x) => phaseOf(x, now) === "upcoming");
  const past = sessions.filter((x) => phaseOf(x, now) === "past");

  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 py-5">
        <dl className="grid grid-cols-2 divide-x divide-gray-100">
          <div className="pr-4">
            <dt className="text-caption text-gray-500">누적 Bump</dt>
            <dd className="mt-0.5 text-display font-bold text-gray-900 tabular">
              {mine.length}
            </dd>
          </div>
          <div className="pl-4">
            <dt className="text-caption text-gray-500">참여율 (최근 활동)</dt>
            <dd className="mt-0.5 text-display font-bold text-gray-900 tabular">
              {past.length
                ? Math.round(
                    (past.filter((x) => mine.some((c) => c.sessionId === x.id))
                      .length /
                      past.length) *
                      100,
                  )
                : 0}
              %
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-caption text-gray-500">
          활동 현장에서 운영진 화면의 QR과 현재 위치로 참여를 확인해요. 위치는
          인증 순간에만 쓰고 좌표는 저장하지 않아요.
        </p>
      </section>
      <Section title="지금 진행 중" flush>
        {live.length === 0 ? (
          <EmptyState title="진행 중인 세션이 없어요" className="py-8" />
        ) : (
          <List s={s} items={live} member />
        )}
      </Section>
      {upcoming.length > 0 && (
        <Section title="예정된 활동" flush>
          <List s={s} items={upcoming} member />
        </Section>
      )}
      <Section title="지난 활동" flush>
        {past.length === 0 ? (
          <EmptyState title="기록이 없어요" className="py-8" />
        ) : (
          <List s={s} items={past} member />
        )}
      </Section>
    </div>
  );
}

function StaffBump({ s, clubId }: { s: DemoState; clubId: string }) {
  const now = useNow();
  const sessions = s.sessions
    .filter((x) => x.clubId === clubId && !x.external)
    .sort((a, b) => b.opensAt.localeCompare(a.opensAt));
  const pendingManual = s.manualRequests.filter(
    (r) => r.clubId === clubId && r.status === "pending",
  ).length;
  return (
    <div className="flex flex-col gap-2">
      <section className="flex items-center justify-between gap-3 bg-white px-5 py-4">
        <div>
          <p className="text-title font-bold text-gray-900">
            {clubById(clubId)?.name} Bump 세션
          </p>
          <p className="text-label text-gray-500">
            {pendingManual > 0
              ? `수동 확인 요청 ${pendingManual}건이 기다리고 있어요`
              : "활동 현장에서 세션을 열고 QR을 띄워요"}
          </p>
        </div>
        <Button asChild>
          <Link href="/bump/sessions/new">
            <Plus aria-hidden />새 세션
          </Link>
        </Button>
      </section>
      <Section title="세션" flush>
        {sessions.length === 0 ? (
          <EmptyState title="아직 세션이 없어요" className="py-8" />
        ) : (
          <ul className="divide-y divide-gray-100">
            {sessions.map((x) => {
              const ph = phaseOf(x, now);
              const count = s.checkins.filter(
                (c) => c.sessionId === x.id,
              ).length;
              return (
                <li key={x.id}>
                  <Link
                    href={`/bump/sessions/${x.id}`}
                    className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-body font-semibold text-gray-900">
                        {x.title}
                      </p>
                      <p className="mt-0.5 truncate text-caption text-gray-500">
                        {formatDate(x.opensAt)} {formatTime(x.opensAt)}
                        {x.placeName ? ` · ${x.placeName}` : ""}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-body font-bold tabular text-gray-900">
                        {count}
                        {x.expected ? (
                          <span className="font-normal text-gray-400">
                            /{x.expected}
                          </span>
                        ) : null}
                        명
                      </p>
                      {ph === "live" ? (
                        <Badge tone="brand">진행 중</Badge>
                      ) : ph === "upcoming" ? (
                        <Badge>예정</Badge>
                      ) : (
                        <Badge tone="outline">종료</Badge>
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </Section>
    </div>
  );
}

function List({
  s,
  items,
  member,
}: {
  s: DemoState;
  items: DSession[];
  member?: boolean;
}) {
  const now = useNow();
  return (
    <ul className="divide-y divide-gray-100">
      {items.map((x) => {
        const ck = s.checkins.find(
          (c) => c.sessionId === x.id && c.userId === MEMBER_ID,
        );
        const ph = phaseOf(x, now);
        return (
          <li key={x.id} className="flex items-center gap-3 px-5 py-3.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-body font-semibold text-gray-900">
                {x.title}
              </p>
              <p className="mt-0.5 truncate text-caption text-gray-500">
                {clubById(x.clubId)?.name} · {formatDate(x.opensAt)}{" "}
                {formatTime(x.opensAt)}
                {x.placeName ? ` · ${x.placeName}` : ""}
              </p>
            </div>
            {ck ? (
              <Badge tone="success" size="md">
                <CircleCheck className="size-3.5" aria-hidden />
                {ck.method === "manual" ? "수동 인증" : "인증 완료"}
              </Badge>
            ) : member && ph === "live" ? (
              <Button asChild size="sm">
                <Link href={`/bump/check/${x.id}`}>Bump 하기</Link>
              </Button>
            ) : ph === "upcoming" ? (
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
        );
      })}
    </ul>
  );
}
