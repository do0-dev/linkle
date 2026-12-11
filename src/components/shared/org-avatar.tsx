import { cn } from "@/lib/utils";

// 로고가 없는 조직은 이름 첫 글자 + 카테고리 톤으로 표시한다. (AI 이미지·임의 로고 사용 금지)
const TONES: Record<string, string> = {
  sports: "bg-[#e7f0ff] text-[#1c4fbf]",
  culture_arts: "bg-[#f1ecfb] text-[#5b3fa6]",
  academic: "bg-[#e6f4f1] text-[#16675a]",
  hobby: "bg-[#fdf1e4] text-[#9a4b0e]",
  volunteer: "bg-[#fbecef] text-[#a12c4b]",
  etc: "bg-gray-100 text-gray-600",
  business: "bg-navy-900 text-white",
};

export function OrgAvatar({
  name,
  tone = "etc",
  size = "md",
  className,
}: {
  name: string;
  tone?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const initial = Array.from(name.trim())[0] ?? "?";
  return (
    <div
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center font-bold",
        TONES[tone] ?? TONES.etc,
        size === "sm" && "size-9 rounded-md text-label",
        size === "md" && "size-12 rounded-lg text-title",
        size === "lg" && "size-16 rounded-xl text-heading",
        className,
      )}
    >
      {initial}
    </div>
  );
}

export function PersonAvatar({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const initial = Array.from(name.trim())[0] ?? "?";
  return (
    <div
      aria-hidden
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full bg-gray-150 text-label font-bold text-gray-600",
        className,
      )}
    >
      {initial}
    </div>
  );
}
