// 체험 모드 규칙 엔진.
// 실서비스에서는 같은 규칙을 Postgres 함수(supabase/migrations/*)가 집행한다. 이 파일은 그 규칙을
// 기기 안에서 재현해 로그인 없이 전체 흐름을 체험하게 한다. (보안 경계가 아님)
import { serializeContext, type ActiveContext } from "@/lib/domain/context";
import {
  classifyLocation,
  haversineMeters,
  type LocationVerdict,
} from "@/lib/domain/geo";
import {
  canTransition,
  type PartnershipStatus,
  type PartySide,
} from "@/lib/domain/partnership";
import type { PartnershipType } from "@/lib/domain/labels";
import { businessById, clubById, MEMBER_ID, MEMBER_NAME } from "./directory";
import type {
  DCampaign,
  DemoState,
  DEvidence,
  DPartnership,
  DSession,
  TermsInput,
} from "./types";

export class DemoError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

export const DEMO_ERROR_LABEL: Record<string, string> = {
  FORBIDDEN: "지금 역할로는 할 수 없는 작업이에요. 상단에서 역할을 바꿔보세요.",
  INVALID_TRANSITION: "현재 단계에서는 할 수 없는 작업이에요.",
  CANNOT_ACCEPT_OWN_TERMS: "내가 제안한 조건은 상대가 수락해야 해요.",
  AWAITING_COUNTERPARTY: "상대가 내 제안에 답할 때까지 기다려 주세요.",
  TERMS_NOT_PENDING: "응답할 조건이 없어요.",
  ALREADY_APPLIED: "이미 가입했거나 신청한 동아리예요.",
  DUPLICATE_ACTIVE: "이 캠페인에 이미 진행 중인 제휴가 있어요.",
  CAMPAIGN_CLOSED: "모집이 마감된 캠페인이에요.",
  REPORT_INCOMPLETE: "활동 결과 설명을 10자 이상 작성해 주세요.",
  FEEDBACK_REQUIRED: "수정 요청 사유를 5자 이상 적어주세요.",
  SESSION_NOT_ACTIVE: "진행 중인 세션이 아니에요.",
  ALREADY_CHECKED_IN: "이미 이 활동에 Bump 했어요.",
  INVALID_INPUT: "입력값을 확인해 주세요.",
  CANNOT_APPROVE_SELF: "자기 자신의 요청은 승인할 수 없어요.",
  POST_TOO_SHORT: "내용을 5자 이상 적어 주세요.",
  COMMENT_EMPTY: "댓글 내용을 적어 주세요.",
  COMMENT_TOO_LONG: "댓글은 300자까지 쓸 수 있어요.",
  POST_TOO_LONG: "1,000자 이하로 적어 주세요.",
  NOT_FOUND: "찾을 수 없어요. 이미 삭제됐을 수 있어요.",
};

