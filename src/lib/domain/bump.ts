// Bump 서버 응답 코드 → 사용자 안내. 코드 목록은 DB 함수 bump_claim_qr / bump_checkin 과 동일하다.

export type BumpResultCode =
  | "ok"
  | "success"
  | "already_checked_in"
  | "invalid_token"
  | "expired_token"
  | "session_not_active"
  | "not_member"
  | "rate_limited"
  | "claim_invalid"
  | "claim_expired"
  | "invalid_location"
  | "stale_location"
  | "low_accuracy"
  | "uncertain"
  | "too_far"
  // 체험 모드 전용: 운영진이 이 세션의 흔들기 인증을 껐을 때 (DB 함수에는 아직 없음)
  | "shake_not_allowed";

export type BumpNextStep =
  "done" | "rescan" | "remeasure" | "manual" | "wait" | "none";

export const BUMP_RESULT: Record<
  BumpResultCode,
  { title: string; body: string; next: BumpNextStep }
> = {
  ok: {
    title: "QR 확인 완료",
    body: "이제 현재 위치를 확인할게요.",
    next: "none",
  },
  success: {
    title: "Bump 완료",
    body: "오늘 활동 참여가 기록됐어요.",
    next: "done",
  },
  already_checked_in: {
    title: "이미 Bump 했어요",
    body: "이 활동의 참여 기록이 이미 있어요.",
    next: "done",
  },
  invalid_token: {
    title: "인식할 수 없는 QR이에요",
    body: "운영진 화면에 표시된 링클 QR을 다시 스캔해 주세요.",
    next: "rescan",
  },
  expired_token: {
    title: "QR이 만료됐어요",
    body: "QR은 15초마다 바뀌어요. 화면의 최신 QR을 다시 스캔해 주세요.",
    next: "rescan",
  },
  session_not_active: {
    title: "인증 시간이 아니에요",
    body: "운영진이 세션을 시작했는지, 인증 시간이 지났는지 확인해 주세요.",
    next: "none",
  },
  not_member: {
    title: "이 동아리 부원이 아니에요",
    body: "가입이 승인된 부원만 Bump 할 수 있어요.",
    next: "none",
  },
  rate_limited: {
    title: "잠시 후 다시 시도해 주세요",
    body: "짧은 시간에 시도가 너무 많았어요. 몇 분 뒤 다시 시도하거나 운영진에게 수동 확인을 요청하세요.",
    next: "manual",
  },
  claim_invalid: {
    title: "다시 스캔해 주세요",
    body: "인증 정보가 유효하지 않아요. QR을 다시 스캔해 주세요.",
    next: "rescan",
  },
  claim_expired: {
    title: "시간이 조금 지났어요",
    body: "QR 확인 후 90초가 지났어요. QR을 다시 스캔해 주세요.",
    next: "rescan",
  },
  invalid_location: {
    title: "위치를 확인할 수 없어요",
    body: "위치 정보가 올바르지 않아요. 다시 측정해 주세요.",
    next: "remeasure",
  },
  stale_location: {
    title: "위치 정보가 오래됐어요",
    body: "현재 위치를 새로 측정해 주세요.",
    next: "remeasure",
  },
  low_accuracy: {
    title: "위치 정확도가 낮아요",
    body: "실내나 지하에서는 정확도가 떨어질 수 있어요. 창가나 실외에서 다시 측정하거나 수동 확인을 요청하세요.",
    next: "remeasure",
  },
  uncertain: {
    title: "활동 장소 경계에 있어요",
    body: "조금 더 가까이 이동해 다시 측정하거나 운영진에게 수동 확인을 요청하세요.",
    next: "remeasure",
  },
  too_far: {
    title: "활동 장소에서 멀어요",
    body: "활동 장소 근처에서만 Bump 할 수 있어요.",
    next: "manual",
  },
  shake_not_allowed: {
    title: "이 활동은 QR로만 Bump 해요",
    body: "운영진이 흔들기 인증을 꺼 두었어요. 운영진 화면의 QR을 스캔해 주세요.",
    next: "rescan",
  },
};

export type GeolocationFailure =
  | "permission_denied"
  | "position_unavailable"
  | "timeout"
  | "unsupported"
  | "insecure_context";

export const GEOLOCATION_FAILURE: Record<
  GeolocationFailure,
  { title: string; body: string }
> = {
  permission_denied: {
    title: "위치 권한이 꺼져 있어요",
    body: "브라우저 설정에서 이 사이트의 위치 권한을 허용한 뒤 다시 시도해 주세요. 위치는 Bump 인증 순간에만 사용하고 좌표는 저장하지 않아요.",
  },
  position_unavailable: {
    title: "위치를 찾지 못했어요",
    body: "기기의 위치 서비스가 켜져 있는지 확인해 주세요.",
  },
  timeout: {
    title: "위치 측정 시간이 초과됐어요",
    body: "신호가 약한 곳일 수 있어요. 잠시 후 다시 측정해 주세요.",
  },
  unsupported: {
    title: "이 브라우저는 위치 기능을 지원하지 않아요",
    body: "다른 브라우저로 열거나 운영진에게 수동 확인을 요청하세요.",
  },
  insecure_context: {
    title: "보안 연결(https)에서만 위치를 쓸 수 있어요",
    body: "https 주소로 접속해 주세요.",
  },
};

export function geolocationErrorCode(code: number): GeolocationFailure {
  if (code === 1) return "permission_denied";
  if (code === 3) return "timeout";
  return "position_unavailable";
}

/** QR 토큰 형식 사전 검사 (서버 검증을 대체하지 않음). URL 형태(…/bump/scan?t=…)도 허용 */
export function extractQrToken(raw: string): string | null {
  const trimmed = raw.trim();
  let candidate = trimmed;
  try {
    const url = new URL(trimmed);
    candidate = url.searchParams.get("t") ?? "";
  } catch {
    // URL이 아니면 토큰 문자열 그대로
  }
  return /^L1\.[0-9a-f]{32}\.\d{1,12}\.[0-9a-f]{32}$/.test(candidate)
    ? candidate
    : null;
}

export const QR_REFRESH_MS = 15000;
