"use client";

import { Heart, MessageCircle, Send, Share2, Trash2 } from "lucide-react";
import { useState } from "react";
import { BumpGlyph } from "@/components/brand/bump-glyph";
import { PersonAvatar } from "@/components/shared/org-avatar";
import { Input } from "@/components/ui/input";
import { BottomSheet } from "@/components/ui/sheet";
import { toast } from "@/components/ui/toast";
import { clubById, personName } from "@/demo/directory";
import * as E from "@/demo/engine";
import { useDemo } from "@/demo/store";
import { cn, relativeTime } from "@/lib/utils";

/** 게시물을 올린 날 그 동아리에서 나온 Bump 수 (기록이 있을 때만) */
export function PostBumpBadge({
  postId,
  className,
}: {
  postId: string;
  className?: string;
}) {
  const { state } = useDemo();
  if (!state) return null;
  const n = E.bumpsOnPostDay(state, postId);
  if (n === 0) return null;
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1 rounded-full bg-brand-50 px-2 text-caption font-semibold text-brand-700",
        className,
      )}
    >
      <BumpGlyph className="size-3.5" aria-hidden />
      이날 Bump {n}번
    </span>
  );
}

/** 좋아요 · 댓글 · 공유 */
export function PostActions({
  postId,
  compact = false,
}: {
  postId: string;
  compact?: boolean;
}) {
  const { state, run } = useDemo();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  if (!state) return null;
  const post = state.posts.find((p) => p.id === postId);
  if (!post) return null;
  const liked = E.isLiked(state, postId);
  const likeCount = (state.likes[postId] ?? []).length;
  const comments = state.comments
    .filter((c) => c.postId === postId)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const club = clubById(post.clubId);
  const myKey = E.favKey(state);
  const isStaff =
    state.role.kind === "club" && state.role.clubId === post.clubId;

  const share = async () => {
    const url = `${window.location.origin}/clubs/${club?.slug ?? ""}#post-${postId}`;
    const data = {
      title: `${club?.name ?? "동아리"} 소식 · 링클`,
      text: post.body.slice(0, 80),
      url,
    };
    try {
      if (typeof navigator.share === "function") {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(url);
      toast("게시물 링크를 복사했어요");
    } catch (e) {
      // 공유 창을 닫은 경우는 조용히 넘어간다
      if ((e as Error)?.name !== "AbortError")
        toast("링크를 복사하지 못했어요", { tone: "error" });
    }
  };

  const btn = cn(
    "flex items-center gap-1 rounded-full text-label font-medium text-gray-600 transition-colors hover:bg-gray-100",
    compact ? "h-8 px-2" : "h-10 px-2.5",
  );
  const icon = compact ? "size-[18px]" : "size-5";

  return (
    <div
      className={cn(
        "flex items-center",
        compact ? "-mx-2 gap-0.5" : "-mx-2.5 gap-1",
      )}
    >
      <button
        type="button"
        aria-pressed={liked}
        aria-label={
          liked ? `좋아요 취소 (${likeCount}개)` : `좋아요 (${likeCount}개)`
        }
        onClick={() => run((s) => E.toggleLike(s, postId))}
        className={cn(btn, liked && "text-danger-500")}
      >
        <Heart
          key={String(liked)}
          className={cn(icon, liked && "bump-pop fill-current")}
          aria-hidden
        />
        <span className="tabular">{likeCount}</span>
      </button>
      <BottomSheet
        open={open}
        onOpenChange={(o) => {
          setOpen(o);
          setError(null);
        }}
        title={`댓글 ${comments.length}개`}
        trigger={
          <button
            type="button"
            aria-label={`댓글 (${comments.length}개)`}
            className={btn}
          >
            <MessageCircle className={icon} aria-hidden />
            <span className="tabular">{comments.length}</span>
          </button>
        }
      >
        <div className="flex max-h-[60dvh] flex-col">
          {comments.length === 0 ? (
            <p className="px-5 py-8 text-center text-label text-gray-500">
              첫 댓글을 남겨 보세요.
            </p>
          ) : (
            <ul aria-label="댓글" className="flex-1 overflow-y-auto px-5">
              {comments.map((c) => (
                <li key={c.id} className="flex gap-2.5 py-3">
                  <PersonAvatar
                    name={personName(c.authorId)}
                    seed={c.authorId}
                    className="size-8 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-caption text-gray-500">
                      <b className="font-semibold text-gray-800">
                        {personName(c.authorId)}
                      </b>{" "}
                      · {relativeTime(c.createdAt)}
                    </p>
                    <p className="mt-0.5 whitespace-pre-line text-label text-gray-800">
                      {c.body}
                    </p>
                  </div>
                  {(c.authorKey === myKey || isStaff) && (
                    <button
                      type="button"
                      aria-label="댓글 삭제"
                      onClick={() => {
                        run((s) => E.deleteComment(s, c.id));
                        toast("댓글을 삭제했어요");
                      }}
                      className="flex size-8 shrink-0 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
          <form
            className="flex items-center gap-2 border-t border-gray-100 px-5 pb-5 pt-3"
            onSubmit={(e) => {
              e.preventDefault();
              const r = run((s) => E.addComment(s, postId, draft));
              if (r.ok) {
                setDraft("");
                setError(null);
              } else setError(r.message);
            }}
          >
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={300}
              placeholder="댓글 달기"
              aria-label="댓글 입력"
              className="flex-1"
            />
            <button
              type="submit"
              aria-label="댓글 올리기"
              disabled={!draft.trim()}
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white disabled:bg-gray-200 disabled:text-gray-400"
            >
              <Send className="size-4" aria-hidden />
            </button>
          </form>
          {error && (
            <p
              role="alert"
              className="-mt-3 px-5 pb-4 text-caption text-danger-600"
            >
              {error}
            </p>
          )}
        </div>
      </BottomSheet>
      <button type="button" aria-label="공유" onClick={share} className={btn}>
        <Share2 className={icon} aria-hidden />
        {!compact && <span>공유</span>}
      </button>
    </div>
  );
}
