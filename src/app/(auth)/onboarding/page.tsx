import { DemoAuthNotice } from "@/components/demo/demo-auth-notice";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { safeNextPath } from "@/lib/utils";
import { listSchools } from "@/server/queries/public";
import { getViewer } from "@/server/viewer";
import { OnboardingForm } from "./onboarding-form";

export const metadata = { title: "프로필 설정" };

export default function OnboardingPage({
  searchParams,
}: PageProps<"/onboarding">) {
  if (!isSupabaseConfigured()) return <DemoAuthNotice />;
  return (
    <>
      <h1 className="text-display font-bold text-gray-900">반가워요!</h1>
      <p className="mt-1.5 text-body text-gray-600">
        활동에 필요한 정보만 받을게요.
      </p>
      <div className="mt-8">
        <Suspense fallback={<Skeleton className="h-96" />}>
          <Content searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}

async function Content({
  searchParams,
}: {
  searchParams: PageProps<"/onboarding">["searchParams"];
}) {
  const viewer = await getViewer();
  if (!viewer) redirect("/login?next=/onboarding");
  const sp = await searchParams;
  const next = safeNextPath(typeof sp.next === "string" ? sp.next : null, "");
  const supabase = await createSupabaseServerClient();
  const [schools, profile] = await Promise.all([
    listSchools(),
    supabase!
      .from("profiles")
      .select("display_name, school_id, major, intent")
      .eq("id", viewer.userId)
      .single(),
  ]);
  return (
    <OnboardingForm
      schools={schools}
      next={next}
      defaults={{
        displayName: profile.data?.display_name,
        schoolId: profile.data?.school_id,
        major: profile.data?.major,
        intent: profile.data?.intent,
      }}
    />
  );
}
