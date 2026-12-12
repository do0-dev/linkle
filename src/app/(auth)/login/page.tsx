import { DemoLogin } from "@/components/demo/demo-login";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { safeNextPath } from "@/lib/utils";
import { LoginForm } from "./login-form";

export const metadata = { title: "로그인" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  if (!isSupabaseConfigured()) return <DemoLogin />;
  return (
    <>
      <h1 className="text-display font-bold text-gray-900">로그인</h1>
      <p className="mt-1.5 text-body text-gray-600">
        동아리 활동과 제휴를 이어서 관리하세요.
      </p>
      <div className="mt-8">
        <Suspense fallback={<Skeleton className="h-64" />}>
          <Form searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}

async function Form({
  searchParams,
}: {
  searchParams: PageProps<"/login">["searchParams"];
}) {
  const sp = await searchParams;
  const next = safeNextPath(typeof sp.next === "string" ? sp.next : null, "/");
  const error = typeof sp.error === "string" ? sp.error : null;
  return (
    <>
      {error === "auth_callback" && (
        <p
          role="alert"
          className="mb-4 rounded-md bg-warning-50 px-3 py-2.5 text-label text-warning-600"
        >
          인증 링크가 만료되었거나 이미 사용되었어요. 다시 로그인해 주세요.
        </p>
      )}
      <LoginForm next={next} />
    </>
  );
}
