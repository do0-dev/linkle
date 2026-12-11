"use client";

import { Heart } from "lucide-react";
import { isFavorite, toggleFavorite } from "@/demo/engine";
import { useDemo } from "@/demo/store";
import { toast } from "@/components/ui/toast";
import { cn, josa } from "@/lib/utils";

/** 관심 저장 하트 (체험 모드: 계정별 저장) */
export function FavoriteButton({
  kind,
  id,
  name,
  className,
  variant = "outline",
}: {
  kind: "clubs" | "businesses";
  id: string;
  name: string;
  className?: string;
  variant?: "outline" | "plain";
}) {
  const { state, run } = useDemo();
  if (!state) return null;
  const on = isFavorite(state, kind, id);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? `${name} 관심 해제` : `${name} 관심 저장`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const r = run((s) => toggleFavorite(s, kind, id));
        if (r.ok)
          toast(
            on
              ? `${josa(name, "을", "를")} 관심 목록에서 뺐어요`
              : `${josa(name, "을", "를")} 관심 저장했어요`,
            on ? {} : { action: { label: "MY에서 보기", href: "/my" } },
          );
      }}
      className={cn(
        "flex shrink-0 items-center justify-center transition-colors",
        variant === "outline"
          ? "size-12 rounded-md border border-gray-200 bg-white hover:bg-gray-50"
          : "size-11 rounded-full hover:bg-gray-100",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-5",
          on ? "fill-[#e5484d] text-[#e5484d]" : "text-gray-500",
        )}
        strokeWidth={1.8}
        aria-hidden
      />
    </button>
  );
}
