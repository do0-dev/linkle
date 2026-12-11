"use client";

import { toast } from "@/components/ui/toast";
import { Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { StickyCta } from "@/components/layout/sticky-cta";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { BottomSheet } from "@/components/ui/sheet";
import { MEMBER_ID } from "@/demo/directory";
import { applyToClub, isSessionOpen } from "@/demo/engine";
import { FavoriteButton } from "@/components/shared/favorite-button";
import { useDemo } from "@/demo/store";

function Note({ children }: { children: React.ReactNode }) {
  return <p className="text-center text-label text-gray-600">{children}</p>;
}

export function DemoClubCta({
  clubId,
  clubName,
  recruiting,
}: {
  clubId: string;
  clubName: string;
  recruiting: boolean;
}) {
  const { state, run } = useDemo();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  if (!state) return null;
  const role = state.role;

  const heart = <FavoriteButton kind="clubs" id={clubId} name={clubName} />;
  if (role.kind === "business") {
    return (
      <StickyCta>
        <div className="flex gap-2">
          {heart}
          <Button asChild size="lg" block>
            <Link href={`/partnerships/new?club=${clubId}`}>제휴 제안하기</Link>
          </Button>
        </div>
      </StickyCta>
    );
  }
  if (role.kind === "club") {
    return (
      <StickyCta>
        {role.clubId === clubId ? (
          <div className="grid grid-cols-2 gap-2">
            <Button asChild size="lg" variant="outline">
              <Link href="/manage">프로필·부원 관리</Link>
            </Button>
            <Button asChild size="lg">
              <a href="#compose">활동 작성</a>
            </Button>
          </div>
        ) : (
          <Note>
            다른 동아리 페이지예요. 가입 신청은 부원 역할에서 해볼 수 있어요.
          </Note>
        )}
      </StickyCta>
    );
  }

  const m = state.memberships.find(
    (x) => x.clubId === clubId && x.userId === MEMBER_ID,
  );
  if (m?.status === "approved") {
    const live = state.sessions.find(
      (x) => x.clubId === clubId && isSessionOpen(x),
    );
    const done =
      live &&
      state.checkins.some(
        (c) => c.sessionId === live.id && c.userId === MEMBER_ID,
      );
    return (
      <StickyCta>
        <div className="flex gap-2">
          <p className="flex h-12 shrink-0 items-center gap-1.5 rounded-md bg-gray-100 px-3.5 text-label font-semibold text-gray-700">
            <Users className="size-4" aria-hidden />내 동아리
          </p>
          {live && !done ? (
            <Button asChild size="lg" block>
              <Link href={`/bump/check/${live.id}`}>지금 Bump 하기</Link>
            </Button>
          ) : (
            <Button asChild size="lg" block variant="outline">
              <Link href="/bump/league">이번 주 리그 보기</Link>
            </Button>
          )}
        </div>
      </StickyCta>
    );
  }
  if (m?.status === "pending") {
    return (
      <StickyCta>
        <p className="flex h-12 items-center justify-center rounded-md bg-brand-50 text-label font-semibold text-brand-700">
          가입 신청을 검토하고 있어요 · {clubName} 운영진 역할에서 승인해 보세요
        </p>
      </StickyCta>
    );
  }
  if (!recruiting) {
    return (
      <StickyCta>
        <div className="flex items-center gap-2">
          {heart}
          <p className="flex-1 text-center text-label text-gray-600">
            지금은 부원을 모집하지 않아요. 관심 저장해 두세요.
          </p>
        </div>
      </StickyCta>
    );
  }
  return (
    <StickyCta>
      <div className="flex gap-2">
        {heart}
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
          <form
            className="flex flex-col gap-3 px-3 pb-2"
            onSubmit={(e) => {
              e.preventDefault();
              const r = run((s) =>
                applyToClub(s, clubId, message.trim() || null),
              );
              if (r.ok) {
                setOpen(false);
                toast("가입 신청을 보냈어요. 운영진이 확인하면 알려드려요");
              } else setError(r.message);
            }}
          >
            <label
              htmlFor="join-message"
              className="text-label font-semibold text-gray-700"
            >
              운영진에게 한마디{" "}
              <span className="font-normal text-gray-400">(선택)</span>
            </label>
            <Textarea
              id="join-message"
              maxLength={300}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="예: 입문자인데 함께하고 싶어요!"
            />
            {error && (
              <p role="alert" className="text-label text-danger-600">
                {error}
              </p>
            )}
            <Button type="submit" size="lg" block>
              신청 보내기
            </Button>
          </form>
        </BottomSheet>
      </div>
    </StickyCta>
  );
}

export function DemoCampaignCta({
  campaignId,
  businessId,
  closed,
}: {
  campaignId: string;
  businessId: string;
  closed: boolean;
}) {
  const { state } = useDemo();
  if (!state) return null;
  const role = state.role;
  if (role.kind === "business" && role.businessId === businessId) {
    return (
      <StickyCta>
        <Button asChild size="lg" block variant="secondary">
          <Link href="/partnerships">이 캠페인의 신청 보기</Link>
        </Button>
      </StickyCta>
    );
  }
  if (closed) return null;
  if (role.kind === "club") {
    const applied = state.partnerships.find(
      (p) =>
        p.clubId === role.clubId &&
        p.campaignId === campaignId &&
        !["declined", "cancelled", "completed"].includes(p.status),
    );
    return (
      <StickyCta>
        {applied ? (
          <Button asChild size="lg" block variant="secondary">
            <Link href={`/partnerships/${applied.id}`}>
              진행 중인 제휴 보기
            </Link>
          </Button>
        ) : (
          <Button asChild size="lg" block>
            <Link href={`/partnerships/new?campaign=${campaignId}`}>
              제휴 신청서 작성하기
            </Link>
          </Button>
        )}
      </StickyCta>
    );
  }
  return (
    <StickyCta>
      <Note>
        제휴 신청은 동아리 운영진 역할에서 해볼 수 있어요. 위의 역할 버튼을 눌러
        바꿔보세요.
      </Note>
    </StickyCta>
  );
}

export function DemoBusinessCta({
  businessId,
  businessName,
}: {
  businessId: string;
  businessName: string;
}) {
  const { state } = useDemo();
  if (!state || state.role.kind === "business") return null;
  const heart = (
    <FavoriteButton kind="businesses" id={businessId} name={businessName} />
  );
  return (
    <StickyCta>
      <div className="flex gap-2">
        {heart}
        {state.role.kind === "club" ? (
          <Button asChild size="lg" block>
            <Link href={`/partnerships/new?business=${businessId}`}>
              이 업체에 제휴 제안하기
            </Link>
          </Button>
        ) : (
          <p className="flex flex-1 items-center text-label text-gray-600">
            관심 업체로 저장하면 MY에서 다시 볼 수 있어요.
          </p>
        )}
      </div>
    </StickyCta>
  );
}
