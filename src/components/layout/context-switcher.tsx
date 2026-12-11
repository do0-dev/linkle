"use client";

import { Check, ChevronDown, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";
import { setDemoLoggedIn } from "@/demo/session";
import { useState } from "react";
import { OrgAvatar, PersonAvatar } from "@/components/shared/org-avatar";
import { BottomSheet } from "@/components/ui/sheet";
import { setRole } from "@/demo/engine";
import {
  businessById,
  clubById,
  MEMBER_NAME,
  personName,
} from "@/demo/directory";
import { ClubThumb } from "@/components/shared/club-thumb";
import { useDemo } from "@/demo/store";
import { serializeContext, type ActiveContext } from "@/lib/domain/context";
import { contextHome } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { switchContext } from "@/server/actions/context";
import type { NavViewer } from "@/server/viewer";
import { isDemoMode } from "./nav-context";

function sameContext(a: ActiveContext, b: ActiveContext) {
  return serializeContext(a) === serializeContext(b);
}

export function contextLabel(v: NavViewer) {
  if (v.context.kind === "club") return `${v.contextName ?? "동아리"} 운영`;
  if (v.context.kind === "business") return v.contextName ?? "업체";
  return isDemoMode() ? `부원 · ${v.displayName}` : "부원 모드";
}

type Option = {
  ctx: ActiveContext;
  title: string;
  sub: string;
  avatar: React.ReactNode;
};

/** 운영진/업체 권한이 있는 사용자(체험 모드는 모두)에게 보인다. */
/** 그룹별로 처음에 보여 줄 개수 (나머지는 더 보기) */
const COLLAPSE_AT: Record<string, number> = { "동아리 운영진": 8, 제휴업체: 6 };
const limitOf = (label: string) => COLLAPSE_AT[label] ?? 99;

export function ContextSwitcher({
  viewer,
  variant = "pill",
}: {
  viewer: NavViewer;
  variant?: "pill" | "row";
}) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const router = useRouter();
  const { run } = useDemo();
  const demo = isDemoMode();
  if (viewer.staffClubs.length === 0 && viewer.businesses.length === 0)
    return null;

  const groups: { label: string; options: Option[] }[] = [
    {
      label: "부원",
      options: [
        {
          ctx: { kind: "member" } as ActiveContext,
          title: demo ? `${MEMBER_NAME} (일반 부원)` : "부원 모드",
          sub: "동아리 탐색·가입, Bump 인증, 협찬 혜택",
          avatar: (
            <PersonAvatar name={demo ? MEMBER_NAME : viewer.displayName} />
          ),
        },
      ],
    },
    {
      label: "동아리 운영진",
      options: viewer.staffClubs.map((c) => {
        const dc = demo ? clubById(c.clubId) : undefined;
        return {
          ctx: { kind: "club", clubId: c.clubId } as ActiveContext,
          title: c.name,
          sub: dc
            ? `운영진 ${personName(dc.ownerId)} · 부원 관리, Bump 세션, 제휴`
            : "부원 관리, Bump 세션, 제휴 협의·리포트",
          avatar: dc ? (
            <ClubThumb
              slug={dc.slug}
              name={c.name}
              category={c.category}
              size="sm"
            />
          ) : (
            <OrgAvatar name={c.name} tone={c.category} size="sm" />
          ),
        };
      }),
    },
    {
      label: "제휴업체",
      options: viewer.businesses.map((b) => ({
        ctx: { kind: "business", businessId: b.businessId } as ActiveContext,
        title: b.name,
        sub: demo
          ? `담당 ${personName(businessById(b.businessId)?.ownerId)} · 캠페인, 리포트 검토`
          : "캠페인, 동아리 제안, 리포트 검토",
        avatar: <OrgAvatar name={b.name} tone="business" size="sm" />,
      })),
    },
  ].filter((g) => g.options.length > 0);

  const select = (ctx: ActiveContext) => {
    run((s) => setRole(s, ctx));
    setOpen(false);
    router.push(contextHome(ctx.kind));
  };

  const trigger =
    variant === "pill" ? (
      <button
        type="button"
        aria-label={`역할 바꾸기 (현재: ${contextLabel(viewer)})`}
        className="flex h-8 max-w-[11.5rem] items-center gap-1 rounded-full border border-gray-200 bg-white pl-3 pr-2 text-label font-semibold text-gray-800"
      >
        <span className="truncate">{contextLabel(viewer)}</span>
        <ChevronDown className="size-4 shrink-0 text-gray-500" aria-hidden />
      </button>
    ) : (
      <button
        type="button"
        aria-label={`역할 바꾸기 (현재: ${contextLabel(viewer)})`}
        className="flex w-full items-center gap-2 rounded-md border border-gray-200 px-3 py-2.5 text-left hover:bg-gray-50"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-caption text-gray-500">
            {demo ? "체험 중인 역할" : "현재 모드"}
          </span>
          <span className="block truncate text-label font-semibold text-gray-900">
            {contextLabel(viewer)}
          </span>
        </span>
        <ChevronDown className="size-4 shrink-0 text-gray-500" aria-hidden />
      </button>
    );

  return (
    <BottomSheet
      open={open}
      onOpenChange={setOpen}
      trigger={trigger}
      title={demo ? "어떤 역할로 체험할까요?" : "어떤 역할로 볼까요?"}
      description={
        demo
          ? "역할을 바꿔가며 동아리와 업체 양쪽 화면을 모두 써볼 수 있어요."
          : "권한이 있는 동아리와 업체만 표시돼요."
      }
    >
      <div className="flex flex-col gap-3">
        {groups.map((g) => (
          <div key={g.label}>
            <p className="px-3 pb-1 text-caption font-semibold text-gray-500">
              {g.label}
            </p>
            <ul className="flex flex-col">
              {(expanded[g.label] || g.options.length <= limitOf(g.label) + 2
                ? g.options
                : g.options.filter(
                    (o, i) =>
                      i < limitOf(g.label) ||
                      sameContext(o.ctx, viewer.context),
                  )
              ).map((o) => {
                const selected = sameContext(o.ctx, viewer.context);
                const inner = (
                  <>
                    {o.avatar}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-body font-semibold text-gray-900">
                        {o.title}
                      </span>
                      <span className="block truncate text-label text-gray-500">
                        {o.sub}
                      </span>
                    </span>
                    {selected && (
                      <Check
                        className="size-5 text-brand-600"
                        aria-label="선택됨"
                      />
                    )}
                  </>
                );
                const cls = cn(
                  "flex min-h-14 w-full items-center gap-3 rounded-md px-3 py-2 text-left hover:bg-gray-50",
                  selected && "bg-brand-50/60",
                );
                return (
                  <li key={serializeContext(o.ctx)}>
                    {demo ? (
                      <button
                        type="button"
                        aria-pressed={selected}
                        className={cls}
                        onClick={() => select(o.ctx)}
                      >
                        {inner}
                      </button>
                    ) : (
                      <form
                        action={switchContext}
                        onSubmit={() => setOpen(false)}
                      >
                        <input
                          type="hidden"
                          name="context"
                          value={serializeContext(o.ctx)}
                        />
                        <button
                          type="submit"
                          aria-pressed={selected}
                          className={cls}
                        >
                          {inner}
                        </button>
                      </form>
                    )}
                  </li>
                );
              })}
            </ul>
            {!expanded[g.label] && g.options.length > limitOf(g.label) + 2 && (
              <button
                type="button"
                onClick={() => setExpanded((e) => ({ ...e, [g.label]: true }))}
                className="mx-3 mt-1 flex h-10 items-center text-label font-semibold text-brand-700"
              >
                {g.options.length - limitOf(g.label)}곳 더 보기
              </button>
            )}
          </div>
        ))}
        {demo && (
          <button
            type="button"
            onClick={() => {
              setDemoLoggedIn(false);
              setOpen(false);
              router.push("/login");
            }}
            className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-md border border-gray-200 py-3 text-label font-semibold text-gray-700 hover:bg-gray-50"
          >
            <LogIn className="size-4" aria-hidden />
            로그인 화면으로 가기
          </button>
        )}
      </div>
    </BottomSheet>
  );
}
