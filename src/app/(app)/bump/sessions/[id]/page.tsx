import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { EmptyState } from "@/components/ui/empty-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { DemoSessionManage } from "@/components/demo/bump-staff";

export const metadata = { title: "Bump 세션" };

export default function SessionPage({
  params,
}: PageProps<"/bump/sessions/[id]">) {
  return (
    <>
      <AppHeader title="Bump 세션" backHref="/bump" />
      {isSupabaseConfigured() ? (
        <div className="bg-white">
          <EmptyState title="세션 관리 화면은 다음 업데이트에서 열려요" />
        </div>
      ) : (
        <Suspense fallback={<ListSkeleton rows={6} />}>
          <Resolved params={params} />
        </Suspense>
      )}
    </>
  );
}

async function Resolved({
  params,
}: {
  params: PageProps<"/bump/sessions/[id]">["params"];
}) {
  return <DemoSessionManage id={(await params).id} />;
}
