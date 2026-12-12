// 체험 모드 QR 토큰.
// 실서비스 토큰(L1.*)은 서버 비밀키로 서명·검증한다. 체험 모드에는 서버가 없으므로 같은 15초 윈도 규칙을
// 기기 안에서 재현하고, 다른 기기가 세션을 알 수 있도록 세션 정보(활동 장소 좌표 포함)를 함께 담는다.
// 키가 앱 코드에 있으므로 보안 수단이 아니라 흐름 시연용이다.
//
// 형식(짧을수록 QR 칸이 커져 멀리서도 잘 읽힌다):
//   D1.<세션ID 32hex>.<동아리ID 32hex>.<위도>.<경도>.<반경>.<정확도>.<종료 epoch초>.<윈도>.<서명 16hex>
import { clubById } from "./directory";
import type { DSession } from "./types";

export const QR_WINDOW_MS = 15000;
const GRACE_MS = 8000; // 기기 간 시계 오차 + 전송 시간
const DEMO_KEY = "linkle-demo-qr-v1";

async function sign(data: string) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(DEMO_KEY),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, enc.encode(data)),
  );
  return Array.from(sig.slice(0, 8), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

const compact = (uuid: string) => uuid.replace(/-/g, "").toLowerCase();
const expand = (hex: string) =>
  `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;

export function windowOf(ms: number) {
  return Math.floor(ms / QR_WINDOW_MS);
}

export async function issueToken(
  ses: DSession,
  nowMs = Date.now(),
): Promise<{ token: string; expiresAt: number }> {
  if (ses.lat === null || ses.lng === null)
    throw new Error("SESSION_WITHOUT_LOCATION");
  const w = windowOf(nowMs);
  const body = [
    compact(ses.id),
    compact(ses.clubId),
    ses.lat.toFixed(5),
    ses.lng.toFixed(5),
    ses.radiusM,
    ses.maxAccuracyM,
    Math.floor(new Date(ses.closesAt).getTime() / 1000),
    w,
  ].join(".");
  return {
    token: `D1.${body}.${await sign(body)}`,
    expiresAt: (w + 1) * QR_WINDOW_MS,
  };
}

export type TokenCheck =
  | {
      ok: true;
      session: Pick<
        DSession,
        | "id"
        | "clubId"
        | "title"
        | "lat"
        | "lng"
        | "radiusM"
        | "maxAccuracyM"
        | "opensAt"
        | "closesAt"
      >;
    }
  | { ok: false; code: "invalid_token" | "expired_token" };

const PATTERN =
  /^D1\.([0-9a-f]{32})\.([0-9a-f]{32})\.(-?\d{1,3}\.\d{1,6})\.(-?\d{1,3}\.\d{1,6})\.(\d{2,3})\.(\d{2,3})\.(\d{9,11})\.(\d{1,12})\.([0-9a-f]{16})$/;

export async function verifyToken(
  token: string,
  nowMs = Date.now(),
): Promise<TokenCheck> {
  const m = PATTERN.exec(token.trim());
  if (!m) return { ok: false, code: "invalid_token" };
  const body = m.slice(1, 9).join(".");
  if ((await sign(body)) !== m[9]) return { ok: false, code: "invalid_token" };
  const w = Number(m[8]);
  const start = w * QR_WINDOW_MS;
  if (nowMs < start - GRACE_MS || nowMs >= start + QR_WINDOW_MS + GRACE_MS)
    return { ok: false, code: "expired_token" };
  const clubId = expand(m[2]);
  return {
    ok: true,
    session: {
      id: expand(m[1]),
      clubId,
      title: `${clubById(clubId)?.name ?? "동아리"} 활동`,
      lat: Number(m[3]),
      lng: Number(m[4]),
      radiusM: Number(m[5]),
      maxAccuracyM: Number(m[6]),
      opensAt: new Date(start).toISOString(),
      closesAt: new Date(Number(m[7]) * 1000).toISOString(),
    },
  };
}

/** QR 에는 휴대폰 기본 카메라로도 열리도록 URL 을 넣는다 */
export function tokenUrl(origin: string, token: string) {
  return `${origin}/bump/scan?t=${token}`;
}

export function extractDemoToken(raw: string): string | null {
  const text = raw.trim();
  try {
    const u = new URL(text);
    const t = u.searchParams.get("t");
    return t && t.startsWith("D1.") ? t : null;
  } catch {
    return text.startsWith("D1.") ? text : null;
  }
}
