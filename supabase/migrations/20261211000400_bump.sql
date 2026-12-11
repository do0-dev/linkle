-- =============================================================================
-- LINKLE · 0400 events & Bump
-- 활동 일정, Bump 세션, 동적 QR(서명된 15초 윈도 토큰) + GPS 위치 인증
--
-- 개인정보 원칙: 사용자의 원본 좌표는 어떤 테이블에도 저장하지 않는다.
--   저장하는 값은 거리(m), 측정 정확도(m), 측정 시각, 결과 코드뿐이다.
-- 한계: 브라우저 위치는 조작될 수 있다. Bump 는 '현장 참여 신호'이지 법적 출석 증명이 아니다.
-- =============================================================================

create type public.bump_session_status as enum ('scheduled', 'active', 'ended', 'cancelled');
create type public.checkin_method as enum ('qr_gps', 'manual');  -- 향후 'ble', 'nfc' 추가
create type public.manual_request_status as enum ('pending', 'approved', 'rejected');

-- -----------------------------------------------------------------------------
-- 활동 일정
-- -----------------------------------------------------------------------------
create table public.events (
  id             uuid primary key default gen_random_uuid(),
  club_id        uuid not null references public.clubs (id) on delete cascade,
  partnership_id uuid references public.partnerships (id) on delete set null,
  title          text not null check (char_length(title) between 2 and 60),
  description    text check (description is null or char_length(description) <= 2000),
  starts_at      timestamptz not null,
  ends_at        timestamptz,
  place_name     text check (place_name is null or char_length(place_name) <= 80),
  visibility     public.visibility not null default 'members',
  is_demo        boolean not null default false,
  created_by     uuid references auth.users (id) on delete set null default auth.uid(),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  check (ends_at is null or ends_at >= starts_at)
);
create index events_club_idx on public.events (club_id, starts_at);
create trigger events_updated_at before update on public.events
  for each row execute function private.set_updated_at();

-- -----------------------------------------------------------------------------
-- Bump 세션
-- -----------------------------------------------------------------------------
create table public.bump_sessions (
  id                    uuid primary key default gen_random_uuid(),
  club_id               uuid not null references public.clubs (id) on delete cascade,
  event_id              uuid references public.events (id) on delete set null,
  partnership_id        uuid references public.partnerships (id) on delete set null,
  title                 text not null check (char_length(title) between 2 and 60),
  place_name            text check (place_name is null or char_length(place_name) <= 80),
  center_lat            double precision not null check (center_lat between -90 and 90),
  center_lng            double precision not null check (center_lng between -180 and 180),
  radius_m              int not null default 100 check (radius_m between 30 and 300),
  max_accuracy_m        int not null default 100 check (max_accuracy_m between 20 and 200),
  opens_at              timestamptz not null,
  closes_at             timestamptz not null,
  expected_participants int check (expected_participants is null or expected_participants between 1 and 5000),
  status                public.bump_session_status not null default 'scheduled',
  started_at            timestamptz,
  ended_at              timestamptz,
  end_reason            text check (end_reason is null or char_length(end_reason) <= 300),
  is_demo               boolean not null default false,
  created_by            uuid references auth.users (id) on delete set null default auth.uid(),
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now(),
  check (closes_at > opens_at),
  check (closes_at - opens_at <= interval '12 hours')
);
create index bump_sessions_club_idx on public.bump_sessions (club_id, opens_at desc);
create index bump_sessions_partnership_idx on public.bump_sessions (partnership_id);
create trigger bump_sessions_updated_at before update on public.bump_sessions
  for each row execute function private.set_updated_at();

-- 세션 시작 후 인증 기준(위치·반경·정확도)은 변경 불가. 바꾸려면 세션을 종료하고 새로 만든다.
create or replace function private.bump_session_guard()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and old.status <> 'scheduled' and (
       new.center_lat is distinct from old.center_lat or new.center_lng is distinct from old.center_lng
    or new.radius_m is distinct from old.radius_m or new.max_accuracy_m is distinct from old.max_accuracy_m
    or new.club_id is distinct from old.club_id or new.partnership_id is distinct from old.partnership_id) then
    raise exception 'SESSION_CRITERIA_LOCKED' using errcode = '42501';
  end if;
  if new.partnership_id is not null and (tg_op = 'INSERT' or new.partnership_id is distinct from old.partnership_id) then
    if not exists (select 1 from public.partnerships p
                   where p.id = new.partnership_id and p.club_id = new.club_id
                     and p.status in ('confirmed', 'in_progress')) then
      raise exception 'PARTNERSHIP_NOT_LINKABLE' using errcode = '22023';
    end if;
  end if;
  if new.event_id is not null and not exists (
       select 1 from public.events e where e.id = new.event_id and e.club_id = new.club_id) then
    raise exception 'EVENT_NOT_IN_CLUB' using errcode = '22023';
  end if;
  return new;
