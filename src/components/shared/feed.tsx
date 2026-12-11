import Image from "next/image";
import Link from "next/link";
import { CLUB_CATEGORY_LABEL } from "@/lib/domain/labels";
import { postPhoto } from "@/lib/demo/media";
import { relativeTime } from "@/lib/utils";
import type { PublicPost } from "@/server/queries/public";
import { ClubThumb } from "./club-thumb";
import { DemoBadge } from "./list-items";
import { FillPhoto, PhotoCredit } from "./photo";

/** 홈 피드: 가로로 넘기는 사진 카드 */
export function FeedCarousel({ posts }: { posts: PublicPost[] }) {
  return (
    <ul
      className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1"
      aria-label="동아리 소식"
    >
      {posts.map((p) => (
        <li key={p.id} className="w-[78%] max-w-[300px] shrink-0 snap-start">
          <FeedCard post={p} />
        </li>
      ))}
    </ul>
  );
}

export function FeedCard({
  post,
  showClub = true,
}: {
  post: PublicPost;
  showClub?: boolean;
}) {
  const photo = post.image ? null : postPhoto(post.id);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-150 bg-white">
      {(photo || post.image) && (
        <div className="relative aspect-[4/3] bg-gray-100">
          {photo ? (
            <FillPhoto photo={photo} sizes="(max-width: 480px) 78vw, 300px" />
          ) : (
            <Image
              src={post.image!}
              alt="활동 사진"
              fill
              unoptimized
              className="object-cover"
            />
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col px-3.5 pb-3 pt-3">
        {showClub && (
          <Link
            href={`/clubs/${post.clubSlug}`}
            className="mb-2 flex items-center gap-2"
          >
            <ClubThumb
              slug={post.clubSlug}
              name={post.clubName}
              category={post.clubCategory}
              size="sm"
              round
              className="size-7"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-label font-semibold text-gray-900">
                {post.clubName}
              </span>
              <span className="block text-[11px] text-gray-500">
                {CLUB_CATEGORY_LABEL[post.clubCategory]} ·{" "}
                {relativeTime(post.createdAt)}
              </span>
            </span>
            {post.isDemo && <DemoBadge />}
          </Link>
        )}
        <p className="line-clamp-3 text-label text-gray-800">{post.body}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          {!showClub && (
            <span className="text-caption text-gray-500">
              {relativeTime(post.createdAt)}
            </span>
          )}
          {photo && <PhotoCredit photo={photo} className="ml-auto" />}
        </div>
      </div>
    </article>
  );
}
