"use client";

import {
  Bell,
  CalendarClock,
  ChevronRight,
  Handshake,
  LogOut,
  Megaphone,
  Plus,
  RotateCcw,
  UserPlus,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DemoBadge } from "@/components/shared/list-items";
import { OrgAvatar, PersonAvatar } from "@/components/shared/org-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Textarea } from "@/components/ui/input";
import { Section } from "@/components/ui/section";
import { ListSkeleton } from "@/components/ui/skeleton";
import {
  allCampaigns,
  businessById,
  clubById,
  MEMBER_ID,
  personName,
} from "@/demo/directory";
import * as E from "@/demo/engine";
import { useDemo } from "@/demo/store";
import { setDemoLoggedIn } from "@/demo/session";
import type { DCampaign, DemoState } from "@/demo/types";
import { actorName } from "@/demo/viewer";
import { serializeContext } from "@/lib/domain/context";
import { BIZ, CLUB } from "@/lib/demo/fixtures";
import {
  CLUB_CATEGORIES,
  CLUB_CATEGORY_LABEL,
  formatKrw,
  PARTNERSHIP_TYPE_LABEL,
  type ClubCategory,
  type PartnershipType,
} from "@/lib/domain/labels";
import { isTerminal } from "@/lib/domain/partnership";
import {
  cn,
  formatDate,
  formatDday,
  formatTime,
  relativeTime,
} from "@/lib/utils";
import { SwitchRoleButton } from "./partnership-detail";