end $$;
create trigger bump_sessions_guard before insert or update on public.bump_sessions
  for each row execute function private.bump_session_guard();

-- -----------------------------------------------------------------------------
-- 인증 기록 (사용자×세션 1회, DB 제약으로 보장)
-- -----------------------------------------------------------------------------
create table public.bump_checkins (
  id                 uuid primary key default gen_random_uuid(),
  session_id         uuid not null references public.bump_sessions (id) on delete cascade,
  club_id            uuid not null references public.clubs (id) on delete cascade,
  user_id            uuid not null references auth.users (id) on delete cascade,
  method             public.checkin_method not null,
  distance_m         numeric(8, 1),
  accuracy_m         numeric(8, 1),
  measured_at        timestamptz,
  server_received_at timestamptz not null default now(),
  manual_reason      text check (manual_reason is null or char_length(manual_reason) <= 300),
  approved_by        uuid references auth.users (id) on delete set null,
  created_at         timestamptz not null default now(),
  unique (session_id, user_id),
  check (method <> 'manual' or (approved_by is not null and manual_reason is not null))
);
create index bump_checkins_club_idx on public.bump_checkins (club_id, created_at desc);
create index bump_checkins_user_idx on public.bump_checkins (user_id, created_at desc);

-- 인증 기록은 수정 불가 (취소가 필요하면 관리자 작업 + 감사로그)
create or replace function private.forbid_update()
returns trigger language plpgsql as $$
begin
  raise exception 'IMMUTABLE_RECORD' using errcode = '42501';
end $$;
create trigger bump_checkins_immutable before update on public.bump_checkins
  for each row execute function private.forbid_update();

create table public.bump_manual_requests (
  id            uuid primary key default gen_random_uuid(),
  session_id    uuid not null references public.bump_sessions (id) on delete cascade,
  club_id       uuid not null references public.clubs (id) on delete cascade,
  user_id       uuid not null references auth.users (id) on delete cascade,
  reason        text not null check (char_length(reason) between 2 and 300),
  status        public.manual_request_status not null default 'pending',
  decided_by    uuid references auth.users (id) on delete set null,
  decided_at    timestamptz,
  decision_note text check (decision_note is null or char_length(decision_note) <= 300),
  created_at    timestamptz not null default now(),
  unique (session_id, user_id)
);

