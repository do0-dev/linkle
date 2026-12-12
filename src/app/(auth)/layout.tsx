import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { PreviewBanner } from "@/components/layout/preview-banner";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      {!isSupabaseConfigured() && <PreviewBanner />}
      <header className="pt-safe">
        <div className="mx-auto flex h-14 max-w-md items-center px-5">
          <Link href="/" aria-label="링클 홈">
            <Logo />
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-md flex-1 px-5 pb-12 pt-4">
        {children}
      </main>
    </div>
  );
}
