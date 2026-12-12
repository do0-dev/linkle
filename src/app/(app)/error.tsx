"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function AppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="bg-white">
      <EmptyState
        title="정보를 불러오지 못했어요"
        description="네트워크 상태를 확인하고 다시 시도해 주세요. 문제가 계속되면 잠시 후 다시 접속해 주세요."
        action={
          <Button variant="secondary" onClick={reset}>
            <RefreshCw aria-hidden />
            다시 시도
          </Button>
        }
      />
    </div>
  );
}
