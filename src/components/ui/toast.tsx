"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";

// 화면 아래(하단 내비 위)에 잠깐 떴다 사라지는 결과 안내. 스크린리더에는 role=status 로 읽힌다.
type Toast = {
  id: number;
  message: string;
  action?: { label: string; href: string };
  tone: "default" | "error";
};

let current: Toast | null = null;
let seq = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function toast(
  message: string,
  opts: { action?: Toast["action"]; tone?: Toast["tone"] } = {},
) {
  current = {
    id: ++seq,
    message,
    action: opts.action,
    tone: opts.tone ?? "default",
  };
  emit();
}

function dismiss(id: number) {
  if (current?.id === id) {
    current = null;
    emit();
  }
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function Toaster() {
  const t = useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
  useEffect(() => {
    if (!t) return;
    const timer = window.setTimeout(
      () => dismiss(t.id),
      t.action ? 4500 : 2800,
    );
    return () => window.clearTimeout(timer);
  }, [t]);
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom)+12px)] z-50 flex justify-center px-4 lg:bottom-6"
    >
      {t && (
        <div
          key={t.id}
          className={
            "toast-in pointer-events-auto flex max-w-md items-center gap-3 rounded-lg px-4 py-3 text-label text-white shadow-lg " +
            (t.tone === "error" ? "bg-danger-600" : "bg-gray-900")
          }
        >
          <span className="min-w-0 flex-1">{t.message}</span>
          {t.action && (
            <Link
              href={t.action.href}
              onClick={() => dismiss(t.id)}
              className="shrink-0 font-semibold text-brand-200 underline-offset-2 hover:underline"
            >
              {t.action.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
