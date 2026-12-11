"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { DemoChip } from "@/components/demo/demo-chip";
import { ContextSwitcher } from "./context-switcher";
import { isDemoMode, useNavViewer } from "./nav-context";

export function HeaderTools() {
  return (
    <Suspense fallback={<div className="h-8 w-8" />}>
      <Resolved />
    </Suspense>
  );
}

function Resolved() {
  const viewer = useNavViewer();
  if (!viewer && isDemoMode()) return <div className="h-8 w-8" />;
  if (!viewer) {
    return (
      <Button asChild size="sm" variant="secondary">
        <Link href="/login">로그인</Link>
      </Button>
    );
  }
  const unread = viewer.unreadNotifications;
  return (
    <div className="flex items-center gap-1">
      {isDemoMode() && <DemoChip />}
      <div className="lg:hidden">
        <ContextSwitcher viewer={viewer} />
      </div>
      <Link
        href="/notifications"
        className="relative flex size-10 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100"
        aria-label={unread > 0 ? `알림 ${unread}개 읽지 않음` : "알림"}
      >
        <Bell className="size-[22px]" strokeWidth={1.8} aria-hidden />
        {unread > 0 && (
          <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger-600 px-1 text-[10px] font-bold text-white tabular">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </Link>
    </div>
  );
}
