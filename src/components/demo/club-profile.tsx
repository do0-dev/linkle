"use client";

import { toast } from "@/components/ui/toast";
import {
  CalendarClock,
  Camera,
  Handshake,
  MoreHorizontal,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { OrgAvatar, PersonAvatar } from "@/components/shared/org-avatar";
import { FillPhoto, PhotoCredit } from "@/components/shared/photo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { BottomSheet } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { businessById, personName } from "@/demo/directory";
import * as E from "@/demo/engine";
import { DEMO_TRY_SESSION_ID } from "@/demo/initial";
import { clubStreak, leagueRows } from "@/demo/league";
import { useDemo } from "@/demo/store";
import type { DemoState, DPost } from "@/demo/types";
import { postPhoto } from "@/lib/demo/media";
import { PARTNERSHIP_TYPE_LABEL } from "@/lib/domain/labels";
import { cn, formatDate, formatTime, relativeTime } from "@/lib/utils";
import { shrinkImage } from "./report-editor";
import { PostActions, PostBumpBadge } from "./post-actions";
import { useNow } from "./use-now";

type ClubInfo = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  foundedYear: number | null;
  memberCount: number;
  region: string;
  schoolName: string | null;
  isIntercollegiate: boolean;
  tags: string[];
};

type Tab = "activity" | "about" | "schedule" | "partners";
const TABS: [Tab, string][] = [
  ["activity", "활동"],
  ["about", "소개"],
  ["schedule", "일정"],
  ["partners", "제휴 이력"],
];

/** 체험 모드 동아리 프로필: 지표 + 탭 */
export function DemoClubProfile({ club }: { club: ClubInfo }) {
  const { state } = useDemo();
  const now = useNow(15000);
  const [tab, setTab] = useState<Tab>("activity");
  const rows = useMemo(
    () => (state ? leagueRows(state, new Date(now), "week", "points") : []),
    [state, now],
  );
  if (!state) return <Skeleton className="mx-5 my-2 h-40" />;
  const row = rows.find((r) => r.clubId === club.id);
  const members = state.memberships.filter(
    (m) => m.clubId === club.id && m.status === "approved",
  ).length;
  const posts = state.posts
    .filter((p) => p.clubId === club.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const isOwner = state.role.kind === "club" && state.role.clubId === club.id;
  const streak = clubStreak(state, club.id, new Date(now));

  return (
    <>
      <dl className="grid grid-cols-4 border-y border-gray-100 bg-white py-3.5">
        {[
          ["부원", `${members}명`],
          [
            "이번 주 Bump",
            row ? `${row.points.toLocaleString("ko-KR")}점` : "0점",
          ],
          ["리그 순위", row ? `${row.rank}위` : "–"],
          ["게시물", `${posts.length}개`],
        ].map(([k, v]) => (
          <div key={k} className="text-center">
            <dt className="text-[11px] text-gray-500">{k}</dt>
            <dd className="mt-0.5 text-body font-bold tabular text-gray-900">
              {v}
            </dd>
          </div>
        ))}
      </dl>
      <p className="bg-white px-5 pb-3 pt-2 text-caption text-gray-500">
        {streak >= 2 && (
          <>
            <b className="text-gray-800">{streak}주 연속</b> 활동 중 ·{" "}
          </>
        )}
        Bump 점수는 현장 참여 인증 기록을 집계한 값이에요
      </p>

      <div
        role="tablist"
        aria-label="동아리 정보"
        className="sticky top-14 z-20 mt-2 flex border-b border-gray-150 bg-white px-2"
      >
        {TABS.map(([k, l]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn(
              "relative h-12 flex-1 text-label font-semibold",
              tab === k ? "text-gray-900" : "text-gray-400",
            )}
          >
            {l}
            {tab === k && (
              <span
                aria-hidden
                className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-gray-900"
              />
            )}
          </button>
        ))}
      </div>

      <div className="min-h-[40dvh] bg-white">
        {tab === "activity" && (
          <ActivityTab
            state={state}
            clubId={club.id}
            posts={posts}
            isOwner={isOwner}
          />
        )}
        {tab === "about" && <AboutTab club={club} members={members} />}
        {tab === "schedule" && (
          <ScheduleTab state={state} clubId={club.id} now={now} />
        )}
        {tab === "partners" && <PartnersTab state={state} clubId={club.id} />}
      </div>
    </>
  );
}

