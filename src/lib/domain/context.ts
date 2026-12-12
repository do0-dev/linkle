// "지금 어떤 역할로 쓰고 있는가" (활동 컨텍스트)
// 한 사용자가 여러 동아리의 부원/운영진이면서 업체 담당자일 수도 있으므로,
// 내비게이션은 사용자 유형이 아니라 선택한 컨텍스트에 따라 바뀐다.
// 쿠키 값은 '선택'일 뿐이며, 서버가 실제 멤버십으로 매번 검증한다.

export type ActiveContext =
  | { kind: "member" }
  | { kind: "club"; clubId: string }
  | { kind: "business"; businessId: string };

export const CONTEXT_COOKIE = "linkle_ctx";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function parseContext(
  raw: string | undefined | null,
): ActiveContext | null {
  if (!raw) return null;
  if (raw === "member") return { kind: "member" };
  const [kind, id] = raw.split(":");
  if (!id || !UUID.test(id)) return null;
  if (kind === "club") return { kind: "club", clubId: id.toLowerCase() };
  if (kind === "business")
    return { kind: "business", businessId: id.toLowerCase() };
  return null;
}

export function serializeContext(ctx: ActiveContext): string {
  if (ctx.kind === "member") return "member";
  if (ctx.kind === "club") return `club:${ctx.clubId}`;
  return `business:${ctx.businessId}`;
}

export type ContextOptions = {
  staffClubIds: string[];
  businessIds: string[];
  intent: "member" | "business" | null;
};

/** 요청한 컨텍스트가 실제 권한과 맞을 때만 사용하고, 아니면 안전한 기본값으로 돌린다 */
export function resolveContext(
  requested: ActiveContext | null,
  opts: ContextOptions,
): ActiveContext {
  if (
    requested?.kind === "club" &&
    opts.staffClubIds.includes(requested.clubId)
  )
    return requested;
  if (
    requested?.kind === "business" &&
    opts.businessIds.includes(requested.businessId)
  )
    return requested;
  if (requested?.kind === "member") return requested;
  if (opts.intent === "business" && opts.businessIds.length > 0) {
    return { kind: "business", businessId: opts.businessIds[0] };
  }
  return { kind: "member" };
}
