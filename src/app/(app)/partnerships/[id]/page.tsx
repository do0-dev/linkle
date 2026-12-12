import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { DemoPartnershipDetail } from "@/components/demo/partnership-detail";
import { EmptyState } from "@/components/ui/empty-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "제휴 상세" };

export default function PartnershipPage({
  params,
}: PageProps<"/partnerships/[id]">) {
  return (
    <>
      <AppHeader title="제휴 상세" backHref="/partnerships" />
      {isSupabaseConfigured() ? (
        <div className="bg-white">
          <EmptyState title="제휴 상세 화면은 다음 업데이트에서 열려요" />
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
  params: PageProps<"/partnerships/[id]">["params"];
}) {
  const { id } = await params;
  return <DemoPartnershipDetail id={id} />;
}
