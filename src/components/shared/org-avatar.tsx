import { notionists } from "@dicebear/collection";
import { createAvatar } from "@dicebear/core";
import Image from "next/image";
import { orgPhotoByName } from "@/lib/demo/media";
import { cn } from "@/lib/utils";
import { FillPhoto } from "./photo";

// 조직 아바타: 데모 동아리·업체는 대표 사진, 그 밖에는 이름 첫 글자 + 카테고리 톤.
const TONES: Record<string, string> = {
  sports: "bg-[#e7f0ff] text-[#1c4fbf]",
  culture_arts: "bg-[#f1ecfb] text-[#5b3fa6]",
  academic: "bg-[#e6f4f1] text-[#16675a]",
  hobby: "bg-[#fdf1e4] text-[#9a4b0e]",
  volunteer: "bg-[#fbecef] text-[#a12c4b]",
  etc: "bg-gray-100 text-gray-600",
  business: "bg-navy-900 text-white",
};

const SIZE = {
  sm: { box: "size-9 rounded-md text-label", px: "36px" },
  md: { box: "size-12 rounded-lg text-title", px: "48px" },
  lg: { box: "size-16 rounded-xl text-heading", px: "64px" },
} as const;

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
  const photo = orgPhotoByName(name);
  if (photo) {
    return (
      <div
        aria-hidden
        className={cn(
          "relative shrink-0 overflow-hidden bg-gray-100",
          SIZE[size].box,
          className,
        )}
      >
        <FillPhoto photo={photo} sizes={SIZE[size].px} />
      </div>
    );
  }
  const initial = Array.from(name.trim())[0] ?? "?";
  return (
    <div
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center font-bold",
        TONES[tone] ?? TONES.etc,
        SIZE[size].box,
        className,
      )}
    >
      {initial}
    </div>
  );
}

const BG = ["dbe7fd", "e6f4f1", "fdf1e4", "f1ecfb", "fbecef", "e9f8ef"];
const cache = new Map<string, string>();

/** 사람 아바타: 실존 인물 사진 대신 이름(또는 id)에서 만든 일러스트 (DiceBear Notionists, CC0) */
function personAvatarUri(seed: string) {
  let uri = cache.get(seed);
  if (!uri) {
    uri = createAvatar(notionists, {
      seed,
      backgroundColor: BG,
      radius: 50,
    }).toDataUri();
    cache.set(seed, uri);
  }
  return uri;
}

export function PersonAvatar({
  name,
  seed,
  className,
}: {
  name: string;
  seed?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-flex size-9 shrink-0 overflow-hidden rounded-full bg-gray-150",
        className,
      )}
    >
      <Image
        src={personAvatarUri(seed ?? name)}
        alt=""
        fill
        unoptimized
        className="object-cover"
      />
    </span>
  );
}
