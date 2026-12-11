"use client";

import { useDemo } from "@/demo/store";

export type RoleKind = "guest" | "member" | "club" | "business";

/** 체험 모드: 현재 역할이 roles 에 있을 때만 보인다. */
export function DemoRoleGate({
  roles,
  children,
  fallback = null,
}: {
  roles: RoleKind[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const { state } = useDemo();
  if (!state) return null;
  return roles.includes(state.role.kind) ? <>{children}</> : <>{fallback}</>;
}
