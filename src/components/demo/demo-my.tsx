"use client";

import { toast } from "@/components/ui/toast";
import {
  Bell,
  CalendarClock,
  ChevronRight,
  ClipboardList,
  FileText,
  Handshake,
  Heart,
  LogOut,
  Megaphone,
  PenSquare,
  RotateCcw,
  Store,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentType } from "react";
import { BumpGlyph } from "@/components/brand/bump-glyph";
import { DemoBadge } from "@/components/shared/list-items";
import { OrgAvatar, PersonAvatar } from "@/components/shared/org-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { ListSkeleton } from "@/components/ui/skeleton";
import { businessById, clubById, MEMBER_ID } from "@/demo/directory";
import { favKey } from "@/demo/engine";
import { myBumpStats } from "@/demo/league";
import { setDemoLoggedIn } from "@/demo/session";
import { useDemo } from "@/demo/store";
import type { DemoState } from "@/demo/types";
import { actorId, actorName } from "@/demo/viewer";
import { cn, formatDate } from "@/lib/utils";
import { useNow } from "./use-now";

type MenuItem = {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  badge?: number;
};

export function DemoMy() {
  const { state } = useDemo();
  const now = useNow(60000);
  if (!state) return <ListSkeleton rows={5} />;
  const role = state.role;
  const subtitle =
    role.kind === "member"
      ? "부원 · 고려대학교"
      : role.kind === "club"
        ? `${clubById(role.clubId)?.name} 회장`
        : `${businessById(role.businessId)?.name} 담당자`;
  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 pb-5 pt-5">
        <div className="flex items-center gap-3">
          <PersonAvatar
            name={actorName(state)}
            seed={actorId(state)}
            className="size-14 text-title"
          />
          <div className="min-w-0 flex-1">
            <p className="text-title font-bold text-gray-900">
              {actorName(state)}
            </p>
            <p className="truncate text-label text-gray-500">{subtitle}</p>
          </div>
          <DemoBadge />
        </div>
        {role.kind === "member" && <MemberStats state={state} now={now} />}
      </section>

      {role.kind === "member" && <MemberSections state={state} now={now} />}
      {role.kind === "club" && <ClubMenu state={state} clubId={role.clubId} />}
      {role.kind === "business" && (
        <BusinessMenu state={state} businessId={role.businessId} />
      )}
      <Favorites state={state} />
      <Footer />
    </div>
  );
}

