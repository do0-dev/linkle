import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// globals.css 의 글자 크기 토큰(text-body 등)을 글자 크기로 알려 준다.
// 알려 주지 않으면 tailwind-merge 가 색으로 착각해 text-white 같은 색 클래스를 지운다.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["caption", "label", "body", "title", "heading", "display"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 내부 경로만 허용 (오픈 리다이렉트 방지) */
export function safeNextPath(
  next: string | null | undefined,
  fallback = "/",
): string {
  if (
    !next ||
    !next.startsWith("/") ||
    next.startsWith("//") ||
    next.startsWith("/\\")
  )
    return fallback;
  return next;
}

export function daysUntil(dateIso: string, now: Date = new Date()): number {
  const target = new Date(`${dateIso.slice(0, 10)}T23:59:59+09:00`).getTime();
  return Math.ceil((target - now.getTime()) / 86400000) - 1;
}

export function formatDday(
  dateIso: string | null,
  now: Date = new Date(),
): string | null {
  if (!dateIso) return null;
  const d = daysUntil(dateIso, now);
  if (d < 0) return "마감";
  if (d === 0) return "오늘 마감";
  return `D-${d}`;
}

const dateFmt = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  month: "long",
  day: "numeric",
  weekday: "short",
});
const timeFmt = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  hour: "numeric",
  minute: "2-digit",
});
const shortFmt = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  month: "numeric",
  day: "numeric",
});

export function formatDate(iso: string) {
  return dateFmt.format(
    new Date(iso.length === 10 ? `${iso}T12:00:00+09:00` : iso),
  );
}
export function formatShortDate(iso: string) {
  return shortFmt.format(
    new Date(iso.length === 10 ? `${iso}T12:00:00+09:00` : iso),
  );
}
export function formatTime(iso: string) {
  return timeFmt.format(new Date(iso));
}

export function relativeTime(iso: string, now: Date = new Date()): string {
  const diff = (now.getTime() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return "방금";
  if (diff < 3600) return `${Math.floor(diff / 60)}분 전`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}시간 전`;
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)}일 전`;
  return formatShortDate(iso);
}

/** 한국어 조사: 마지막 글자 받침에 따라 고른다. 한글이 아니면(숫자·영문) 받침 없는 쪽. josa("세컨드서브", "을", "를") → "세컨드서브를" */
export function josa(
  word: string,
  withFinal: string,
  withoutFinal: string,
): string {
  const last = word.trim().charCodeAt(word.trim().length - 1);
  const isHangul = last >= 0xac00 && last <= 0xd7a3;
  const hasFinal = isHangul && (last - 0xac00) % 28 !== 0;
  return word + (hasFinal ? withFinal : withoutFinal);
}

/** "~로/~으로": 받침이 없거나 ㄹ 받침이면 "로" */
export function withRo(word: string): string {
  const w = word.trim();
  const last = w.charCodeAt(w.length - 1);
  const isHangul = last >= 0xac00 && last <= 0xd7a3;
  const jong = isHangul ? (last - 0xac00) % 28 : 0;
  return w + (jong === 0 || jong === 8 ? "로" : "으로");
}
