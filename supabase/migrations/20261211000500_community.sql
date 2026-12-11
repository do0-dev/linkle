-- =============================================================================
-- LINKLE · 0500 community
-- 활동 피드, 댓글, 반응, 즐겨찾기, 메시지, 신고
-- (UI는 Phase 5. 권한 구조는 지금 확정해 둔다.)
-- =============================================================================

create type public.bookmark_target as enum ('club', 'campaign', 'business');
create type public.moderation_target as enum ('post', 'comment', 'club', 'business', 'campaign', 'message', 'profile');
create type public.moderation_status as enum ('open', 'reviewing', 'resolved', 'dismissed');

create table public.posts (
  id          uuid primary key default gen_random_uuid(),
  club_id     uuid not null references public.clubs (id) on delete cascade,
  author_id   uuid references auth.users (id) on delete set null default auth.uid(),
  event_id    uuid references public.events (id) on delete set null,
  body        text not null check (char_length(body) between 1 and 3000),
  image_paths text[] not null default '{}' check (cardinality(image_paths) <= 10),
  visibility  public.visibility not null default 'public',
  is_demo     boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  deleted_at  timestamptz
);
create index posts_club_idx on public.posts (club_id, created_at desc) where deleted_at is null;
create trigger posts_updated_at before update on public.posts
  for each row execute function private.set_updated_at();

create table public.comments (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.posts (id) on delete cascade,
  author_id  uuid references auth.users (id) on delete set null default auth.uid(),
  body       text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);
create index comments_post_idx on public.comments (post_id, created_at);

create table public.reactions (
  post_id    uuid not null references public.posts (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade default auth.uid(),
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table public.bookmarks (
  user_id     uuid not null references auth.users (id) on delete cascade default auth.uid(),
  target_type public.bookmark_target not null,
  target_id   uuid not null,
  created_at  timestamptz not null default now(),
  primary key (user_id, target_type, target_id)
);

-- 대화: 제휴 대화방(partnership_id) 접근은 제휴 당사자 여부로, 그 외는 conversation_members 로 판단
create table public.conversations (
  id             uuid primary key default gen_random_uuid(),
  partnership_id uuid unique references public.partnerships (id) on delete cascade,
  created_at     timestamptz not null default now()
);

create table public.conversation_members (
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  user_id         uuid not null references auth.users (id) on delete cascade,
  last_read_at    timestamptz,
  primary key (conversation_id, user_id)
);

create table public.messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id       uuid references auth.users (id) on delete set null default auth.uid(),
  body            text not null check (char_length(body) between 1 and 2000),
  created_at      timestamptz not null default now()
);
create index messages_conversation_idx on public.messages (conversation_id, created_at);

create table public.moderation_reports (
  id          uuid primary key default gen_random_uuid(),
  reporter_id uuid references auth.users (id) on delete set null default auth.uid(),
  target_type public.moderation_target not null,
  target_id   uuid not null,
  reason      text not null check (char_length(reason) between 2 and 1000),
  status      public.moderation_status not null default 'open',
  resolved_by uuid references auth.users (id) on delete set null,
  resolved_at timestamptz,
  created_at  timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 헬퍼
-- -----------------------------------------------------------------------------
create or replace function private.can_view_post(p_post_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.posts p
    where p.id = p_post_id and p.deleted_at is null
      and ((p.visibility = 'public' and private.can_view_club(p.club_id)) or private.is_club_member(p.club_id))
  );
$$;

create or replace function private.can_access_conversation(p_conversation_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.conversations c
    where c.id = p_conversation_id
      and (
        (c.partnership_id is not null and private.is_partnership_party(c.partnership_id))
        or exists (select 1 from public.conversation_members m
                   where m.conversation_id = c.id and m.user_id = auth.uid())
      )
  );
$$;

-- 제휴가 생성되면 대화방을 함께 만든다
create or replace function private.partnership_conversation()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.conversations (partnership_id) values (new.id) on conflict do nothing;
  return new;
end $$;
create trigger partnerships_conversation after insert on public.partnerships
  for each row execute function private.partnership_conversation();

-- -----------------------------------------------------------------------------
-- RLS
-- -----------------------------------------------------------------------------
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.reactions enable row level security;
alter table public.bookmarks enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.messages enable row level security;
alter table public.moderation_reports enable row level security;

create policy posts_read on public.posts for select to anon, authenticated
  using (
    deleted_at is null and (
      (visibility = 'public' and private.can_view_club(club_id))
      or private.is_club_member(club_id)
    )
    or private.is_platform_admin()
  );
-- 활동 피드는 운영진이 작성
create policy posts_insert on public.posts for insert to authenticated
  with check (author_id = auth.uid() and private.is_club_staff(club_id) and is_demo = false);
create policy posts_update on public.posts for update to authenticated
  using (author_id = auth.uid() or private.is_club_staff(club_id))
  with check (author_id = auth.uid() or private.is_club_staff(club_id));

create policy comments_read on public.comments for select to anon, authenticated
  using (deleted_at is null and private.can_view_post(post_id));
create policy comments_insert on public.comments for insert to authenticated
  with check (
    author_id = auth.uid()
    and exists (select 1 from public.posts p where p.id = post_id and private.is_club_member(p.club_id))
  );
create policy comments_update on public.comments for update to authenticated
  using (author_id = auth.uid()) with check (author_id = auth.uid());

create policy reactions_read on public.reactions for select to anon, authenticated
  using (private.can_view_post(post_id));
create policy reactions_insert on public.reactions for insert to authenticated
  with check (user_id = auth.uid() and private.can_view_post(post_id));
create policy reactions_delete on public.reactions for delete to authenticated
  using (user_id = auth.uid());

create policy bookmarks_own_read on public.bookmarks for select to authenticated using (user_id = auth.uid());
create policy bookmarks_own_insert on public.bookmarks for insert to authenticated with check (user_id = auth.uid());
create policy bookmarks_own_delete on public.bookmarks for delete to authenticated using (user_id = auth.uid());

create policy conversations_read on public.conversations for select to authenticated
  using (private.can_access_conversation(id));
create policy conversation_members_read on public.conversation_members for select to authenticated
  using (private.can_access_conversation(conversation_id));
create policy conversation_members_update on public.conversation_members for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy messages_read on public.messages for select to authenticated
  using (private.can_access_conversation(conversation_id));
create policy messages_insert on public.messages for insert to authenticated
  with check (sender_id = auth.uid() and private.can_access_conversation(conversation_id));

create policy moderation_own_read on public.moderation_reports for select to authenticated
  using (reporter_id = auth.uid() or private.is_platform_admin());
create policy moderation_insert on public.moderation_reports for insert to authenticated
  with check (reporter_id = auth.uid() and status = 'open');

-- 실시간 구독 대상 (Supabase 환경에서만 존재하는 publication)
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    alter publication supabase_realtime add table public.messages, public.notifications;
  end if;
end $$;