function ActivityTab({
  state,
  clubId,
  posts,
  isOwner,
}: {
  state: DemoState;
  clubId: string;
  posts: DPost[];
  isOwner: boolean;
}) {
  return (
    <div className="pb-4">
      {isOwner && <Composer clubId={clubId} />}
      {posts.length === 0 ? (
        <p className="px-5 py-12 text-center text-label text-gray-500">
          아직 올라온 활동이 없어요.
        </p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {posts.map((p) => (
            <li key={p.id}>
              <PostItem post={p} canEdit={isOwner} />
            </li>
          ))}
        </ul>
      )}
      {state.role.kind !== "club" && (
        <p className="px-5 pt-2 text-caption text-gray-400">
          게시물은 운영진이 올려요. 게시물 수와 Bump 점수는 서로 다른
          기록이에요.
        </p>
      )}
    </div>
  );
}

function Composer({ clubId }: { clubId: string }) {
  const { run } = useDemo();
  const [body, setBody] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  return (
    <form
      id="compose"
      className="scroll-mt-28 border-b border-gray-100 px-5 py-4"
      onSubmit={(e) => {
        e.preventDefault();
        const r = run((s) => E.createPost(s, { clubId, body, image }));
        if (r.ok) {
          toast("활동 소식을 올렸어요");
          setBody("");
          setImage(null);
          setError(null);
        } else setError(r.message);
      }}
    >
      <label
        htmlFor="post-body"
        className="text-label font-semibold text-gray-800"
      >
        활동 소식 올리기
      </label>
      <Textarea
        id="post-body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        maxLength={1000}
        rows={3}
        placeholder="오늘 활동 어땠나요? 부원들과 나누고 싶은 소식을 적어 주세요."
        className="mt-2"
      />
      {image && (
        <div className="relative mt-2 h-32 w-48 overflow-hidden rounded-md">
          <Image
            src={image}
            alt="첨부한 사진"
            fill
            unoptimized
            className="object-cover"
          />
          <button
            type="button"
            onClick={() => setImage(null)}
            aria-label="사진 빼기"
            className="absolute right-1 top-1 flex size-7 items-center justify-center rounded-full bg-black/60 text-white"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-2 text-label text-danger-600">
          {error}
        </p>
      )}
      <div className="mt-2 flex items-center justify-between">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="sr-only"
          aria-label="사진 첨부"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            setBusy(true);
            try {
              setImage(await shrinkImage(f));
            } catch {
              setError(
                "사진을 불러오지 못했어요. 다른 사진으로 시도해 주세요.",
              );
            } finally {
              setBusy(false);
              e.target.value = "";
            }
          }}
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => fileRef.current?.click()}
          disabled={busy}
        >
          <Camera aria-hidden />
          사진
        </Button>
        <Button type="submit" size="sm" disabled={body.trim().length < 5}>
          올리기
        </Button>
      </div>
    </form>
  );
}

