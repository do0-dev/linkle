"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { ClubThumb } from "@/components/shared/club-thumb";
import { OrgAvatar, PersonAvatar } from "@/components/shared/org-avatar";
import { setRole } from "@/demo/engine";
import { useDemo } from "@/demo/store";
import { BIZ, CLUB, DEMO_ACCOUNTS } from "@/lib/demo/fixtures";
import type { ActiveContext } from "@/lib/domain/context";
import { cn } from "@/lib/utils";

export const START_ROLES: {
  ctx: ActiveContext;
  href: string;
  title: string;
  who: string;
  desc: string;
  avatar: React.ReactNode;
}[] = [
  {
    ctx: { kind: "club", clubId: CLUB.fairway },
    href: "/",
    title: "동아리 운영진",
    who: `페어웨이 · ${DEMO_ACCOUNTS.clubStaff.name}`,
    desc: "협찬 찾기, 조건 협의, Bump 세션 열기, 성과 리포트 제출",
    avatar: <ClubThumb slug="fairway-golf" name="페어웨이" category="sports" />,
  },
  {
    ctx: { kind: "member" },
    href: "/",
    title: "일반 부원",
    who: DEMO_ACCOUNTS.member.name,
    desc: "현장 QR과 위치로 참여 인증, 우리 동아리 제휴 혜택",
    avatar: (
      <PersonAvatar
        name={DEMO_ACCOUNTS.member.name}
        className="size-12 text-title"
      />
    ),
  },
  {
    ctx: { kind: "business", businessId: BIZ.swinglab },
    href: "/biz",
    title: "제휴업체",
    who: `스윙랩 스크린골프 · ${DEMO_ACCOUNTS.business.name}`,
    desc: "캠페인 등록, 동아리 제안 검토, 참여 기록으로 성과 확인",
    avatar: <OrgAvatar name="스윙랩 스크린골프" tone="business" />,
  },
];

/** 역할을 골라 체험을 시작하는 카드 목록 */
export function StartAsList({
  onPicked,
  className,
}: {
  onPicked?: () => void;
  className?: string;
}) {
  const { run } = useDemo();
  const router = useRouter();
  return (
    <ul className={cn("flex flex-col gap-2", className)}>
      {START_ROLES.map((r) => (
        <li key={r.title}>
          <button
            type="button"
            onClick={() => {
              run((s) => setRole(s, r.ctx));
              onPicked?.();
              router.push(r.href);
            }}
            className="flex w-full items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-left transition-colors hover:border-brand-200 hover:bg-brand-50"
          >
            {r.avatar}
            <span className="min-w-0 flex-1">
              <span className="block text-body font-bold text-gray-900">
                {r.title}
              </span>
              <span className="block text-caption font-semibold text-brand-700">
                {r.who}
              </span>
              <span className="mt-0.5 block text-caption text-gray-500">
                {r.desc}
              </span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-gray-400" aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  );
}
