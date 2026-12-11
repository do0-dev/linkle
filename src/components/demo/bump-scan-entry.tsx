"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ListSkeleton } from "@/components/ui/skeleton";
import { upsertExternalSession } from "@/demo/engine";
import { useDemo } from "@/demo/store";
import { extractDemoToken, verifyToken } from "@/demo/token";
import { BUMP_RESULT } from "@/lib/domain/bump";
import { BumpCheckFlow } from "./bump-check";

/** 휴대폰 기본 카메라로 운영진 QR(링크)을 찍고 들어온 경우 */
export function DemoScanEntry() {
  const sp = useSearchParams();
  const { state, run } = useDemo();
  const [res, setRes] = useState<
    | { sid: string; at: number }
    | { error: "invalid_token" | "expired_token" }
    | null
  >(null);
  const raw = sp.get("t") ?? "";
  const ready = Boolean(state);

  useEffect(() => {
    if (!ready || res) return;
    (async () => {
      const token = extractDemoToken(raw);
      const v = token
        ? await verifyToken(token)
        : ({ ok: false, code: "invalid_token" } as const);
      if (!v.ok) return setRes({ error: v.code });
      const at = Date.now();
      run((s) =>
        upsertExternalSession(s, {
          ...v.session,
          partnershipId: null,
          placeName: null,
          expected: null,
          status: "active",
          startedAt: v.session.opensAt,
          endedAt: null,
          anchorOnFirstCheckin: false,
          external: true,
        }),
      );
      setRes({ sid: v.session.id, at });
    })();
  }, [ready, res, raw, run]);

  if (!res) return <ListSkeleton rows={3} />;
  if ("error" in res) {
    const r = BUMP_RESULT[res.error];
    return (
      <div className="bg-white">
        <EmptyState
          title={r.title}
          description={r.body}
          action={
            <Button asChild variant="secondary">
              <Link href="/bump">Bump 홈</Link>
            </Button>
          }
        />
      </div>
    );
  }
  return <BumpCheckFlow sessionId={res.sid} preVerifiedAt={res.at} />;
}
