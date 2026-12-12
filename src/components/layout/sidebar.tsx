"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { isActive, navItemsFor } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { ContextSwitcher } from "./context-switcher";
import { Logo } from "./logo";
import { isDemoMode, useNavViewer } from "./nav-context";
import { NAV_ICONS } from "./nav-icons";

/** 데스크톱(lg 이상) 전용 좌측 내비게이션 */
export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-gray-150 bg-white px-3 py-5 lg:flex">
      <Link href="/" className="mb-6 px-3" aria-label="링클 홈">
        <Logo />
      </Link>
      <Suspense fallback={<SidebarBody />}>
        <ResolvedSidebar />
      </Suspense>
    </aside>
  );
}

function ResolvedSidebar() {
  const viewer = useNavViewer();
  const pathname = usePathname();
  return <SidebarBody resolved viewer={viewer} pathname={pathname} />;
}

// fallback 은 usePathname 을 호출하지 않는다 (동적 경로 프리렌더 시 suspend 방지)
function SidebarBody({
  resolved = false,
  viewer = null,
  pathname = null,
}: {
  resolved?: boolean;
  viewer?: ReturnType<typeof useNavViewer>;
  pathname?: string | null;
}) {
  const items = navItemsFor(viewer?.context.kind ?? "member");
  return (
    <>
      {viewer && (
        <div className="mb-4">
          <ContextSwitcher viewer={viewer} variant="row" />
        </div>
      )}
      <nav aria-label="주요 메뉴">
        <ul className="flex flex-col gap-0.5">
          {items.map((item) => {
            const Icon = NAV_ICONS[item.key];
            const active = pathname ? isActive(item, pathname) : false;
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-11 items-center gap-3 rounded-md px-3 text-body font-medium transition-colors",
                    active
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  )}
                >
                  <Icon
                    className="size-5"
                    strokeWidth={active ? 2.2 : 1.8}
                    aria-hidden
                  />
                  {item.key === "my" ? "MY" : item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="mt-auto px-3">
        {resolved && !viewer && !isDemoMode() && (
          <div className="flex flex-col gap-2">
            <p className="text-label text-gray-500">
              로그인하면 가입 신청, Bump 인증, 제휴 제안을 할 수 있어요.
            </p>
            <Button asChild block>
              <Link href="/login">로그인</Link>
            </Button>
          </div>
        )}
        {viewer && (
          <p className="truncate text-label text-gray-500">
            {viewer.displayName}님
          </p>
        )}
      </div>
    </>
  );
}
