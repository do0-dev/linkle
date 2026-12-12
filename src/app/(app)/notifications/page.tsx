import { Bell } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { LoginPrompt } from "@/components/shared/login-prompt";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import { cn, relativeTime } from "@/lib/utils";
import { markAllNotificationsRead } from "@/server/actions/profile";
import { listNotifications } from "@/server/queries/member";
import { getViewer } from "@/server/viewer";
import { DemoNotifications } from "@/components/demo/demo-org";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "알림" };

export default function NotificationsPage() {
  return (
    <>
      <AppHeader title="알림" backHref="/my" />
      <Suspense fallback={<ListSkeleton rows={5} />}>
        <Content />
      </Suspense>
    </>
  );
}

async function Content() {
  if (!isSupabaseConfigured()) return <DemoNotifications />;
  const viewer = await getViewer();
  if (!viewer) {
    return (
      <div className="bg-white">
        <LoginPrompt
          next="/notifications"
          title="로그인이 필요해요"
          description="가입 승인, 제휴 제안, Bump 결과를 알림으로 받아볼 수 있어요."
        />
      </div>
    );
  }
  const items = await listNotifications(viewer);
  if (items.length === 0) {
    return (
      <div className="bg-white">
        <EmptyState
          icon={Bell}
          title="새 알림이 없어요"
          description="가입 승인, 제휴 제안, 리포트 검토 결과를 알려드려요."
        />
      </div>
    );
  }
  const hasUnread = items.some((n) => !n.read);
  return (
    <div className="bg-white">
      {hasUnread && (
        <form
          action={markAllNotificationsRead}
          className="flex justify-end px-3 pt-2"
        >
          <Button type="submit" variant="ghost" size="sm">
            모두 읽음
          </Button>
        </form>
      )}
      <ul className="divide-y divide-gray-100">
        {items.map((n) => {
          const body = (
            <>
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
                  {relativeTime(n.createdAt)}
                </span>
              </span>
            </>
          );
          return (
            <li key={n.id}>
              {n.link?.startsWith("/") ? (
                <Link
                  href={n.link}
                  className="flex gap-3 px-5 py-4 hover:bg-gray-50"
                >
                  {body}
                </Link>
              ) : (
                <div className="flex gap-3 px-5 py-4">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
