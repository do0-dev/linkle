"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  CONTEXT_COOKIE,
  parseContext,
  serializeContext,
} from "@/lib/domain/context";
import { contextHome } from "@/lib/navigation";
import { getViewer } from "@/server/viewer";

export async function switchContext(formData: FormData) {
  const viewer = await getViewer();
  if (!viewer) redirect("/login");

  const requested = parseContext(String(formData.get("context") ?? ""));
  if (!requested) return;

  // 쿠키는 선택값일 뿐이며 권한 검증은 getViewer() 가 매 요청마다 다시 한다.
  const allowed =
    requested.kind === "member" ||
    (requested.kind === "club" &&
      viewer.clubs.some(
        (c) =>
          c.clubId === requested.clubId &&
          c.status === "approved" &&
          c.role !== "member",
      )) ||
    (requested.kind === "business" &&
      viewer.businesses.some((b) => b.businessId === requested.businessId));
  if (!allowed) return;

  (await cookies()).set(CONTEXT_COOKIE, serializeContext(requested), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
  });
  redirect(contextHome(requested.kind));
}
