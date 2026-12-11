-- =============================================================================
-- LINKLE · 0300 partnerships
-- 캠페인, 제휴(제안~완료 단일 엔티티), 버전 관리되는 제휴 조건, 이행 항목, 성과 리포트
--
-- 설계 메모: PRD 초안의 partnership_proposals 는 partnerships(status='proposed') +
-- partnership_terms v1 로 통합했다. 제안부터 완료까지 같은 ID를 유지해 양측 화면이
-- 항상 동일한 레코드를 보도록 하기 위함이다. (docs/DATABASE.md 참고)
-- =============================================================================

create type public.partnership_type as enum ('product_sponsorship', 'venue_partnership');
create type public.campaign_status as enum ('draft', 'open', 'closed', 'archived');
create type public.partnership_status as enum (
  'proposed', 'negotiating', 'confirmed', 'in_progress',
  'report_submitted', 'revision_requested', 'completed', 'declined', 'cancelled'
);
create type public.party_side as enum ('club', 'business');
create type public.terms_status as enum ('proposed', 'accepted', 'rejected', 'superseded');
create type public.report_status as enum ('draft', 'submitted', 'revision_requested', 'approved');
create type public.evidence_type as enum ('product_photo', 'group_photo', 'sns_post', 'other');
create type public.deliverable_kind as enum ('participants', 'sns_post', 'product_photo', 'custom');

-- -----------------------------------------------------------------------------
-- 캠페인 (업체가 여는 협찬/제휴 공고)
-- -----------------------------------------------------------------------------
create table public.campaigns (
  id                 uuid primary key default gen_random_uuid(),
  business_id        uuid not null references public.businesses (id) on delete cascade,
  title              text not null check (char_length(title) between 4 and 60),
  type               public.partnership_type not null,
  summary            text not null check (char_length(summary) between 4 and 120),
  description        text check (description is null or char_length(description) <= 4000),
  offer_items        text not null check (char_length(offer_items) between 2 and 200),
  offer_value_krw    int check (offer_value_krw is null or offer_value_krw between 0 and 100000000),
  quantity           int check (quantity is null or quantity between 1 and 100000),
  target_categories  public.club_category[] not null default '{}',
  target_regions     text[] not null default '{}',
  min_members        int check (min_members is null or min_members between 1 and 5000),
  target_participants int check (target_participants is null or target_participants between 1 and 5000),
  sns_posts_required int not null default 0 check (sns_posts_required between 0 and 50),
  product_photos_required int not null default 0 check (product_photos_required between 0 and 50),
  slots              int check (slots is null or slots between 1 and 500),
  apply_deadline     date,
  activity_start     date,
  activity_end       date,
  cover_path         text,
  status             public.campaign_status not null default 'draft',
  is_demo            boolean not null default false,
  created_by         uuid references auth.users (id) on delete set null default auth.uid(),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  check (activity_end is null or activity_start is null or activity_end >= activity_start)
);
create index campaigns_status_idx on public.campaigns (status, apply_deadline);
create index campaigns_business_idx on public.campaigns (business_id);

create trigger campaigns_updated_at before update on public.campaigns
  for each row execute function private.set_updated_at();

