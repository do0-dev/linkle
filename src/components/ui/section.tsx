import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** 페이지 안의 구획. 카드 대신 여백과 구분선으로 묶는다. */
export function Section({
  title,
  description,
  moreHref,
  moreLabel = "전체 보기",
  children,
  className,
  flush,
}: {
  title?: string;
  description?: string;
  moreHref?: string;
  moreLabel?: string;
  children: React.ReactNode;
  className?: string;
  /** true 이면 본문 좌우 여백 없음 (목록이 자체 여백을 가질 때) */
  flush?: boolean;
}) {
  return (
    <section className={cn("bg-white py-5", className)}>
      {(title || moreHref) && (
        <div className="mb-2 flex items-end justify-between gap-3 px-5">
          <div className="min-w-0">
            {title && (
              <h2 className="text-title font-bold text-gray-900">{title}</h2>
            )}
            {description && (
              <p className="mt-0.5 text-label text-gray-500">{description}</p>
            )}
          </div>
          {moreHref && (
            <Link
              href={moreHref}
              className="-mr-1 flex shrink-0 items-center gap-0.5 rounded-sm px-1 py-1 text-label font-medium text-gray-500 hover:text-gray-800"
            >
              {moreLabel}
              <ChevronRight className="size-4" aria-hidden />
            </Link>
          )}
        </div>
      )}
      <div className={flush ? undefined : "px-5"}>{children}</div>
    </section>
  );
}
