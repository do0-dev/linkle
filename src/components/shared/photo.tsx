"use client";

import Image from "next/image";
import { unsplashLoader, type DemoPhoto } from "@/lib/demo/media";
import { cn } from "@/lib/utils";

/** 부모 요소를 꽉 채우는 사진 (부모에 relative + 크기 지정 필요) */
export function FillPhoto({
  photo,
  sizes,
  priority,
  className,
}: {
  photo: DemoPhoto;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      loader={unsplashLoader}
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}

export function PhotoCredit({
  photo,
  className,
  tone = "muted",
}: {
  photo: DemoPhoto;
  className?: string;
  tone?: "muted" | "onImage";
}) {
  return (
    <a
      href={photo.page}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "text-[11px] leading-none",
        tone === "onImage"
          ? "rounded-sm bg-black/35 px-1.5 py-1 text-white/90 backdrop-blur-sm"
          : "text-gray-400 hover:text-gray-600",
        className,
      )}
    >
      사진 {photo.photographer} · Unsplash
    </a>
  );
}
