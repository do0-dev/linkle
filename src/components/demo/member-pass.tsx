"use client";

import { BadgeCheck, IdCard } from "lucide-react";
import { useEffect, useState } from "react";
import { FillPhoto } from "@/components/shared/photo";
import { Button } from "@/components/ui/button";
import { BottomSheet } from "@/components/ui/sheet";
import { MEMBER_NAME, clubById } from "@/demo/directory";
import { clubPhoto } from "@/lib/demo/media";

/** 제휴 매장에서 보여주는 디지털 부원증. 초 단위로 시간이 흘러 캡처 화면과 구분된다. */
export function MemberPassButton({
  clubId,
  businessName,
  benefit,
}: {
  clubId: string;
  businessName: string;
  benefit: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <BottomSheet
      open={open}
      onOpenChange={setOpen}
      title="디지털 부원증"
      description={`${businessName} 직원에게 이 화면을 보여주세요`}
      trigger={
        <Button size="sm" variant="secondary" className="mt-3">
          <IdCard className="size-4" aria-hidden />
          부원증 보여주기
        </Button>
      }
    >
      {open && <MemberPass clubId={clubId} benefit={benefit} />}
    </BottomSheet>
  );
}

function MemberPass({ clubId, benefit }: { clubId: string; benefit: string }) {
  const club = clubById(clubId);
  const photo = club ? clubPhoto(club.slug) : null;
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const time = now.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const date = now.toLocaleDateString("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "short",
  });

  return (
    <div className="px-5 pb-6">
      <div className="relative overflow-hidden rounded-xl bg-navy-900 text-white shadow-lg">
        {photo && (
          <FillPhoto photo={photo} sizes="420px" className="opacity-35" />
        )}
        <div aria-hidden className="pass-shine absolute inset-0" />
        <div className="relative px-5 pb-5 pt-4">
          <p className="flex items-center gap-1 text-caption font-semibold text-white/80">
            <BadgeCheck className="size-4" aria-hidden />
            LINKLE 인증 부원
          </p>
          <p className="mt-6 text-[26px] font-bold leading-tight">
            {MEMBER_NAME}
          </p>
          <p className="text-body font-semibold text-white/90">
            {club?.name} 부원
          </p>
          <div className="mt-5 flex items-end justify-between">
            <div>
              <p className="text-caption text-white/70">{date}</p>
              <p
                className="font-mono text-[28px] font-bold tabular leading-none"
                aria-live="off"
              >
                {time}
              </p>
            </div>
            <span className="relative flex size-3">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#2bd47a] opacity-75" />
              <span className="relative inline-flex size-3 rounded-full bg-[#2bd47a]" />
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4 rounded-md bg-gray-50 px-4 py-3">
        <p className="text-caption text-gray-500">이 제휴의 혜택</p>
        <p className="mt-0.5 text-body font-semibold text-gray-900">
          {benefit}
        </p>
      </div>
      <p className="mt-3 text-caption text-gray-500">
        시계가 초 단위로 움직이고 빛이 흐르면 실시간 화면이에요. 캡처한 이미지는
        멈춰 있어서 직원이 구분할 수 있어요. 체험 모드의 부원증은 예시예요.
      </p>
    </div>
  );
}
