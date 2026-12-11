"use client";

import { toast } from "@/components/ui/toast";
import { ArrowLeftRight, CheckCircle2, FileText, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { OrgAvatar } from "@/components/shared/org-avatar";
import { PartnershipStatusBadge } from "@/components/shared/partnership-status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input, Textarea } from "@/components/ui/input";
import { Section } from "@/components/ui/section";
import { BottomSheet } from "@/components/ui/sheet";
import { ListSkeleton } from "@/components/ui/skeleton";
import { allCampaigns, businessById, clubById } from "@/demo/directory";
import * as E from "@/demo/engine";
import { useDemo } from "@/demo/store";
import type { DemoState, DPartnership, TermsInput } from "@/demo/types";
import { actorName } from "@/demo/viewer";
import type { ActiveContext } from "@/lib/domain/context";
import { PARTNERSHIP_TYPE_LABEL } from "@/lib/domain/labels";
import {
  availableActions,
  PARTNERSHIP_STATUS_LABEL,
  PROCESS_STEPS,
  processStepIndex,
  type PartySide,
} from "@/lib/domain/partnership";
import {
  cn,
  formatDate,
  formatTime,
  josa,
  relativeTime,
  withRo,
} from "@/lib/utils";
import { ReportEditor } from "./report-editor";
import { EMPTY_TERMS, TermsFields, termsOf, TermsView } from "./terms";

export function sideFor(s: DemoState, p: DPartnership): PartySide | null {
  if (s.role.kind === "club" && s.role.clubId === p.clubId) return "club";
  if (s.role.kind === "business" && s.role.businessId === p.businessId)
    return "business";
  return null;
}

export function SwitchRoleButton({
  ctx,
  label,
}: {
  ctx: ActiveContext;
  label: string;
}) {
  const { run } = useDemo();
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => run((s) => E.setRole(s, ctx))}
    >
      <ArrowLeftRight aria-hidden />
      {label}
    </Button>
  );
}

export function DemoPartnershipDetail({ id }: { id: string }) {
  const { state } = useDemo();
  if (!state) return <ListSkeleton rows={6} />;
  const p = state.partnerships.find((x) => x.id === id);
  if (!p) {
    return (
      <div className="bg-white">
        <EmptyState
          title="제휴를 찾을 수 없어요"
          description="체험 데이터를 초기화했다면 사라졌을 수 있어요."
          action={
            <Button asChild variant="secondary">
              <Link href="/partnerships">제휴 목록</Link>
            </Button>
          }
        />
      </div>
    );
  }
  return <Detail s={state} p={p} />;
}