function PostItem({ post, canEdit }: { post: DPost; canEdit: boolean }) {
  const { run } = useDemo();
  const [menu, setMenu] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(post.body);
  const [error, setError] = useState<string | null>(null);
  const photo = post.image ? null : postPhoto(post.id);
  return (
    <article id={`post-${post.id}`} className="scroll-mt-28 px-5 py-4">
      <div className="flex items-center gap-2.5">
        <PersonAvatar
          name={personName(post.authorId)}
          seed={post.authorId}
          className="size-8"
        />
        <p className="min-w-0 flex-1 text-caption text-gray-500">
          <b className="font-semibold text-gray-800">
            {personName(post.authorId)}
          </b>{" "}
          · 운영진 · {relativeTime(post.createdAt)}
          {post.editedAt && " · 수정됨"}
        </p>
        {canEdit && (
          <BottomSheet
            open={menu}
            onOpenChange={setMenu}
            title="게시물 관리"
            trigger={
              <button
                type="button"
                aria-label="게시물 관리"
                className="flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
              >
                <MoreHorizontal className="size-5" aria-hidden />
              </button>
            }
          >
            <div className="flex flex-col gap-2 px-5 pb-6">
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setDraft(post.body);
                  setEditing(true);
                  setMenu(false);
                }}
              >
                수정하기
              </Button>
              <Button
                variant="danger"
                size="lg"
                onClick={() => {
                  if (
                    window.confirm("이 게시물을 삭제할까요? 되돌릴 수 없어요.")
                  ) {
                    run((s) => E.deletePost(s, post.id));
                    setMenu(false);
                    toast("게시물을 삭제했어요");
                  }
                }}
              >
                삭제하기
              </Button>
            </div>
          </BottomSheet>
        )}
      </div>
      {editing ? (
        <form
          className="mt-2"
          onSubmit={(e) => {
            e.preventDefault();
            const r = run((s) => E.updatePost(s, post.id, draft));
            if (r.ok) {
              setEditing(false);
              toast("게시물을 고쳤어요");
            } else setError(r.message);
          }}
        >
          <Textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            aria-label="게시물 내용 수정"
            maxLength={1000}
          />
          {error && <p className="mt-1 text-label text-danger-600">{error}</p>}
          <div className="mt-2 flex justify-end gap-2">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setEditing(false)}
            >
              취소
            </Button>
            <Button type="submit" size="sm">
              저장
            </Button>
          </div>
        </form>
      ) : (
        <>
          <PostBumpBadge postId={post.id} className="mt-2" />
          <p className="mt-2 whitespace-pre-line text-body text-gray-800">
            {post.body}
          </p>
        </>
      )}
      {(photo || post.image) && (
        <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
          {photo ? (
            <FillPhoto photo={photo} sizes="(max-width: 640px) 100vw, 600px" />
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
      {photo && (
        <PhotoCredit photo={photo} className="mt-1.5 block text-right" />
      )}
      <div className="mt-1">
        <PostActions postId={post.id} />
      </div>
    </article>
  );
}

function AboutTab({ club, members }: { club: ClubInfo; members: number }) {
  return (
    <div className="px-5 py-5">
      {club.description ? (
        <p className="whitespace-pre-line text-body text-gray-800">
          {club.description}
        </p>
      ) : (
        <p className="text-label text-gray-500">소개가 아직 없어요.</p>
      )}
      <dl className="mt-5 divide-y divide-gray-100 border-y border-gray-100 text-label">
        {[
          [
            "소속",
            club.isIntercollegiate
              ? `${club.region} 연합동아리`
              : (club.schoolName ?? club.region),
          ],
          ["활동 지역", club.region],
          ["부원", `${members}명`],
          ["창립", club.foundedYear ? `${club.foundedYear}년` : "–"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between py-3">
            <dt className="text-gray-500">{k}</dt>
            <dd className="font-medium text-gray-900">{v}</dd>
          </div>
        ))}
      </dl>
      {club.tags.length > 0 && (
        <p className="mt-4 text-label text-gray-500">
          {club.tags.map((t) => `#${t}`).join("  ")}
        </p>
      )}
    </div>
  );
}

function ScheduleTab({
  state,
  clubId,
  now,
}: {
  state: DemoState;
  clubId: string;
  now: number;
}) {
  const list = state.sessions.filter(
    (s) =>
      s.clubId === clubId &&
      s.id !== DEMO_TRY_SESSION_ID &&
      s.status !== "cancelled" &&
      !s.external,
  );
  const upcoming = list
    .filter((s) => new Date(s.closesAt).getTime() > now && s.status !== "ended")
    .sort((a, b) => a.opensAt.localeCompare(b.opensAt));
  const past = list
    .filter((s) => !upcoming.includes(s))
    .sort((a, b) => b.opensAt.localeCompare(a.opensAt));
  const Row = ({ s, done }: { s: (typeof list)[number]; done?: boolean }) => {
    const count = state.checkins.filter((c) => c.sessionId === s.id).length;
    return (
      <li className="flex items-center gap-3 px-5 py-3.5">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-md",
            done ? "bg-gray-100 text-gray-500" : "bg-brand-50 text-brand-700",
          )}
        >
          <CalendarClock className="size-4" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-label font-semibold text-gray-900">
            {s.title}
          </span>
          <span className="block truncate text-caption text-gray-500">
            {formatDate(s.opensAt)} {formatTime(s.opensAt)}
            {s.placeName ? ` · ${s.placeName}` : ""}
          </span>
        </span>
        {done ? (
          <span className="text-caption font-semibold tabular text-gray-600">
            {count}명 Bump
          </span>
        ) : E.isSessionOpen(s, new Date(now)) ? (
          <Badge tone="brand">진행 중</Badge>
        ) : (
          <Badge>예정</Badge>
        )}
      </li>
    );
  };
  return (
    <div className="pb-4">
      <h3 className="px-5 pt-5 text-label font-bold text-gray-900">
        다가오는 활동
      </h3>
      {upcoming.length === 0 ? (
        <p className="px-5 py-4 text-label text-gray-500">
          예정된 활동이 없어요.
        </p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {upcoming.map((s) => (
            <Row key={s.id} s={s} />
          ))}
        </ul>
      )}
      <h3 className="px-5 pt-5 text-label font-bold text-gray-900">
        지난 활동
      </h3>
      {past.length === 0 ? (
        <p className="px-5 py-4 text-label text-gray-500">
          기록된 활동이 없어요.
        </p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {past.slice(0, 8).map((s) => (
            <Row key={s.id} s={s} done />
          ))}
        </ul>
      )}
    </div>
  );
}

