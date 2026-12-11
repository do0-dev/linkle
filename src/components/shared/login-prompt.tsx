import { LogIn } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export function LoginPrompt({
  next,
  title,
  description,
}: {
  next: string;
  title: string;
  description: string;
}) {
  if (!isSupabaseConfigured()) {
    return (
      <EmptyState
        icon={LogIn}
        title={title}
        description="미리보기 모드에서는 로그인할 수 없어요. Supabase 를 연결하면 데모 계정으로 체험할 수 있어요."
      />
    );
  }
  return (
    <EmptyState
      icon={LogIn}
      title={title}
      description={description}
      action={
        <Button asChild>
          <Link href={`/login?next=${encodeURIComponent(next)}`}>로그인</Link>
        </Button>
      }
    />
  );
}