function Detail({ s, p }: { s: DemoState; p: DPartnership }) {
  const club = clubById(p.clubId)!;
  const biz = businessById(p.businessId)!;
  const side = sideFor(s, p);
  const campaign = p.campaignId
    ? allCampaigns(s.campaigns).find((c) => c.id === p.campaignId)
    : null;
  const pending = E.pendingTerms(s, p.id);
  const current = s.terms.find((t) => t.id === p.currentTermsId) ?? null;
  const step = processStepIndex(p.status);
  const clubCtx: ActiveContext = { kind: "club", clubId: p.clubId };
  const bizCtx: ActiveContext = { kind: "business", businessId: p.businessId };

  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 py-5">
        <div className="flex items-center gap-2">
          <PartnershipStatusBadge status={p.status} />
          <Badge tone={p.type === "venue_partnership" ? "success" : "brand"}>
            {PARTNERSHIP_TYPE_LABEL[p.type]}
          </Badge>
          {side && (
            <Badge tone="navy">
              {side === "club"
                ? "동아리 측으로 보는 중"
                : "업체 측으로 보는 중"}
            </Badge>
          )}
        </div>
        <h2 className="mt-2 text-heading font-bold text-gray-900">{p.title}</h2>
        {campaign && (
          <Link
            href={`/campaigns/${campaign.id}`}
            className="mt-1 block text-label text-gray-500 underline-offset-2 hover:underline"
          >
            캠페인: {campaign.title}
          </Link>
        )}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Party
            name={club.name}
            label="동아리"
            tone={club.category}
            active={side === "club"}
          />
          <Party
            name={biz.name}
            label="업체"
            tone="business"
            active={side === "business"}
          />
        </div>
        {p.message && (
          <p className="mt-4 whitespace-pre-line rounded-md bg-gray-50 px-4 py-3 text-label text-gray-700">
            “{p.message}”
          </p>
        )}

        {step >= 0 && (
          <div className="mt-5">
            <div className="flex items-baseline justify-between">
              <p className="text-label font-semibold text-gray-900">
                {step + 1}/10 · {PROCESS_STEPS[step]}
              </p>
              {step < 9 && (
                <p className="text-caption text-gray-500">
                  다음: {PROCESS_STEPS[step + 1]}
                </p>
              )}
            </div>
            <ol className="mt-2 flex gap-1" aria-label="제휴 진행 단계">
              {PROCESS_STEPS.map((label, i) => (
                <li
                  key={label}
                  title={label}
                  className={cn(
                    "h-1.5 flex-1 rounded-full",
                    i <= step ? "bg-brand-600" : "bg-gray-150",
                  )}
                >
                  <span className="sr-only">
                    {label} {i <= step ? "완료" : ""}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>

      <ActionPanel s={s} p={p} side={side} clubCtx={clubCtx} bizCtx={bizCtx} />

      {pending && (
        <Section
          title={`응답 대기 중인 조건 · v${pending.version}`}
          description={`${josa(pending.proposedBy === "club" ? club.name : biz.name, "이", "가")} ${relativeTime(pending.createdAt)} 제안${current ? " · 현재 합의 조건과 다른 항목을 표시했어요" : ""}`}
        >
          <TermsView
            terms={termsOf(pending)}
            compare={
              current
                ? termsOf(current)
                : previousTerms(s, p.id, pending.version)
            }
          />
        </Section>
      )}

      {current && (
        <Section
          title={`합의된 조건 · v${current.version}`}
          description={`${current.respondedAt ? formatDate(current.respondedAt) : ""} 양측 합의 · 상대 재승인 없이 바꿀 수 없어요`}
        >
          <TermsView terms={termsOf(current)} />
        </Section>
      )}

      {[
        "in_progress",
        "report_submitted",
        "revision_requested",
        "completed",
      ].includes(p.status) && <ReportSummary s={s} p={p} side={side} />}

      {side === "club" &&
        ["in_progress", "revision_requested"].includes(p.status) && (
          <ReportEditor s={s} p={p} />
        )}

      <Messages s={s} p={p} side={side} />

      <Section title="진행 기록" flush>
        <ol className="px-5">
          {s.history
            .filter((h) => h.partnershipId === p.id)
            .slice()
            .reverse()
            .map((h) => (
              <li
                key={h.id}
                className="relative border-l border-gray-200 pb-4 pl-4 last:pb-1"
              >
                <span
                  className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-gray-300"
                  aria-hidden
                />
                <p className="text-label font-semibold text-gray-900">
                  {PARTNERSHIP_STATUS_LABEL[h.to]}
                </p>
                <p className="text-caption text-gray-500">
                  {h.side === "club"
                    ? club.name
                    : h.side === "business"
                      ? biz.name
                      : ""}{" "}
                  · {formatDate(h.at)} {formatTime(h.at)}
                  {h.note ? ` · ${h.note}` : ""}
                </p>
              </li>
            ))}
        </ol>
      </Section>
    </div>
  );
}

function previousTerms(
  s: DemoState,
  partnershipId: string,
  version: number,
): TermsInput | null {
  const prev = s.terms
    .filter((t) => t.partnershipId === partnershipId && t.version < version)
    .sort((a, b) => b.version - a.version)[0];
  return prev ? termsOf(prev) : null;
}

function Party({
  name,
  label,
  tone,
  active,
}: {
  name: string;
  label: string;
  tone: string;
  active: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-md border px-3 py-2.5",
        active ? "border-brand-600 bg-brand-50/40" : "border-gray-200",
      )}
    >
      <OrgAvatar name={name} tone={tone} size="sm" />
      <div className="min-w-0">
        <p className="text-caption text-gray-500">{label}</p>
        <p className="truncate text-label font-semibold text-gray-900">
          {name}
        </p>
      </div>
    </div>
  );
}

function ActionPanel({
  s,
  p,
  side,
  clubCtx,
  bizCtx,
}: {
  s: DemoState;
  p: DPartnership;
  side: PartySide | null;
  clubCtx: ActiveContext;
  bizCtx: ActiveContext;
}) {
  const { run } = useDemo();
  const [error, setError] = useState<string | null>(null);
  const [sheet, setSheet] = useState<
    null | "counter" | "decline" | "cancel" | "revision"
  >(null);
  const [terms, setTerms] = useState<TermsInput>(EMPTY_TERMS);
  const [text, setText] = useState("");
  const pending = E.pendingTerms(s, p.id);
  const current = s.terms.find((t) => t.id === p.currentTermsId) ?? null;

  const act = (fn: (st: DemoState) => DemoState, done?: string) => {
    const r = run(fn);
    setError(r.ok ? null : r.message);
    if (r.ok) {
      setSheet(null);
      setText("");
      if (done) toast(done);
    }
  };

  if (!side) {
    return (
      <section className="bg-white px-5 py-4">
        <p className="text-label text-gray-600">
          이 제휴의 당사자 역할로 바꾸면 협의·리포트를 진행할 수 있어요.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SwitchRoleButton
            ctx={clubCtx}
            label={`${clubById(p.clubId)?.name} 운영진으로`}
          />
          <SwitchRoleButton
            ctx={bizCtx}
            label={withRo(businessById(p.businessId)?.name ?? "업체")}
          />
        </div>
      </section>
    );
  }

  const actions = availableActions(
    p.status,
    side,
    p.initiatedBy,
    pending ? { proposedBy: pending.proposedBy } : null,
  );
  const other = side === "club" ? bizCtx : clubCtx;
  const otherName =
    side === "club"
      ? businessById(p.businessId)?.name
      : clubById(p.clubId)?.name;
  const openCounter = () => {
    setTerms(
      pending ? termsOf(pending) : current ? termsOf(current) : EMPTY_TERMS,
    );
    setSheet("counter");
  };

  const buttons: React.ReactNode[] = [];
  if (actions.includes("accept_terms") && pending) {
    buttons.push(
      <Button
        key="accept"
        size="lg"
        block
        onClick={() =>
          act((st) => E.acceptTerms(st, p.id, pending.id), "조건에 합의했어요")
        }
      >
        <CheckCircle2 aria-hidden />
        {current ? "변경된 조건 승인" : "이 조건으로 합의하기"}
      </Button>,
    );
  }
  if (actions.includes("counter"))
    buttons.push(
      <Button
        key="counter"
        variant="outline"
        size="lg"
        block
        onClick={openCounter}
      >
        조건 수정 제안
      </Button>,
    );
  if (actions.includes("reject_terms") && pending)
    buttons.push(
      <Button
        key="reject"
        variant="outline"
        block
        onClick={() => act((st) => E.rejectTerms(st, p.id, pending.id))}
      >
        변경 요청 거절 (기존 조건 유지)
      </Button>,
    );
  if (actions.includes("start"))
    buttons.push(
      <Button
        key="start"
        size="lg"
        block
        onClick={() =>
          act(
            (st) => E.startPartnership(st, p.id),
            "활동을 시작했어요. 이제 Bump 세션을 열 수 있어요",
          )
        }
      >
        오프라인 활동 시작
      </Button>,
    );
  if (actions.includes("submit_report")) {
    buttons.push(
      <Button key="report" asChild variant="secondary" size="lg" block>
        <a href="#report-editor">
          <FileText aria-hidden />
          성과 리포트 작성·제출
        </a>
      </Button>,
    );
  }
  if (actions.includes("request_amendment"))
    buttons.push(
      <Button key="amend" variant="outline" block onClick={openCounter}>
        합의 조건 변경 요청
      </Button>,
    );
  if (actions.includes("approve_report")) {
    buttons.push(
      <Button key="view" asChild variant="secondary" size="lg" block>
        <Link href={`/partnerships/${p.id}/report`}>제출된 리포트 보기</Link>
      </Button>,
      <Button
        key="approve"
        size="lg"
        block
        onClick={() =>
          act(
            (st) =>
              E.reviewReport(st, p.id, true, "확인했습니다. 수고하셨어요!"),
            "리포트를 승인했어요",
          )
        }
      >
        리포트 승인 · 제휴 완료
      </Button>,
      <Button
        key="revise"
        variant="outline"
        block
        onClick={() => setSheet("revision")}
      >
        수정 요청
      </Button>,
    );
  }
  const subtle: React.ReactNode[] = [];
  if (actions.includes("decline"))
    subtle.push(
      <Button
        key="decline"
        variant="ghost"
        size="sm"
        onClick={() => setSheet("decline")}
      >
        제안 거절
      </Button>,
    );
  if (actions.includes("cancel"))
    subtle.push(
      <Button
        key="cancel"
        variant="ghost"
        size="sm"
        onClick={() => setSheet("cancel")}
      >
        {p.initiatedBy === side ? "제안 철회" : "협의 취소"}
      </Button>,
    );

  const waitingText =
    pending && pending.proposedBy === side
      ? `${otherName}의 응답을 기다리고 있어요.`
      : p.status === "report_submitted" && side === "club"
        ? `${josa(otherName ?? "업체", "이", "가")} 리포트를 검토하고 있어요.`
        : p.status === "confirmed" && side === "business"
          ? "동아리가 활동을 시작하면 Bump 참여 인원이 집계돼요."
          : p.status === "in_progress" && side === "business"
            ? "동아리가 활동 후 성과 리포트를 제출할 예정이에요."
            : p.status === "revision_requested" && side === "business"
              ? "동아리가 리포트를 수정하고 있어요."
              : null;

  return (
    <section className="bg-white px-5 py-4">
      {buttons.length > 0 && (
        <div className="flex flex-col gap-2">{buttons}</div>
      )}
      {waitingText && (
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2",
            buttons.length > 0 && "mt-3",
          )}
        >
          <p className="text-label text-gray-600">{waitingText}</p>
          <SwitchRoleButton
            ctx={other}
            label={`${otherName} 역할로 응답해보기`}
          />
        </div>
      )}
      {buttons.length === 0 && !waitingText && (
        <p className="text-label text-gray-600">
          {PARTNERSHIP_STATUS_LABEL[p.status]} 상태예요.
        </p>
      )}
      {subtle.length > 0 && <div className="mt-2 flex gap-1">{subtle}</div>}
      {error && (
        <p role="alert" className="mt-2 text-label text-danger-600">
          {error}
        </p>
      )}

      <BottomSheet
        open={sheet === "counter"}
        onOpenChange={(o) => !o && setSheet(null)}
        title={current ? "합의 조건 변경 요청" : "조건 수정 제안"}
        description="상대가 수락해야 적용돼요. 바뀐 항목은 상대 화면에 표시돼요."
      >
        <form
          className="flex flex-col gap-4 px-3 pb-2"
          onSubmit={(e) => {
            e.preventDefault();
            act((st) => E.counter(st, p.id, terms), "수정한 조건을 보냈어요");
          }}
        >
          <TermsFields value={terms} onChange={setTerms} />
          {error && <p className="text-label text-danger-600">{error}</p>}
          <Button type="submit" size="lg" block>
            보내기
          </Button>
        </form>
      </BottomSheet>

      <BottomSheet
        open={sheet === "decline" || sheet === "cancel" || sheet === "revision"}
        onOpenChange={(o) => !o && setSheet(null)}
        title={
          sheet === "revision"
            ? "리포트 수정 요청"
            : sheet === "decline"
              ? "제안 거절"
              : "협의 취소"
        }
        description={
          sheet === "revision"
            ? "무엇을 보완해야 하는지 적어주세요."
            : "사유는 상대에게 전달돼요."
        }
      >
        <form
          className="flex flex-col gap-3 px-3 pb-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (sheet === "revision")
              act(
                (st) => E.reviewReport(st, p.id, false, text),
                "리포트 수정을 요청했어요",
              );
            else if (sheet === "decline")
              act(
                (st) => E.decline(st, p.id, text || null),
                "제안을 거절했어요",
              );
            else
              act(
                (st) => E.cancel(st, p.id, text || null),
                "제휴를 취소했어요",
              );
          }}
        >
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={500}
            placeholder={
              sheet === "revision"
                ? "예: 단체 사진을 추가해 주세요"
                : "예: 이번 학기 일정이 맞지 않아요"
            }
          />
          {error && <p className="text-label text-danger-600">{error}</p>}
          <Button
            type="submit"
            size="lg"
            block
            variant={sheet === "revision" ? "primary" : "danger"}
          >
            {sheet === "revision"
              ? "수정 요청 보내기"
              : sheet === "decline"
                ? "거절하기"
                : "취소하기"}
          </Button>
        </form>
      </BottomSheet>
    </section>
  );
}

