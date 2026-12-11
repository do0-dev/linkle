import Link from "next/link";
import { CLUB_CATEGORY_LABEL } from "@/lib/domain/labels";
import { clubPhoto } from "@/lib/demo/media";
import type { ClubListItem } from "@/server/queries/public";
import { OrgAvatar } from "./org-avatar";
import { FillPhoto } from "./photo";

/** 사진 중심의 가로 스크롤 동아리 카드 (추천·모집 중) */
export function ClubCarousel({
  clubs,
  label,
}: {
  clubs: ClubListItem[];
  label: string;
}) {
  return (
    <ul
      aria-label={label}
      className="no-scrollbar flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5 pb-1"
    >
      {clubs.map((c) => {
        const photo = c.isDemo ? clubPhoto(c.slug) : null;
        return (
          <li key={c.id} className="w-40 shrink-0 snap-start">
            <Link href={`/clubs/${c.slug}`} className="block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-gray-100">
                {photo ? (
                  <FillPhoto photo={photo} sizes="160px" />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <OrgAvatar name={c.name} tone={c.category} size="lg" />
                  </div>
                )}
                {c.isRecruiting && (
                  <span className="absolute left-2 top-2 rounded-sm bg-white/90 px-1.5 py-0.5 text-[11px] font-bold text-brand-700">
                    모집 중
                  </span>
                )}
              </div>
              <p className="mt-2 truncate text-label font-semibold text-gray-900">
                {c.name}
              </p>
              <p className="truncate text-caption text-gray-500">
                {CLUB_CATEGORY_LABEL[c.category]} ·{" "}
                {c.isIntercollegiate
                  ? `${c.region} 연합`
                  : (c.schoolName ?? c.region)}
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