const now = () => new Date().toISOString();
const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Math.random().toString(36).slice(2)}`;

function clone(s: DemoState): DemoState {
  return structuredClone(s);
}

function notify(
  s: DemoState,
  to: ActiveContext,
  title: string,
  body: string | null,
  link: string | null,
) {
  s.notifications.unshift({
    id: uid(),
    to: serializeContext(to),
    title,
    body,
    link,
    at: now(),
    read: false,
  });
}

function sideOf(p: DPartnership, actor: ActiveContext): PartySide {
  if (actor.kind === "club" && actor.clubId === p.clubId) return "club";
  if (actor.kind === "business" && actor.businessId === p.businessId)
    return "business";
  throw new DemoError("FORBIDDEN");
}

function counterpartCtx(p: DPartnership, side: PartySide): ActiveContext {
  return side === "club"
    ? { kind: "business", businessId: p.businessId }
    : { kind: "club", clubId: p.clubId };
}

function getP(s: DemoState, id: string) {
  const p = s.partnerships.find((x) => x.id === id);
  if (!p) throw new DemoError("FORBIDDEN");
  return p;
}

function setStatus(
  s: DemoState,
  p: DPartnership,
  to: PartnershipStatus,
  side: PartySide,
  note: string | null = null,
) {
  if (!canTransition(p.status, to, side))
    throw new DemoError("INVALID_TRANSITION");
  s.history.push({
    id: uid(),
    partnershipId: p.id,
    from: p.status,
    to,
    side,
    note,
    at: now(),
  });
  p.status = to;
  p.updatedAt = now();
  if (to === "confirmed") p.confirmedAt = now();
  if (to === "completed") p.completedAt = now();
  if (to === "declined" || to === "cancelled") p.closedReason = note;
}

function validTerms(t: TermsInput) {
  if (!t.sponsoredItems || t.sponsoredItems.trim().length < 2)
    throw new DemoError("INVALID_INPUT");
  for (const n of [t.quantity, t.valueKrw, t.targetParticipants])
    if (n !== null && (!Number.isFinite(n) || n < 0))
      throw new DemoError("INVALID_INPUT");
  if (t.snsPosts < 0 || t.productPhotos < 0)
    throw new DemoError("INVALID_INPUT");
}

function pushTerms(
  s: DemoState,
  p: DPartnership,
  side: PartySide,
  t: TermsInput,
) {
  validTerms(t);
  const version =
    Math.max(
      0,
      ...s.terms.filter((x) => x.partnershipId === p.id).map((x) => x.version),
    ) + 1;
  const id = uid();
  s.terms.push({
    ...t,
    id,
    partnershipId: p.id,
    version,
    proposedBy: side,
    status: "proposed",
    createdAt: now(),
    respondedAt: null,
  });
  return id;
}

export function pendingTerms(s: DemoState, partnershipId: string) {
  return (
    s.terms.find(
      (t) => t.partnershipId === partnershipId && t.status === "proposed",
    ) ?? null
  );
}

// -----------------------------------------------------------------------------
// 역할·가입
// -----------------------------------------------------------------------------
export function setRole(state: DemoState, role: ActiveContext): DemoState {
  const s = clone(state);
  s.role = role;
  return s;
}

export function applyToClub(
  state: DemoState,
  clubId: string,
  message: string | null,
): DemoState {
  const s = clone(state);
  if (s.role.kind !== "member") throw new DemoError("FORBIDDEN");
  const m = s.memberships.find(
    (x) => x.clubId === clubId && x.userId === MEMBER_ID,
  );
  if (m && (m.status === "pending" || m.status === "approved"))
    throw new DemoError("ALREADY_APPLIED");
  if (m)
    Object.assign(m, { status: "pending", role: "member", message, at: now() });
  else
    s.memberships.push({
      id: uid(),
      clubId,
      userId: MEMBER_ID,
      role: "member",
      status: "pending",
      message,
      at: now(),
    });
  notify(
    s,
    { kind: "club", clubId },
    "새 가입 신청이 있어요",
    `${MEMBER_NAME}님`,
    "/manage",
  );
  return s;
}

export function decideMembership(
  state: DemoState,
  membershipId: string,
  approve: boolean,
): DemoState {
  const s = clone(state);
  const m = s.memberships.find((x) => x.id === membershipId);
  if (!m || s.role.kind !== "club" || s.role.clubId !== m.clubId)
    throw new DemoError("FORBIDDEN");
  if (m.status !== "pending") throw new DemoError("INVALID_TRANSITION");
  m.status = approve ? "approved" : "rejected";
  m.at = now();
  if (m.userId === MEMBER_ID) {
    notify(
      s,
      { kind: "member" },
      approve ? "가입이 승인되었어요" : "가입 신청이 거절되었어요",
      clubById(m.clubId)?.name ?? null,
      "/my",
    );
  }
  return s;
}

// -----------------------------------------------------------------------------
// 제휴
// -----------------------------------------------------------------------------
export type ProposeInput = {
  clubId: string;
  businessId: string;
  campaignId: string | null;
  type: PartnershipType;
  title: string;
  message: string | null;
  terms: TermsInput;
};

export function propose(
  state: DemoState,
  input: ProposeInput,
  campaign?: DCampaign | null,
): DemoState {
  const s = clone(state);
  const side: PartySide =
    s.role.kind === "club" && s.role.clubId === input.clubId
      ? "club"
      : s.role.kind === "business" && s.role.businessId === input.businessId
        ? "business"
        : (() => {
            throw new DemoError("FORBIDDEN");
          })();
  if (!input.title || input.title.trim().length < 4)
    throw new DemoError("INVALID_INPUT");
  if (campaign) {
    if (campaign.businessId !== input.businessId)
      throw new DemoError("INVALID_INPUT");
    if (
      campaign.status !== "open" ||
      (campaign.applyDeadline && campaign.applyDeadline < now().slice(0, 10))
    )
      throw new DemoError("CAMPAIGN_CLOSED");
    const dup = s.partnerships.some(
      (p) =>
        p.clubId === input.clubId &&
        p.campaignId === campaign.id &&
        !["declined", "cancelled", "completed"].includes(p.status),
    );
    if (dup) throw new DemoError("DUPLICATE_ACTIVE");
  }
  const p: DPartnership = {
    id: uid(),
    clubId: input.clubId,
    businessId: input.businessId,
    campaignId: campaign?.id ?? null,
    type: campaign?.type ?? input.type,
    title: input.title.trim(),
    message: input.message,
    initiatedBy: side,
    status: "proposed",
    currentTermsId: null,
    confirmedAt: null,
    completedAt: null,
    closedReason: null,
    createdAt: now(),
    updatedAt: now(),
  };
  s.partnerships.unshift(p);
  pushTerms(s, p, side, input.terms);
  s.history.push({
    id: uid(),
    partnershipId: p.id,
    from: null,
    to: "proposed",
    side,
    note: null,
    at: now(),
  });
  notify(
    s,
    counterpartCtx(p, side),
    "새 제휴 제안이 도착했어요",
    p.title,
    `/partnerships/${p.id}`,
  );
  return s;
}

export function counter(
  state: DemoState,
  partnershipId: string,
  terms: TermsInput,
): DemoState {
  const s = clone(state);
  const p = getP(s, partnershipId);
  const side = sideOf(p, s.role);
  if (
    !["proposed", "negotiating", "confirmed", "in_progress"].includes(p.status)
  )
    throw new DemoError("INVALID_TRANSITION");
  const pending = pendingTerms(s, p.id);
  if (pending) {
    if (pending.proposedBy === side)
      throw new DemoError("AWAITING_COUNTERPARTY");
    pending.status = "superseded";
    pending.respondedAt = now();
  }
  pushTerms(s, p, side, terms);
  if (p.status === "proposed" || p.status === "negotiating") {
    setStatus(s, p, "negotiating", side, "조건 수정 제안");
    notify(
      s,
      counterpartCtx(p, side),
      "제휴 조건 수정 제안이 왔어요",
      p.title,
      `/partnerships/${p.id}`,
    );
  } else {
    p.updatedAt = now();
    notify(
      s,
      counterpartCtx(p, side),
      "합의된 조건의 변경 요청이 왔어요",
      p.title,
      `/partnerships/${p.id}`,
    );
  }
  return s;
}

export function acceptTerms(
  state: DemoState,
  partnershipId: string,
  termsId: string,
): DemoState {
  const s = clone(state);
  const p = getP(s, partnershipId);
  const side = sideOf(p, s.role);
  const t = s.terms.find((x) => x.id === termsId && x.partnershipId === p.id);
  if (!t || t.status !== "proposed") throw new DemoError("TERMS_NOT_PENDING");
  if (t.proposedBy === side) throw new DemoError("CANNOT_ACCEPT_OWN_TERMS");
  if (p.currentTermsId) {
    const cur = s.terms.find((x) => x.id === p.currentTermsId);
    if (cur) cur.status = "superseded";
  }
  t.status = "accepted";
  t.respondedAt = now();
  p.currentTermsId = t.id;
  if (p.status === "proposed" || p.status === "negotiating") {
    setStatus(s, p, "confirmed", side, "조건 합의");
    notify(
      s,
      counterpartCtx(p, side),
      "제휴가 확정되었어요",
      p.title,
      `/partnerships/${p.id}`,
    );
  } else {
    p.updatedAt = now();
    notify(
      s,
      counterpartCtx(p, side),
      "조건 변경이 승인되었어요",
      p.title,
      `/partnerships/${p.id}`,
    );
  }
  return s;
}

export function rejectTerms(
  state: DemoState,
  partnershipId: string,
  termsId: string,
): DemoState {
  const s = clone(state);
  const p = getP(s, partnershipId);
  const side = sideOf(p, s.role);
  const t = s.terms.find((x) => x.id === termsId && x.partnershipId === p.id);
  if (!t || t.status !== "proposed") throw new DemoError("TERMS_NOT_PENDING");
  if (t.proposedBy === side || !["confirmed", "in_progress"].includes(p.status))
    throw new DemoError("FORBIDDEN");
  t.status = "rejected";
  t.respondedAt = now();
  notify(
    s,
    counterpartCtx(p, side),
    "조건 변경 요청이 거절되었어요",
    p.title,
    `/partnerships/${p.id}`,
  );
  return s;
}

export function decline(
  state: DemoState,
  partnershipId: string,
  reason: string | null,
): DemoState {
  const s = clone(state);
  const p = getP(s, partnershipId);
  const side = sideOf(p, s.role);
  if (p.initiatedBy === side) throw new DemoError("FORBIDDEN");
  setStatus(s, p, "declined", side, reason);
  s.terms
    .filter((t) => t.partnershipId === p.id && t.status === "proposed")
    .forEach((t) => (t.status = "rejected"));
  notify(
    s,
    counterpartCtx(p, side),
    "제휴 제안이 거절되었어요",
    p.title,
    `/partnerships/${p.id}`,
  );
  return s;
}

export function cancel(
  state: DemoState,
  partnershipId: string,
  reason: string | null,
): DemoState {
  const s = clone(state);
  const p = getP(s, partnershipId);
  const side = sideOf(p, s.role);
  setStatus(s, p, "cancelled", side, reason);
  s.terms
    .filter((t) => t.partnershipId === p.id && t.status === "proposed")
    .forEach((t) => (t.status = "superseded"));
  notify(
    s,
    counterpartCtx(p, side),
    "제휴 협의가 취소되었어요",
    p.title,
    `/partnerships/${p.id}`,
  );
  return s;
}

function ensureReport(s: DemoState, partnershipId: string) {
  let r = s.reports.find((x) => x.partnershipId === partnershipId);
  if (!r) {
    r = {
      partnershipId,
      status: "draft",
      summary: "",
      selfReach: null,
      selfNote: null,
      feedback: null,
      revisionCount: 0,
      submittedAt: null,
      reviewedAt: null,
    };
    s.reports.push(r);
  }
  return r;
}

export function startPartnership(
  state: DemoState,
  partnershipId: string,
): DemoState {
  const s = clone(state);
  const p = getP(s, partnershipId);
  setStatus(s, p, "in_progress", sideOf(p, s.role));
  ensureReport(s, p.id);
  return s;
}

export function saveReport(
  state: DemoState,
  partnershipId: string,
  input: { summary: string; selfReach: number | null; selfNote: string | null },
): DemoState {
  const s = clone(state);
  const p = getP(s, partnershipId);
  if (sideOf(p, s.role) !== "club") throw new DemoError("FORBIDDEN");
  if (!["in_progress", "revision_requested"].includes(p.status))
    throw new DemoError("INVALID_TRANSITION");
  const r = ensureReport(s, p.id);
  r.summary = input.summary.slice(0, 3000);
  r.selfReach = input.selfReach;
  r.selfNote = input.selfNote;
  return s;
}

export function addEvidence(
  state: DemoState,
  partnershipId: string,
  ev: Omit<DEvidence, "id" | "partnershipId" | "at">,
): DemoState {
  const s = clone(state);
  const p = getP(s, partnershipId);
  if (
    sideOf(p, s.role) !== "club" ||
    !["in_progress", "revision_requested"].includes(p.status)
  )
    throw new DemoError("FORBIDDEN");
  if (ev.url && !/^https:\/\//.test(ev.url))
    throw new DemoError("INVALID_INPUT");
  if (!ev.url && !ev.image) throw new DemoError("INVALID_INPUT");
  s.evidence.push({ ...ev, id: uid(), partnershipId, at: now() });
  return s;
}

export function removeEvidence(
  state: DemoState,
  evidenceId: string,
): DemoState {
  const s = clone(state);
  const ev = s.evidence.find((e) => e.id === evidenceId);
  if (!ev) return s;
  const p = getP(s, ev.partnershipId);
  if (
    sideOf(p, s.role) !== "club" ||
    !["in_progress", "revision_requested"].includes(p.status)
  )
    throw new DemoError("FORBIDDEN");
  s.evidence = s.evidence.filter((e) => e.id !== evidenceId);
  return s;
}

export function submitReport(
  state: DemoState,
  partnershipId: string,
): DemoState {
  const s = clone(state);
  const p = getP(s, partnershipId);
  const side = sideOf(p, s.role);
  const r = ensureReport(s, p.id);
  if (r.summary.trim().length < 10) throw new DemoError("REPORT_INCOMPLETE");
  setStatus(s, p, "report_submitted", side);
  r.status = "submitted";
  r.submittedAt = now();
  notify(
    s,
    counterpartCtx(p, side),
    "성과 리포트가 제출되었어요",
    p.title,
    `/partnerships/${p.id}/report`,
  );
  return s;
}

export function reviewReport(
  state: DemoState,
  partnershipId: string,
  approve: boolean,
  feedback: string | null,
): DemoState {
  const s = clone(state);
  const p = getP(s, partnershipId);
  const side = sideOf(p, s.role);
  if (!approve && (feedback ?? "").trim().length < 5)
    throw new DemoError("FEEDBACK_REQUIRED");
  setStatus(s, p, approve ? "completed" : "revision_requested", side, feedback);
  const r = ensureReport(s, p.id);
  r.status = approve ? "approved" : "revision_requested";
  r.feedback = feedback;
  r.reviewedAt = now();
  if (!approve) r.revisionCount += 1;
  notify(
    s,
    counterpartCtx(p, side),
    approve
      ? "리포트가 승인되어 제휴가 완료되었어요"
      : "리포트 수정 요청이 왔어요",
    p.title,
    `/partnerships/${p.id}`,
  );
  return s;
}

export function sendMessage(
  state: DemoState,
  partnershipId: string,
  body: string,
  author: string,
): DemoState {
  const s = clone(state);
  const p = getP(s, partnershipId);
  const side = sideOf(p, s.role);
  const text = body.trim().slice(0, 2000);
  if (!text) throw new DemoError("INVALID_INPUT");
  s.messages.push({
    id: uid(),
    partnershipId: p.id,
    side,
    author,
    body: text,
    at: now(),
  });
  notify(
    s,
    counterpartCtx(p, side),
    "새 메시지가 있어요",
    p.title,
    `/partnerships/${p.id}`,
  );
  return s;
}

export function createCampaign(
  state: DemoState,
  input: Omit<DCampaign, "id" | "businessId" | "createdAt" | "status">,
): DemoState {
  const s = clone(state);
  if (s.role.kind !== "business") throw new DemoError("FORBIDDEN");
  if (
    input.title.trim().length < 4 ||
    input.summary.trim().length < 4 ||
    input.offerItems.trim().length < 2
  )
    throw new DemoError("INVALID_INPUT");
  s.campaigns.unshift({
    ...input,
    id: uid(),
    businessId: s.role.businessId,
    status: "open",
    createdAt: now(),
  });
  return s;
}

export function closeCampaign(state: DemoState, campaignId: string): DemoState {
  const s = clone(state);
  const c = s.campaigns.find((x) => x.id === campaignId);
  if (!c || s.role.kind !== "business" || s.role.businessId !== c.businessId)
    throw new DemoError("FORBIDDEN");
  c.status = "closed";
  return s;
}

// -----------------------------------------------------------------------------
// Bump
// -----------------------------------------------------------------------------
export type SessionInput = {
  title: string;
  placeName: string | null;
  lat: number;
  lng: number;
  radiusM: number;
  maxAccuracyM: number;
  opensAt: string;
  closesAt: string;
  expected: number | null;
  partnershipId: string | null;
};

export function createSession(
  state: DemoState,
  input: SessionInput,
): { state: DemoState; id: string } {
  const s = clone(state);
  if (s.role.kind !== "club") throw new DemoError("FORBIDDEN");
  const clubId = s.role.clubId;
  if (
    input.title.trim().length < 2 ||
    input.radiusM < 30 ||
    input.radiusM > 300 ||
    input.maxAccuracyM < 20 ||
    input.maxAccuracyM > 200
  ) {
    throw new DemoError("INVALID_INPUT");
  }
  if (
    Math.abs(input.lat) > 90 ||
    Math.abs(input.lng) > 180 ||
    new Date(input.closesAt) <= new Date(input.opensAt)
  )
    throw new DemoError("INVALID_INPUT");
  if (
    new Date(input.closesAt).getTime() - new Date(input.opensAt).getTime() >
    12 * 3600000
  )
    throw new DemoError("INVALID_INPUT");
  if (input.partnershipId) {
    const p = s.partnerships.find((x) => x.id === input.partnershipId);
    if (
      !p ||
      p.clubId !== clubId ||
      !["confirmed", "in_progress"].includes(p.status)
    )
      throw new DemoError("INVALID_INPUT");
  }
  const id = uid();
  s.sessions.unshift({
    id,
    clubId,
    partnershipId: input.partnershipId,
    title: input.title.trim(),
    placeName: input.placeName,
    lat: input.lat,
    lng: input.lng,
    radiusM: input.radiusM,
    maxAccuracyM: input.maxAccuracyM,
    opensAt: input.opensAt,
    closesAt: input.closesAt,
    expected: input.expected,
    status: "scheduled",
    startedAt: null,
    endedAt: null,
    anchorOnFirstCheckin: false,
    external: false,
  });
  return { state: s, id };
}

/** 운영진: 이 세션에서 흔들어서 Bump(QR 없이 위치만 확인)를 허용할지 */
export function setAllowShake(
  state: DemoState,
  sessionId: string,
  allow: boolean,
): DemoState {
  const s = clone(state);
  const ses = staffSession(s, sessionId);
  ses.allowShake = allow;
  return s;
}

function staffSession(s: DemoState, sessionId: string) {
  const ses = s.sessions.find((x) => x.id === sessionId);
  if (!ses || s.role.kind !== "club" || s.role.clubId !== ses.clubId)
    throw new DemoError("FORBIDDEN");
  return ses;
}

export function startSession(state: DemoState, sessionId: string): DemoState {
  const s = clone(state);
  const ses = staffSession(s, sessionId);
  if (ses.status !== "scheduled") throw new DemoError("INVALID_TRANSITION");
  ses.status = "active";
  ses.startedAt = now();
  if (new Date(ses.opensAt) > new Date()) ses.opensAt = now();
  if (ses.partnershipId) {
    const p = s.partnerships.find((x) => x.id === ses.partnershipId);
    if (p && p.status === "confirmed") {
      setStatus(s, p, "in_progress", "club", "Bump 세션 시작");
      ensureReport(s, p.id);
    }
  }
  return s;
}

export function endSession(state: DemoState, sessionId: string): DemoState {
  const s = clone(state);
  const ses = staffSession(s, sessionId);
  if (ses.status !== "scheduled" && ses.status !== "active")
    throw new DemoError("INVALID_TRANSITION");
  ses.status = ses.status === "scheduled" ? "cancelled" : "ended";
  ses.endedAt = now();
  if (new Date(ses.closesAt) > new Date()) ses.closesAt = now();
  return s;
}

export function isSessionOpen(ses: DSession, at: Date = new Date()) {
  return (
    ses.status === "active" &&
    new Date(ses.opensAt) <= at &&
    new Date(ses.closesAt) > at
  );
}

export function isApprovedMember(s: DemoState, clubId: string) {
  return s.memberships.some(
    (m) =>
      m.clubId === clubId && m.userId === MEMBER_ID && m.status === "approved",
  );
}

export type CheckinOutcome =
  | { status: "success"; distanceM: number; anchored: boolean }
  | { status: Exclude<LocationVerdict, "success">; distanceM: number }
  | {
      status:
        | "already_checked_in"
        | "not_member"
        | "session_not_active"
        | "stale_location"
        | "invalid_location"
        | "shake_not_allowed";
    };

/** QR 검증이 끝난 뒤 호출: 위치 판정 → 성공 시 기록 (원본 좌표는 저장하지 않음) */
export function checkin(
  state: DemoState,
  sessionId: string,
  pos: { lat: number; lng: number; accuracyM: number; measuredAt: number },
  at: Date = new Date(),
  method: "qr_gps" | "shake_gps" = "qr_gps",
): { state: DemoState; outcome: CheckinOutcome } {
  const s = clone(state);
  const ses = s.sessions.find((x) => x.id === sessionId);
  if (!ses || !isSessionOpen(ses, at))
    return { state, outcome: { status: "session_not_active" } };
  if (method === "shake_gps" && ses.allowShake === false)
    return { state, outcome: { status: "shake_not_allowed" } };
  if (s.role.kind !== "member" || !isApprovedMember(s, ses.clubId))
    return { state, outcome: { status: "not_member" } };
  if (s.checkins.some((c) => c.sessionId === ses.id && c.userId === MEMBER_ID))
    return { state, outcome: { status: "already_checked_in" } };
  if (
    !Number.isFinite(pos.lat) ||
    !Number.isFinite(pos.lng) ||
    Math.abs(pos.lat) > 90 ||
    Math.abs(pos.lng) > 180 ||
    !(pos.accuracyM > 0)
  ) {
    return { state, outcome: { status: "invalid_location" } };
  }
  if (
    at.getTime() - pos.measuredAt > 45000 ||
    pos.measuredAt - at.getTime() > 10000
  )
    return { state, outcome: { status: "stale_location" } };

  let anchored = false;
  if (ses.lat === null || ses.lng === null) {
    if (!ses.anchorOnFirstCheckin)
      return { state, outcome: { status: "session_not_active" } };
    // 체험 세션: 활동 장소 좌표를 첫 측정 지점으로 정한다 (화면에 명시)
    ses.lat = pos.lat;
    ses.lng = pos.lng;
    anchored = true;
  }
  const distanceM = haversineMeters(
    { lat: ses.lat, lng: ses.lng },
    { lat: pos.lat, lng: pos.lng },
  );
  const verdict = classifyLocation(
    distanceM,
    pos.accuracyM,
    ses.radiusM,
    ses.maxAccuracyM,
  );
  if (verdict !== "success")
    return { state, outcome: { status: verdict, distanceM } };

  s.checkins.push({
    id: uid(),
    sessionId: ses.id,
    clubId: ses.clubId,
    userId: MEMBER_ID,
    method,
    distanceM: Math.round(distanceM * 10) / 10,
    accuracyM: Math.round(pos.accuracyM * 10) / 10,
    at: at.toISOString(),
    manualReason: null,
    approvedBy: null,
  });
  return { state: s, outcome: { status: "success", distanceM, anchored } };
}

export function requestManual(
  state: DemoState,
  sessionId: string,
  reason: string,
): DemoState {
  const s = clone(state);
  const ses = s.sessions.find((x) => x.id === sessionId);
  if (!ses || s.role.kind !== "member" || !isApprovedMember(s, ses.clubId))
    throw new DemoError("FORBIDDEN");
  if (reason.trim().length < 2) throw new DemoError("INVALID_INPUT");
  if (s.checkins.some((c) => c.sessionId === ses.id && c.userId === MEMBER_ID))
    throw new DemoError("ALREADY_CHECKED_IN");
  const existing = s.manualRequests.find(
    (r) => r.sessionId === ses.id && r.userId === MEMBER_ID,
  );
  if (existing)
    Object.assign(existing, {
      reason: reason.trim(),
      status: "pending",
      at: now(),
      decidedAt: null,
      note: null,
    });
  else
    s.manualRequests.push({
      id: uid(),
      sessionId: ses.id,
      clubId: ses.clubId,
      userId: MEMBER_ID,
      reason: reason.trim(),
      status: "pending",
      at: now(),
      decidedAt: null,
      note: null,
    });
  notify(
    s,
    { kind: "club", clubId: ses.clubId },
    "Bump 수동 승인 요청이 있어요",
    ses.title,
    `/bump/sessions/${ses.id}`,
  );
  return s;
}

export function decideManual(
  state: DemoState,
  requestId: string,
  approve: boolean,
  note: string | null,
  approverId: string,
): DemoState {
  const s = clone(state);
  const r = s.manualRequests.find((x) => x.id === requestId);
  if (!r || s.role.kind !== "club" || s.role.clubId !== r.clubId)
    throw new DemoError("FORBIDDEN");
  if (r.status !== "pending") throw new DemoError("INVALID_TRANSITION");
  if (r.userId === approverId) throw new DemoError("CANNOT_APPROVE_SELF");
  r.status = approve ? "approved" : "rejected";
  r.decidedAt = now();
  r.note = note;
  if (
    approve &&
    !s.checkins.some(
      (c) => c.sessionId === r.sessionId && c.userId === r.userId,
    )
  ) {
    s.checkins.push({
      id: uid(),
      sessionId: r.sessionId,
      clubId: r.clubId,
      userId: r.userId,
      method: "manual",
      distanceM: null,
      accuracyM: null,
      at: now(),
      manualReason: r.reason,
      approvedBy: approverId,
    });
  }
  notify(
    s,
    { kind: "member" },
    approve ? "Bump 수동 인증이 승인되었어요" : "Bump 수동 인증이 거절되었어요",
    null,
    "/bump",
  );
  return s;
}

/** 다른 기기(운영진 화면)의 QR로 알게 된 세션을 이 기기에 등록 */
export function upsertExternalSession(
  state: DemoState,
  ses: DSession,
): DemoState {
  if (state.sessions.some((x) => x.id === ses.id)) return state;
  const s = clone(state);
  s.sessions.unshift({ ...ses, external: true });
  return s;
}

export function markRead(state: DemoState, to: string): DemoState {
  const s = clone(state);
  s.notifications.forEach((n) => {
    if (n.to === to) n.read = true;
  });
  return s;
}

// -----------------------------------------------------------------------------
// 조회 헬퍼
// -----------------------------------------------------------------------------
export function partnershipStats(s: DemoState, partnershipId: string) {
  const sessions = s.sessions.filter(
    (x) =>
      x.partnershipId === partnershipId &&
      (x.status === "active" || x.status === "ended"),
  );
  const ids = new Set(sessions.map((x) => x.id));
  const cks = s.checkins.filter((c) => ids.has(c.sessionId));
  return {
    sessions,
    checkinCount: cks.length,
    autoCount: cks.filter((c) => c.method !== "manual").length,
    manualCount: cks.filter((c) => c.method === "manual").length,
    shakeCount: cks.filter((c) => c.method === "shake_gps").length,
    uniqueParticipants: new Set(cks.map((c) => c.userId)).size,
    perSession: sessions.map((x) => ({
      session: x,
      count: cks.filter((c) => c.sessionId === x.id).length,
    })),
  };
}

export function contextName(ctx: ActiveContext) {
  if (ctx.kind === "club") return clubById(ctx.clubId)?.name ?? "동아리";
  if (ctx.kind === "business")
    return businessById(ctx.businessId)?.name ?? "업체";
  return MEMBER_NAME;
}

// -----------------------------------------------------------------------------
// 게시물 (동아리 운영진만 작성·수정·삭제)

function assertPostBody(body: string) {
  const t = body.trim();
  if (t.length < 5) throw new DemoError("POST_TOO_SHORT");
  if (t.length > 1000) throw new DemoError("POST_TOO_LONG");
  return t;
}

export function createPost(
  state: DemoState,
  input: { clubId: string; body: string; image: string | null },
): DemoState {
  if (state.role.kind !== "club" || state.role.clubId !== input.clubId)
    throw new DemoError("FORBIDDEN");
  const s = clone(state);
  s.posts.unshift({
    id: uid(),
    clubId: input.clubId,
    authorId: clubById(input.clubId)?.ownerId ?? MEMBER_ID,
    body: assertPostBody(input.body),
    image: input.image,
    createdAt: now(),
    editedAt: null,
    isDemo: true,
  });
  return s;
}

export function updatePost(
  state: DemoState,
  postId: string,
  body: string,
): DemoState {
  const p = state.posts.find((x) => x.id === postId);
  if (!p) throw new DemoError("NOT_FOUND");
  if (state.role.kind !== "club" || state.role.clubId !== p.clubId)
    throw new DemoError("FORBIDDEN");
  const s = clone(state);
  const t = s.posts.find((x) => x.id === postId)!;
  t.body = assertPostBody(body);
  t.editedAt = now();
  return s;
}

export function deletePost(state: DemoState, postId: string): DemoState {
  const p = state.posts.find((x) => x.id === postId);
  if (!p) throw new DemoError("NOT_FOUND");
  if (state.role.kind !== "club" || state.role.clubId !== p.clubId)
    throw new DemoError("FORBIDDEN");
  const s = clone(state);
  s.posts = s.posts.filter((x) => x.id !== postId);
  s.comments = s.comments.filter((c) => c.postId !== postId);
  delete s.likes[postId];
  return s;
}

// -----------------------------------------------------------------------------
// 게시물 반응: 좋아요 · 댓글 (체험 계정 = 역할별 키)

/** 지금 역할의 사람 id (댓글 작성자 표시용) */
function actorUserId(state: DemoState): string {
  const r = state.role;
  if (r.kind === "club") return clubById(r.clubId)?.ownerId ?? MEMBER_ID;
  if (r.kind === "business")
    return businessById(r.businessId)?.ownerId ?? MEMBER_ID;
  return MEMBER_ID;
}

export function isLiked(state: DemoState, postId: string): boolean {
  return (state.likes[postId] ?? []).includes(favKey(state));
}

export function toggleLike(state: DemoState, postId: string): DemoState {
  if (!state.posts.some((p) => p.id === postId))
    throw new DemoError("NOT_FOUND");
  const s = clone(state);
  const key = favKey(s);
  const cur = s.likes[postId] ?? [];
  s.likes[postId] = cur.includes(key)
    ? cur.filter((k) => k !== key)
    : [...cur, key];
  return s;
}

export function addComment(
  state: DemoState,
  postId: string,
  body: string,
): DemoState {
  if (!state.posts.some((p) => p.id === postId))
    throw new DemoError("NOT_FOUND");
  const t = body.trim();
  if (!t) throw new DemoError("COMMENT_EMPTY");
  if (t.length > 300) throw new DemoError("COMMENT_TOO_LONG");
  const s = clone(state);
  s.comments.push({
    id: uid(),
    postId,
    authorId: actorUserId(s),
    authorKey: favKey(s),
    body: t,
    createdAt: now(),
  });
  return s;
}

/** 자기 댓글, 또는 그 게시물 동아리의 운영진만 지울 수 있다 */
export function deleteComment(state: DemoState, commentId: string): DemoState {
  const c = state.comments.find((x) => x.id === commentId);
  if (!c) throw new DemoError("NOT_FOUND");
  const post = state.posts.find((p) => p.id === c.postId);
  const staff =
    state.role.kind === "club" && post?.clubId === state.role.clubId;
  if (c.authorKey !== favKey(state) && !staff) throw new DemoError("FORBIDDEN");
  const s = clone(state);
  s.comments = s.comments.filter((x) => x.id !== commentId);
  return s;
}

const kstDay = (iso: string) =>
  new Date(new Date(iso).getTime() + 9 * 3600000).toISOString().slice(0, 10);

/** 게시물을 올린 날(한국 시간) 그 동아리에서 나온 Bump 수. 기록에서만 계산한다 */
export function bumpsOnPostDay(state: DemoState, postId: string): number {
  const p = state.posts.find((x) => x.id === postId);
  if (!p) return 0;
  const day = kstDay(p.createdAt);
  return state.checkins.filter(
    (c) => c.clubId === p.clubId && kstDay(c.at) === day,
  ).length;
}

// -----------------------------------------------------------------------------
// 관심 저장 (계정별)

export const favKey = (state: DemoState) => serializeContext(state.role);

export function isFavorite(
  state: DemoState,
  kind: "clubs" | "businesses",
  id: string,
): boolean {
  return state.favorites[favKey(state)]?.[kind].includes(id) ?? false;
}

export function toggleFavorite(
  state: DemoState,
  kind: "clubs" | "businesses",
  id: string,
): DemoState {
  const s = clone(state);
  const k = favKey(s);
  const f = (s.favorites[k] ??= { clubs: [], businesses: [] });
  f[kind] = f[kind].includes(id)
    ? f[kind].filter((x) => x !== id)
    : [id, ...f[kind]];
  return s;
}
