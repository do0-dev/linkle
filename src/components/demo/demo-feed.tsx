"use client";

import { FeedCarousel } from "@/components/shared/feed";
import { PostActions, PostBumpBadge } from "./post-actions";
import { clubById, MEMBER_ID } from "@/demo/directory";
import { useDemo } from "@/demo/store";
import type { ClubCategory } from "@/lib/domain/labels";
import type { PublicPost } from "@/server/queries/public";

/** 체험 모드 피드: 기기에 저장된 게시물(운영진이 쓰고 고친 글 포함), 내 동아리 소식을 앞에 */
export function DemoFeed({ posts }: { posts: PublicPost[] }) {
  const { state } = useDemo();
  if (!state) return <FeedCarousel posts={posts} />;
  const ids =
    state.role.kind === "club"
      ? [state.role.clubId]
      : state.memberships
          .filter((m) => m.userId === MEMBER_ID && m.status === "approved")
          .map((m) => m.clubId);
  const mine = new Set(
    state.posts.filter((p) => ids.includes(p.clubId)).map((p) => p.id),
  );
  const list: PublicPost[] = state.posts
    .map((p) => {
      const c = clubById(p.clubId);
      return {
        id: p.id,
        body: p.body,
        createdAt: p.createdAt,
        clubName: c?.name ?? "",
        clubSlug: c?.slug ?? "",
        clubCategory: (c?.category ?? "etc") as ClubCategory,
        isDemo: p.isDemo,
        image: p.image,
      };
    })
    .sort(
      (a, b) =>
        Number(mine.has(b.id)) - Number(mine.has(a.id)) ||
        b.createdAt.localeCompare(a.createdAt),
    )
    .slice(0, 10);
  // 정렬 후 다시 그려 가로 스크롤 위치를 처음으로
  return (
    <FeedCarousel
      key={`${state.role.kind}-${ids.join()}`}
      posts={list}
      renderMeta={(p) => <PostBumpBadge postId={p.id} />}
      renderFooter={(p) => <PostActions postId={p.id} compact />}
    />
  );
}
