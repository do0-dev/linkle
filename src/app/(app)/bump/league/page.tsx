import { Trophy } from "lucide-react";
import { connection } from "next/server";
import { Suspense } from "react";
import { LeagueBoard } from "@/components/bump/league";
import { AppHeader } from "@/components/layout/app-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "Bump League" };

export default function LeaguePage() {
  return (
    <>
      <AppHeader title="Bump League" backHref="/bump" />
      <Suspense fallback={<Skeleton className="m-5 h-96" />}>
        <Board />
      </Suspense>
    </>
  );
}

async function Board() {
  // 순위는 현재 시각(주 시작) 기준이라 요청 시점에 그린다
  await connection();
  if (isSupabaseConfigured()) {
    return (
      <div className="bg-white">
        <EmptyState
          icon={Trophy}
          title="리그는 준비 중이에요"
          description="실서비스 리그 집계는 다음 단계에서 서버 함수로 연결돼요."
        />
      </div>
    );
  }
  return <LeagueBoard />;
}
