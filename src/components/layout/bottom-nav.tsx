"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { ActiveContext } from "@/lib/domain/context";
import { isActive, navItemsFor } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { useNavViewer } from "./nav-context";
import { NAV_ICONS } from "./nav-icons";
import { BumpGlyph } from "@/components/brand/bump-glyph";

export function BottomNav() {
  return (
    <nav
      aria-label="하단 메뉴"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-150 bg-white/95 pb-safe backdrop-blur-sm lg:hidden"
    >
      <Suspense fallback={<Items kind="member" pathname={null} />}>
        <ResolvedItems />
      </Suspense>
    </nav>
  );
}

function ResolvedItems() {
  const viewer = useNavViewer();
  const pathname = usePathname();
  return <Items kind={viewer?.context.kind ?? "member"} pathname={pathname} />;
}

function Items({
  kind,
  pathname,
}: {
  kind: ActiveContext["kind"];
  pathname: string | null;
}) {
  const items = navItemsFor(kind);
  return (
    <ul className="mx-auto flex h-[var(--bottom-nav-height)] max-w-2xl">
      {items.map((item) => {
        const Icon = NAV_ICONS[item.key];
        const active = pathname ? isActive(item, pathname) : false;
        if (item.key === "bump") {
          // 시그니처: 가운데 Bump 버튼
          return (
            <li key={item.key} className="flex flex-1 justify-center">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-label="Bump"
                className="group -mt-5 flex flex-col items-center gap-1 text-[11px] font-semibold"
              >
                <span
                  className={cn(
                    "flex size-[54px] items-center justify-center rounded-full bg-brand-600 text-white shadow-[0_6px_16px_-6px_rgb(0_84_233/0.6)] ring-4 ring-white transition-transform group-active:scale-95",
                    active && "bg-brand-700",
                  )}
                >
                  <BumpGlyph className="size-7" />
                </span>
                <span className={active ? "text-brand-700" : "text-gray-500"}>
                  Bump
                </span>
              </Link>
            </li>
          );
        }
        return (
          <li key={item.key} className="flex-1">
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors",
                active ? "text-gray-900" : "text-gray-400 hover:text-gray-600",
              )}
            >
              <Icon
                className="size-[22px]"
                strokeWidth={active ? 2.2 : 1.8}
                aria-hidden
              />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
