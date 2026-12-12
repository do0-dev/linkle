"use client";

import {
  motionSupport,
  requestMotionPermission,
  useMotionSeen,
  useShake,
} from "@/components/bump/use-shake";
import { CircleCheck, Clock, MapPinCheck, Plus, Vibrate } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Section } from "@/components/ui/section";
import { ListSkeleton } from "@/components/ui/skeleton";
import { clubById, MEMBER_ID, personName } from "@/demo/directory";
import { isSessionOpen } from "@/demo/engine";
import { useDemo } from "@/demo/store";
import type { DemoState, DSession } from "@/demo/types";
import { formatDate, formatTime } from "@/lib/utils";
import { SwitchRoleButton } from "./partnership-detail";
import { useNow } from "./use-now";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BumpGlyph } from "@/components/brand/bump-glyph";
import { LeagueMini } from "@/components/bump/league";
import { OrgAvatar, PersonAvatar } from "@/components/shared/org-avatar";
import { BottomSheet } from "@/components/ui/sheet";
import { bumpedWith, myBumpStats } from "@/demo/league";
import { POINTS_PER_BUMP } from "@/lib/domain/league";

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
  const now = useNow(15000);
  const router = useRouter();
  const [pick, setPick] = useState(false);
  const myClubs = s.memberships
    .filter((m) => m.userId === MEMBER_ID && m.status === "approved")
    .map((m) => m.clubId);
  const sessions = s.sessions
    .filter((x) => myClubs.includes(x.clubId) && x.status !== "cancelled")
    .sort((a, b) => a.opensAt.localeCompare(b.opensAt));
  const live = sessions.filter((x) => phaseOf(x, now) === "live");
  const upcoming = sessions.filter((x) => phaseOf(x, now) === "upcoming");
  const me = myBumpStats(s, new Date(now));
  const doneIds = new Set(me.recent.map((c) => c.sessionId));
  const available = live.filter((x) => !doneIds.has(x.id));

  // 함께 Bump 한 친구들 (내가 Bump 한 세션의 다른 참여자)
  const friends = new Map<string, number>();
  for (const c of me.recent)
    for (const o of bumpedWith(s, c.sessionId))
      friends.set(o.userId, (friends.get(o.userId) ?? 0) + 1);
  const friendList = [...friends.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  const go = () => {
    if (available.length === 1) router.push(`/bump/check/${available[0].id}`);
    else if (available.length > 1) setPick(true);
  };

  // 흔들어서 Bump: 이 화면에서 폰을 흔들면 열려 있는 활동으로 바로 인증을 시작한다
  const shakeable = available.filter((x) => x.allowShake !== false);
  const [support] = useState(() => motionSupport());
  const [granted, setGranted] = useState(false);
  // 센서 값이 들어오는 기기(대부분의 Android)는 바로 듣고, 값이 없으면(iOS 권한 전) 켜기 버튼을 보여준다
  const listening = shakeable.length > 0 && support !== "unsupported";
  const seen = useMotionSeen(listening);
  const active = seen || granted;
  useShake(listening, () => {
    if (shakeable.length === 1)
      router.push(`/bump/check/${shakeable[0].id}?via=shake`);
    else setPick(true);
  });

  return (
    <div className="flex flex-col gap-2 pb-4">
      <section className="bg-white px-5 pb-6 pt-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-label font-semibold text-gray-500">
              이번 주 나의 Bump
            </p>
            <p className="mt-0.5 text-[32px] font-bold leading-none tracking-tight text-gray-900 tabular">
              {me.thisWeek}
              <span className="ml-1 text-title font-semibold text-gray-500">
                회
              </span>
            </p>
          </div>
          <dl className="flex gap-4 text-right">
            <div>
              <dt className="text-caption text-gray-500">획득 점수</dt>
              <dd className="text-body font-bold tabular text-gray-900">
                {me.points}점
              </dd>
            </div>
            <div>
              <dt className="text-caption text-gray-500">연속 활동</dt>
              <dd className="text-body font-bold tabular text-gray-900">
                {me.streak}주
              </dd>
            </div>
            <div>
              <dt className="text-caption text-gray-500">누적</dt>
              <dd className="text-body font-bold tabular text-gray-900">
                {me.total}회
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 flex flex-col items-center">
          <button
            type="button"
            onClick={go}
            disabled={available.length === 0}
            aria-label={
              available.length > 0
                ? "Bump 하기"
                : "지금은 Bump 할 활동이 없어요"
            }
            className="group relative flex size-[148px] items-center justify-center rounded-full bg-brand-600 text-white shadow-[0_18px_40px_-18px_rgb(0_84_233/0.8)] transition-transform active:scale-95 disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none"
          >
            {available.length > 0 && (
              <span
                aria-hidden
                className="bump-ring absolute inset-0 rounded-full"
              />
            )}
            <span className="flex flex-col items-center gap-1.5">
              <BumpGlyph className="size-12" />
              <span className="text-body font-bold">Bump</span>
            </span>
          </button>
          {shakeable.length > 0 &&
            (active || support === "needs-permission") && (
              <p className="mt-3 flex items-center gap-1.5 text-caption font-semibold text-brand-700">
                <Vibrate className="size-3.5" aria-hidden />
                {active ? (
                  "폰을 흔들어도 Bump 돼요"
                ) : (
                  <button
                    type="button"
                    className="underline underline-offset-2"
                    onClick={async () =>
                      setGranted(await requestMotionPermission())
                    }
                  >
                    흔들어서 Bump 켜기
                  </button>
                )}
              </p>
            )}
          <p className="mt-4 text-center text-label text-gray-600">
            {available.length > 0 ? (
              <>
                <b className="text-gray-900">
                  {clubById(available[0].clubId)?.name}
                </b>{" "}
                {available[0].title}
                {available.length > 1 ? ` 외 ${available.length - 1}개` : ""} ·
                지금 참여할 수 있어요
              </>
            ) : live.length > 0 ? (
              "진행 중인 활동은 모두 Bump 했어요"
            ) : upcoming[0] ? (
              `다음 활동: ${formatDate(upcoming[0].opensAt)} ${formatTime(upcoming[0].opensAt)} ${upcoming[0].title}`
            ) : (
              "지금은 열려 있는 활동이 없어요"
            )}
          </p>
        </div>
      </section>

      {live.length > 0 && (
        <Section title="지금 참여할 수 있는 활동" flush>
          <ul className="divide-y divide-gray-100">
            {live.map((x) => {
              const c = clubById(x.clubId);
              const count = s.checkins.filter(
                (k) => k.sessionId === x.id,
              ).length;
              const done = doneIds.has(x.id);
              return (
                <li key={x.id}>
                  <Link
                    href={`/bump/check/${x.id}`}
                    className="flex items-center gap-3 px-5 py-3.5"
                  >
                    <OrgAvatar
                      name={c?.name ?? ""}
                      tone={c?.category}
                      size="sm"
                      className="rounded-full"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-label font-semibold text-gray-900">
                        {x.title}
                      </span>
                      <span className="block truncate text-caption text-gray-500">
                        {c?.name} · {formatTime(x.closesAt)}까지 · {count}명
                        참여
                      </span>
                    </span>
                    {done ? (
                      <Badge tone="success">
                        <CircleCheck className="mr-0.5 size-3" aria-hidden />
                        완료
                      </Badge>
                    ) : (
                      <span className="text-label font-semibold text-brand-700">
                        참여
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      <LeagueMini />

      {friendList.length > 0 && (
        <Section title="함께 Bump 한 친구들" flush>
          <ul className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-1">
            {friendList.map(([uid, n]) => (
              <li
                key={uid}
                className="flex w-14 shrink-0 flex-col items-center text-center"
              >
                <PersonAvatar
                  name={personName(uid)}
                  seed={uid}
                  className="size-12"
                />
                <span className="mt-1.5 w-full truncate text-caption font-semibold text-gray-800">
                  {personName(uid)}
                </span>
                <span className="text-[11px] text-gray-500">{n}번 함께</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="최근 Bump 기록" flush>
        {me.recent.length === 0 ? (
          <EmptyState
            title="아직 Bump 기록이 없어요"
            description="동아리 활동 현장에서 첫 Bump를 남겨 보세요."
            className="py-8"
          />
        ) : (
          <ul className="divide-y divide-gray-100">
            {me.recent.slice(0, 6).map((c) => {
              const ses = s.sessions.find((x) => x.id === c.sessionId);
              const club = clubById(c.clubId);
              return (
                <li key={c.id} className="flex items-center gap-3 px-5 py-3.5">
                  <OrgAvatar
                    name={club?.name ?? ""}
                    tone={club?.category}
                    size="sm"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-label font-semibold text-gray-900">
                      {ses?.title ?? "활동"}
                    </span>
                    <span className="block truncate text-caption text-gray-500">
                      {club?.name} · {formatDate(c.at)} {formatTime(c.at)} ·{" "}
                      {c.method === "manual"
                        ? "운영진 승인"
                        : c.method === "shake_gps"
                          ? "흔들기+위치"
                          : "QR+위치"}
                    </span>
                  </span>
                  <span className="text-label font-bold tabular text-brand-700">
                    +{POINTS_PER_BUMP}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </Section>

      {upcoming.length > 0 && (
        <Section title="다가오는 활동" flush>
          <List items={upcoming} s={s} member />
        </Section>
      )}

      <p className="px-5 pt-1 text-caption text-gray-400">
        Bump는 활동 현장에서 QR을 찍거나 폰을 흔든 뒤, 기기 위치로 참여를
        확인해요.{" "}
        <Link href="/about/bump" className="underline underline-offset-2">
          인증 방식
        </Link>
      </p>

      <BottomSheet
        open={pick}
        onOpenChange={setPick}
        title="어떤 활동에 Bump 할까요?"
      >
        <ul className="flex flex-col gap-2 px-5 pb-6">
          {available.map((x) => (
            <li key={x.id}>
              <Link
                href={`/bump/check/${x.id}`}
                className="flex items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 hover:bg-gray-50"
              >
                <OrgAvatar
                  name={clubById(x.clubId)?.name ?? ""}
                  tone={clubById(x.clubId)?.category}
                  size="sm"
                  className="rounded-full"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-label font-semibold text-gray-900">
                    {x.title}
                  </span>
                  <span className="block text-caption text-gray-500">
                    {clubById(x.clubId)?.name} · {formatTime(x.closesAt)}까지
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </BottomSheet>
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
      <LeagueMini title="우리 동아리 리그 순위" />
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
