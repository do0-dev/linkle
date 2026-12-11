"use client";

import { Building2, Store, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { OrgAvatar, PersonAvatar } from "@/components/shared/org-avatar";
import { Button } from "@/components/ui/button";
import { BUSINESSES, CLUBS, personName } from "@/demo/directory";
import { setRole } from "@/demo/engine";
import { setDemoLoggedIn } from "@/demo/session";
import { useDemo } from "@/demo/store";
import { CLUB, BIZ, DEMO_ACCOUNTS } from "@/lib/demo/fixtures";
import {
  CLUB_CATEGORY_LABEL,
  BUSINESS_CATEGORY_LABEL,
} from "@/lib/domain/labels";
import type { ActiveContext } from "@/lib/domain/context";
import { contextHome } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type Kind = "member" | "club" | "business";

const TABS: {
  kind: Kind;
  label: string;
  cta: string;
  icon: typeof UserRound;
  desc: string;
}[] = [
  {
    kind: "member",
    label: "일반 회원",
    cta: "일반 회원으로 로그인",
    icon: UserRound,
    desc: "동아리 가입, 현장 Bump 인증, 제휴 혜택",
  },
  {
    kind: "club",
    label: "동아리 운영진",
    cta: "동아리 운영진으로 로그인",
    icon: Building2,
    desc: "협찬 찾기·조건 협의, Bump 세션, 성과 리포트",
  },
  {
    kind: "business",
    label: "업체",
    cta: "업체로 로그인",
    icon: Store,
    desc: "캠페인 등록, 동아리 제안 검토, 성과 확인",
  },
];

/** 체험용 로그인: 실제 인증 없이 역할을 골라 접속한다. 로그인 후에도 상단 역할 버튼으로 바꿀 수 있다. */
export function DemoLogin() {
  const { run } = useDemo();
  const router = useRouter();
  const [kind, setKind] = useState<Kind>("club");
  const [clubId, setClubId] = useState<string>(CLUB.fairway);
  const [bizId, setBizId] = useState<string>(BIZ.swinglab);
  const [moreClubs, setMoreClubs] = useState(false);
  const [moreBiz, setMoreBiz] = useState(false);

  const account =
    kind === "member"
      ? { name: DEMO_ACCOUNTS.member.name, email: DEMO_ACCOUNTS.member.email }
      : kind === "club"
        ? {
            name: personName(CLUBS.find((c) => c.id === clubId)?.ownerId),
            email: DEMO_ACCOUNTS.clubStaff.email,
          }
        : {
            name: personName(BUSINESSES.find((b) => b.id === bizId)?.ownerId),
            email: DEMO_ACCOUNTS.business.email,
          };

  const login = () => {
    const ctx: ActiveContext =
      kind === "member"
        ? { kind: "member" }
        : kind === "club"
          ? { kind: "club", clubId }
          : { kind: "business", businessId: bizId };
    run((s) => setRole(s, ctx));
    setDemoLoggedIn(true);
    router.push(kind === "club" ? "/" : contextHome(kind));
  };

  return (
    <>
      <h1 className="text-display font-bold text-gray-900">로그인</h1>
      <p className="mt-1.5 text-body text-gray-600">
        어떤 입장으로 들어갈지 골라 주세요.
      </p>

      <div
        role="tablist"
        aria-label="회원 유형"
        className="mt-6 grid grid-cols-3 gap-1 rounded-lg bg-gray-100 p-1"
      >
        {TABS.map((t) => (
          <button
            key={t.kind}
            type="button"
            role="tab"
            aria-selected={kind === t.kind}
            onClick={() => setKind(t.kind)}
            className={cn(
              "flex flex-col items-center gap-1 rounded-md py-2.5 text-label font-semibold transition-colors",
              kind === t.kind
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700",
            )}
          >
            <t.icon className="size-4" aria-hidden />
            {t.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-caption text-gray-500">
        {TABS.find((t) => t.kind === kind)?.desc}
      </p>

      {kind === "club" && (
        <fieldset className="mt-5">
          <legend className="text-label font-semibold text-gray-700">
            운영하는 동아리
          </legend>
          <ul className="mt-2 grid grid-cols-2 gap-2">
            {(moreClubs
              ? CLUBS
              : CLUBS.filter((c, i) => i < 8 || c.id === clubId)
            ).map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  aria-pressed={clubId === c.id}
                  onClick={() => setClubId(c.id)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md border px-2.5 py-2 text-left",
                    clubId === c.id
                      ? "border-brand-600 bg-brand-50"
                      : "border-gray-200 hover:bg-gray-50",
                  )}
                >
                  <OrgAvatar name={c.name} tone={c.category} size="sm" />
                  <span className="min-w-0">
                    <span className="block truncate text-label font-semibold text-gray-900">
                      {c.name}
                    </span>
                    <span className="block truncate text-[11px] text-gray-500">
                      {CLUB_CATEGORY_LABEL[c.category]}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {!moreClubs && CLUBS.length > 8 && (
            <button
              type="button"
              onClick={() => setMoreClubs(true)}
              className="mt-2 h-10 w-full rounded-md text-label font-semibold text-brand-700 hover:bg-brand-50"
            >
              동아리 {CLUBS.length - 8}곳 더 보기
            </button>
          )}
        </fieldset>
      )}
      {kind === "business" && (
        <fieldset className="mt-5">
          <legend className="text-label font-semibold text-gray-700">
            업체
          </legend>
          <ul className="mt-2 grid grid-cols-2 gap-2">
            {(moreBiz
              ? BUSINESSES
              : BUSINESSES.filter((b, i) => i < 6 || b.id === bizId)
            ).map((b) => (
              <li key={b.id}>
                <button
                  type="button"
                  aria-pressed={bizId === b.id}
                  onClick={() => setBizId(b.id)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md border px-2.5 py-2 text-left",
                    bizId === b.id
                      ? "border-brand-600 bg-brand-50"
                      : "border-gray-200 hover:bg-gray-50",
                  )}
                >
                  <OrgAvatar name={b.name} tone="business" size="sm" />
                  <span className="min-w-0">
                    <span className="block truncate text-label font-semibold text-gray-900">
                      {b.name}
                    </span>
                    <span className="block truncate text-[11px] text-gray-500">
                      {BUSINESS_CATEGORY_LABEL[b.category]}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {!moreBiz && BUSINESSES.length > 6 && (
            <button
              type="button"
              onClick={() => setMoreBiz(true)}
              className="mt-2 h-10 w-full rounded-md text-label font-semibold text-brand-700 hover:bg-brand-50"
            >
              업체 {BUSINESSES.length - 6}곳 더 보기
            </button>
          )}
        </fieldset>
      )}

      <div className="mt-5 flex items-center gap-3 rounded-lg border border-gray-200 px-4 py-3">
        <PersonAvatar name={account.name} className="size-11" />
        <div className="min-w-0 flex-1">
          <p className="text-body font-bold text-gray-900">{account.name}</p>
          <p className="truncate text-caption text-gray-500">{account.email}</p>
        </div>
        <span className="rounded-sm border border-gray-200 px-1.5 py-0.5 text-[11px] font-semibold text-gray-500">
          체험 계정
        </span>
      </div>

      <Button size="lg" block className="mt-4" onClick={login}>
        {TABS.find((t) => t.kind === kind)?.cta}
      </Button>
      <p className="mt-3 text-center text-caption text-gray-500">
        체험용 화면이라 비밀번호 없이 바로 들어가요. 로그인 후에도 상단 역할
        버튼으로 입장을 바꿀 수 있어요.
      </p>
    </>
  );
}
