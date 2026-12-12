"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ActionState } from "./types";

const ApplySchema = z.object({
  clubId: z.uuid(),
  slug: z.string().max(40),
  message: z.string().trim().max(300).optional(),
});

const ERROR_MESSAGE: Record<string, string> = {
  ALREADY_APPLIED: "이미 가입했거나 신청한 동아리예요.",
  APPLICATION_BLOCKED:
    "이 동아리에는 다시 신청할 수 없어요. 운영진에게 문의해 주세요.",
  CLUB_NOT_FOUND: "동아리를 찾을 수 없어요.",
  AUTH_REQUIRED: "로그인이 필요해요.",
};

export async function applyToClub(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = ApplySchema.safeParse({
    clubId: formData.get("clubId"),
    slug: formData.get("slug"),
    message: formData.get("message") || undefined,
  });
  if (!parsed.success) return { ok: false, message: "입력값을 확인해 주세요." };

  const supabase = await createSupabaseServerClient();
  if (!supabase)
    return {
      ok: false,
      message: "데이터베이스가 연결되지 않은 미리보기 모드예요.",
    };

  const { error } = await supabase.rpc("apply_to_club", {
    p_club_id: parsed.data.clubId,
    p_message: parsed.data.message ?? "",
  });
  if (error) {
    const code = Object.keys(ERROR_MESSAGE).find((k) =>
      error.message.includes(k),
    );
    return {
      ok: false,
      message: code
        ? ERROR_MESSAGE[code]
        : "신청하지 못했어요. 잠시 후 다시 시도해 주세요.",
    };
  }
  revalidatePath(`/clubs/${parsed.data.slug}`);
  return {
    ok: true,
    message: "가입 신청을 보냈어요. 운영진이 확인하면 알림으로 알려드릴게요.",
  };
}
