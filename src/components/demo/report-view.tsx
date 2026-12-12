"use client";

import { Printer } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/layout/logo";
import { PartnershipStatusBadge } from "@/components/shared/partnership-status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Textarea } from "@/components/ui/input";
import { ListSkeleton } from "@/components/ui/skeleton";
import { allCampaigns, businessById, clubById } from "@/demo/directory";
import * as E from "@/demo/engine";
import { useDemo } from "@/demo/store";
import { PARTNERSHIP_TYPE_LABEL } from "@/lib/domain/labels";
import { formatDate, formatTime } from "@/lib/utils";
import { sideFor, SwitchRoleButton } from "./partnership-detail";
import { EVIDENCE_LABEL } from "./report-editor";
import { termsOf, TermsView } from "./terms";

export function DemoReportView({ id }: { id: string }) {
  const { state, run } = useDemo();
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState<string | null>(null);
  if (!state) return <ListSkeleton rows={6} />;
  const p = state.partnerships.find((x) => x.id === id);
  if (!p) return <EmptyState title="리포트를 찾을 수 없어요" />;

  const club = clubById(p.clubId)!;
  const biz = businessById(p.businessId)!;
  const side = sideFor(state, p);
  const campaign = p.campaignId
    ? allCampaigns(state.campaigns).find((c) => c.id === p.campaignId)
    : null;
  const terms = state.terms.find((t) => t.id === p.currentTermsId);
  const report = state.reports.find((r) => r.partnershipId === p.id);
  const stats = E.partnershipStats(state, p.id);
  const evidence = state.evidence.filter((e) => e.partnershipId === p.id);
  const target = terms?.targetParticipants ?? null;
  const rate = target
    ? Math.round((stats.uniqueParticipants / target) * 100)
    : null;
  const firstSession = stats.sessions.map((x) => x.opensAt).sort()[0];
  const lastSession = stats.sessions
    .map((x) => x.opensAt)
    .sort()
    .at(-1);

  const fulfil = [
    {
      label: "Bump 참여 인증 인원",
      actual: stats.uniqueParticipants,
      goal: target,
      unit: "명",
    },
    {
      label: "SNS 홍보 게시물",
      actual: evidence.filter((e) => e.type === "sns_post").length,
      goal: terms?.snsPosts || null,
      unit: "건",
    },
    {
      label: "제품 사용 사진",
      actual: evidence.filter((e) => e.type === "product_photo").length,
      goal: terms?.productPhotos || null,
      unit: "장",
    },
    {
      label: "단체 활동 사진",
      actual: evidence.filter((e) => e.type === "group_photo").length,
      goal: null,
      unit: "장",
    },
  ];

  return (
    <article className="bg-white px-5 py-6 print:px-0 print:py-0">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Logo className="text-[15px]" />
          <h2 className="mt-3 text-heading font-bold text-gray-900">
            제휴 성과 리포트
          </h2>
          <p className="mt-0.5 text-label text-gray-600">
            {campaign?.title ?? p.title}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <PartnershipStatusBadge status={p.status} />
          <Badge tone="outline">데모 데이터</Badge>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 rounded-md bg-gray-50 px-4 py-4 text-label">
        <Meta k="동아리" v={club.name} />
        <Meta k="업체" v={biz.name} />
        <Meta k="제휴 유형" v={PARTNERSHIP_TYPE_LABEL[p.type]} />
        <Meta
          k="제휴 기간"
          v={
            p.confirmedAt
              ? `${formatDate(p.confirmedAt)} ~ ${p.completedAt ? formatDate(p.completedAt) : "진행 중"}`
              : "확정 전"
          }
        />
        <Meta
          k="활동 기록"
          v={
            firstSession
              ? `${formatDate(firstSession)}${lastSession !== firstSession ? ` ~ ${formatDate(lastSession!)}` : ""}`
              : "없음"
          }
        />
        <Meta
          k="리포트 상태"
          v={
            report
              ? {
                  draft: "작성 중",
                  submitted: "검토 중",
                  revision_requested: "수정 요청됨",
                  approved: "승인됨",
                }[report.status]
              : "작성 전"
          }
        />
      </dl>

      <h3 className="mt-7 text-title font-bold text-gray-900">
        참여 인증 (실측)
      </h3>
      <p className="text-caption text-gray-500">
        현장 Bump 기록에서 집계한 값이에요. 개인 위치·명단은 업체에 제공하지
        않아요.
      </p>
      <div className="mt-3 grid grid-cols-3 divide-x divide-gray-100 rounded-md border border-gray-200 py-3 text-center">
        <Stat
          label="참여 인원"
          value={`${stats.uniqueParticipants}명`}
          sub={target ? `목표 ${target}명` : undefined}
        />
        <Stat
          label="참여율"
          value={rate === null ? "–" : `${rate}%`}
          sub="목표 인원 대비"
        />
        <Stat
          label="활동 세션"
          value={`${stats.sessions.length}회`}
          sub={`인증 ${stats.checkinCount}건`}
        />
      </div>
      <MethodBar
        auto={stats.autoCount}
        manual={stats.manualCount}
        shake={stats.shakeCount}
      />
      {stats.perSession.length > 0 && (
        <SessionBars
          rows={stats.perSession.map(({ session, count }) => ({
            id: session.id,
            label: `${formatDate(session.opensAt)} ${formatTime(session.opensAt)}`,
            title: session.title,
            count,
          }))}
          target={target ?? null}
        />
      )}

      <h3 className="mt-7 text-title font-bold text-gray-900">
        협찬 조건별 이행 현황
      </h3>
      <table className="mt-2 w-full text-label">
        <thead>
          <tr className="border-b border-gray-200 text-left text-caption text-gray-500">
            <th className="py-2 font-medium">항목</th>
            <th className="py-2 text-right font-medium">목표</th>
            <th className="py-2 text-right font-medium">실적</th>
            <th className="py-2 text-right font-medium">상태</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {fulfil.map((f) => (
            <tr key={f.label}>
              <td className="py-2.5 text-gray-800">{f.label}</td>
              <td className="py-2.5 text-right tabular text-gray-600">
                {f.goal ? `${f.goal}${f.unit}` : "–"}
              </td>
              <td className="py-2.5 text-right font-semibold tabular">{`${f.actual}${f.unit}`}</td>
              <td className="py-2.5 text-right">
                {f.goal ? (
                  <Badge tone={f.actual >= f.goal ? "success" : "warning"}>
                    {f.actual >= f.goal ? "달성" : "미달"}
                  </Badge>
                ) : (
                  <span className="text-caption text-gray-400">참고</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {terms && (
        <>
          <h3 className="mt-7 text-title font-bold text-gray-900">
            합의된 제휴 조건 (v{terms.version})
          </h3>
          <TermsView terms={termsOf(terms)} />
        </>
      )}

      <h3 className="mt-7 text-title font-bold text-gray-900">
        활동 결과 설명 (동아리 작성)
      </h3>
      <p className="mt-1 whitespace-pre-line text-body text-gray-800">
        {report?.summary || "아직 작성되지 않았어요."}
      </p>

      <h3 className="mt-7 text-title font-bold text-gray-900">증빙</h3>
      {evidence.length === 0 ? (
        <p className="mt-1 text-label text-gray-500">제출된 증빙이 없어요.</p>
      ) : (
        <ul className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3 print:grid-cols-3">
          {evidence.map((e) => (
            <li key={e.id} className="break-inside-avoid">
              {e.image ? (
                // eslint-disable-next-line @next/next/no-img-element -- 기기 내 data URL
                <img
                  src={e.image}
                  alt={e.caption ?? EVIDENCE_LABEL[e.type]}
                  className="aspect-square w-full rounded-md object-cover"
                />
              ) : (
                <a
                  href={e.url!}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="block break-all rounded-md bg-gray-50 p-3 text-caption text-brand-700 underline"
                >
                  {e.url}
                </a>
              )}
              <p className="mt-1 text-caption text-gray-600">
                {EVIDENCE_LABEL[e.type]}
                {e.caption ? ` · ${e.caption}` : ""}
              </p>
            </li>
          ))}
        </ul>
      )}

      <h3 className="mt-7 text-title font-bold text-gray-900">
        직접 입력 수치
      </h3>
      <p className="text-caption text-gray-500">
        링클이 확인하지 않은 값이에요. 실측 값과 구분해 참고용으로만 보세요.
      </p>
      <p className="mt-1 text-label text-gray-800">
        노출·도달 수:{" "}
        {report?.selfReach != null
          ? `${report.selfReach.toLocaleString("ko-KR")} (직접 입력)`
          : "입력 없음"}
        {report?.selfNote ? ` · 출처: ${report.selfNote}` : ""}
      </p>

      {report?.feedback && (
        <>
          <h3 className="mt-7 text-title font-bold text-gray-900">
            업체 피드백
          </h3>
          <p className="mt-1 text-body text-gray-800">{report.feedback}</p>
        </>
      )}

      <div className="mt-8 flex flex-col gap-2 print:hidden">
        {side === "business" && p.status === "report_submitted" && (
          <div className="rounded-md border border-gray-200 p-4">
            <p className="text-label font-semibold text-gray-900">
              리포트 검토
            </p>
            <Textarea
              className="mt-2"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="피드백 (수정 요청 시 필수)"
              maxLength={1000}
            />
            {error && (
              <p className="mt-2 text-label text-danger-600">{error}</p>
            )}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  const r = run((st) =>
                    E.reviewReport(st, p.id, false, feedback),
                  );
                  setError(r.ok ? null : r.message);
                }}
              >
                수정 요청
              </Button>
              <Button
                onClick={() => {
                  const r = run((st) =>
                    E.reviewReport(
                      st,
                      p.id,
                      true,
                      feedback.trim() || "확인했습니다.",
                    ),
                  );
                  setError(r.ok ? null : r.message);
                }}
              >
                승인 · 제휴 완료
              </Button>
            </div>
          </div>
        )}
        {!side && p.status === "report_submitted" && (
          <SwitchRoleButton
            ctx={{ kind: "business", businessId: p.businessId }}
            label={`${biz.name} 역할로 검토하기`}
          />
        )}
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => window.print()}>
            <Printer aria-hidden />
            인쇄·PDF 저장
          </Button>
          <Button asChild variant="ghost">
            <Link href={`/partnerships/${p.id}`}>제휴 상세로</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-caption text-gray-500">{k}</dt>
      <dd className="font-semibold text-gray-900">{v}</dd>
    </div>
  );
}

function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="px-2">
      <p className="text-caption text-gray-500">{label}</p>
      <p className="text-title font-bold text-gray-900 tabular">{value}</p>
      {sub && <p className="text-caption text-gray-400">{sub}</p>}
    </div>
  );
}

