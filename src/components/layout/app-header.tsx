import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { HeaderTools } from "./header-tools";
import { Logo } from "./logo";

/**
 * 페이지 상단 바. 메인 탭 화면은 로고(또는 제목) + 도구, 하위 화면은 뒤로가기 + 제목.
 * 뒤로가기는 history 대신 상위 경로 링크를 써서 외부에서 바로 들어온 경우에도 동작한다.
 */
export function AppHeader({
  title,
  backHref,
  showLogo,
  tools = true,
  className,
}: {
  title?: string;
  backHref?: string;
  showLogo?: boolean;
  tools?: boolean;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b border-gray-150 bg-white/95 pt-safe backdrop-blur-sm",
        className,
      )}
    >
      <div className="flex h-[var(--top-bar-height)] items-center gap-2 px-3">
        {backHref && (
          <Link
            href={backHref}
            aria-label="뒤로"
            className="flex size-10 items-center justify-center rounded-full text-gray-800 hover:bg-gray-100"
          >
            <ArrowLeft className="size-[22px]" aria-hidden />
          </Link>
        )}
        {showLogo ? (
          <Link href="/" className="px-2 lg:hidden" aria-label="링클 홈">
            <Logo />
          </Link>
        ) : null}
        {title && (
          <h1
            className={cn(
              "min-w-0 flex-1 truncate text-title font-bold text-gray-900",
              !backHref && "px-2",
              showLogo && "lg:px-2",
            )}
          >
            {title}
          </h1>
        )}
        {!title && <div className="flex-1" />}
        {tools && <HeaderTools />}
      </div>
    </header>
  );
}
