"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./database.types";
import { getSupabaseEnv } from "./env";

let client: ReturnType<typeof createBrowserClient<Database>> | null = null;

/** 브라우저 클라이언트 (Realtime 구독 등). 데이터 변경은 가능한 한 Server Action 을 사용한다. */
export function getSupabaseBrowserClient() {
  const env = getSupabaseEnv();
  if (!env) return null;
  client ??= createBrowserClient<Database>(env.url, env.key);
  return client;
}