function MemberStats({ state, now }: { state: DemoState; now: number }) {
  const st = myBumpStats(state, new Date(now));
  const clubs = state.memberships.filter(
    (m) => m.userId === MEMBER_ID && m.status === "approved",
  ).length;
  const sessionClubs = new Set(
    st.recent
      .map((c) => state.sessions.find((s) => s.id === c.sessionId)?.clubId)
      .filter(Boolean),
  );
  // 실제 기록에서만 계산하는 배지 (임의 수치 없음)
  const badges = [
    { label: "첫 Bump", on: st.total >= 1 },
    { label: "Bump 10회", on: st.total >= 10 },
    { label: "2주 연속", on: st.streak >= 2 },
    { label: "두 동아리 Bump", on: sessionClubs.size >= 2 },
  ];
  return (
    <>
      <dl className="mt-5 grid grid-cols-4 divide-x divide-gray-100 rounded-md bg-gray-50 py-3 text-center">
        {[
          ["소속", `${clubs}곳`],
          ["이번 주", `${st.thisWeek}회`],
          ["누적 Bump", `${st.total}회`],
          ["연속", `${st.streak}주`],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="text-caption text-gray-500">{k}</dt>
            <dd className="mt-0.5 text-body font-bold tabular text-gray-900">
              {v}
            </dd>
          </div>
        ))}
      </dl>
      <ul aria-label="활동 배지" className="mt-4 flex flex-wrap gap-1.5">
        {badges.map((b) => (
          <li
            key={b.label}
            className={cn(
              "flex h-7 items-center gap-1 rounded-md border px-2 text-caption font-semibold",
              b.on
                ? "border-brand-200 bg-brand-50 text-brand-700"
                : "border-dashed border-gray-200 text-gray-400",
            )}
          >
            <BumpGlyph className="size-3.5" aria-hidden />
            {b.label}
            <span className="sr-only">{b.on ? " 달성" : " 미달성"}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function MemberSections({ state, now }: { state: DemoState; now: number }) {
  const st = myBumpStats(state, new Date(now));
  const mine = state.memberships.filter(
    (m) =>
      m.userId === MEMBER_ID &&
      (m.status === "approved" || m.status === "pending"),
  );
  return (
    <>
      <Section title="내 동아리" flush>
        {mine.length === 0 ? (
          <p className="px-5 pb-4 text-label text-gray-500">
            아직 가입한 동아리가 없어요.{" "}
            <Link href="/explore" className="font-semibold text-brand-700">
              동아리 찾아보기
            </Link>
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {mine.map((m) => {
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
        )}
      </Section>
      <Section
        title="최근 Bump 기록"
        moreHref="/bump"
        moreLabel="Bump 탭"
        flush
      >
        {st.recent.length === 0 ? (
          <p className="px-5 pb-4 text-label text-gray-500">
            활동 현장에서 Bump 하면 여기에 쌓여요.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {st.recent.slice(0, 4).map((c) => {
              const s = state.sessions.find((x) => x.id === c.sessionId);
              const club = s ? clubById(s.clubId) : undefined;
              return (
                <li key={c.id} className="flex items-center gap-3 px-5 py-3">
                  <span className="flex size-9 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                    <BumpGlyph className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-label font-semibold text-gray-900">
                      {s?.title ?? "활동"}
                    </span>
                    <span className="block text-caption text-gray-500">
                      {club?.name} · {formatDate(c.at)}
                    </span>
                  </span>
                  <span className="text-caption font-bold text-brand-700">
                    +10
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </Section>
      <Menu
        items={[
          { href: "/partnerships", label: "우리 동아리 혜택", icon: Handshake },
          { href: "/bump/league", label: "Bump League", icon: ClipboardList },
          {
            href: "/notifications",
            label: "알림",
            icon: Bell,
            badge: unread(state),
          },
        ]}
      />
    </>
  );
}

function ClubMenu({ state, clubId }: { state: DemoState; clubId: string }) {
  const c = clubById(clubId)!;
  const pending = state.memberships.filter(
    (m) => m.clubId === clubId && m.status === "pending",
  ).length;
  const toDo = state.partnerships.filter(
    (p) =>
      p.clubId === clubId &&
      ["proposed", "negotiating", "revision_requested"].includes(p.status),
  ).length;
  return (
    <>
      <Menu
        title="동아리 운영"
        items={[
          { href: "/manage", label: "부원 관리", icon: Users, badge: pending },
          { href: `/clubs/${c.slug}`, label: "동아리 프로필", icon: FileText },
          {
            href: `/clubs/${c.slug}#compose`,
            label: "활동 소식 올리기",
            icon: PenSquare,
          },
          { href: "/bump", label: "Bump 세션", icon: CalendarClock },
        ]}
      />
      <Menu
        title="제휴"
        items={[
          {
            href: "/partnerships",
            label: "협찬 마켓·내 제휴",
            icon: Handshake,
            badge: toDo,
          },
          {
            href: "/partnerships/new",
            label: "업체에 제휴 제안하기",
            icon: Megaphone,
          },
          {
            href: "/notifications",
            label: "알림",
            icon: Bell,
            badge: unread(state),
          },
        ]}
      />
    </>
  );
}

function BusinessMenu({
  state,
  businessId,
}: {
  state: DemoState;
  businessId: string;
}) {
  const b = businessById(businessId)!;
  const inbox = state.partnerships.filter(
    (p) =>
      p.businessId === businessId &&
      ["proposed", "negotiating", "report_submitted"].includes(p.status),
  ).length;
  return (
    <Menu
      title="업체 운영"
      items={[
        { href: `/businesses/${b.slug}`, label: "업체 프로필", icon: Store },
        { href: "/biz/campaigns/new", label: "캠페인 등록", icon: Megaphone },
        {
          href: "/partnerships",
          label: "받은 제안·제휴 관리",
          icon: Handshake,
          badge: inbox,
        },
        {
          href: "/notifications",
          label: "알림",
          icon: Bell,
          badge: unread(state),
        },
      ]}
    />
  );
}

function Favorites({ state }: { state: DemoState }) {
  const fav = state.favorites[favKey(state)];
  const clubs = (fav?.clubs ?? []).map(clubById).filter(Boolean);
  const businesses = (fav?.businesses ?? []).map(businessById).filter(Boolean);
  return (
    <Section title="관심 저장" flush>
      {clubs.length + businesses.length === 0 ? (
        <p className="flex items-center gap-2 px-5 pb-4 text-label text-gray-500">
          <Heart className="size-4 shrink-0" aria-hidden />
          동아리나 업체 페이지에서 하트를 누르면 여기에 모여요.
        </p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {clubs.map((c) => (
            <li key={c!.id}>
              <Link
                href={`/clubs/${c!.slug}`}
                className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50"
              >
                <OrgAvatar name={c!.name} tone={c!.category} size="sm" />
                <span className="flex-1 text-body font-medium text-gray-900">
                  {c!.name}
                </span>
                <span className="text-caption text-gray-500">동아리</span>
              </Link>
            </li>
          ))}
          {businesses.map((b) => (
            <li key={b!.id}>
              <Link
                href={`/businesses/${b!.slug}`}
                className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50"
              >
                <OrgAvatar name={b!.name} tone="business" size="sm" />
                <span className="flex-1 text-body font-medium text-gray-900">
                  {b!.name}
                </span>
                <span className="text-caption text-gray-500">업체</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

function unread(state: DemoState) {
  const to = favKey(state);
  return state.notifications.filter((n) => n.to === to && !n.read).length;
}

function Menu({ title, items }: { title?: string; items: MenuItem[] }) {
  return (
    <Section title={title} flush>
      <ul className="divide-y divide-gray-100">
        {items.map(({ href, label, icon: Icon, badge }) => (
          <li key={href + label}>
            <Link
              href={href}
              className="flex h-[52px] items-center gap-3 px-5 text-body text-gray-800 hover:bg-gray-50"
            >
              <Icon className="size-5 text-gray-500" aria-hidden />
              <span className="flex-1">{label}</span>
              {badge ? (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-danger-500 px-1.5 text-[11px] font-bold text-white">
                  {badge}
                  <span className="sr-only">건</span>
                </span>
              ) : null}
              <ChevronRight className="size-4 text-gray-400" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Footer() {
  const { reset } = useDemo();
  const router = useRouter();
  return (
    <Section flush>
      <ul className="divide-y divide-gray-100">
        {[
          ["/about", "링클 소개"],
          ["/about/bump", "Bump 즐기는 법"],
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
              toast("체험 데이터를 처음 상태로 되돌렸어요");
              router.push("/");
            }
          }}
        >
          <RotateCcw aria-hidden />
          체험 데이터 초기화
        </Button>
      </div>
    </Section>
  );
}
