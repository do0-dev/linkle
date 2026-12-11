import { clubPhoto } from "@/lib/demo/media";
import { cn } from "@/lib/utils";
import { OrgAvatar } from "./org-avatar";
import { FillPhoto } from "./photo";

const SIZE = {
  sm: "size-9 rounded-md",
  md: "size-12 rounded-lg",
  lg: "size-16 rounded-xl",
} as const;

/** 대표 사진이 있으면 사진, 없으면 이름 첫 글자 아바타 */
export function ClubThumb({
  slug,
  name,
  category,
  size = "md",
  round,
  className,
}: {
  slug: string;
  name: string;
  category: string;
  size?: keyof typeof SIZE;
  round?: boolean;
  className?: string;
}) {
  const photo = clubPhoto(slug);
  if (!photo)
    return (
      <OrgAvatar
        name={name}
        tone={category}
        size={size}
        className={cn(round && "rounded-full", className)}
      />
    );
  return (
    <div
      aria-hidden
      className={cn(
        "relative shrink-0 overflow-hidden bg-gray-100",
        SIZE[size],
        round && "rounded-full",
        className,
      )}
    >
      <FillPhoto
        photo={photo}
        sizes={size === "lg" ? "64px" : size === "md" ? "48px" : "36px"}
      />
    </div>
  );
}
