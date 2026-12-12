import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { DemoReportView } from "@/components/demo/report-view";
import { EmptyState } from "@/components/ui/empty-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "성과 리포트" };

export default function ReportPage({
  params,
}: PageProps<"/partnerships/[id]/report">) {
  return (
    <>
      <AppHeader
        title="성과 리포트"
        backHref="/partnerships"
        className="print:hidden"
      />
      {isSupabaseConfigured() ? (
        <div className="bg-white">
          <EmptyState title="성과 리포트 화면은 다음 업데이트에서 열려요" />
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
  params: PageProps<"/partnerships/[id]/report">["params"];
}) {
  const { id } = await params;
  return <DemoReportView id={id} />;
}
