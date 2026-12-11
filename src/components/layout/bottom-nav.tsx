"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { ActiveContext } from "@/lib/domain/context";
import { isActive, navItemsFor } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { useNavViewer } from "./nav-context";
import { NAV_ICONS } from "./nav-icons";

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

function Items({ kind, pathname }: { kind: ActiveContext["kind"]; pathname: string | null }) {
  const items = navItemsFor(kind);
  return (
    <ul className="mx-auto flex h-[var(--bottom-nav-height)] max-w-2xl">
      {items.map((item) => {
        const Icon = NAV_ICONS[item.key];
        const active = pathname ? isActive(item, pathname) : false;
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
              <Icon className="size-[22px]" strokeWidth={active ? 2.2 : 1.8} aria-hidden />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
