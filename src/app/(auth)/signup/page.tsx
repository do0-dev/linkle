import { DemoAuthNotice } from "@/components/demo/demo-auth-notice";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SignupForm } from "./signup-form";

export const metadata = { title: "회원가입" };

export default function SignupPage() {
  if (!isSupabaseConfigured()) return <DemoAuthNotice />;
  return (
    <>
      <h1 className="text-display font-bold text-gray-900">회원가입</h1>
      <p className="mt-1.5 text-body text-gray-600">
        동아리 부원, 운영진, 업체 담당자 모두 같은 계정으로 시작해요.
      </p>
      <div className="mt-8">
        <SignupForm />
      </div>
    </>
  );
}