-- QR 스캔 → 위치 확인 사이의 짧은 연결 고리 (QR 15초 만료와 GPS 측정 시간을 분리)
create table private.bump_scan_claims (
  id         uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.bump_sessions (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  used_at    timestamptz
);
create index bump_scan_claims_user_idx on private.bump_scan_claims (user_id, created_at desc);
revoke all on private.bump_scan_claims from public, anon, authenticated;

-- 시도 기록 (요청 제한·부정 시도 분석용, 좌표 없음)
create table public.bump_attempts (
  id         bigint generated always as identity primary key,
  session_id uuid references public.bump_sessions (id) on delete cascade,
  user_id    uuid not null references auth.users (id) on delete cascade,
  stage      text not null check (stage in ('claim', 'checkin')),
  result     text not null,
  distance_m numeric(8, 1),
  accuracy_m numeric(8, 1),
  created_at timestamptz not null default now()
);
create index bump_attempts_rate_idx on public.bump_attempts (user_id, created_at desc);

-- -----------------------------------------------------------------------------
-- 지리 계산 / 판정 (src/lib/domain/geo.ts, bump-policy.ts 와 동일 규칙)
-- -----------------------------------------------------------------------------
create or replace function private.haversine_m(lat1 double precision, lng1 double precision,
                                               lat2 double precision, lng2 double precision)
returns double precision language sql immutable as $$
  select 2 * 6371008.8 * asin(sqrt(
    power(sin(radians(lat2 - lat1) / 2), 2)
    + cos(radians(lat1)) * cos(radians(lat2)) * power(sin(radians(lng2 - lng1) / 2), 2)
  ));
$$;

-- success | low_accuracy | uncertain | too_far
create or replace function private.classify_location(
  p_distance_m double precision, p_accuracy_m double precision, p_radius_m int, p_max_accuracy_m int
) returns text language sql immutable as $$
  select case
    when p_accuracy_m > p_max_accuracy_m then 'low_accuracy'
    when p_distance_m <= p_radius_m then 'success'
    when p_distance_m - p_accuracy_m <= p_radius_m then 'uncertain'
    else 'too_far'
  end;
$$;

-- -----------------------------------------------------------------------------
-- QR 토큰: L1.<세션ID 32hex>.<15초 윈도 번호>.<HMAC-SHA256 앞 32hex>
-- 개인정보 없음. 같은 윈도 안에서는 여러 부원이 같은 토큰으로 인증 가능(세션 토큰).
-- -----------------------------------------------------------------------------
create or replace function private.bump_qr_sign(p_session_id uuid, p_window bigint)
returns text language sql stable security definer set search_path = '' as $$
  select left(encode(extensions.hmac(
           p_session_id::text || ':' || p_window::text,
           (select value from private.app_secrets where key = 'bump_qr_secret'),
           'sha256'), 'hex'), 32);
$$;

create or replace function private.bump_window(p_at timestamptz default clock_timestamp())
returns bigint language sql stable as $$
  select floor(extract(epoch from p_at) / 15)::bigint;
$$;

create or replace function private.bump_session_is_open(s public.bump_sessions)
returns boolean language sql stable as $$
  select s.status = 'active' and now() >= s.opens_at and now() < s.closes_at;
$$;

create or replace function public.bump_issue_qr_token(p_session_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  s public.bump_sessions;
  v_window bigint := private.bump_window();
begin
  select * into s from public.bump_sessions where id = p_session_id;
  if not found or not private.is_club_staff(s.club_id) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  if not private.bump_session_is_open(s) then
    raise exception 'SESSION_NOT_ACTIVE' using errcode = '22023';
  end if;
  return jsonb_build_object(
    'token', 'L1.' || replace(s.id::text, '-', '') || '.' || v_window || '.' || private.bump_qr_sign(s.id, v_window),
    'expires_at', to_timestamp((v_window + 1) * 15),
    'server_time', clock_timestamp()
  );
end $$;

create or replace function private.bump_rate_limited(p_user uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select count(*) >= 30 from public.bump_attempts
   where user_id = p_user and created_at > now() - interval '10 minutes';
$$;

create or replace function private.bump_log_attempt(
  p_session uuid, p_stage text, p_result text, p_distance double precision default null, p_accuracy double precision default null
) returns void language sql security definer set search_path = '' as $$
  insert into public.bump_attempts (session_id, user_id, stage, result, distance_m, accuracy_m)
  values (p_session, auth.uid(), p_stage, p_result, round(p_distance::numeric, 1), round(p_accuracy::numeric, 1));
$$;

-- 1단계: QR 스캔 → 서버 시간 기준으로 토큰 검증 → 90초 유효한 claim 발급
create or replace function public.bump_claim_qr(p_token text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_parts text[];
  v_session_id uuid;
  v_window bigint;
  v_now_epoch double precision := extract(epoch from clock_timestamp());
  s public.bump_sessions;
  v_claim uuid;
begin
  if v_uid is null then raise exception 'AUTH_REQUIRED' using errcode = '28000'; end if;
  if private.bump_rate_limited(v_uid) then
    return jsonb_build_object('status', 'rate_limited');
  end if;

  v_parts := string_to_array(coalesce(p_token, ''), '.');
  if array_length(v_parts, 1) <> 4 or v_parts[1] <> 'L1'
     or v_parts[2] !~ '^[0-9a-f]{32}$' or v_parts[3] !~ '^[0-9]{1,12}$' or v_parts[4] !~ '^[0-9a-f]{32}$' then
    perform private.bump_log_attempt(null, 'claim', 'invalid_token');
    return jsonb_build_object('status', 'invalid_token');
  end if;
  v_session_id := private.try_uuid(v_parts[2]);
  v_window := v_parts[3]::bigint;

  select * into s from public.bump_sessions where id = v_session_id;
  if not found or private.bump_qr_sign(v_session_id, v_window) <> v_parts[4] then
    perform private.bump_log_attempt(null, 'claim', 'invalid_token');
    return jsonb_build_object('status', 'invalid_token');
  end if;

  -- 서버 시간 기준: 발급 윈도 시작 ~ 종료 + 5초 전송 유예
  if v_now_epoch < v_window * 15 - 2 or v_now_epoch >= (v_window + 1) * 15 + 5 then
    perform private.bump_log_attempt(s.id, 'claim', 'expired_token');
    return jsonb_build_object('status', 'expired_token');
  end if;
  if not private.bump_session_is_open(s) then
    perform private.bump_log_attempt(s.id, 'claim', 'session_not_active');
    return jsonb_build_object('status', 'session_not_active');
  end if;
  if not private.is_club_member(s.club_id) then
    perform private.bump_log_attempt(s.id, 'claim', 'not_member');
    return jsonb_build_object('status', 'not_member');
  end if;
  if exists (select 1 from public.bump_checkins where session_id = s.id and user_id = v_uid) then
    return jsonb_build_object('status', 'already_checked_in', 'session_id', s.id);
  end if;

  insert into private.bump_scan_claims (session_id, user_id, expires_at)
  values (s.id, v_uid, now() + interval '90 seconds')
  returning id into v_claim;
  perform private.bump_log_attempt(s.id, 'claim', 'ok');
  return jsonb_build_object('status', 'ok', 'claim_id', v_claim, 'session_id', s.id,
                            'session_title', s.title, 'claim_expires_at', now() + interval '90 seconds');
end $$;

-- 2단계: 현재 위치 제출 → 서버에서 거리 계산·판정 → 성공 시 인증 기록 생성
create or replace function public.bump_checkin(
  p_claim_id uuid, p_lat double precision, p_lng double precision,
  p_accuracy_m double precision, p_measured_at timestamptz
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  c private.bump_scan_claims;
  s public.bump_sessions;
  v_distance double precision;
  v_result text;
  v_id uuid;
begin
  if v_uid is null then raise exception 'AUTH_REQUIRED' using errcode = '28000'; end if;
  if private.bump_rate_limited(v_uid) then
    return jsonb_build_object('status', 'rate_limited');
  end if;

  select * into c from private.bump_scan_claims where id = p_claim_id and user_id = v_uid for update;
  if not found or c.used_at is not null then
    perform private.bump_log_attempt(null, 'checkin', 'claim_invalid');
    return jsonb_build_object('status', 'claim_invalid');
  end if;
  if c.expires_at < now() then
    perform private.bump_log_attempt(c.session_id, 'checkin', 'claim_expired');
    return jsonb_build_object('status', 'claim_expired');
  end if;

  select * into s from public.bump_sessions where id = c.session_id;
  if not private.bump_session_is_open(s) then
    perform private.bump_log_attempt(s.id, 'checkin', 'session_not_active');
    return jsonb_build_object('status', 'session_not_active');
  end if;
  if not private.is_club_member(s.club_id) then
    perform private.bump_log_attempt(s.id, 'checkin', 'not_member');
    return jsonb_build_object('status', 'not_member');
  end if;

  if p_lat is null or p_lng is null or p_accuracy_m is null or p_measured_at is null
     or p_lat not between -90 and 90 or p_lng not between -180 and 180 or p_accuracy_m <= 0 then
    perform private.bump_log_attempt(s.id, 'checkin', 'invalid_location');
    return jsonb_build_object('status', 'invalid_location');
  end if;
  -- 위치 신선도: 45초 이내 측정값만 허용 (클라이언트 시각이므로 보조 지표)
  if p_measured_at < now() - interval '45 seconds' or p_measured_at > now() + interval '10 seconds' then
    perform private.bump_log_attempt(s.id, 'checkin', 'stale_location');
    return jsonb_build_object('status', 'stale_location');
  end if;

  v_distance := private.haversine_m(s.center_lat, s.center_lng, p_lat, p_lng);
  v_result := private.classify_location(v_distance, p_accuracy_m, s.radius_m, s.max_accuracy_m);
  perform private.bump_log_attempt(s.id, 'checkin', v_result, v_distance, p_accuracy_m);

  if v_result <> 'success' then
    return jsonb_build_object('status', v_result, 'distance_m', round(v_distance::numeric),
                              'accuracy_m', round(p_accuracy_m::numeric), 'radius_m', s.radius_m);
  end if;

  update private.bump_scan_claims set used_at = now() where id = c.id;
  insert into public.bump_checkins (session_id, club_id, user_id, method, distance_m, accuracy_m, measured_at)
  values (s.id, s.club_id, v_uid, 'qr_gps', round(v_distance::numeric, 1), round(p_accuracy_m::numeric, 1), p_measured_at)
  on conflict (session_id, user_id) do nothing
  returning id into v_id;

  if v_id is null then
    return jsonb_build_object('status', 'already_checked_in');
  end if;
  return jsonb_build_object('status', 'success', 'checkin_id', v_id, 'distance_m', round(v_distance::numeric));
end $$;

-- -----------------------------------------------------------------------------
-- 세션 시작/종료 (운영진)
-- -----------------------------------------------------------------------------
create or replace function public.bump_start_session(p_session_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  s public.bump_sessions;
begin
  select * into s from public.bump_sessions where id = p_session_id for update;
  if not found or not private.is_club_staff(s.club_id) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  if s.status <> 'scheduled' then raise exception 'INVALID_STATE' using errcode = '22023'; end if;
  if s.closes_at <= now() then raise exception 'SESSION_WINDOW_PASSED' using errcode = '22023'; end if;
  update public.bump_sessions
     set status = 'active', started_at = now(), opens_at = least(opens_at, now())
   where id = p_session_id;
  -- 연결된 제휴가 '확정' 상태이면 '진행 중'으로 전환
  if s.partnership_id is not null and exists (
       select 1 from public.partnerships where id = s.partnership_id and status = 'confirmed') then
    perform private.partnership_set_status(s.partnership_id, 'in_progress', 'club', 'Bump 세션 시작');
    insert into public.partnership_reports (partnership_id) values (s.partnership_id)
    on conflict (partnership_id) do nothing;
  end if;
  perform private.audit('bump.session_start', 'bump_session', p_session_id, s.club_id, null,
    jsonb_build_object('radius_m', s.radius_m, 'max_accuracy_m', s.max_accuracy_m));
end $$;

create or replace function public.bump_end_session(p_session_id uuid, p_reason text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare
  s public.bump_sessions;
begin
  select * into s from public.bump_sessions where id = p_session_id for update;
  if not found or not private.is_club_staff(s.club_id) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  if s.status not in ('scheduled', 'active') then raise exception 'INVALID_STATE' using errcode = '22023'; end if;
  update public.bump_sessions
     set status = case when s.status = 'scheduled' then 'cancelled'::public.bump_session_status else 'ended' end,
         ended_at = now(), closes_at = greatest(least(closes_at, now()), opens_at + interval '1 second'),
         end_reason = left(p_reason, 300)
   where id = p_session_id;
  update private.bump_scan_claims set used_at = now() where session_id = p_session_id and used_at is null;
  perform private.audit('bump.session_end', 'bump_session', p_session_id, s.club_id, null,
                        jsonb_build_object('reason', left(p_reason, 300)));
end $$;

-- -----------------------------------------------------------------------------
-- 예외 처리: 수동 승인
-- -----------------------------------------------------------------------------
create or replace function public.bump_request_manual(p_session_id uuid, p_reason text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  s public.bump_sessions;
  v_id uuid;
begin
  select * into s from public.bump_sessions where id = p_session_id;
  if not found or not private.is_club_member(s.club_id) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  if s.status not in ('active', 'ended') or s.closes_at < now() - interval '24 hours' then
    raise exception 'REQUEST_WINDOW_CLOSED' using errcode = '22023';
  end if;
  if exists (select 1 from public.bump_checkins where session_id = s.id and user_id = auth.uid()) then
    raise exception 'ALREADY_CHECKED_IN' using errcode = '23505';
  end if;
  insert into public.bump_manual_requests (session_id, club_id, user_id, reason)
  values (s.id, s.club_id, auth.uid(), left(trim(p_reason), 300))
  on conflict (session_id, user_id) do update
     set reason = excluded.reason, status = 'pending', decided_by = null, decided_at = null, decision_note = null
   where public.bump_manual_requests.status <> 'approved'
  returning id into v_id;
  if v_id is null then raise exception 'ALREADY_APPROVED' using errcode = '23505'; end if;

  perform private.notify(m.user_id, 'bump.manual_request', 'Bump 수동 승인 요청이 있어요', s.title, '/bump/sessions/' || s.id)
    from public.club_memberships m
   where m.club_id = s.club_id and m.status = 'approved' and m.role in ('owner', 'manager');
  return v_id;
end $$;

create or replace function public.bump_decide_manual(p_request_id uuid, p_approve boolean, p_note text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare
  r public.bump_manual_requests;
begin
  select * into r from public.bump_manual_requests where id = p_request_id for update;
  if not found or not private.is_club_staff(r.club_id) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  if r.status <> 'pending' then raise exception 'INVALID_STATE' using errcode = '22023'; end if;
  if r.user_id = auth.uid() then raise exception 'CANNOT_APPROVE_SELF' using errcode = '42501'; end if;

  update public.bump_manual_requests
     set status = case when p_approve then 'approved'::public.manual_request_status else 'rejected' end,
         decided_by = auth.uid(), decided_at = now(), decision_note = left(p_note, 300)
   where id = p_request_id;
  if p_approve then
    insert into public.bump_checkins (session_id, club_id, user_id, method, manual_reason, approved_by)
    values (r.session_id, r.club_id, r.user_id, 'manual', r.reason, auth.uid())
    on conflict (session_id, user_id) do nothing;
  end if;
  perform private.audit(case when p_approve then 'bump.manual_approve' else 'bump.manual_reject' end,
                        'bump_manual_request', p_request_id, r.club_id, null,
                        jsonb_build_object('user_id', r.user_id, 'note', left(p_note, 300)));
  perform private.notify(r.user_id, 'bump.manual_result',
    case when p_approve then 'Bump 수동 인증이 승인되었어요' else 'Bump 수동 인증이 거절되었어요' end,
    null, '/bump');
end $$;

-- -----------------------------------------------------------------------------
-- 업체에는 개인 단위가 아닌 집계만 제공
-- -----------------------------------------------------------------------------
create or replace function public.partnership_bump_summary(p_partnership_id uuid)
returns table (session_count int, checkin_count int, auto_count int, manual_count int, unique_participants int)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not (private.is_partnership_party(p_partnership_id) or private.is_platform_admin()) then
    raise exception 'FORBIDDEN' using errcode = '42501';
  end if;
  return query
  select (select count(*)::int from public.bump_sessions s
           where s.partnership_id = p_partnership_id and s.status in ('active', 'ended')),
         count(c.id)::int,
         count(c.id) filter (where c.method = 'qr_gps')::int,
         count(c.id) filter (where c.method = 'manual')::int,
         count(distinct c.user_id)::int
    from public.bump_sessions s
    join public.bump_checkins c on c.session_id = s.id
   where s.partnership_id = p_partnership_id;
end $$;

-- -----------------------------------------------------------------------------
-- RLS
-- -----------------------------------------------------------------------------
alter table public.events enable row level security;
alter table public.bump_sessions enable row level security;
alter table public.bump_checkins enable row level security;
alter table public.bump_manual_requests enable row level security;
alter table public.bump_attempts enable row level security;

create policy events_read on public.events for select to anon, authenticated
  using (
    (visibility = 'public' and private.can_view_club(club_id))
    or private.is_club_member(club_id)
    or (partnership_id is not null and private.is_partnership_party(partnership_id))
    or private.is_platform_admin()
  );
create policy events_insert on public.events for insert to authenticated
  with check (private.is_club_staff(club_id) and is_demo = false);
create policy events_update on public.events for update to authenticated
  using (private.is_club_staff(club_id)) with check (private.is_club_staff(club_id));
create policy events_delete on public.events for delete to authenticated
  using (private.is_club_staff(club_id));

create policy bump_sessions_read on public.bump_sessions for select to authenticated
  using (
    private.is_club_member(club_id)
    or (partnership_id is not null and private.is_partnership_party(partnership_id))
    or private.is_platform_admin()
  );
create policy bump_sessions_insert on public.bump_sessions for insert to authenticated
  with check (private.is_club_staff(club_id) and status = 'scheduled' and is_demo = false);
create policy bump_sessions_update on public.bump_sessions for update to authenticated
  using (private.is_club_staff(club_id) and status = 'scheduled')
  with check (private.is_club_staff(club_id) and status = 'scheduled');

create policy bump_checkins_read on public.bump_checkins for select to authenticated
  using (user_id = auth.uid() or private.is_club_staff(club_id) or private.is_platform_admin());

create policy bump_manual_read on public.bump_manual_requests for select to authenticated
  using (user_id = auth.uid() or private.is_club_staff(club_id) or private.is_platform_admin());

create policy bump_attempts_admin_read on public.bump_attempts for select to authenticated
  using (private.is_platform_admin());
