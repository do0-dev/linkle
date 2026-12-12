"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { CONTEXT_COOKIE } from "@/lib/domain/context";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { safeNextPath } from "@/lib/utils";
import type { ActionState } from "./types";

const email = z.email({ error: "이메일 형식을 확인해 주세요." }).max(120);
const password = z
  .string()
  .min(8, { error: "비밀번호는 8자 이상이어야 해요." })
  .max(72);

const PREVIEW: ActionState = {
  ok: false,
  message:
    "데이터베이스가 연결되지 않은 미리보기 모드예요. README 의 Supabase 설정을 먼저 진행해 주세요.",
};

async function siteOrigin() {
  if (process.env.NEXT_PUBLIC_SITE_URL)
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}`;
}

export async function signIn(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = z
    .object({ email, password: z.string().min(1).max(72) })
    .safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });
  if (!parsed.success)
    return { ok: false, message: "이메일과 비밀번호를 확인해 주세요." };
  const supabase = await createSupabaseServerClient();
  if (!supabase) return PREVIEW;

  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    if (error.code === "email_not_confirmed")
      return {
        ok: false,
        message:
          "이메일 인증을 먼저 완료해 주세요. 받은편지함을 확인해 주세요.",
      };
    // 계정 존재 여부를 노출하지 않는다
    return { ok: false, message: "이메일 또는 비밀번호가 올바르지 않아요." };
  }
  const { data: profile } = await supabase
    .from("profiles")
    .select("onboarded_at")
    .eq("id", data.user.id)
    .maybeSingle();
  const next = safeNextPath(String(formData.get("next") ?? ""), "/");
  redirect(
    profile?.onboarded_at
      ? next
      : `/onboarding?next=${encodeURIComponent(next)}`,
  );
}

export async function signUp(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = z
    .object({
      displayName: z
        .string()
        .trim()
        .min(1, { error: "이름을 입력해 주세요." })
        .max(30),
      email,
      password,
      agreeTerms: z.literal("on", { error: "필수 약관에 동의해 주세요." }),
    })
    .safeParse({
      displayName: formData.get("displayName"),
      email: formData.get("email"),
      password: formData.get("password"),
      agreeTerms: formData.get("agreeTerms"),
    });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues)
      fieldErrors[String(issue.path[0])] ??= issue.message;
    return { ok: false, fieldErrors };
  }
  const supabase = await createSupabaseServerClient();
  if (!supabase) return PREVIEW;

  const origin = await siteOrigin();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { display_name: parsed.data.displayName },
      emailRedirectTo: `${origin}/auth/callback?next=/onboarding`,
    },
  });
  if (error) {
    if (error.code === "weak_password")
      return {
        ok: false,
        fieldErrors: { password: "더 안전한 비밀번호를 사용해 주세요." },
      };
    if (error.code === "over_email_send_rate_limit")
      return { ok: false, message: "잠시 후 다시 시도해 주세요." };
    return {
      ok: false,
      message: "가입하지 못했어요. 입력값을 확인하고 다시 시도해 주세요.",
    };
  }
  // 이메일 인증이 꺼져 있으면 바로 세션이 생긴다
  if (data.session) redirect("/onboarding");
  return {
    ok: true,
    message: `${parsed.data.email} 로 인증 메일을 보냈어요. 메일의 링크를 누르면 가입이 완료돼요.`,
  };
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase?.auth.signOut();
  (await cookies()).delete(CONTEXT_COOKIE);
  redirect("/");
}
