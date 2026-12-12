"use client";

import { createContext, use } from "react";
import { useDemo } from "@/demo/store";
import { demoNavViewer } from "@/demo/viewer";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { NavViewer } from "@/server/viewer";

const DEMO_MODE = !isSupabaseConfigured();

const NavContext = createContext<Promise<NavViewer | null> | null>(null);

export function NavProvider({
  navPromise,
  children,
}: {
  navPromise: Promise<NavViewer | null>;
  children: React.ReactNode;
}) {
  return <NavContext value={navPromise}>{children}</NavContext>;
}

/**
 * Suspense 경계 안에서만 호출한다.
 * 체험 모드(Supabase 미연결)에서는 기기에 저장된 체험 역할을 사용한다.
 */
export function useNavViewer(): NavViewer | null {
  const promise = use(NavContext);
  const { state } = useDemo();
  if (DEMO_MODE) return state ? demoNavViewer(state) : null;
  if (!promise) return null;
  return use(promise);
}

export function isDemoMode() {
  return DEMO_MODE;
}