/** 인증 방식 비율 (자동: QR 또는 흔들기 + 위치 / 운영진 수동 승인) */
function MethodBar({
  auto,
  manual,
  shake,
}: {
  auto: number;
  manual: number;
  shake: number;
}) {
  const total = auto + manual;
  const autoPct = total === 0 ? 0 : Math.round((auto / total) * 100);
  return (
    <div className="mt-3">
      <div className="flex justify-between text-caption text-gray-600">
        <span>
          자동(위치 확인) <b className="text-gray-900 tabular">{auto}건</b>
        </span>
        <span>
          운영진 수동 승인 <b className="text-gray-900 tabular">{manual}건</b>
        </span>
      </div>
      <div
        className="mt-1.5 flex h-2.5 overflow-hidden rounded-full bg-gray-100"
        role="img"
        aria-label={`인증 ${total}건 중 자동 ${auto}건, 수동 ${manual}건`}
      >
        {total > 0 && (
          <>
            <span
              className="h-full bg-brand-600"
              style={{ width: `${autoPct}%` }}
            />
            <span
              className="h-full bg-warning-600/60"
              style={{ width: `${100 - autoPct}%` }}
            />
          </>
        )}
      </div>
      {auto > 0 && (
        <p className="mt-1.5 text-caption text-gray-500">
          자동 인증 중 QR {auto - shake}건 · 흔들기 {shake}건 (흔들기는 QR 없이
          위치만 확인)
        </p>
      )}
    </div>
  );
}

