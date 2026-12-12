// NEXT_PUBLIC_* 값은 브라우저 번들에 포함되므로 공개 가능한 값(URL, publishable/anon key)만 둔다.
// service_role / secret key 는 이 앱에서 사용하지 않는다. (docs/ARCHITECTURE.md · 보안)

export type SupabaseEnv = { url: string; key: string };

export function getSupabaseEnv(): SupabaseEnv | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { url, key };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseEnv() !== null;
}
