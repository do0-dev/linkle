"use client";

import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { OrgAvatar, PersonAvatar } from "@/components/shared/org-avatar";
import { BottomSheet } from "@/components/ui/sheet";
import { serializeContext, type ActiveContext } from "@/lib/domain/context";
import { cn } from "@/lib/utils";
import { switchContext } from "@/server/actions/context";
import type { NavViewer } from "@/server/viewer";

function sameContext(a: ActiveContext, b: ActiveContext) {
  return serializeContext(a) === serializeContext(b);
}

export function contextLabel(v: NavViewer) {
  if (v.context.kind === "club") return `${v.contextName ?? "동아리"} 운영`;
  if (v.context.kind === "business") return v.contextName ?? "업체";
  return "부원 모드";
}

/** 운영진/업체 권한이 있는 사용자만 보인다. */
export function ContextSwitcher({ viewer, variant = "pill" }: { viewer: NavViewer; variant?: "pill" | "row" }) {
  const [open, setOpen] = useState(false);
  if (viewer.staffClubs.length === 0 && viewer.businesses.length === 0) return null;

  const options: { ctx: ActiveContext; title: string; sub: string; avatar: React.ReactNode }[] = [
    { ctx: { kind: "member" }, title: "부원 모드", sub: "내 동아리 활동과 Bump", avatar: <PersonAvatar name={viewer.displayName} /> },
    ...viewer.staffClubs.map((c) => ({
      ctx: { kind: "club", clubId: c.clubId } as ActiveContext,
      title: c.name,
      sub: "동아리 운영진",
      avatar: <OrgAvatar name={c.name} tone={c.category} size="sm" />,
    })),
    ...viewer.businesses.map((b) => ({
      ctx: { kind: "business", businessId: b.businessId } as ActiveContext,
      title: b.name,
      sub: "제휴업체",
      avatar: <OrgAvatar name={b.name} tone="business" size="sm" />,
    })),
  ];

  const trigger =
    variant === "pill" ? (
      <button
        type="button"
        className="flex h-8 max-w-[11rem] items-center gap-1 rounded-full border border-gray-200 bg-white pl-3 pr-2 text-label font-semibold text-gray-800"
      >
        <span className="truncate">{contextLabel(viewer)}</span>
        <ChevronDown className="size-4 shrink-0 text-gray-500" aria-hidden />
      </button>
    ) : (
      <button
        type="button"
        className="flex w-full items-center gap-2 rounded-md border border-gray-200 px-3 py-2.5 text-left hover:bg-gray-50"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-caption text-gray-500">현재 모드</span>
          <span className="block truncate text-label font-semibold text-gray-900">{contextLabel(viewer)}</span>
        </span>
        <ChevronDown className="size-4 shrink-0 text-gray-500" aria-hidden />
      </button>
    );

  return (
    <BottomSheet open={open} onOpenChange={setOpen} trigger={trigger} title="어떤 역할로 볼까요?" description="권한이 있는 동아리와 업체만 표시돼요.">
      <ul className="flex flex-col">
        {options.map((o) => {
          const selected = sameContext(o.ctx, viewer.context);
          return (
            <li key={serializeContext(o.ctx)}>
              <form action={switchContext} onSubmit={() => setOpen(false)}>
                <input type="hidden" name="context" value={serializeContext(o.ctx)} />
                <button
                  type="submit"
                  aria-pressed={selected}
                  className={cn(
                    "flex min-h-14 w-full items-center gap-3 rounded-md px-3 py-2 text-left hover:bg-gray-50",
                    selected && "bg-brand-50/60",
                  )}
                >
                  {o.avatar}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-body font-semibold text-gray-900">{o.title}</span>
                    <span className="block text-label text-gray-500">{o.sub}</span>
                  </span>
                  {selected && <Check className="size-5 text-brand-600" aria-label="선택됨" />}
                </button>
              </form>
            </li>
          );
        })}
      </ul>
    </BottomSheet>
  );
}