function PartnersTab({ state, clubId }: { state: DemoState; clubId: string }) {
  const ps = state.partnerships.filter(
    (p) =>
      p.clubId === clubId &&
      [
        "confirmed",
        "in_progress",
        "report_submitted",
        "revision_requested",
        "completed",
      ].includes(p.status),
  );
  if (ps.length === 0)
    return (
      <div className="flex flex-col items-center px-5 py-12 text-center">
        <Handshake className="size-8 text-gray-300" aria-hidden />
        <p className="mt-2 text-label text-gray-500">
          아직 확정된 제휴가 없어요.
        </p>
      </div>
    );
  return (
    <ul className="divide-y divide-gray-100 pb-4">
      {ps.map((p) => {
        const b = businessById(p.businessId);
        const st = E.partnershipStats(state, p.id);
        return (
          <li key={p.id}>
            <Link
              href={`/businesses/${b?.slug}`}
              className="flex items-center gap-3 px-5 py-4"
            >
              <OrgAvatar name={b?.name ?? ""} tone="business" size="md" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-label font-semibold text-gray-900">
                  {p.title}
                </span>
                <span className="block truncate text-caption text-gray-500">
                  {b?.name} · {PARTNERSHIP_TYPE_LABEL[p.type]}
                </span>
                <span className="block text-caption text-gray-500">
                  세션 {st.sessions.length}회 · 현장 인증 {st.checkinCount}건
                </span>
              </span>
              <Badge tone={p.status === "completed" ? "success" : "outline"}>
                {p.status === "completed" ? "완료" : "진행 중"}
              </Badge>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
