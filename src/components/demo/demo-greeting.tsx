"use client";

import { ArrowRight, Handshake, MapPinCheck, Store, Users } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { CLUBS } from "@/demo/directory";
import { isSessionOpen, pendingTerms } from "@/demo/engine";
import { DEMO_TRY_SESSION_ID } from "@/demo/initial";
import { useDemo } from "@/demo/store";
import { actorName } from "@/demo/viewer";
import { MEMBER_ID } from "@/demo/directory";

export function DemoGreeting() {
  const { state } = useDemo();
  if (!state) return <Skeleton className="m-5 h-28" />;
  const role = state.role;
  const name = actorName(state);

  if (role.kind === "member") {
    const myClubIds = state.memberships.filter((m) => m.userId === MEMBER_ID && m.status === "approved").map((m) => m.clubId);
    const live = state.sessions.filter((s) => myClubIds.includes(s.clubId) && isSessionOpen(s));
    const done = state.checkins.some((c) => c.sessionId === DEMO_TRY_SESSION_ID && c.userId === MEMBER_ID);
    return (
      <section className="border-b border-gray-150 bg-white px-5 pb-5 pt-4">
        <p className="text-heading font-bold text-navy-900">{name}님, 안녕하세요</p>
        <p className="mt-1 text-label text-gray-600">
          소속 동아리 {myClubIds.length}곳 · {CLUBS.filter((c) => myClubIds.includes(c.id)).map((c) => c.name).join(", ")}
        </p>
        {live.length > 0 && (
          <Link href={`/bump/check/${live[0].id}`} className="mt-3 flex items-center gap-3 rounded-md bg-brand-600 px-4 py-3.5 text-white hover:bg-brand-700">
            <MapPinCheck className="size-5 shrink-0" aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-body font-semibold">{done && live[0].id === DEMO_TRY_SESSION_ID ? "Bump 완료! 기록 보기" : "지금 Bump 해보기"}</span>
              <span className="block truncate text-caption text-white/80">{live[0].title} · 현장 QR과 위치로 참여 인증</span>
            </span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
        <Guide />
      </section>
    );
  }

  const isClub = role.kind === "club";
  const mine = state.partnerships.filter((p) => (isClub ? p.clubId === role.clubId : p.businessId === role.businessId));
  const side = isClub ? "club" : "business";
  const waiting = mine.filter((p) => {
    const t = pendingTerms(state, p.id);
    return (t && t.proposedBy !== side) || (side === "business" && p.status === "report_submitted");
  }).length;
  const pendingApps = isClub ? state.memberships.filter((m) => m.clubId === role.clubId && m.status === "pending").length : 0;

  return (
    <section className="border-b border-gray-150 bg-white px-5 pb-5 pt-4">
      <p className="text-caption font-semibold text-brand-700">{isClub ? "동아리 운영진" : "제휴업체"}</p>
      <p className="text-heading font-bold text-navy-900">{name}님, 안녕하세요</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Link href="/partnerships" className="rounded-md bg-gray-50 px-4 py-3 hover:bg-gray-100">
          <span className="flex items-center gap-1.5 text-caption text-gray-500">
            <Handshake className="size-3.5" aria-hidden />
            응답이 필요한 제휴
          </span>
          <span className={`mt-1 block text-title font-bold tabular ${waiting ? "text-brand-700" : "text-gray-900"}`}>{waiting}건</span>
        </Link>
        {isClub ? (
          <Link href="/manage" className="rounded-md bg-gray-50 px-4 py-3 hover:bg-gray-100">
            <span className="flex items-center gap-1.5 text-caption text-gray-500">
              <Users className="size-3.5" aria-hidden />
              가입 신청 대기
            </span>
            <span className={`mt-1 block text-title font-bold tabular ${pendingApps ? "text-brand-700" : "text-gray-900"}`}>{pendingApps}건</span>
          </Link>
        ) : (
          <Link href="/biz/campaigns/new" className="rounded-md bg-gray-50 px-4 py-3 hover:bg-gray-100">
            <span className="flex items-center gap-1.5 text-caption text-gray-500">
              <Store className="size-3.5" aria-hidden />
              새 캠페인
            </span>
            <span className="mt-1 block text-title font-bold text-gray-900">등록하기</span>
          </Link>
        )}
      </div>
      <Guide />
    </section>
  );
}

function Guide() {
  return (
    <details className="group mt-3 rounded-md border border-gray-200 px-4 py-3 text-label text-gray-700">
      <summary className="cursor-pointer list-none font-semibold text-gray-900 marker:hidden">
        체험 가이드 <span className="font-normal text-gray-500">— 위의 역할 버튼으로 바꿔가며 해보세요</span>
      </summary>
      <ol className="mt-2 flex list-decimal flex-col gap-1.5 pl-4">
        <li>
          <b>부원(이서준)</b>: 홈의 “지금 Bump 해보기” → 위치 확인 → QR 확인 → 참여 인증
        </li>
        <li>
          <b>페어웨이 운영진</b>: 제휴 → “스윙랩 겨울 정기 라운딩” → 리포트 작성·제출
        </li>
        <li>
          <b>스윙랩 스크린골프(업체)</b>: 제휴 → 제출된 리포트 검토 → 승인 또는 수정 요청
        </li>
        <li>
          <b>새벽달리기 운영진</b>: 핏온의 제안을 수락하거나 조건을 수정해 협의
        </li>
        <li>
          <b>운영진</b>: Bump → 새 세션 열기 → 발표 화면에 QR 띄우기
        </li>
      </ol>
    </details>
  );
}
