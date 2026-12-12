"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { safeNextPath } from "@/lib/utils";
import type { ActionState } from "./types";

const ProfileSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, { error: "이름을 입력해 주세요." })
    .max(30, { error: "30자 이내로 입력해 주세요." }),
  schoolId: z.union([z.uuid(), z.literal("")]).transform((v) => v || null),
  major: z
    .string()
    .trim()
    .max(40, { error: "40자 이내로 입력해 주세요." })
    .transform((v) => v || null),
  bio: z
    .string()
    .trim()
    .max(300)
    .transform((v) => v || null)
    .optional(),
});

function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues)
    out[String(issue.path[0])] ??= issue.message;
  return out;
}

export async function completeOnboarding(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = ProfileSchema.extend({
    intent: z.enum(["member", "business"], {
      error: "어떻게 사용할지 선택해 주세요.",
    }),
  }).safeParse({
    displayName: formData.get("displayName") ?? "",
    schoolId: formData.get("schoolId") ?? "",
    major: formData.get("major") ?? "",
    intent: formData.get("intent"),
  });
  if (!parsed.success)
    return { ok: false, fieldErrors: fieldErrors(parsed.error) };

  const supabase = await createSupabaseServerClient();
  if (!supabase)
    return { ok: false, message: "미리보기 모드에서는 저장할 수 없어요." };
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login");

  const { error } = await supabase
    .from("profiles")
    .update({
      display_name: parsed.data.displayName,
      school_id: parsed.data.schoolId,
      major: parsed.data.major,
      intent: parsed.data.intent,
      onboarded_at: new Date().toISOString(),
    })
    .eq("id", userId);
  if (error)
    return {
      ok: false,
      message: "저장하지 못했어요. 잠시 후 다시 시도해 주세요.",
    };

  const fallback =
    parsed.data.intent === "business" ? "/biz" : "/explore?tab=clubs";
  redirect(safeNextPath(String(formData.get("next") ?? ""), fallback));
}

export async function updateProfile(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = ProfileSchema.safeParse({
    displayName: formData.get("displayName") ?? "",
    schoolId: formData.get("schoolId") ?? "",
    major: formData.get("major") ?? "",
    bio: formData.get("bio") ?? "",
  });
  if (!parsed.success)
    return { ok: false, fieldErrors: fieldErrors(parsed.error) };

  const supabase = await createSupabaseServerClient();
  if (!supabase)
    return { ok: false, message: "미리보기 모드에서는 저장할 수 없어요." };
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login");

  const { error } = await supabase
    .from("profiles")
    .update({
      display_name: parsed.data.displayName,
      school_id: parsed.data.schoolId,
      major: parsed.data.major,
      bio: parsed.data.bio ?? null,
    })
    .eq("id", userId);
  if (error)
    return {
      ok: false,
      message: "저장하지 못했어요. 잠시 후 다시 시도해 주세요.",
    };
  revalidatePath("/my");
  return { ok: true, message: "저장했어요." };
}

export async function markAllNotificationsRead() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return;
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) return;
  await supabase
    .from("notifications")
    .update({ read_at: new Date().toISOString() })
    .eq("user_id", userId)
    .is("read_at", null);
  revalidatePath("/notifications");
}
