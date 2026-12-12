"use client";

// 체험 모드 상태 저장소: 기기 localStorage 에 저장, 탭 간 동기화.
// 서버 렌더 시에는 null 을 반환해 화면이 스켈레톤을 보여주고, 브라우저에서 불러온 뒤 그린다.
import { useCallback, useSyncExternalStore } from "react";
import { DemoError, DEMO_ERROR_LABEL } from "./engine";
import { createInitialState } from "./initial";
import type { DemoState } from "./types";

// v3: 게시물·관심 저장이 상태에 들어가며 형식이 바뀜 (이전 체험 데이터는 새로 시작)
const KEY = "linkle-demo-v4";
let current: DemoState | null = null;
const listeners = new Set<() => void>();

function load(): DemoState {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoState;
      if (
        parsed &&
        parsed.v === 2 &&
        Array.isArray(parsed.posts) &&
        Array.isArray(parsed.comments)
      )
        return parsed;
    }
  } catch {
    // 저장소 접근 불가(사생활 보호 모드 등) → 메모리에서만 동작
  }
  return createInitialState();
}

function persist(s: DemoState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // 용량 초과 등: 메모리 상태는 유지
  }
}

function emit() {
  listeners.forEach((l) => l());
}

export const demoStore = {
  get(): DemoState {
    if (!current) current = load();
    return current;
  },
  set(next: DemoState) {
    current = next;
    persist(next);
    emit();
  },
  reset() {
    current = createInitialState();
    persist(current);
    emit();
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) {
        current = load();
        emit();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
};

export type RunResult = { ok: true } | { ok: false; message: string };

export function useDemo() {
  const state = useSyncExternalStore(
    demoStore.subscribe,
    demoStore.get,
    () => null,
  );
  const run = useCallback((fn: (s: DemoState) => DemoState): RunResult => {
    try {
      demoStore.set(fn(demoStore.get()));
      return { ok: true };
    } catch (e) {
      const code = e instanceof DemoError ? e.code : "UNKNOWN";
      return {
        ok: false,
        message:
          DEMO_ERROR_LABEL[code] ?? "처리하지 못했어요. 다시 시도해 주세요.",
      };
    }
  }, []);
  return { state, run, reset: demoStore.reset };
}
