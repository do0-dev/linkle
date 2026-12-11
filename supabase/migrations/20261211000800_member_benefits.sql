-- =============================================================================
-- LINKLE · 0800 member benefits
-- 일반 부원은 제휴 상세(조건·협의 내역)를 볼 수 없지만, 소속 동아리가 받은 협찬 혜택은 확인할 수 있어야 한다.
-- 필요한 최소 필드만 반환하는 읽기 전용 함수로 제공한다.
-- =============================================================================
create or replace function public.my_club_benefits()
returns table (
  partnership_id uuid, club_id uuid, club_name text, business_name text, business_slug text,
  type public.partnership_type, title text, sponsored_items text, activity_date date, status public.partnership_status
) language sql stable security definer set search_path = '' as $$
  select p.id, c.id, c.name, b.name, b.slug::text, p.type, p.title, t.sponsored_items, t.activity_date, p.status
    from public.partnerships p
    join public.clubs c on c.id = p.club_id
    join public.businesses b on b.id = p.business_id
    join public.partnership_terms t on t.id = p.current_terms_id
   where p.status in ('confirmed', 'in_progress', 'report_submitted', 'revision_requested', 'completed')
     and exists (select 1 from public.club_memberships m
                  where m.club_id = p.club_id and m.user_id = auth.uid() and m.status = 'approved')
   order by coalesce(t.activity_date, p.confirmed_at::date) desc nulls last;
$$;

revoke execute on function public.my_club_benefits() from public, anon;
grant execute on function public.my_club_benefits() to authenticated;

-- -----------------------------------------------------------------------------
-- 공개 동아리의 활동 신뢰 지표 (집계만, 개인 식별 정보 없음)
-- 업체가 '운영진이 입력한 부원 수'보다 실제 참여 데이터를 보고 동아리를 고를 수 있게 한다.
-- -----------------------------------------------------------------------------
create or replace function public.club_activity_stats(p_club_id uuid)
returns table (sessions_90d int, checkins_90d int, avg_participants numeric, last_activity_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select count(distinct s.id)::int,
         count(c.id)::int,
         case when count(distinct s.id) = 0 then null
              else round(count(c.id)::numeric / count(distinct s.id), 1) end,
         max(s.opens_at)
    from public.bump_sessions s
    left join public.bump_checkins c on c.session_id = s.id
   where s.club_id = p_club_id
     and s.status in ('active', 'ended')
     and s.opens_at > now() - interval '90 days'
     and exists (select 1 from public.clubs cl where cl.id = p_club_id
                 and (cl.visibility = 'public' or private.is_club_member(cl.id)));
$$;

revoke execute on function public.club_activity_stats(uuid) from public;
grant execute on function public.club_activity_stats(uuid) to anon, authenticated;
