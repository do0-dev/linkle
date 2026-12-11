-- =============================================================================
-- LINKLE · 0700 grants
-- Supabase 는 public 스키마 테이블에 anon/authenticated 전체 권한을 기본 부여한다.
-- RLS 와 별개로 '열 단위'까지 명시적으로 다시 부여해, 보호 컬럼(is_demo, member_count,
-- verification_status, status 등)을 클라이언트가 직접 바꿀 수 없게 한다.
-- =============================================================================

revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;

-- 참조/공개 열람
grant select on public.schools, public.clubs, public.businesses, public.campaigns,
                public.events, public.posts, public.comments, public.reactions
  to anon, authenticated;

-- 로그인 사용자 열람 (행 범위는 RLS)
grant select on public.profiles, public.platform_admins, public.audit_logs, public.notifications,
                public.club_memberships, public.business_private_info, public.business_memberships,
                public.partnerships, public.partnership_terms, public.partnership_status_history,
                public.partnership_deliverables, public.partnership_reports, public.report_evidence,
                public.bump_sessions, public.bump_checkins, public.bump_manual_requests, public.bump_attempts,
                public.bookmarks, public.conversations, public.conversation_members, public.messages,
                public.moderation_reports
  to authenticated;

-- 프로필
grant update (display_name, avatar_path, school_id, major, bio, intent, onboarded_at)
  on public.profiles to authenticated;

-- 알림: 읽음 처리만
grant update (read_at) on public.notifications to authenticated;

-- 동아리
grant insert (slug, name, short_description, description, school_id, is_intercollegiate, region, category,
              tags, logo_path, cover_path, visibility, is_recruiting, open_to_partnerships, founded_year,
              instagram_url, created_by)
  on public.clubs to authenticated;
grant update (name, short_description, description, school_id, is_intercollegiate, region, category,
              tags, logo_path, cover_path, visibility, is_recruiting, open_to_partnerships, founded_year,
              instagram_url)
  on public.clubs to authenticated;

-- 업체
grant insert (slug, name, short_description, description, category, region, address, website_url,
              instagram_url, logo_path, cover_path, open_to_partnerships, created_by)
  on public.businesses to authenticated;
grant update (name, short_description, description, category, region, address, website_url,
              instagram_url, logo_path, cover_path, open_to_partnerships)
  on public.businesses to authenticated;
grant update (registration_number, contact_name, contact_phone, contact_email)
  on public.business_private_info to authenticated;

-- 캠페인
grant insert (business_id, title, type, summary, description, offer_items, offer_value_krw, quantity,
              target_categories, target_regions, min_members, target_participants, sns_posts_required,
              product_photos_required, slots, apply_deadline, activity_start, activity_end, cover_path,
              status, created_by)
  on public.campaigns to authenticated;
grant update (title, type, summary, description, offer_items, offer_value_krw, quantity,
              target_categories, target_regions, min_members, target_participants, sns_posts_required,
              product_photos_required, slots, apply_deadline, activity_start, activity_end, cover_path, status)
  on public.campaigns to authenticated;

-- 리포트 증빙
grant insert (report_id, partnership_id, deliverable_id, type, storage_path, url, caption, created_by)
  on public.report_evidence to authenticated;
grant delete on public.report_evidence to authenticated;

-- 일정
grant insert (club_id, partnership_id, title, description, starts_at, ends_at, place_name, visibility, created_by)
  on public.events to authenticated;
grant update (partnership_id, title, description, starts_at, ends_at, place_name, visibility)
  on public.events to authenticated;
grant delete on public.events to authenticated;

-- Bump 세션 (상태 변경은 RPC 전용)
grant insert (club_id, event_id, partnership_id, title, place_name, center_lat, center_lng, radius_m,
              max_accuracy_m, opens_at, closes_at, expected_participants, created_by)
  on public.bump_sessions to authenticated;
grant update (event_id, partnership_id, title, place_name, center_lat, center_lng, radius_m,
              max_accuracy_m, opens_at, closes_at, expected_participants)
  on public.bump_sessions to authenticated;

-- 커뮤니티
grant insert (club_id, author_id, event_id, body, image_paths, visibility) on public.posts to authenticated;
grant update (body, image_paths, visibility, deleted_at) on public.posts to authenticated;
grant insert (post_id, author_id, body) on public.comments to authenticated;
grant update (body, deleted_at) on public.comments to authenticated;
grant insert (post_id, user_id), delete on public.reactions to authenticated;
grant insert (user_id, target_type, target_id), delete on public.bookmarks to authenticated;
grant update (last_read_at) on public.conversation_members to authenticated;
grant insert (conversation_id, sender_id, body) on public.messages to authenticated;
grant insert (reporter_id, target_type, target_id, reason) on public.moderation_reports to authenticated;

-- -----------------------------------------------------------------------------
-- 함수 실행 권한
-- -----------------------------------------------------------------------------
revoke execute on all functions in schema private from public, anon, authenticated;
-- RLS 정책이 호출하는 헬퍼만 허용
grant execute on function
  private.is_platform_admin(), private.is_club_member(uuid), private.is_club_staff(uuid),
  private.is_business_member(uuid), private.is_business_manager(uuid), private.can_view_club(uuid),
  private.can_view_profile(uuid), private.is_partnership_party(uuid), private.partnership_side(uuid),
  private.can_view_post(uuid), private.can_access_conversation(uuid), private.try_uuid(text),
  private.storage_owner_id(text)
  to anon, authenticated;

revoke execute on all functions in schema public from public, anon;
grant execute on function
  public.apply_to_club(uuid, text), public.decide_membership(uuid, boolean), public.leave_club(uuid),
  public.set_member_role(uuid, public.club_role),
  public.partnership_propose(public.party_side, uuid, uuid, uuid, text, text, jsonb),
  public.partnership_counter(uuid, jsonb), public.partnership_accept_terms(uuid, uuid),
  public.partnership_reject_terms(uuid, uuid, text), public.partnership_decline(uuid, text),
  public.partnership_cancel(uuid, text), public.partnership_start(uuid),
  public.partnership_save_report(uuid, text, int, text), public.partnership_submit_report(uuid),
  public.partnership_review_report(uuid, boolean, text),
  public.bump_issue_qr_token(uuid), public.bump_claim_qr(text),
  public.bump_checkin(uuid, double precision, double precision, double precision, timestamptz),
  public.bump_start_session(uuid), public.bump_end_session(uuid, text),
  public.bump_request_manual(uuid, text), public.bump_decide_manual(uuid, boolean, text),
  public.partnership_bump_summary(uuid)
  to authenticated;
