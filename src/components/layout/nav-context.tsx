"use client";

import { createContext, use } from "react";
import type { NavViewer } from "@/server/viewer";

const NavContext = createContext<Promise<NavViewer | null> | null>(null);

export function NavProvider({ navPromise, children }: { navPromise: Promise<NavViewer | null>; children: React.ReactNode }) {
  return <NavContext value={navPromise}>{children}</NavContext>;
}

/** Suspense 경계 안에서만 호출한다 */
export function useNavViewer(): NavViewer | null {
  const promise = use(NavContext);
  if (!promise) return null;
  return use(promise);
}
