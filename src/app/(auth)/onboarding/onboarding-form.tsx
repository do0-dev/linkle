"use client";

import { Store, Users } from "lucide-react";
import { useActionState, useState } from "react";
import {
  ProfileFields,
  type ProfileDefaults,
} from "@/components/shared/profile-fields";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { completeOnboarding } from "@/server/actions/profile";

const INTENTS = [
  {
    value: "member",
    icon: Users,
    title: "동아리 활동을 해요",
    desc: "부원 또는 운영진으로 활동하고 Bump에 참여해요",
  },
  {
    value: "business",
    icon: Store,
    title: "업체 담당자예요",
    desc: "동아리를 찾아 협찬·제휴를 제안하고 성과를 확인해요",
  },
] as const;

export function OnboardingForm({
  schools,
  defaults,
  next,
}: {
  schools: { id: string; label: string }[];
  defaults: ProfileDefaults & { intent?: string | null };
  next: string;
}) {
  const [state, action, pending] = useActionState(completeOnboarding, null);
  const [intent, setIntent] = useState<string | undefined>(
    defaults.intent ?? undefined,
  );
  return (
    <form action={action} className="flex flex-col gap-6">
      <input type="hidden" name="next" value={next} />
      <fieldset>
        <legend className="text-label font-semibold text-gray-700">
          링클을 어떻게 사용하시나요?
        </legend>
        <div className="mt-2 grid gap-2">
          {INTENTS.map((o) => (
            <label
              key={o.value}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-md border px-4 py-3.5 transition-colors",
                intent === o.value
                  ? "border-brand-600 bg-brand-50/50"
                  : "border-gray-200 hover:bg-gray-50",
              )}
            >
              <input
                type="radio"
                name="intent"
                value={o.value}
                checked={intent === o.value}
                onChange={() => setIntent(o.value)}
                className="sr-only"
              />
              <o.icon
                className={cn(
                  "mt-0.5 size-5 shrink-0",
                  intent === o.value ? "text-brand-600" : "text-gray-500",
                )}
                aria-hidden
              />
              <span>
                <span className="block text-body font-semibold text-gray-900">
                  {o.title}
                </span>
                <span className="block text-label text-gray-500">{o.desc}</span>
              </span>
            </label>
          ))}
        </div>
        {state?.fieldErrors?.intent && (
          <p className="mt-2 text-label text-danger-600">
            {state.fieldErrors.intent}
          </p>
        )}
        <p className="mt-2 text-caption text-gray-500">
          나중에 바뀌어도 괜찮아요. 한 계정으로 부원·운영진·업체 역할을 모두
          가질 수 있어요.
        </p>
      </fieldset>
      <ProfileFields
        schools={schools}
        defaults={defaults}
        errors={state?.fieldErrors}
      />
      {state?.message && (
        <p role="alert" className="text-label text-danger-600">
          {state.message}
        </p>
      )}
      <Button type="submit" size="lg" block disabled={pending}>
        {pending ? "저장 중…" : "시작하기"}
      </Button>
    </form>
  );
}
