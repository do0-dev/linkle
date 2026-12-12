"use client";

import { serializeContext } from "@/lib/domain/context";
import type { NavViewer } from "@/server/viewer";
import {
  BUSINESSES,
  CLUBS,
  MEMBER_NAME,
  personName,
  clubById,
  businessById,
} from "./directory";
import type { DemoState } from "./types";

/** 체험 모드 역할 → 내비게이션 표시 정보 */
export function demoNavViewer(s: DemoState): NavViewer {
  const ctx = s.role;
  const to = serializeContext(ctx);
  return {
    displayName: actorName(s),
    context: ctx,
    contextName:
      ctx.kind === "club"
        ? (clubById(ctx.clubId)?.name ?? null)
        : ctx.kind === "business"
          ? (businessById(ctx.businessId)?.name ?? null)
          : null,
    isAdmin: false,
    unreadNotifications: s.notifications.filter((n) => n.to === to && !n.read)
      .length,
    staffClubs: CLUBS.map((c) => ({
      clubId: c.id,
      name: c.name,
      category: c.category,
    })),
    businesses: BUSINESSES.map((b) => ({ businessId: b.id, name: b.name })),
  };
}

/** 지금 역할의 사람 이름 (동아리 = 회장, 업체 = 대표) */
export function actorName(s: DemoState) {
  const ctx = s.role;
  if (ctx.kind === "club") return personName(clubById(ctx.clubId)?.ownerId);
  if (ctx.kind === "business")
    return personName(businessById(ctx.businessId)?.ownerId);
  return MEMBER_NAME;
}

export function actorId(s: DemoState) {
  const ctx = s.role;
  if (ctx.kind === "club") return clubById(ctx.clubId)?.ownerId ?? "staff";
  if (ctx.kind === "business")
    return businessById(ctx.businessId)?.ownerId ?? "biz";
  return "member";
}
