import { BarChart3, Handshake, MapPinCheck } from "lucide-react";
import Link from "next/link";
import { AppHeader } from "@/components/layout/app-header";
import { LogoLockup } from "@/components/layout/logo";
import { StartAsList } from "@/components/demo/start-as";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = { title: "링클 소개" };

const PILLARS = [
  {
    icon: Handshake,
    title: "제휴 매칭",
    body: "업체는 캠페인을 열고, 동아리는 신청하거나 먼저 제안해요. 조건은 버전으로 기록되고 양쪽이 합의해야 확정돼요.",
  },
  {
    icon: MapPinCheck,
    title: "Bump, 흔들고 겨루는 재미",
    body: "활동 현장에서 폰을 흔들면 Bump! 점수가 쌓이고 동아리끼리 주간 리그로 겨뤄요. 그렇게 모인 참여 기록이 협찬 리포트의 근거가 돼요.",
  },
  {
    icon: BarChart3,
    title: "성과 리포트",
    body: "Bump 실측 참여와 동아리가 직접 입력한 수치를 구분해서 보여줘요. 업체는 리포트를 검토하고 승인해요.",
  },
];

const STEPS = [
  "업체가 캠페인을 열거나 동아리가 제안",
  "조건 협의 · 양측 합의로 확정",
  "활동 현장에서 부원이 Bump",
  "리포트 제출 → 업체 승인 · 완료",
];

export default function AboutPage() {
  return (
    <>
      <AppHeader title="링클 소개" backHref="/" />
      <section className="bg-gradient-to-b from-brand-50 to-white px-5 pb-8 pt-8 text-center">
        <LogoLockup width={132} className="mx-auto" />
        <p className="mt-5 text-caption font-semibold text-brand-700">
          대학 동아리 × 제휴업체
        </p>
        <h2 className="mt-1.5 text-[26px] font-bold leading-snug text-navy-900">
          동아리와 업체를 잇고,
          <br />
          협찬의 실행을 증명해요
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-label text-gray-600">
          동아리는 활동에 필요한 협찬을 찾기 어렵고, 업체는 협찬이 실제로
          쓰였는지 확인하기 어려워요. 링클은 제휴 협의부터 현장 참여 인증, 성과
          리포트까지 한 곳에서 기록해요.
        </p>
      </section>

      <section className="bg-white px-5 py-6">
        <ul className="flex flex-col gap-4">
          {PILLARS.map((p) => (
            <li key={p.title} className="flex gap-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                <p.icon className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="text-body font-bold text-gray-900">{p.title}</h3>
                <p className="mt-0.5 text-label text-gray-600">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link
          href="/about/bump"
          className="mt-4 inline-block text-label font-semibold text-brand-700 underline-offset-2 hover:underline"
        >
          Bump 즐기는 법
        </Link>
      </section>

      <section className="mt-2 bg-white px-5 py-6">
        <h3 className="text-title font-bold text-gray-900">
          제휴는 이렇게 흘러가요
        </h3>
        <ol className="mt-3 flex flex-col">
          {STEPS.map((s, i) => (
            <li key={s} className="relative flex gap-3 pb-4 last:pb-0">
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-[13px] top-7 h-[calc(100%-1.75rem)] w-px bg-gray-200"
                />
              )}
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-caption font-bold text-white">
                {i + 1}
              </span>
              <span className="pt-1 text-label text-gray-800">{s}</span>
            </li>
          ))}
        </ol>
      </section>

      {!isSupabaseConfigured() && (
        <section className="mt-2 bg-white px-5 py-6">
          <h3 className="text-title font-bold text-gray-900">
            역할을 골라 체험해 보세요
          </h3>
          <p className="mt-0.5 text-label text-gray-500">
            비밀번호 없이 바로 시작해요. 상단 역할 버튼으로 언제든 바꿀 수
            있어요.
          </p>
          <StartAsList className="mt-3" />
        </section>
      )}
    </>
  );
}
