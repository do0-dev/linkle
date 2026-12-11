import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { DemoProposalForm } from "@/components/demo/proposal-form";
import { EmptyState } from "@/components/ui/empty-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "제휴 제안" };

export default function NewPartnershipPage() {
  return (
    <>
      <AppHeader title="제휴 제안" backHref="/partnerships" />
      {isSupabaseConfigured() ? (
        <div className="bg-white">
          <EmptyState title="제휴 제안서는 다음 업데이트에서 열려요" />
        </div>
      ) : (
        <Suspense fallback={<ListSkeleton rows={6} />}>
          <DemoProposalForm />
        </Suspense>
      )}
    </>
  );
}
