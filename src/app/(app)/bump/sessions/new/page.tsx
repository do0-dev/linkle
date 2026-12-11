import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { EmptyState } from "@/components/ui/empty-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { DemoCreateSession } from "@/components/demo/bump-staff";

export const metadata = { title: "Bump 세션 열기" };

export default function NewSessionPage() {
  return (
    <>
      <AppHeader title="Bump 세션 열기" backHref="/bump" />
      {isSupabaseConfigured() ? (
        <div className="bg-white">
          <EmptyState title="세션 생성 화면은 다음 업데이트에서 열려요" />
        </div>
      ) : (
        <Suspense fallback={<ListSkeleton rows={6} />}>
          <DemoCreateSession />
        </Suspense>
      )}
    </>
  );
}
