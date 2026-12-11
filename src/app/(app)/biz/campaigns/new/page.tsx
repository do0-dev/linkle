import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { DemoCampaignForm } from "@/components/demo/demo-org";
import { EmptyState } from "@/components/ui/empty-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "캠페인 등록" };

export default function NewCampaignPage() {
  return (
    <>
      <AppHeader title="캠페인 등록" backHref="/biz" />
      {isSupabaseConfigured() ? (
        <div className="bg-white">
          <EmptyState title="캠페인 등록 화면은 다음 업데이트에서 열려요" />
        </div>
      ) : (
        <Suspense fallback={<ListSkeleton rows={6} />}>
          <DemoCampaignForm />
        </Suspense>
      )}
    </>
  );
}
