import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { EmptyState } from "@/components/ui/empty-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { BumpCheckFlow } from "@/components/demo/bump-check";

export const metadata = { title: "Bump 인증" };

export default function CheckPage({ params }: PageProps<"/bump/check/[id]">) {
  return (
    <>
      <AppHeader title="Bump 인증" backHref="/bump" />
      {isSupabaseConfigured() ? (
        <div className="bg-white">
          <EmptyState title="Bump 인증 화면은 다음 업데이트에서 열려요" />
        </div>
      ) : (
        <Suspense fallback={<ListSkeleton rows={4} />}>
          <Resolved params={params} />
        </Suspense>
      )}
    </>
  );
}

async function Resolved({ params }: { params: PageProps<"/bump/check/[id]">["params"] }) {
  return <BumpCheckFlow sessionId={(await params).id} />;
}
