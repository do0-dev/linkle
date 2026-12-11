-- =============================================================================
-- LINKLE · 0200 organizations
-- 동아리, 동아리 멤버십(조직별 운영진 권한), 업체, 업체 멤버십
-- 권한은 "사용자"가 아니라 "사용자 × 조직" 단위로 부여된다.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 동아리
-- -----------------------------------------------------------------------------
create table public.clubs (
  id                uuid primary key default gen_random_uuid(),
  slug              extensions.citext not null unique
                    check (slug ~ '^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$'),
  name              text not null check (char_length(name) between 2 and 40),
  short_description text not null check (char_length(short_description) between 2 and 80),
  description       text check (description is null or char_length(description) <= 3000),
  school_id         uuid references public.schools (id) on delete set null,
  is_intercollegiate boolean not null default false,  -- 연합동아리
  region            text not null check (char_length(region) between 2 and 20),
  category          public.club_category not null,
  tags              text[] not null default '{}' check (cardinality(tags) <= 8),
  logo_path         text,
  cover_path        text,
  visibility        public.visibility not null default 'public',
  is_recruiting     boolean not null default false,
  open_to_partnerships boolean not null default true,  -- 업체 제안 받기
  founded_year      int check (founded_year is null or founded_year between 1946 and 2100),
  instagram_url     text check (instagram_url is null or instagram_url ~ '^https://'),
  member_count      int not null default 0,  -- 트리거로만 갱신
  verification_status public.verification_status not null default 'unverified',
  is_demo           boolean not null default false,
  created_by        uuid references auth.users (id) on delete set null default auth.uid(),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index clubs_category_idx on public.clubs (category);
create index clubs_school_idx on public.clubs (school_id);
create index clubs_region_idx on public.clubs (region);

create trigger clubs_updated_at before update on public.clubs
  for each row execute function private.set_updated_at();

create table public.club_memberships (
  id          uuid primary key default gen_random_uuid(),
  club_id     uuid not null references public.clubs (id) on delete cascade,
  user_id     uuid not null references auth.users (id) on delete cascade,
  role        public.club_role not null default 'member',
  status      public.membership_status not null default 'pending',
  message     text check (message is null or char_length(message) <= 300),
  decided_by  uuid references auth.users (id) on delete set null,
  decided_at  timestamptz,
  joined_at   timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (club_id, user_id)
);
create index club_memberships_user_idx on public.club_memberships (user_id, status);
create index club_memberships_club_idx on public.club_memberships (club_id, status);

create trigger club_memberships_updated_at before update on public.club_memberships
  for each row execute function private.set_updated_at();

-- -----------------------------------------------------------------------------
-- 업체
-- -----------------------------------------------------------------------------
create table public.businesses (
  id              uuid primary key default gen_random_uuid(),
  slug            extensions.citext not null unique
                  check (slug ~ '^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$'),
  name            text not null check (char_length(name) between 2 and 40),
  short_description text not null check (char_length(short_description) between 2 and 80),
  description     text check (description is null or char_length(description) <= 3000),
  category        public.business_category not null,
  region          text not null check (char_length(region) between 2 and 20),
  address         text check (address is null or char_length(address) <= 120),
  website_url     text check (website_url is null or website_url ~ '^https://'),
  instagram_url   text check (instagram_url is null or instagram_url ~ '^https://'),
  logo_path       text,
  cover_path      text,
  open_to_partnerships boolean not null default true,  -- "컨택 가능"
  verification_status public.verification_status not null default 'unverified',
  is_demo         boolean not null default false,
  created_by      uuid references auth.users (id) on delete set null default auth.uid(),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index businesses_category_idx on public.businesses (category);

create trigger businesses_updated_at before update on public.businesses
  for each row execute function private.set_updated_at();

-- 사업자 정보처럼 공개하면 안 되는 값은 분리
create table public.business_private_info (
  business_id          uuid primary key references public.businesses (id) on delete cascade,
  registration_number  text check (registration_number is null or registration_number ~ '^[0-9]{10}$'),
  contact_name         text check (contact_name is null or char_length(contact_name) <= 30),
  contact_phone        text check (contact_phone is null or contact_phone ~ '^[0-9-]{9,14}$'),
  contact_email        text check (contact_email is null or char_length(contact_email) <= 120),
  updated_at           timestamptz not null default now()
);

create trigger business_private_info_updated_at before update on public.business_private_info
  for each row execute function private.set_updated_at();

create table public.business_memberships (
  id          uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  user_id     uuid not null references auth.users (id) on delete cascade,
  role        public.business_role not null default 'staff',
  created_at  timestamptz not null default now(),
  unique (business_id, user_id)
);
create index business_memberships_user_idx on public.business_memberships (user_id);

-- -----------------------------------------------------------------------------
-- 권한 헬퍼 (RLS 재귀 방지를 위해 SECURITY DEFINER, 항상 auth.uid() 기준)
-- -----------------------------------------------------------------------------
create or replace function private.is_club_member(p_club_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.club_memberships m
    where m.club_id = p_club_id and m.user_id = auth.uid() and m.status = 'approved'
  );
$$;

create or replace function private.is_club_staff(p_club_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.club_memberships m
    where m.club_id = p_club_id and m.user_id = auth.uid()
      and m.status = 'approved' and m.role in ('owner', 'manager')
  );
$$;

create or replace function private.is_business_member(p_business_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.business_memberships m
    where m.business_id = p_business_id and m.user_id = auth.uid()
  );
$$;

create or replace function private.is_business_manager(p_business_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.business_memberships m
    where m.business_id = p_business_id and m.user_id = auth.uid() and m.role in ('owner', 'manager')
  );
$$;

create or replace function private.can_view_club(p_club_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.clubs c
    where c.id = p_club_id
      and (c.visibility = 'public' or private.is_club_member(c.id) or private.is_platform_admin())
  );
$$;

-- -----------------------------------------------------------------------------
-- 트리거: 생성자 자동 owner 등록, 부원 수 캐시
-- -----------------------------------------------------------------------------
create or replace function private.club_after_insert()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.created_by is not null then
    insert into public.club_memberships (club_id, user_id, role, status, joined_at, decided_at)
    values (new.id, new.created_by, 'owner', 'approved', now(), now())
    on conflict (club_id, user_id) do nothing;
  end if;
  return new;
end $$;
create trigger clubs_after_insert after insert on public.clubs
  for each row execute function private.club_after_insert();

create or replace function private.business_after_insert()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.created_by is not null then
    insert into public.business_memberships (business_id, user_id, role)
    values (new.id, new.created_by, 'owner')
    on conflict (business_id, user_id) do nothing;
  end if;
  insert into public.business_private_info (business_id) values (new.id) on conflict do nothing;
  return new;
end $$;
create trigger businesses_after_insert after insert on public.businesses
  for each row execute function private.business_after_insert();

create or replace function private.refresh_club_member_count()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_club uuid := coalesce(new.club_id, old.club_id);
begin
  update public.clubs c
     set member_count = (select count(*) from public.club_memberships m
                          where m.club_id = v_club and m.status = 'approved')
   where c.id = v_club;
  return null;
end $$;
create trigger club_memberships_count
  after insert or update of status or delete on public.club_memberships
  for each row execute function private.refresh_club_member_count();

-- -----------------------------------------------------------------------------
-- 멤버십 RPC (클라이언트는 club_memberships 에 직접 쓰지 못한다)
-- -----------------------------------------------------------------------------
create or replace function public.apply_to_club(p_club_id uuid, p_message text default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_id uuid;
  v_existing public.club_memberships;
begin
  if v_uid is null then raise exception 'AUTH_REQUIRED' using errcode = '28000'; end if;
  if not exists (select 1 from public.clubs where id = p_club_id and visibility = 'public') then
    raise exception 'CLUB_NOT_FOUND' using errcode = 'P0002';
  end if;

  select * into v_existing from public.club_memberships where club_id = p_club_id and user_id = v_uid;
  if found then
    if v_existing.status in ('pending', 'approved') then
      raise exception 'ALREADY_APPLIED' using errcode = '23505';
    end if;
    if v_existing.status = 'removed' then
      raise exception 'APPLICATION_BLOCKED' using errcode = '42501';
    end if;
    update public.club_memberships
       set status = 'pending', role = 'member', message = left(p_message, 300),
           decided_by = null, decided_at = null
     where id = v_existing.id
     returning id into v_id;
  else
    insert into public.club_memberships (club_id, user_id, role, status, message)
    values (p_club_id, v_uid, 'member', 'pending', left(p_message, 300))
    returning id into v_id;
  end if;

  perform private.notify(m.user_id, 'club.application', '새 가입 신청이 있어요', null, '/manage/members')
    from public.club_memberships m
   where m.club_id = p_club_id and m.status = 'approved' and m.role in ('owner', 'manager');
  return v_id;
end $$;

create or replace function public.decide_membership(p_membership_id uuid, p_approve boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_m public.club_memberships;
begin
  select * into v_m from public.club_memberships where id = p_membership_id for update;
  if not found then raise exception 'NOT_FOUND' using errcode = 'P0002'; end if;
  if not private.is_club_staff(v_m.club_id) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  if v_m.status <> 'pending' then raise exception 'INVALID_STATE' using errcode = '22023'; end if;

  update public.club_memberships
     set status = case when p_approve then 'approved'::public.membership_status else 'rejected' end,
         decided_by = auth.uid(), decided_at = now(),
         joined_at = case when p_approve then now() else null end
   where id = p_membership_id;

  perform private.audit(case when p_approve then 'membership.approve' else 'membership.reject' end,
                        'club_membership', p_membership_id, v_m.club_id);
  perform private.notify(v_m.user_id, 'club.application_result',
    case when p_approve then '가입이 승인되었어요' else '가입 신청이 거절되었어요' end, null, '/my');
end $$;

create or replace function public.leave_club(p_club_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_m public.club_memberships;
begin
  select * into v_m from public.club_memberships
   where club_id = p_club_id and user_id = auth.uid() for update;
  if not found or v_m.status not in ('pending', 'approved') then
    raise exception 'NOT_FOUND' using errcode = 'P0002';
  end if;
  if v_m.role = 'owner' and v_m.status = 'approved' then
    raise exception 'OWNER_CANNOT_LEAVE' using errcode = '22023';
  end if;
  update public.club_memberships set status = 'left', role = 'member' where id = v_m.id;
end $$;

create or replace function public.set_member_role(p_membership_id uuid, p_role public.club_role)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_m public.club_memberships;
  v_actor_role public.club_role;
begin
  select * into v_m from public.club_memberships where id = p_membership_id for update;
  if not found or v_m.status <> 'approved' then raise exception 'NOT_FOUND' using errcode = 'P0002'; end if;

  select role into v_actor_role from public.club_memberships
   where club_id = v_m.club_id and user_id = auth.uid() and status = 'approved';
  -- 운영진 임명/해임과 owner 이전은 owner만 가능
  if v_actor_role is distinct from 'owner' then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  if v_m.user_id = auth.uid() then raise exception 'CANNOT_CHANGE_SELF' using errcode = '22023'; end if;
  if p_role = 'owner' then
    update public.club_memberships set role = 'manager'
     where club_id = v_m.club_id and user_id = auth.uid();
  end if;
  update public.club_memberships set role = p_role where id = p_membership_id;
  perform private.audit('membership.role', 'club_membership', p_membership_id, v_m.club_id,
                        null, jsonb_build_object('from', v_m.role, 'to', p_role));
end $$;

-- -----------------------------------------------------------------------------
-- 프로필 열람: 본인, 같은 동아리(승인), 내가 운영진인 동아리의 신청자, 같은 업체, 관리자
-- -----------------------------------------------------------------------------
create or replace function private.can_view_profile(p_user_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select p_user_id = auth.uid()
    or private.is_platform_admin()
    or exists (
      select 1 from public.club_memberships mine
      join public.club_memberships theirs on theirs.club_id = mine.club_id
      where mine.user_id = auth.uid() and theirs.user_id = p_user_id
        and mine.status = 'approved'
        and (theirs.status = 'approved' or mine.role in ('owner', 'manager'))
    )
    or exists (
      select 1 from public.business_memberships mine
      join public.business_memberships theirs on theirs.business_id = mine.business_id
      where mine.user_id = auth.uid() and theirs.user_id = p_user_id
    );
$$;

create policy profiles_read on public.profiles for select to authenticated
  using (private.can_view_profile(id));

-- -----------------------------------------------------------------------------
-- RLS
-- -----------------------------------------------------------------------------
alter table public.clubs enable row level security;
alter table public.club_memberships enable row level security;
alter table public.businesses enable row level security;
alter table public.business_private_info enable row level security;
alter table public.business_memberships enable row level security;

create policy clubs_read on public.clubs for select to anon, authenticated
  using (visibility = 'public' or private.is_club_member(id) or private.is_platform_admin());
create policy clubs_insert on public.clubs for insert to authenticated
  with check (created_by = auth.uid() and is_demo = false);
create policy clubs_update on public.clubs for update to authenticated
  using (private.is_club_staff(id)) with check (private.is_club_staff(id));

create policy club_memberships_read on public.club_memberships for select to authenticated
  using (
    user_id = auth.uid()
    or private.is_club_staff(club_id)
    or (status = 'approved' and private.is_club_member(club_id))
    or private.is_platform_admin()
  );

create policy businesses_read on public.businesses for select to anon, authenticated using (true);
create policy businesses_insert on public.businesses for insert to authenticated
  with check (created_by = auth.uid() and is_demo = false);
create policy businesses_update on public.businesses for update to authenticated
  using (private.is_business_manager(id)) with check (private.is_business_manager(id));

create policy business_private_read on public.business_private_info for select to authenticated
  using (private.is_business_member(business_id) or private.is_platform_admin());
create policy business_private_update on public.business_private_info for update to authenticated
  using (private.is_business_manager(business_id)) with check (private.is_business_manager(business_id));

create policy business_memberships_read on public.business_memberships for select to authenticated
  using (user_id = auth.uid() or private.is_business_member(business_id) or private.is_platform_admin());