function Tile({
  icon: Icon,
  label,
  value,
  href,
  hl,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  hl?: boolean;
}) {
  const inner = (
    <>
      <span className="flex items-center gap-1.5 text-caption text-gray-500">
        <Icon className="size-3.5" aria-hidden />
        {label}
      </span>
      <span
        className={cn(
          "mt-1 block text-title font-bold tabular",
          hl ? "text-brand-700" : "text-gray-900",
        )}
      >
        {value}
      </span>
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

// ---------------------------------------------------------------------------
// 동아리 운영
// ---------------------------------------------------------------------------
export function DemoManage() {
  const { state, run } = useDemo();
  if (!state) return <ListSkeleton rows={6} />;
  if (state.role.kind !== "club") {
    return (
      <div className="bg-white">
        <EmptyState
          icon={Users}
          title="동아리 운영진 역할에서 볼 수 있어요"
          description="상단 역할 버튼에서 운영할 동아리를 골라보세요."
          action={
            <SwitchRoleButton
              ctx={{ kind: "club", clubId: CLUB.fairway }}
              label="페어웨이 운영진으로"
            />
          }
        />
      </div>
    );
  }
  const clubId = state.role.clubId;
  const club = clubById(clubId)!;
  const members = state.memberships.filter(
    (m) => m.clubId === clubId && m.status === "approved",
  );
  const pending = state.memberships.filter(
    (m) => m.clubId === clubId && m.status === "pending",
  );
  const ps = state.partnerships.filter((p) => p.clubId === clubId);
  const sessions = state.sessions
    .filter((x) => x.clubId === clubId && !x.external)
    .sort((a, b) => b.opensAt.localeCompare(a.opensAt))
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 py-5">
        <div className="flex items-center gap-3">
          <OrgAvatar name={club.name} tone={club.category} />
          <div>
            <p className="text-caption font-semibold text-brand-700">
              운영 중 · {actorName(state)}
            </p>
            <h2 className="text-heading font-bold text-gray-900">
              {club.name}
            </h2>
          </div>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-2">
          <Tile icon={Users} label="부원" value={`${members.length}명`} />
          <Tile
            icon={UserPlus}
            label="가입 신청 대기"
            value={`${pending.length}건`}
            hl={pending.length > 0}
          />
          <Tile
            icon={Handshake}
            label="진행 중 제휴"
            value={`${ps.filter((p) => !isTerminal(p.status)).length}건`}
            href="/partnerships"
          />
          <Tile
            icon={CalendarClock}
            label="Bump 세션"
            value={`${state.sessions.filter((x) => x.clubId === clubId && !x.external).length}회`}
            href="/bump"
          />
        </dl>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button asChild>
            <Link href="/bump/sessions/new">
              <Plus aria-hidden />
              Bump 세션 열기
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/explore?tab=campaigns">캠페인 찾기</Link>
          </Button>
        </div>
      </section>

      <Section title="가입 신청" flush>
        {pending.length === 0 ? (
          <p className="px-5 pb-1 text-label text-gray-500">
            대기 중인 신청이 없어요. 부원 역할로 이 동아리에 가입 신청을
            해보세요.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {pending.map((m) => (
              <li key={m.id} className="flex items-center gap-3 px-5 py-3">
                <PersonAvatar name={personName(m.userId)} seed={m.userId} />
                <div className="min-w-0 flex-1">
                  <p className="text-label font-semibold text-gray-900">
                    {personName(m.userId)}
                  </p>
                  <p className="truncate text-caption text-gray-500">
                    {m.message ?? "메시지 없음"}
                  </p>
                </div>
                <Button
                  size="sm"
                  onClick={() => run((s) => E.decideMembership(s, m.id, true))}
                >
                  승인
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => run((s) => E.decideMembership(s, m.id, false))}
                >
                  거절
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="최근 Bump 세션" moreHref="/bump" flush>
        <ul className="divide-y divide-gray-100">
          {sessions.map((x) => {
            const n = state.checkins.filter((c) => c.sessionId === x.id).length;
            return (
              <li key={x.id}>
                <Link
                  href={`/bump/sessions/${x.id}`}
                  className="flex items-center justify-between px-5 py-3 hover:bg-gray-50"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-label font-semibold text-gray-900">
                      {x.title}
                    </span>
                    <span className="block text-caption text-gray-500">
                      {formatDate(x.opensAt)} {formatTime(x.opensAt)}
                    </span>
                  </span>
                  <span className="text-label font-bold tabular text-gray-900">
                    {n}
                    {x.expected ? (
                      <span className="font-normal text-gray-400">
                        /{x.expected}
                      </span>
                    ) : null}
                    명
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title={`부원 ${members.length}명`} flush>
        <details className="px-5 pb-1">
          <summary className="cursor-pointer text-label text-gray-600">
            명단 펼치기
          </summary>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-label text-gray-800">
            {members.map((m) => (
              <li key={m.id} className="flex items-center gap-1.5">
                {personName(m.userId)}
                {m.role !== "member" && (
                  <Badge tone="brand">
                    {m.role === "owner" ? "회장" : "운영진"}
                  </Badge>
                )}
              </li>
            ))}
          </ul>
        </details>
      </Section>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 업체 대시보드 + 캠페인
// ---------------------------------------------------------------------------
export function DemoBiz() {
  const { state, run } = useDemo();
  if (!state) return <ListSkeleton rows={6} />;
  if (state.role.kind !== "business") {
    return (
      <div className="bg-white">
        <EmptyState
          icon={Megaphone}
          title="업체 역할에서 볼 수 있어요"
          action={
            <SwitchRoleButton
              ctx={{ kind: "business", businessId: BIZ.swinglab }}
              label="스윙랩 스크린골프로"
            />
          }
        />
      </div>
    );
  }
  const bizId = state.role.businessId;
  const biz = businessById(bizId)!;
  const ps = state.partnerships.filter((p) => p.businessId === bizId);
  const campaigns = allCampaigns(state.campaigns).filter(
    (c) => c.businessId === bizId,
  );
  const count = (f: (s: string) => boolean) =>
    ps.filter((p) => f(p.status)).length;

  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 py-5">
        <div className="flex items-center gap-3">
          <OrgAvatar name={biz.name} tone="business" />
          <div>
            <p className="text-caption font-semibold text-brand-700">
              제휴업체 · {actorName(state)}
            </p>
            <h2 className="text-heading font-bold text-gray-900">{biz.name}</h2>
          </div>
        </div>
        <dl className="mt-4 grid grid-cols-4 divide-x divide-gray-100 rounded-md bg-gray-50 py-3 text-center">
          {[
            [
              "제안·협의",
              count((s) => s === "proposed" || s === "negotiating"),
            ],
            ["진행 중", count((s) => s === "confirmed" || s === "in_progress")],
            ["리포트 검토", count((s) => s === "report_submitted")],
            ["완료", count((s) => s === "completed")],
          ].map(([k, v]) => (
            <Link key={k} href="/partnerships">
              <dt className="text-caption text-gray-500">{k}</dt>
              <dd className="mt-0.5 text-title font-bold tabular text-gray-900">
                {v}
              </dd>
            </Link>
          ))}
        </dl>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button asChild>
            <Link href="/biz/campaigns/new">
              <Plus aria-hidden />
              캠페인 등록
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/explore?tab=clubs">동아리 찾기</Link>
          </Button>
        </div>
      </section>
      <BizImpact state={state} bizId={bizId} />
      <Section title="내 캠페인" flush>
        {campaigns.length === 0 ? (
          <EmptyState title="등록한 캠페인이 없어요" className="py-8" />
        ) : (
          <ul className="divide-y divide-gray-100">
            {campaigns.map((c) => {
              const apps = ps.filter((p) => p.campaignId === c.id).length;
              return (
                <li key={c.id} className="flex items-center gap-3 px-5 py-3.5">
                  <Link href={`/campaigns/${c.id}`} className="min-w-0 flex-1">
                    <p className="truncate text-body font-medium text-gray-900">
                      {c.title}
                    </p>
                    <p className="text-caption text-gray-500">
                      {PARTNERSHIP_TYPE_LABEL[c.type]} · 신청 {apps}건
                      {c.applyDeadline
                        ? ` · ${formatDday(c.applyDeadline)}`
                        : ""}
                    </p>
                  </Link>
                  <Badge tone={c.status === "open" ? "brand" : "neutral"}>
                    {c.status === "open" ? "모집 중" : "마감"}
                  </Badge>
                  {c.status === "open" &&
                    state.campaigns.some((x) => x.id === c.id) && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => run((s) => E.closeCampaign(s, c.id))}
                      >
                        마감
                      </Button>
                    )}
                </li>
              );
            })}
          </ul>
        )}
      </Section>
    </div>
  );
}

export function DemoCampaignForm() {
  const { state, run } = useDemo();
  const router = useRouter();
  const [f, setF] = useState({
    title: "",
    type: "product_sponsorship" as PartnershipType,
    summary: "",
    offerItems: "",
    offerValueKrw: "",
    quantity: "",
    slots: "3",
    targetParticipants: "",
    sns: "1",
    photos: "0",
    deadline: "",
    description: "",
    categories: [] as ClubCategory[],
  });
  const [error, setError] = useState<string | null>(null);
  if (!state) return <ListSkeleton rows={6} />;
  if (state.role.kind !== "business") {
    return (
      <div className="bg-white">
        <EmptyState
          title="업체 역할에서 등록할 수 있어요"
          action={
            <SwitchRoleButton
              ctx={{ kind: "business", businessId: BIZ.swinglab }}
              label="스윙랩 스크린골프로"
            />
          }
        />
      </div>
    );
  }
  const num = (v: string) =>
    v.trim() ? Math.max(0, Math.floor(Number(v))) : null;
  const set = (k: keyof typeof f, v: string) => setF((x) => ({ ...x, [k]: v }));

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const r = run((s) =>
          E.createCampaign(s, {
            title: f.title,
            type: f.type,
            summary: f.summary,
            description: f.description || null,
            offerItems: f.offerItems,
            offerValueKrw: num(f.offerValueKrw),
            quantity: num(f.quantity),
            targetCategories: f.categories,
            targetRegions: ["서울"],
            minMembers: null,
            targetParticipants: num(f.targetParticipants),
            snsPostsRequired: num(f.sns) ?? 0,
            productPhotosRequired: num(f.photos) ?? 0,
            slots: num(f.slots),
            applyDeadline: f.deadline || null,
            activityStart: null,
            activityEnd: null,
          }),
        );
        if (r.ok) router.push("/biz");
        else setError(r.message);
      }}
    >
      <section className="flex flex-col gap-4 bg-white px-5 py-5">
        <fieldset>
          <legend className="text-label font-semibold text-gray-700">
            제휴 유형
          </legend>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {(["product_sponsorship", "venue_partnership"] as const).map(
              (t) => (
                <label
                  key={t}
                  className={cn(
                    "flex h-11 cursor-pointer items-center justify-center rounded-md border text-label font-semibold",
                    f.type === t
                      ? "border-brand-600 bg-brand-50 text-brand-700"
                      : "border-gray-200 text-gray-700",
                  )}
                >
                  <input
                    type="radio"
                    className="sr-only"
                    checked={f.type === t}
                    onChange={() => setF((x) => ({ ...x, type: t }))}
                  />
                  {PARTNERSHIP_TYPE_LABEL[t]}
                </label>
              ),
            )}
          </div>
        </fieldset>
        <Field label="캠페인 제목" htmlFor="c-title" hint="4자 이상">
          <Input
            id="c-title"
            required
            maxLength={60}
            value={f.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="예: 겨울방학 운동 동아리 음료 협찬"
          />
        </Field>
        <Field label="한 줄 요약" htmlFor="c-sum">
          <Input
            id="c-sum"
            required
            maxLength={120}
            value={f.summary}
            onChange={(e) => set("summary", e.target.value)}
          />
        </Field>
        <Field label="제공 내용" htmlFor="c-offer">
          <Input
            id="c-offer"
            required
            maxLength={200}
            value={f.offerItems}
            onChange={(e) => set("offerItems", e.target.value)}
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="제공 가치(원)" htmlFor="c-val" optional>
            <Input
              id="c-val"
              type="number"
              min={0}
              inputMode="numeric"
              value={f.offerValueKrw}
              onChange={(e) => set("offerValueKrw", e.target.value)}
            />
          </Field>
          <Field label="수량" htmlFor="c-qty" optional>
            <Input
              id="c-qty"
              type="number"
              min={0}
              inputMode="numeric"
              value={f.quantity}
              onChange={(e) => set("quantity", e.target.value)}
            />
          </Field>
          <Field label="모집 동아리 수" htmlFor="c-slots">
            <Input
              id="c-slots"
              type="number"
              min={1}
              inputMode="numeric"
              value={f.slots}
              onChange={(e) => set("slots", e.target.value)}
            />
          </Field>
          <Field label="목표 참여 인원" htmlFor="c-target" optional>
            <Input
              id="c-target"
              type="number"
              min={1}
              inputMode="numeric"
              value={f.targetParticipants}
              onChange={(e) => set("targetParticipants", e.target.value)}
            />
          </Field>
          <Field label="SNS 게시물 수" htmlFor="c-sns">
            <Input
              id="c-sns"
              type="number"
              min={0}
              inputMode="numeric"
              value={f.sns}
              onChange={(e) => set("sns", e.target.value)}
            />
          </Field>
          <Field label="제품 사진 수" htmlFor="c-ph">
            <Input
              id="c-ph"
              type="number"
              min={0}
              inputMode="numeric"
              value={f.photos}
              onChange={(e) => set("photos", e.target.value)}
            />
          </Field>
          <Field label="신청 마감일" htmlFor="c-dl" optional>
            <Input
              id="c-dl"
              type="date"
              value={f.deadline}
              onChange={(e) => set("deadline", e.target.value)}
            />
          </Field>
        </div>
        <fieldset>
          <legend className="text-label font-semibold text-gray-700">
            대상 동아리 분야
          </legend>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {CLUB_CATEGORIES.map((c) => {
              const on = f.categories.includes(c);
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    setF((x) => ({
                      ...x,
                      categories: on
                        ? x.categories.filter((y) => y !== c)
                        : [...x.categories, c],
                    }))
                  }
                  className={cn(
                    "h-8 rounded-full border px-3 text-label",
                    on
                      ? "border-gray-900 bg-gray-900 text-white"
                      : "border-gray-200 text-gray-700",
                  )}
                >
                  {CLUB_CATEGORY_LABEL[c]}
                </button>
              );
            })}
          </div>
        </fieldset>
        <Field label="상세 설명" htmlFor="c-desc" optional>
          <Textarea
            id="c-desc"
            maxLength={4000}
            value={f.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </Field>
      </section>
      <div className="sticky bottom-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom))] border-t border-gray-150 bg-white px-5 py-3 lg:bottom-0">
        {error && <p className="mb-2 text-label text-danger-600">{error}</p>}
        <Button type="submit" size="lg" block>
          캠페인 등록
        </Button>
      </div>
    </form>
  );
}

/** 이 기기에서 만든 캠페인 (탐색 목록 상단) */
export function DemoCreatedCampaigns() {
  const { state } = useDemo();
  const list = state?.campaigns.filter((c) => c.status === "open") ?? [];
  if (list.length === 0) return null;
  return (
    <div className="border-b border-gray-100">
      <p className="px-5 pb-1 pt-4 text-label font-semibold text-gray-700">
        이 기기에서 등록한 캠페인
      </p>
      <ul className="divide-y divide-gray-100">
        {list.map((c) => (
          <li key={c.id}>
            <Link
              href={`/campaigns/${c.id}`}
              className="block px-5 py-4 hover:bg-gray-50"
            >
              <p className="text-caption text-gray-500">
                {PARTNERSHIP_TYPE_LABEL[c.type]} ·{" "}
                {businessById(c.businessId)?.name}
              </p>
              <p className="mt-1 text-body font-semibold text-gray-900">
                {c.title}
              </p>
              <p className="mt-0.5 text-label text-gray-600">{c.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 이 기기에서 만든 캠페인의 상세 */
export function DemoCreatedCampaign({ id }: { id: string }) {
  const { state } = useDemo();
  if (!state) return <ListSkeleton rows={4} />;
  const c: DCampaign | undefined = state.campaigns.find((x) => x.id === id);
  if (!c) return <EmptyState title="캠페인을 찾을 수 없어요" />;
  const biz = businessById(c.businessId)!;
  const role = state.role;
  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 py-5">
        <div className="flex items-center gap-1.5">
          <Badge
            tone={c.type === "venue_partnership" ? "success" : "brand"}
            size="md"
          >
            {PARTNERSHIP_TYPE_LABEL[c.type]}
          </Badge>
          {c.status !== "open" && <Badge size="md">모집 마감</Badge>}
          <DemoBadge />
        </div>
        <h2 className="mt-3 text-heading font-bold text-gray-900">{c.title}</h2>
        <p className="mt-1.5 text-body text-gray-700">{c.summary}</p>
        <p className="mt-3 text-label text-gray-600">
          {biz.name} · {c.offerItems}
          {c.offerValueKrw ? ` · ${formatKrw(c.offerValueKrw)} 상당` : ""}
        </p>
        {c.description && (
          <p className="mt-3 whitespace-pre-line text-body text-gray-700">
            {c.description}
          </p>
        )}
      </section>
      <section className="bg-white px-5 py-4">
        {role.kind === "club" && c.status === "open" ? (
          <Button asChild size="lg" block>
            <Link href={`/partnerships/new?campaign=${c.id}`}>
              제휴 신청서 작성하기
            </Link>
          </Button>
        ) : (
          <p className="text-label text-gray-600">
            제휴 신청은 동아리 운영진 역할에서 할 수 있어요.
          </p>
        )}
      </section>
    </div>
  );
}

// ---------------------------------------------------------------------------
// MY · 알림
// ---------------------------------------------------------------------------
export function DemoMy() {
  const { state, reset } = useDemo();
  const router = useRouter();
  if (!state) return <ListSkeleton rows={5} />;
  const role = state.role;
  const myClubs = state.memberships.filter(
    (m) =>
      m.userId === MEMBER_ID &&
      (m.status === "approved" || m.status === "pending"),
  );
  const bumps = state.checkins.filter((c) => c.userId === MEMBER_ID).length;
  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 py-5">
        <div className="flex items-center gap-3">
          <PersonAvatar
            name={actorName(state)}
            className="size-14 text-title"
          />
          <div className="min-w-0 flex-1">
            <p className="text-title font-bold text-gray-900">
              {actorName(state)}
            </p>
            <p className="text-label text-gray-500">
              {role.kind === "member"
                ? "일반 부원 · 고려대학교"
                : role.kind === "club"
                  ? `${clubById(role.clubId)?.name} 운영진`
                  : `${businessById(role.businessId)?.name} 담당자`}
            </p>
          </div>
          <DemoBadge />
        </div>
        {role.kind === "member" && (
          <dl className="mt-5 grid grid-cols-2 divide-x divide-gray-100 rounded-md bg-gray-50 py-3 text-center">
            <div>
              <dt className="text-caption text-gray-500">소속 동아리</dt>
              <dd className="text-title font-bold tabular">
                {myClubs.filter((m) => m.status === "approved").length}
              </dd>
            </div>
            <div>
              <dt className="text-caption text-gray-500">누적 Bump</dt>
              <dd className="text-title font-bold tabular">{bumps}</dd>
            </div>
          </dl>
        )}
      </section>
      {role.kind === "member" && (
        <Section title="내 동아리" flush>
          <ul className="divide-y divide-gray-100">
            {myClubs.map((m) => {
              const c = clubById(m.clubId)!;
              return (
                <li key={m.id}>
                  <Link
                    href={`/clubs/${c.slug}`}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50"
                  >
                    <OrgAvatar name={c.name} tone={c.category} size="sm" />
                    <span className="flex-1 text-body font-medium text-gray-900">
                      {c.name}
                    </span>
                    {m.status === "pending" ? (
                      <Badge tone="warning">승인 대기</Badge>
                    ) : (
                      <Badge>부원</Badge>
                    )}
                    <ChevronRight
                      className="size-4 text-gray-400"
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Section>
      )}
      <Section flush>
        <ul className="divide-y divide-gray-100">
          {[
            ["/notifications", "알림"],
            ["/about", "링클 소개"],
            ["/about/bump", "Bump 인증 방식"],
            ["/legal/terms", "이용약관"],
            ["/legal/privacy", "개인정보 처리방침 · 위치정보 안내"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                className="flex h-12 items-center justify-between px-5 text-body text-gray-800 hover:bg-gray-50"
              >
                {label}
                <ChevronRight className="size-4 text-gray-400" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex gap-1 px-5 pt-3">
          <Button
            variant="ghost"
            size="sm"
            className="-ml-2 text-gray-500"
            onClick={() => {
              setDemoLoggedIn(false);
              router.push("/login");
            }}
          >
            <LogOut aria-hidden />
            로그아웃
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-500"
            onClick={() => {
              if (window.confirm("체험 데이터를 처음 상태로 되돌릴까요?")) {
                reset();
                router.push("/");
              }
            }}
          >
            <RotateCcw aria-hidden />
            체험 데이터 초기화
          </Button>
        </div>
      </Section>
    </div>
  );
}

export function DemoNotifications() {
  const { state, run } = useDemo();
  const to = state ? serializeContext(state.role) : "";
  const list = state?.notifications.filter((n) => n.to === to) ?? [];
  useEffect(() => {
    if (!state) return;
    const unread = state.notifications.some((n) => n.to === to && !n.read);
    if (unread) {
      const t = window.setTimeout(() => run((s) => E.markRead(s, to)), 1500);
      return () => window.clearTimeout(t);
    }
  }, [state, to, run]);
  if (!state) return <ListSkeleton rows={4} />;
  if (list.length === 0)
    return (
      <div className="bg-white">
        <EmptyState
          icon={Bell}
          title="새 알림이 없어요"
          description="역할을 바꾸면 그 역할로 받은 알림이 보여요."
        />
      </div>
    );
  return (
    <ul className="divide-y divide-gray-100 bg-white">
      {list.map((n) => {
        return (
          <li key={n.id}>
            <Link
              href={n.link ?? "/"}
              className="flex gap-3 px-5 py-4 hover:bg-gray-50"
            >
              <span
                className={cn(
                  "mt-1.5 size-2 shrink-0 rounded-full",
                  n.read ? "bg-transparent" : "bg-brand-600",
                )}
                aria-hidden
              />
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    "block text-body",
                    n.read ? "text-gray-600" : "font-semibold text-gray-900",
                  )}
                >
                  {n.title}
                </span>
                {n.body && (
                  <span className="mt-0.5 block truncate text-label text-gray-500">
                    {n.body}
                  </span>
                )}
                <span className="mt-1 block text-caption text-gray-400">
                  {relativeTime(n.at)}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** 업체 관점 협찬 성과 요약 — 모두 Bump 기록·합의 조건에서 계산한 값 */
function BizImpact({ state, bizId }: { state: DemoState; bizId: string }) {
  const ps = state.partnerships.filter(
    (p) =>
      p.businessId === bizId &&
      [
        "in_progress",
        "report_submitted",
        "revision_requested",
        "completed",
      ].includes(p.status),
  );
  const rows = ps.map((p) => {
    const st = E.partnershipStats(state, p.id);
    const t = state.terms.find((x) => x.id === p.currentTermsId);
    return { p, st, value: t?.valueKrw ?? 0 };
  });
  const clubs = new Set(ps.map((p) => p.clubId)).size;
  const people = rows.reduce((a, r) => a + r.st.checkinCount, 0);
  const sessions = rows.reduce((a, r) => a + r.st.sessions.length, 0);
  const value = rows.reduce((a, r) => a + r.value, 0);
  const perPerson =
    people > 0 && value > 0 ? Math.round(value / people / 100) * 100 : null;
  const max = Math.max(1, ...rows.map((r) => r.st.checkinCount));

  return (
    <section className="bg-white px-5 py-5">
      <h2 className="text-title font-bold text-gray-900">협찬 성과 요약</h2>
      <p className="mt-0.5 text-label text-gray-500">
        진행·완료된 제휴의 현장 Bump 인증 기록을 합친 값이에요.
      </p>
      {rows.length === 0 ? (
        <p className="mt-3 rounded-md bg-gray-50 px-4 py-3 text-label text-gray-600">
          아직 진행 중인 제휴가 없어요. 활동이 시작되면 참여 인증이 여기에
          모여요.
        </p>
      ) : (
        <>
          <dl className="mt-3 grid grid-cols-2 gap-2">
            {[
              ["함께한 동아리", `${clubs}곳`],
              ["활동 세션", `${sessions}회`],
              ["현장 참여 인증", `${people}건`],
              [
                "인증 1건당 협찬 가치",
                perPerson ? `${perPerson.toLocaleString("ko-KR")}원` : "–",
              ],
            ].map(([k, v]) => (
              <div key={k} className="rounded-md bg-gray-50 px-4 py-3">
                <dt className="text-caption text-gray-500">{k}</dt>
                <dd className="mt-0.5 text-title font-bold tabular text-gray-900">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="mt-4 flex flex-col gap-3">
            {rows.map(({ p, st }) => (
              <li key={p.id}>
                <Link href={`/partnerships/${p.id}`} className="block">
                  <div className="flex justify-between gap-2 text-label">
                    <span className="truncate font-semibold text-gray-800">
                      {clubById(p.clubId)?.name}
                    </span>
                    <span className="shrink-0 tabular text-gray-600">
                      세션 {st.sessions.length}회 · 인증 {st.checkinCount}건
                    </span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-gray-100">
                    <span
                      className="block h-full rounded-full bg-brand-600"
                      style={{ width: `${(st.checkinCount / max) * 100}%` }}
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-caption text-gray-500">
            협찬 가치는 합의된 조건에 적힌 금액이에요. 매출 기여나 SNS 노출 같은
            확인되지 않은 수치는 포함하지 않아요.
          </p>
        </>
      )}
    </section>
  );
}
