"use client";

import { useActionState } from "react";
import {
  ProfileFields,
  type ProfileDefaults,
} from "@/components/shared/profile-fields";
import { Button } from "@/components/ui/button";
import { updateProfile } from "@/server/actions/profile";

export function ProfileForm({
  schools,
  defaults,
}: {
  schools: { id: string; label: string }[];
  defaults: ProfileDefaults;
}) {
  const [state, action, pending] = useActionState(updateProfile, null);
  return (
    <form action={action} className="flex flex-col gap-5 bg-white px-5 py-6">
      <ProfileFields
        schools={schools}
        defaults={defaults}
        errors={state?.fieldErrors}
        withBio
      />
      {state?.message && (
        <p
          role={state.ok ? "status" : "alert"}
          className={
            state.ok
              ? "text-label text-success-600"
              : "text-label text-danger-600"
          }
        >
          {state.message}
        </p>
      )}
      <Button type="submit" size="lg" block disabled={pending}>
        {pending ? "저장 중…" : "저장"}
      </Button>
    </form>
  );
}
