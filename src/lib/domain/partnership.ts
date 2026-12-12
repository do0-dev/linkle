// 제휴 상태 머신. 권위 있는 검증은 DB 함수(private.partnership_transition_allowed)가 하며,
// 이 모듈은 UI에서 "지금 누를 수 있는 버튼"을 정하고 상태 라벨을 보여주는 데 쓴다.
// 규칙을 바꿀 때는 supabase/migrations/*_partnerships.sql 과 함께 수정하고 테스트를 돌린다.

export const PARTNERSHIP_STATUSES = [
  "proposed",
  "negotiating",
  "confirmed",
  "in_progress",
  "report_submitted",
  "revision_requested",
  "completed",
  "declined",
  "cancelled",
] as const;
export type PartnershipStatus = (typeof PARTNERSHIP_STATUSES)[number];
export type PartySide = "club" | "business";

type Rule = {
  from: PartnershipStatus;
  to: PartnershipStatus;
  side: PartySide | "any";
};

export const TRANSITIONS: readonly Rule[] = [
  { from: "proposed", to: "negotiating", side: "any" },
  { from: "proposed", to: "confirmed", side: "any" },
  { from: "proposed", to: "declined", side: "any" },
  { from: "proposed", to: "cancelled", side: "any" },
  { from: "negotiating", to: "negotiating", side: "any" },
  { from: "negotiating", to: "confirmed", side: "any" },
  { from: "negotiating", to: "declined", side: "any" },
  { from: "negotiating", to: "cancelled", side: "any" },
  { from: "confirmed", to: "in_progress", side: "club" },
  { from: "in_progress", to: "report_submitted", side: "club" },
  { from: "report_submitted", to: "revision_requested", side: "business" },
  { from: "report_submitted", to: "completed", side: "business" },
  { from: "revision_requested", to: "report_submitted", side: "club" },
];

export function canTransition(
  from: PartnershipStatus,
  to: PartnershipStatus,
  side: PartySide,
): boolean {
  return TRANSITIONS.some(
    (r) =>
      r.from === from && r.to === to && (r.side === "any" || r.side === side),
  );
}

export const TERMINAL_STATUSES: readonly PartnershipStatus[] = [
  "completed",
  "declined",
  "cancelled",
];

export function isTerminal(status: PartnershipStatus) {
  return TERMINAL_STATUSES.includes(status);
}

export const PARTNERSHIP_STATUS_LABEL: Record<PartnershipStatus, string> = {
  proposed: "제안 도착",
  negotiating: "조건 협의 중",
  confirmed: "제휴 확정",
  in_progress: "활동 진행 중",
  report_submitted: "리포트 검토 중",
  revision_requested: "리포트 수정 요청",
  completed: "제휴 완료",
  declined: "거절됨",
  cancelled: "취소됨",
};

/** 10단계 제휴 프로세스 중 현재 위치 (진행 표시줄용, 0-based) */
export const PROCESS_STEPS = [
  "탐색",
  "제안",
  "조건 협의",
  "최종 합의",
  "제휴 확정",
  "오프라인 활동",
  "Bump 인증",
  "리포트 제출",
  "업체 검토",
  "제휴 완료",
] as const;

export function processStepIndex(status: PartnershipStatus): number {
  switch (status) {
    case "proposed":
      return 1;
    case "negotiating":
      return 2;
    case "confirmed":
      return 4;
    case "in_progress":
      return 6;
    case "report_submitted":
      return 8;
    case "revision_requested":
      return 7;
    case "completed":
      return 9;
    case "declined":
    case "cancelled":
      return -1;
  }
}

export type PendingTerms = { proposedBy: PartySide } | null;

/**
 * 현재 사용자(side)가 취할 수 있는 행동 목록.
 * pendingTerms: 응답 대기 중인 조건(있다면 누가 제안했는지)
 */
export function availableActions(
  status: PartnershipStatus,
  side: PartySide,
  initiatedBy: PartySide,
  pendingTerms: PendingTerms,
): string[] {
  const actions: string[] = [];
  const awaitingMe = pendingTerms !== null && pendingTerms.proposedBy !== side;
  const open = status === "proposed" || status === "negotiating";
  const active = status === "confirmed" || status === "in_progress";

  if (open) {
    if (awaitingMe) actions.push("accept_terms");
    if (pendingTerms === null || awaitingMe) actions.push("counter");
    if (side !== initiatedBy) actions.push("decline");
    actions.push("cancel");
  }
  if (active) {
    if (awaitingMe) actions.push("accept_terms", "reject_terms");
    else if (pendingTerms === null) actions.push("request_amendment");
  }
  if (status === "confirmed" && side === "club") actions.push("start");
  if (
    (status === "in_progress" || status === "revision_requested") &&
    side === "club"
  ) {
    actions.push("edit_report", "submit_report");
  }
  if (status === "report_submitted" && side === "business")
    actions.push("approve_report", "request_revision");
  return actions;
}
