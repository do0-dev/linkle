import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { Skeleton } from "@/components/ui/skeleton";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { listSchools } from "@/server/queries/public";
import { getViewer } from "@/server/viewer";
import { ProfileForm } from "./profile-form";

export const metadata = { title: "프로필 수정" };

export default function ProfilePage() {
  return (
    <>
      <AppHeader title="프로필 수정" backHref="/my" tools={false} />
      <Suspense fallback={<Skeleton className="m-5 h-72" />}>
        <Content />
      </Suspense>
    </>
  );
}

async function Content() {
  const viewer = await getViewer();
  if (!viewer) redirect("/login?next=/my/profile");
  const supabase = await createSupabaseServerClient();
  const [schools, profile] = await Promise.all([
    listSchools(),
    supabase!
      .from("profiles")
      .select("display_name, school_id, major, bio")
      .eq("id", viewer.userId)
      .single(),
  ]);
  return (
    <ProfileForm
      schools={schools}
      defaults={{
        displayName: profile.data?.display_name,
        schoolId: profile.data?.school_id,
        major: profile.data?.major,
        bio: profile.data?.bio,
      }}
    />
  );
}
