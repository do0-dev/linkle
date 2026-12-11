-- =============================================================================
-- LINKLE · 0100 foundation
-- 확장, 비공개 스키마, 공통 열거형, 프로필/학교/관리자, 감사로그, 알림
-- 원칙: 클라이언트가 직접 쓰면 안 되는 데이터는 SECURITY DEFINER 함수로만 변경한다.
-- =============================================================================

create extension if not exists pgcrypto with schema extensions;
create extension if not exists citext with schema extensions;

-- API(PostgREST)에 노출되지 않는 내부 스키마. RLS 헬퍼와 비밀값을 둔다.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated, service_role;

-- -----------------------------------------------------------------------------
-- 열거형
-- -----------------------------------------------------------------------------
create type public.account_intent as enum ('member', 'business');
create type public.club_category as enum ('sports', 'culture_arts', 'academic', 'hobby', 'volunteer', 'etc');
create type public.club_role as enum ('owner', 'manager', 'member');
create type public.membership_status as enum ('pending', 'approved', 'rejected', 'left', 'removed');
create type public.business_role as enum ('owner', 'manager', 'staff');
create type public.business_category as enum (
  'food_beverage', 'sports_leisure', 'fashion_beauty', 'health_fitness',
  'education_books', 'it_electronics', 'venue_space', 'etc'
);
create type public.visibility as enum ('public', 'members');
create type public.verification_status as enum ('unverified', 'pending', 'verified', 'rejected');

-- -----------------------------------------------------------------------------
-- 비밀값 (QR 서명키 등). 어떤 API 역할도 읽을 수 없다.
-- -----------------------------------------------------------------------------
create table private.app_secrets (
  key   text primary key,
  value text not null
);
revoke all on private.app_secrets from public, anon, authenticated;

insert into private.app_secrets (key, value)
values ('bump_qr_secret', encode(extensions.gen_random_bytes(32), 'hex'))
on conflict (key) do nothing;

-- -----------------------------------------------------------------------------
-- 공통 유틸
-- -----------------------------------------------------------------------------
create or replace function private.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

create or replace function private.try_uuid(p text)
returns uuid language plpgsql immutable as $$
begin
  return p::uuid;
exception when others then
  return null;
end $$;

-- -----------------------------------------------------------------------------
-- 학교 (참조 데이터, 관리자만 수정)
-- -----------------------------------------------------------------------------
create table public.schools (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 2 and 60),
  campus     text check (campus is null or char_length(campus) <= 30),
  region     text not null check (char_length(region) between 2 and 20),
  is_demo    boolean not null default false,
  created_at timestamptz not null default now(),
  unique (name, campus)
);

-- -----------------------------------------------------------------------------
-- 프로필 (auth.users 1:1)
-- -----------------------------------------------------------------------------
create table public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  display_name  text not null check (char_length(display_name) between 1 and 30),
  avatar_path   text check (avatar_path is null or char_length(avatar_path) <= 300),
  school_id     uuid references public.schools (id) on delete set null,
  major         text check (major is null or char_length(major) <= 40),
  bio           text check (bio is null or char_length(bio) <= 300),
  intent        public.account_intent,
  onboarded_at  timestamptz,
  is_demo       boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create trigger profiles_updated_at before update on public.profiles
  for each row execute function private.set_updated_at();

-- 가입 시 프로필 자동 생성
create or replace function private.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_name text;
begin
  v_name := nullif(trim(coalesce(new.raw_user_meta_data ->> 'display_name', '')), '');
  if v_name is null then
    v_name := split_part(coalesce(new.email, '사용자'), '@', 1);
  end if;
  insert into public.profiles (id, display_name)
  values (new.id, left(v_name, 30))
  on conflict (id) do nothing;
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- -----------------------------------------------------------------------------
-- 플랫폼 관리자: 정책 없이 RLS만 켜두어 API로는 추가/삭제 불가 (SQL 에디터·서비스 롤 전용)
-- -----------------------------------------------------------------------------
create table public.platform_admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  note       text,
  created_at timestamptz not null default now()
);

create or replace function private.is_platform_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.platform_admins a where a.user_id = auth.uid());
$$;

-- -----------------------------------------------------------------------------
-- 감사 로그 (insert는 내부 함수만)
-- -----------------------------------------------------------------------------
create table public.audit_logs (
  id          bigint generated always as identity primary key,
  actor_id    uuid references auth.users (id) on delete set null,
  action      text not null,
  entity_type text not null,
  entity_id   uuid,
  club_id     uuid,
  business_id uuid,
  metadata    jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);
create index audit_logs_entity_idx on public.audit_logs (entity_type, entity_id);
create index audit_logs_created_idx on public.audit_logs (created_at desc);

create or replace function private.audit(
  p_action text, p_entity_type text, p_entity_id uuid,
  p_club_id uuid default null, p_business_id uuid default null, p_metadata jsonb default '{}'::jsonb
) returns void language sql security definer set search_path = '' as $$
  insert into public.audit_logs (actor_id, action, entity_type, entity_id, club_id, business_id, metadata)
  values (auth.uid(), p_action, p_entity_type, p_entity_id, p_club_id, p_business_id, coalesce(p_metadata, '{}'::jsonb));
$$;

-- -----------------------------------------------------------------------------
-- 알림 (insert는 내부 함수만, 사용자는 읽음 처리만)
-- -----------------------------------------------------------------------------
create table public.notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  type       text not null,
  title      text not null check (char_length(title) <= 100),
  body       text check (body is null or char_length(body) <= 300),
  link       text check (link is null or (link like '/%' and char_length(link) <= 300)),
  read_at    timestamptz,
  created_at timestamptz not null default now()
);
create index notifications_user_idx on public.notifications (user_id, created_at desc);

create or replace function private.notify(
  p_user_id uuid, p_type text, p_title text, p_body text, p_link text
) returns void language sql security definer set search_path = '' as $$
  insert into public.notifications (user_id, type, title, body, link)
  select p_user_id, p_type, p_title, p_body, p_link
  where p_user_id is not null and p_user_id is distinct from auth.uid();
$$;

-- -----------------------------------------------------------------------------
-- RLS
-- -----------------------------------------------------------------------------
alter table public.schools enable row level security;
alter table public.profiles enable row level security;
alter table public.platform_admins enable row level security;
alter table public.audit_logs enable row level security;
alter table public.notifications enable row level security;

create policy schools_read on public.schools for select to anon, authenticated using (true);

create policy platform_admins_self on public.platform_admins for select to authenticated
  using (user_id = auth.uid());

create policy audit_logs_admin_read on public.audit_logs for select to authenticated
  using (private.is_platform_admin());

create policy notifications_own_read on public.notifications for select to authenticated
  using (user_id = auth.uid());
create policy notifications_own_update on public.notifications for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 프로필 열람 정책은 동아리/업체 테이블 생성 후 0200 에서 정의한다.
create policy profiles_own_update on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());