function ReportSummary({
  s,
  p,
  side,
}: {
  s: DemoState;
  p: DPartnership;
  side: PartySide | null;
}) {
  const stats = E.partnershipStats(s, p.id);
  const current = s.terms.find((t) => t.id === p.currentTermsId);
  const report = s.reports.find((r) => r.partnershipId === p.id);
  const ev = s.evidence.filter((e) => e.partnershipId === p.id);
  const target = current?.targetParticipants ?? null;
  const rows = [
    {
      label: "Bump 참여 인증",
      value: `${stats.uniqueParticipants}명`,
      goal: target ? `${target}명` : null,
      done: target ? stats.uniqueParticipants >= target : null,
    },
    {
      label: "SNS 홍보 게시물",
      value: `${ev.filter((e) => e.type === "sns_post").length}건`,
      goal: current?.snsPosts ? `${current.snsPosts}건` : null,
      done: current?.snsPosts
        ? ev.filter((e) => e.type === "sns_post").length >= current.snsPosts
        : null,
    },
    {
      label: "제품 사용 사진",
      value: `${ev.filter((e) => e.type === "product_photo").length}장`,
      goal: current?.productPhotos ? `${current.productPhotos}장` : null,
      done: current?.productPhotos
        ? ev.filter((e) => e.type === "product_photo").length >=
          current.productPhotos
        : null,
    },
  ];
  return (
    <Section
      title="이행 현황"
      description="Bump 인증 기록과 제출된 증빙으로 자동 집계돼요"
      moreHref={`/partnerships/${p.id}/report`}
      moreLabel="리포트 보기"
    >
      <ul className="divide-y divide-gray-100">
        {rows.map((r) => (
          <li
            key={r.label}
            className="flex items-center justify-between py-2.5"
          >
            <span className="text-label text-gray-600">{r.label}</span>
            <span className="flex items-center gap-2 text-label font-semibold text-gray-900 tabular">
              {r.value}
              {r.goal && (
                <span className="font-normal text-gray-400">
                  / 목표 {r.goal}
                </span>
              )}
              {r.done !== null && (
                <Badge tone={r.done ? "success" : "neutral"}>
                  {r.done ? "달성" : "진행 중"}
                </Badge>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-caption text-gray-500">
        연결된 Bump 세션 {stats.sessions.length}회 · 자동 인증 {stats.autoCount}
        건 · 수동 승인 {stats.manualCount}건
        {report && report.status !== "draft"
          ? ` · 리포트 ${report.status === "approved" ? "승인됨" : report.status === "submitted" ? "검토 중" : "수정 요청됨"}`
          : ""}
      </p>
      {side === "club" && p.status === "in_progress" && (
        <Button asChild variant="outline" size="sm" className="mt-3">
          <Link href="/bump/sessions/new">이 제휴로 Bump 세션 열기</Link>
        </Button>
      )}
      {report?.feedback && p.status !== "completed" && (
        <p className="mt-3 rounded-md bg-warning-50 px-3 py-2 text-label text-warning-600">
          업체 피드백: {report.feedback}
        </p>
      )}
    </Section>
  );
}

function Messages({
  s,
  p,
  side,
}: {
  s: DemoState;
  p: DPartnership;
  side: PartySide | null;
}) {
  const { run } = useDemo();
  const [body, setBody] = useState("");
  const list = s.messages.filter((m) => m.partnershipId === p.id);
  return (
    <Section
      title="메시지"
      description="동아리 운영진과 업체 담당자만 볼 수 있어요"
    >
      {list.length === 0 ? (
        <p className="py-2 text-label text-gray-500">아직 메시지가 없어요.</p>
      ) : (
        <ul className="flex flex-col gap-2 py-1">
          {list.map((m) => (
            <li
              key={m.id}
              className={cn(
                "flex",
                m.side === side ? "justify-end" : "justify-start",
              )}
            >
              <div
                className={cn(
                  "max-w-[80%] rounded-lg px-3 py-2",
                  m.side === side
                    ? "bg-brand-600 text-white"
                    : "bg-gray-100 text-gray-900",
                )}
              >
                <p
                  className={cn(
                    "text-caption",
                    m.side === side ? "text-white/75" : "text-gray-500",
                  )}
                >
                  {m.author} · {relativeTime(m.at)}
                </p>
                <p className="whitespace-pre-line text-label">{m.body}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      {side && (
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const r = run((st) => E.sendMessage(st, p.id, body, actorName(st)));
            if (r.ok) setBody("");
          }}
        >
          <label htmlFor="msg" className="sr-only">
            메시지
          </label>
          <Input
            id="msg"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            maxLength={2000}
            placeholder="메시지 보내기"
            className="h-11"
          />
          <Button
            type="submit"
            size="icon"
            aria-label="보내기"
            disabled={!body.trim()}
          >
            <Send aria-hidden />
          </Button>
        </form>
      )}
    </Section>
  );
}
