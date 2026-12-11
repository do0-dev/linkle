import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { EmptyState } from "@/components/ui/empty-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { DemoScanEntry } from "@/components/demo/bump-scan-entry";

export const metadata = { title: "Bump 인증" };

export default function ScanPage() {
  return (
    <>
      <AppHeader title="Bump 인증" backHref="/bump" />
      {isSupabaseConfigured() ? (
        <div className="bg-white">
          <EmptyState title="Bump 인증 화면은 다음 업데이트에서 열려요" />
        </div>
      ) : (
        <Suspense fallback={<ListSkeleton rows={4} />}>
          <DemoScanEntry />
        </Suspense>
      )}
    </>
  );
}