/** 회차별 참여 인원 막대 (목표 인원 기준선 포함) */
function SessionBars({
  rows,
  target,
}: {
  rows: { id: string; label: string; title: string; count: number }[];
  target: number | null;
}) {
  const max = Math.max(1, target ?? 0, ...rows.map((r) => r.count));
  return (
    <figure className="mt-5">
      <figcaption className="flex items-center justify-between text-caption text-gray-500">
        <span className="font-semibold text-gray-700">회차별 참여 인원</span>
        {target ? (
          <span className="flex items-center gap-1">
            <span aria-hidden className="inline-block h-3 w-px bg-gray-500" />
            목표 {target}명
          </span>
        ) : null}
      </figcaption>
      <ul className="mt-2 flex flex-col gap-2.5">
        {rows.map((r) => (
          <li key={r.id}>
            <div className="flex justify-between gap-2 text-caption">
              <span className="truncate text-gray-700">{r.title}</span>
              <span className="shrink-0 font-semibold tabular text-gray-900">
                {r.count}명
              </span>
            </div>
            <div className="relative mt-1 h-3 rounded-sm bg-gray-100">
              <span
                className="absolute inset-y-0 left-0 rounded-sm bg-navy-900"
                style={{ width: `${(r.count / max) * 100}%` }}
              />
              {target ? (
                <span
                  aria-hidden
                  className="absolute -inset-y-0.5 w-px bg-gray-500"
                  style={{ left: `${(target / max) * 100}%` }}
                />
              ) : null}
            </div>
            <p className="mt-0.5 text-[11px] text-gray-500">{r.label}</p>
          </li>
        ))}
      </ul>
    </figure>
  );
}
