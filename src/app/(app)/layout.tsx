import { BottomNav } from "@/components/layout/bottom-nav";
import { NavProvider } from "@/components/layout/nav-context";
import { PreviewBanner } from "@/components/layout/preview-banner";
import { Sidebar } from "@/components/layout/sidebar";
import { Toaster } from "@/components/ui/toast";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getViewer, toNavViewer } from "@/server/viewer";

export default function AppLayout({ children }: LayoutProps<"/">) {
  // 세션 조회는 기다리지 않고 promise 로 내려보낸다. 내비게이션만 Suspense 안에서 갱신되고
  // 페이지 본문은 세션을 기다리지 않고 바로 렌더링된다.
  const navPromise = getViewer().then(toNavViewer);
  return (
    <NavProvider navPromise={navPromise}>
      <div className="lg:flex">
        <Sidebar />
        <div className="min-w-0 flex-1">
          {!isSupabaseConfigured() && <PreviewBanner />}
          <main className="mx-auto min-h-dvh max-w-2xl bg-gray-50 pb-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom)+16px)] lg:border-x lg:border-gray-150 lg:pb-10">
            {children}
          </main>
        </div>
      </div>
      <BottomNav />
      <Toaster />
    </NavProvider>
  );
}