-- -----------------------------------------------------------------------------
-- 제휴
-- -----------------------------------------------------------------------------
create table public.partnerships (
  id                uuid primary key default gen_random_uuid(),
  club_id           uuid not null references public.clubs (id) on delete restrict,
  business_id       uuid not null references public.businesses (id) on delete restrict,
  campaign_id       uuid references public.campaigns (id) on delete set null,
  type              public.partnership_type not null,
  title             text not null check (char_length(title) between 4 and 60),
  message           text check (message is null or char_length(message) <= 1000),
  initiated_by      public.party_side not null,
  initiated_user_id uuid references auth.users (id) on delete set null,
  status            public.partnership_status not null default 'proposed',
  current_terms_id  uuid,  -- 양측이 합의한 최신 조건 (FK는 terms 생성 후 추가)
  confirmed_at      timestamptz,
  completed_at      timestamptz,
  closed_reason     text check (closed_reason is null or char_length(closed_reason) <= 300),
  is_demo           boolean not null default false,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index partnerships_club_idx on public.partnerships (club_id, status);
create index partnerships_business_idx on public.partnerships (business_id, status);
-- 같은 캠페인에 같은 동아리가 진행 중인 제휴를 중복으로 만들 수 없다
create unique index partnerships_one_active_per_campaign
  on public.partnerships (club_id, campaign_id)
  where campaign_id is not null and status not in ('declined', 'cancelled', 'completed');

create trigger partnerships_updated_at before update on public.partnerships
  for each row execute function private.set_updated_at();

create table public.partnership_terms (
  id                     uuid primary key default gen_random_uuid(),
  partnership_id         uuid not null references public.partnerships (id) on delete cascade,
  version                int not null check (version >= 1),
  proposed_by            public.party_side not null,
  proposed_user_id       uuid references auth.users (id) on delete set null,
  status                 public.terms_status not null default 'proposed',
  sponsored_items        text not null check (char_length(sponsored_items) between 2 and 200),
  quantity               int check (quantity is null or quantity between 1 and 100000),
  sponsorship_value_krw  int check (sponsorship_value_krw is null or sponsorship_value_krw between 0 and 100000000),
  activity_date          date,
  target_participants    int check (target_participants is null or target_participants between 1 and 5000),
  sns_posts_required     int not null default 0 check (sns_posts_required between 0 and 50),
  product_photos_required int not null default 0 check (product_photos_required between 0 and 50),
  other_conditions       text check (other_conditions is null or char_length(other_conditions) <= 1000),
  submission_deadline    date,
  note                   text check (note is null or char_length(note) <= 500),
  responded_user_id      uuid references auth.users (id) on delete set null,
  responded_at           timestamptz,
  created_at             timestamptz not null default now(),
  unique (partnership_id, version)
);
-- 한 제휴에 응답 대기 중인 조건은 최대 1개
create unique index partnership_terms_one_pending
  on public.partnership_terms (partnership_id) where status = 'proposed';

alter table public.partnerships
  add constraint partnerships_current_terms_fk
  foreign key (current_terms_id) references public.partnership_terms (id) on delete set null;

-- 조건 내용은 생성 후 절대 수정 불가 (상태/응답 컬럼만 변경 가능)
create or replace function private.terms_immutable()
returns trigger language plpgsql as $$
begin
  if (new.partnership_id, new.version, new.proposed_by, new.sponsored_items, new.quantity,
      new.sponsorship_value_krw, new.activity_date, new.target_participants, new.sns_posts_required,
      new.product_photos_required, new.other_conditions, new.submission_deadline, new.note)
     is distinct from
     (old.partnership_id, old.version, old.proposed_by, old.sponsored_items, old.quantity,
      old.sponsorship_value_krw, old.activity_date, old.target_participants, old.sns_posts_required,
      old.product_photos_required, old.other_conditions, old.submission_deadline, old.note) then
    raise exception 'TERMS_IMMUTABLE' using errcode = '42501';
  end if;
  return new;
end $$;
create trigger partnership_terms_immutable before update on public.partnership_terms
  for each row execute function private.terms_immutable();

create table public.partnership_status_history (
  id             bigint generated always as identity primary key,
  partnership_id uuid not null references public.partnerships (id) on delete cascade,
  from_status    public.partnership_status,
  to_status      public.partnership_status not null,
  actor_id       uuid references auth.users (id) on delete set null,
  actor_side     public.party_side,
  note           text,
  created_at     timestamptz not null default now()
);
create index partnership_status_history_idx on public.partnership_status_history (partnership_id, created_at);

create table public.partnership_deliverables (
  id             uuid primary key default gen_random_uuid(),
  partnership_id uuid not null references public.partnerships (id) on delete cascade,
  terms_id       uuid not null references public.partnership_terms (id) on delete cascade,
  kind           public.deliverable_kind not null,
  label          text not null check (char_length(label) <= 100),
  required_count int not null check (required_count between 0 and 5000),
  due_date       date,
  created_at     timestamptz not null default now()
);
create index partnership_deliverables_idx on public.partnership_deliverables (partnership_id);

-- 성과 리포트 (제휴당 1개, 수정요청 시 같은 리포트를 다시 제출)
create table public.partnership_reports (
  id                    uuid primary key default gen_random_uuid(),
  partnership_id        uuid not null unique references public.partnerships (id) on delete cascade,
  status                public.report_status not null default 'draft',
  summary               text check (summary is null or char_length(summary) <= 3000),
  -- 사용자가 직접 입력한 수치 (검증되지 않음, 화면에서 반드시 '직접 입력'으로 구분)
  self_reported_reach   int check (self_reported_reach is null or self_reported_reach between 0 and 100000000),
  self_reported_note    text check (self_reported_note is null or char_length(self_reported_note) <= 1000),
  business_feedback     text check (business_feedback is null or char_length(business_feedback) <= 1000),
  revision_count        int not null default 0,
  submitted_at          timestamptz,
  reviewed_at           timestamptz,
  reviewed_by           uuid references auth.users (id) on delete set null,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);
create trigger partnership_reports_updated_at before update on public.partnership_reports
  for each row execute function private.set_updated_at();

create table public.report_evidence (
  id             uuid primary key default gen_random_uuid(),
  report_id      uuid not null references public.partnership_reports (id) on delete cascade,
  partnership_id uuid not null references public.partnerships (id) on delete cascade,
  deliverable_id uuid references public.partnership_deliverables (id) on delete set null,
  type           public.evidence_type not null,
  storage_path   text check (storage_path is null or char_length(storage_path) <= 300),
  url            text check (url is null or (url ~ '^https://' and char_length(url) <= 500)),
  caption        text check (caption is null or char_length(caption) <= 300),
  created_by     uuid references auth.users (id) on delete set null default auth.uid(),
  created_at     timestamptz not null default now(),
  check (storage_path is not null or url is not null)
);
create index report_evidence_report_idx on public.report_evidence (report_id);

-- -----------------------------------------------------------------------------
-- 권한 헬퍼
-- -----------------------------------------------------------------------------
-- 제휴에서 '결정'을 내릴 수 있는 측: 동아리 운영진(owner/manager) 또는 업체 owner/manager.
-- 반환값은 행위자 측(side), 권한이 없으면 null.
create or replace function private.partnership_side(p_partnership_id uuid)
returns public.party_side language sql stable security definer set search_path = '' as $$
  select case
    when private.is_club_staff(p.club_id) then 'club'::public.party_side
    when private.is_business_manager(p.business_id) then 'business'::public.party_side
  end
  from public.partnerships p where p.id = p_partnership_id;
$$;

-- 제휴 내용을 '열람'할 수 있는 당사자: 동아리 운영진 또는 업체 구성원(staff 포함)
create or replace function private.is_partnership_party(p_partnership_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.partnerships p
    where p.id = p_partnership_id
      and (private.is_club_staff(p.club_id) or private.is_business_member(p.business_id))
  );
$$;

-- -----------------------------------------------------------------------------
-- 상태 전이 규칙 (src/lib/domain/partnership.ts 와 동일하게 유지)
-- -----------------------------------------------------------------------------
create or replace function private.partnership_transition_allowed(
  p_from public.partnership_status, p_to public.partnership_status, p_side public.party_side
) returns boolean language sql immutable as $$
  select exists (
    select 1 from (values
      ('proposed'::text,           'negotiating'::text,        'any'::text),
      ('proposed',                 'confirmed',                'any'),
      ('proposed',                 'declined',                 'any'),
      ('proposed',                 'cancelled',                'any'),
      ('negotiating',              'negotiating',              'any'),
      ('negotiating',              'confirmed',                'any'),
      ('negotiating',              'declined',                 'any'),
      ('negotiating',              'cancelled',                'any'),
      ('confirmed',                'in_progress',              'club'),
      ('in_progress',              'report_submitted',         'club'),
      ('report_submitted',         'revision_requested',       'business'),
      ('report_submitted',         'completed',                'business'),
      ('revision_requested',       'report_submitted',         'club')
    ) as t(from_s, to_s, side)
    where t.from_s = p_from::text and t.to_s = p_to::text
      and (t.side = 'any' or t.side = p_side::text)
  );
$$;

create or replace function private.partnership_set_status(
  p_id uuid, p_to public.partnership_status, p_side public.party_side, p_note text default null
) returns void language plpgsql security definer set search_path = '' as $$
declare
  v_from public.partnership_status;
begin
  select status into v_from from public.partnerships where id = p_id for update;
  if not private.partnership_transition_allowed(v_from, p_to, p_side) then
    raise exception 'INVALID_TRANSITION %->%', v_from, p_to using errcode = '22023';
  end if;
  update public.partnerships
     set status = p_to,
         confirmed_at = case when p_to = 'confirmed' then now() else confirmed_at end,
         completed_at = case when p_to = 'completed' then now() else completed_at end,
         closed_reason = case when p_to in ('declined', 'cancelled') then left(p_note, 300) else closed_reason end
   where id = p_id;
  insert into public.partnership_status_history (partnership_id, from_status, to_status, actor_id, actor_side, note)
  values (p_id, v_from, p_to, auth.uid(), p_side, left(p_note, 500));
  perform private.audit('partnership.status', 'partnership', p_id, null, null,
                        jsonb_build_object('from', v_from, 'to', p_to, 'side', p_side));
end $$;

-- 상대 측 담당자들에게 알림
create or replace function private.notify_counterparty(
  p_partnership_id uuid, p_actor_side public.party_side, p_type text, p_title text
) returns void language plpgsql security definer set search_path = '' as $$
declare
  v_p public.partnerships;
begin
  select * into v_p from public.partnerships where id = p_partnership_id;
  if p_actor_side = 'club' then
    perform private.notify(m.user_id, p_type, p_title, v_p.title, '/partnerships/' || v_p.id)
      from public.business_memberships m where m.business_id = v_p.business_id;
  else
    perform private.notify(m.user_id, p_type, p_title, v_p.title, '/partnerships/' || v_p.id)
      from public.club_memberships m
     where m.club_id = v_p.club_id and m.status = 'approved' and m.role in ('owner', 'manager');
  end if;
end $$;

-- jsonb 조건 → terms 행
create or replace function private.insert_terms(
  p_partnership_id uuid, p_side public.party_side, p_terms jsonb
) returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
  v_version int;
begin
  select coalesce(max(version), 0) + 1 into v_version
    from public.partnership_terms where partnership_id = p_partnership_id;
  insert into public.partnership_terms (
    partnership_id, version, proposed_by, proposed_user_id, sponsored_items, quantity,
    sponsorship_value_krw, activity_date, target_participants, sns_posts_required,
    product_photos_required, other_conditions, submission_deadline, note
  ) values (
    p_partnership_id, v_version, p_side, auth.uid(),
    p_terms ->> 'sponsored_items',
    nullif(p_terms ->> 'quantity', '')::int,
    nullif(p_terms ->> 'sponsorship_value_krw', '')::int,
    nullif(p_terms ->> 'activity_date', '')::date,
    nullif(p_terms ->> 'target_participants', '')::int,
    coalesce(nullif(p_terms ->> 'sns_posts_required', '')::int, 0),
    coalesce(nullif(p_terms ->> 'product_photos_required', '')::int, 0),
    nullif(p_terms ->> 'other_conditions', ''),
    nullif(p_terms ->> 'submission_deadline', '')::date,
    nullif(p_terms ->> 'note', '')
  ) returning id into v_id;
  return v_id;
end $$;

-- 합의된 조건으로 이행 항목 재생성
create or replace function private.sync_deliverables(p_partnership_id uuid, p_terms_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  t public.partnership_terms;
begin
  select * into t from public.partnership_terms where id = p_terms_id;
  delete from public.partnership_deliverables where partnership_id = p_partnership_id;
  if t.target_participants is not null then
    insert into public.partnership_deliverables (partnership_id, terms_id, kind, label, required_count, due_date)
    values (p_partnership_id, t.id, 'participants', '활동 참여 인원 (Bump 인증)', t.target_participants, t.activity_date);
  end if;
  if t.sns_posts_required > 0 then
    insert into public.partnership_deliverables (partnership_id, terms_id, kind, label, required_count, due_date)
    values (p_partnership_id, t.id, 'sns_post', 'SNS 홍보 게시물', t.sns_posts_required, t.submission_deadline);
  end if;
  if t.product_photos_required > 0 then
    insert into public.partnership_deliverables (partnership_id, terms_id, kind, label, required_count, due_date)
    values (p_partnership_id, t.id, 'product_photo', '제품 사용 사진', t.product_photos_required, t.submission_deadline);
  end if;
end $$;

-- -----------------------------------------------------------------------------
-- 제휴 RPC
-- -----------------------------------------------------------------------------
create or replace function public.partnership_propose(
  p_side public.party_side,
  p_club_id uuid,
  p_business_id uuid,
  p_campaign_id uuid,
  p_title text,
  p_message text,
  p_terms jsonb
) returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
  v_campaign public.campaigns;
  v_type public.partnership_type;
begin
  if auth.uid() is null then raise exception 'AUTH_REQUIRED' using errcode = '28000'; end if;
  if p_side = 'club' and not private.is_club_staff(p_club_id) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  if p_side = 'business' and not private.is_business_manager(p_business_id) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  if not exists (select 1 from public.clubs where id = p_club_id) then
    raise exception 'CLUB_NOT_FOUND' using errcode = 'P0002';
  end if;
  if not exists (select 1 from public.businesses where id = p_business_id) then
    raise exception 'BUSINESS_NOT_FOUND' using errcode = 'P0002';
  end if;

  if p_campaign_id is not null then
    select * into v_campaign from public.campaigns where id = p_campaign_id;
    if not found or v_campaign.business_id <> p_business_id then
      raise exception 'CAMPAIGN_NOT_FOUND' using errcode = 'P0002';
    end if;
    if v_campaign.status <> 'open'
       or (v_campaign.apply_deadline is not null and v_campaign.apply_deadline < current_date) then
      raise exception 'CAMPAIGN_CLOSED' using errcode = '22023';
    end if;
    v_type := v_campaign.type;
  else
    v_type := coalesce(nullif(p_terms ->> 'type', '')::public.partnership_type, 'product_sponsorship');
    if p_side = 'club' and not exists (
      select 1 from public.businesses where id = p_business_id and open_to_partnerships) then
      raise exception 'NOT_ACCEPTING' using errcode = '22023';
    end if;
    if p_side = 'business' and not exists (
      select 1 from public.clubs where id = p_club_id and open_to_partnerships) then
      raise exception 'NOT_ACCEPTING' using errcode = '22023';
    end if;
  end if;

  insert into public.partnerships (club_id, business_id, campaign_id, type, title, message,
                                   initiated_by, initiated_user_id, status)
  values (p_club_id, p_business_id, p_campaign_id, v_type, p_title, left(p_message, 1000),
          p_side, auth.uid(), 'proposed')
  returning id into v_id;

  perform private.insert_terms(v_id, p_side, p_terms);
  insert into public.partnership_status_history (partnership_id, from_status, to_status, actor_id, actor_side)
  values (v_id, null, 'proposed', auth.uid(), p_side);
  perform private.audit('partnership.propose', 'partnership', v_id, p_club_id, p_business_id);
  perform private.notify_counterparty(v_id, p_side, 'partnership.proposed', '새 제휴 제안이 도착했어요');
  return v_id;
end $$;

-- 상대 조건에 대한 수정 제안(협의 중) 또는 합의 이후 조건 변경 요청
create or replace function public.partnership_counter(p_partnership_id uuid, p_terms jsonb)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_side public.party_side := private.partnership_side(p_partnership_id);
  v_p public.partnerships;
  v_pending public.partnership_terms;
  v_id uuid;
begin
  if v_side is null then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  select * into v_p from public.partnerships where id = p_partnership_id for update;

  if v_p.status not in ('proposed', 'negotiating', 'confirmed', 'in_progress') then
    raise exception 'INVALID_STATE' using errcode = '22023';
  end if;

  select * into v_pending from public.partnership_terms
   where partnership_id = p_partnership_id and status = 'proposed';
  if found then
    -- 자신이 낸 조건이 대기 중이면 상대 응답을 기다려야 한다
    if v_pending.proposed_by = v_side then
      raise exception 'AWAITING_COUNTERPARTY' using errcode = '22023';
    end if;
    update public.partnership_terms
       set status = 'superseded', responded_user_id = auth.uid(), responded_at = now()
     where id = v_pending.id;
  end if;

  v_id := private.insert_terms(p_partnership_id, v_side, p_terms);

  if v_p.status in ('proposed', 'negotiating') then
    perform private.partnership_set_status(p_partnership_id, 'negotiating', v_side, '조건 수정 제안');
    perform private.notify_counterparty(p_partnership_id, v_side, 'partnership.countered', '제휴 조건 수정 제안이 왔어요');
  else
    perform private.audit('partnership.amend_request', 'partnership', p_partnership_id);
    perform private.notify_counterparty(p_partnership_id, v_side, 'partnership.amendment', '합의된 조건의 변경 요청이 왔어요');
  end if;
  return v_id;
end $$;

create or replace function public.partnership_accept_terms(p_partnership_id uuid, p_terms_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_side public.party_side := private.partnership_side(p_partnership_id);
  v_p public.partnerships;
  v_t public.partnership_terms;
begin
  if v_side is null then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  select * into v_p from public.partnerships where id = p_partnership_id for update;
  select * into v_t from public.partnership_terms
   where id = p_terms_id and partnership_id = p_partnership_id for update;
  if not found or v_t.status <> 'proposed' then raise exception 'TERMS_NOT_PENDING' using errcode = '22023'; end if;
  -- 일방적 합의 방지: 제안한 측은 자기 조건을 수락할 수 없다
  if v_t.proposed_by = v_side then raise exception 'CANNOT_ACCEPT_OWN_TERMS' using errcode = '42501'; end if;
  if v_p.status not in ('proposed', 'negotiating', 'confirmed', 'in_progress') then
    raise exception 'INVALID_STATE' using errcode = '22023';
  end if;

  if v_p.current_terms_id is not null then
    update public.partnership_terms set status = 'superseded' where id = v_p.current_terms_id;
  end if;
  update public.partnership_terms
     set status = 'accepted', responded_user_id = auth.uid(), responded_at = now()
   where id = p_terms_id;
  update public.partnerships set current_terms_id = p_terms_id where id = p_partnership_id;
  perform private.sync_deliverables(p_partnership_id, p_terms_id);

  if v_p.status in ('proposed', 'negotiating') then
    perform private.partnership_set_status(p_partnership_id, 'confirmed', v_side, '조건 합의');
    perform private.notify_counterparty(p_partnership_id, v_side, 'partnership.confirmed', '제휴가 확정되었어요');
  else
    perform private.audit('partnership.amend_accept', 'partnership', p_partnership_id, null, null,
                          jsonb_build_object('terms_id', p_terms_id));
    perform private.notify_counterparty(p_partnership_id, v_side, 'partnership.amended', '조건 변경이 승인되었어요');
  end if;
end $$;

-- 합의 이후의 변경 요청 거절 (기존 합의 유지)
create or replace function public.partnership_reject_terms(p_partnership_id uuid, p_terms_id uuid, p_note text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_side public.party_side := private.partnership_side(p_partnership_id);
  v_t public.partnership_terms;
begin
  if v_side is null then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  select * into v_t from public.partnership_terms
   where id = p_terms_id and partnership_id = p_partnership_id for update;
  if not found or v_t.status <> 'proposed' then raise exception 'TERMS_NOT_PENDING' using errcode = '22023'; end if;
  if v_t.proposed_by = v_side then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  if not exists (select 1 from public.partnerships where id = p_partnership_id
                 and status in ('confirmed', 'in_progress')) then
    raise exception 'USE_DECLINE_OR_COUNTER' using errcode = '22023';
  end if;
  update public.partnership_terms
     set status = 'rejected', responded_user_id = auth.uid(), responded_at = now()
   where id = p_terms_id;
  perform private.audit('partnership.amend_reject', 'partnership', p_partnership_id, null, null,
                        jsonb_build_object('terms_id', p_terms_id, 'note', left(p_note, 300)));
  perform private.notify_counterparty(p_partnership_id, v_side, 'partnership.amend_rejected', '조건 변경 요청이 거절되었어요');
end $$;

create or replace function public.partnership_decline(p_partnership_id uuid, p_reason text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_side public.party_side := private.partnership_side(p_partnership_id);
  v_p public.partnerships;
begin
  if v_side is null then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  select * into v_p from public.partnerships where id = p_partnership_id;
  -- 거절은 처음 제안을 받은 측만, 철회(cancel)는 양측 모두
  if v_p.initiated_by = v_side then raise exception 'USE_CANCEL' using errcode = '22023'; end if;
  perform private.partnership_set_status(p_partnership_id, 'declined', v_side, p_reason);
  update public.partnership_terms set status = 'rejected', responded_user_id = auth.uid(), responded_at = now()
   where partnership_id = p_partnership_id and status = 'proposed';
  perform private.notify_counterparty(p_partnership_id, v_side, 'partnership.declined', '제휴 제안이 거절되었어요');
end $$;

create or replace function public.partnership_cancel(p_partnership_id uuid, p_reason text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_side public.party_side := private.partnership_side(p_partnership_id);
begin
  if v_side is null then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  perform private.partnership_set_status(p_partnership_id, 'cancelled', v_side, p_reason);
  update public.partnership_terms set status = 'superseded'
   where partnership_id = p_partnership_id and status = 'proposed';
  perform private.notify_counterparty(p_partnership_id, v_side, 'partnership.cancelled', '제휴 협의가 취소되었어요');
end $$;

create or replace function public.partnership_start(p_partnership_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_side public.party_side := private.partnership_side(p_partnership_id);
begin
  if v_side is distinct from 'club' then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  perform private.partnership_set_status(p_partnership_id, 'in_progress', v_side, null);
  insert into public.partnership_reports (partnership_id) values (p_partnership_id)
  on conflict (partnership_id) do nothing;
end $$;

create or replace function public.partnership_save_report(
  p_partnership_id uuid, p_summary text, p_self_reported_reach int default null, p_self_reported_note text default null
) returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_side public.party_side := private.partnership_side(p_partnership_id);
  v_status public.partnership_status;
  v_id uuid;
begin
  if v_side is distinct from 'club' then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  select status into v_status from public.partnerships where id = p_partnership_id;
  if v_status not in ('in_progress', 'revision_requested') then
    raise exception 'INVALID_STATE' using errcode = '22023';
  end if;
  insert into public.partnership_reports (partnership_id, summary, self_reported_reach, self_reported_note)
  values (p_partnership_id, left(p_summary, 3000), p_self_reported_reach, left(p_self_reported_note, 1000))
  on conflict (partnership_id) do update
     set summary = excluded.summary,
         self_reported_reach = excluded.self_reported_reach,
         self_reported_note = excluded.self_reported_note
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.partnership_submit_report(p_partnership_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_side public.party_side := private.partnership_side(p_partnership_id);
  v_r public.partnership_reports;
begin
  if v_side is distinct from 'club' then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  select * into v_r from public.partnership_reports where partnership_id = p_partnership_id for update;
  if not found or coalesce(char_length(trim(v_r.summary)), 0) < 10 then
    raise exception 'REPORT_INCOMPLETE' using errcode = '22023';
  end if;
  perform private.partnership_set_status(p_partnership_id, 'report_submitted', v_side, null);
  update public.partnership_reports set status = 'submitted', submitted_at = now() where id = v_r.id;
  perform private.notify_counterparty(p_partnership_id, v_side, 'report.submitted', '성과 리포트가 제출되었어요');
end $$;

create or replace function public.partnership_review_report(p_partnership_id uuid, p_approve boolean, p_feedback text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_side public.party_side := private.partnership_side(p_partnership_id);
begin
  if v_side is distinct from 'business' then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  if not p_approve and coalesce(char_length(trim(p_feedback)), 0) < 5 then
    raise exception 'FEEDBACK_REQUIRED' using errcode = '22023';
  end if;
  perform private.partnership_set_status(p_partnership_id,
    case when p_approve then 'completed'::public.partnership_status else 'revision_requested' end,
    v_side, p_feedback);
  update public.partnership_reports
     set status = case when p_approve then 'approved'::public.report_status else 'revision_requested' end,
         business_feedback = left(p_feedback, 1000),
         reviewed_at = now(), reviewed_by = auth.uid(),
         revision_count = revision_count + case when p_approve then 0 else 1 end
   where partnership_id = p_partnership_id;
  perform private.notify_counterparty(p_partnership_id, v_side,
    case when p_approve then 'report.approved' else 'report.revision' end,
    case when p_approve then '리포트가 승인되어 제휴가 완료되었어요' else '리포트 수정 요청이 왔어요' end);
end $$;

-- -----------------------------------------------------------------------------
-- RLS
-- -----------------------------------------------------------------------------
alter table public.campaigns enable row level security;
alter table public.partnerships enable row level security;
alter table public.partnership_terms enable row level security;
alter table public.partnership_status_history enable row level security;
alter table public.partnership_deliverables enable row level security;
alter table public.partnership_reports enable row level security;
alter table public.report_evidence enable row level security;

create policy campaigns_read on public.campaigns for select to anon, authenticated
  using (status in ('open', 'closed') or private.is_business_member(business_id) or private.is_platform_admin());
create policy campaigns_insert on public.campaigns for insert to authenticated
  with check (private.is_business_manager(business_id) and is_demo = false);
create policy campaigns_update on public.campaigns for update to authenticated
  using (private.is_business_manager(business_id)) with check (private.is_business_manager(business_id));

create policy partnerships_read on public.partnerships for select to authenticated
  using (private.is_partnership_party(id) or private.is_platform_admin());
create policy partnership_terms_read on public.partnership_terms for select to authenticated
  using (private.is_partnership_party(partnership_id) or private.is_platform_admin());
create policy partnership_history_read on public.partnership_status_history for select to authenticated
  using (private.is_partnership_party(partnership_id) or private.is_platform_admin());
create policy partnership_deliverables_read on public.partnership_deliverables for select to authenticated
  using (private.is_partnership_party(partnership_id) or private.is_platform_admin());
create policy partnership_reports_read on public.partnership_reports for select to authenticated
  using (private.is_partnership_party(partnership_id) or private.is_platform_admin());

create policy report_evidence_read on public.report_evidence for select to authenticated
  using (private.is_partnership_party(partnership_id) or private.is_platform_admin());
-- 증빙은 리포트가 작성/수정 가능한 상태일 때만 동아리 운영진이 추가·삭제
create policy report_evidence_insert on public.report_evidence for insert to authenticated
  with check (
    private.partnership_side(partnership_id) = 'club'
    and exists (select 1 from public.partnership_reports r
                where r.id = report_id and r.partnership_id = report_evidence.partnership_id
                  and r.status in ('draft', 'revision_requested'))
  );
create policy report_evidence_delete on public.report_evidence for delete to authenticated
  using (
    private.partnership_side(partnership_id) = 'club'
    and exists (select 1 from public.partnership_reports r
                where r.id = report_id and r.status in ('draft', 'revision_requested'))
  );
