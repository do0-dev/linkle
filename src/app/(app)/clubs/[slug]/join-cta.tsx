"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { BottomSheet } from "@/components/ui/sheet";
import { applyToClub } from "@/server/actions/membership";

export function JoinSheet({
  clubId,
  slug,
  clubName,
}: {
  clubId: string;
  slug: string;
  clubName: string;
}) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(applyToClub, null);

  if (state?.ok) {
    return (
      <p
        role="status"
        className="flex h-12 items-center justify-center rounded-md bg-success-50 text-label font-semibold text-success-600"
      >
        가입 신청을 보냈어요
      </p>
    );
  }

  return (
    <BottomSheet
      open={open}
      onOpenChange={setOpen}
      title={`${clubName}에 가입 신청`}
      description="운영진이 승인하면 부원으로 활동하고 Bump 인증에 참여할 수 있어요."
      trigger={
        <Button size="lg" block>
          가입 신청하기
        </Button>
      }
    >
      <form action={action} className="flex flex-col gap-3 px-3 pb-2">
        <input type="hidden" name="clubId" value={clubId} />
        <input type="hidden" name="slug" value={slug} />
        <label
          htmlFor="join-message"
          className="text-label font-semibold text-gray-700"
        >
          운영진에게 한마디{" "}
          <span className="font-normal text-gray-400">(선택)</span>
        </label>
        <Textarea
          id="join-message"
          name="message"
          maxLength={300}
          placeholder="예: 입문자인데 함께하고 싶어요!"
        />
        {state && !state.ok && (
          <p role="alert" className="text-label text-danger-600">
            {state.message}
          </p>
        )}
        <Button type="submit" size="lg" block disabled={pending}>
          {pending ? "보내는 중…" : "신청 보내기"}
        </Button>
      </form>
    </BottomSheet>
  );
}
