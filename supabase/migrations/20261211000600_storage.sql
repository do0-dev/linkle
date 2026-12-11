-- =============================================================================
-- LINKLE · 0600 storage
-- 경로 규칙: <bucket>/<소유 엔티티 UUID>/<파일명>
--   avatars/<user_id>/...          공개, 2MB, 이미지
--   club-media/<club_id>/...       공개, 5MB, 이미지  (운영진만 업로드)
--   business-media/<business_id>/  공개, 5MB, 이미지  (업체 owner/manager만 업로드)
--   report-evidence/<partnership_id>/  비공개, 10MB, 이미지  (제휴 당사자만 열람)
-- 용량과 MIME 유형은 버킷 설정으로 서버에서 강제된다.
-- =============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars', 'avatars', true, 2097152, array['image/jpeg', 'image/png', 'image/webp']),
  ('club-media', 'club-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('business-media', 'business-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('report-evidence', 'report-evidence', false, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/heic'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create or replace function private.storage_owner_id(p_name text)
returns uuid language sql immutable as $$
  select private.try_uuid((storage.foldername(p_name))[1]);
$$;

-- avatars
create policy "avatars_insert_own" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and private.storage_owner_id(name) = auth.uid());
create policy "avatars_update_own" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and private.storage_owner_id(name) = auth.uid());
create policy "avatars_delete_own" on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and private.storage_owner_id(name) = auth.uid());

-- club-media
create policy "club_media_insert_staff" on storage.objects for insert to authenticated
  with check (bucket_id = 'club-media' and private.is_club_staff(private.storage_owner_id(name)));
create policy "club_media_update_staff" on storage.objects for update to authenticated
  using (bucket_id = 'club-media' and private.is_club_staff(private.storage_owner_id(name)));
create policy "club_media_delete_staff" on storage.objects for delete to authenticated
  using (bucket_id = 'club-media' and private.is_club_staff(private.storage_owner_id(name)));

-- business-media
create policy "business_media_insert_manager" on storage.objects for insert to authenticated
  with check (bucket_id = 'business-media' and private.is_business_manager(private.storage_owner_id(name)));
create policy "business_media_update_manager" on storage.objects for update to authenticated
  using (bucket_id = 'business-media' and private.is_business_manager(private.storage_owner_id(name)));
create policy "business_media_delete_manager" on storage.objects for delete to authenticated
  using (bucket_id = 'business-media' and private.is_business_manager(private.storage_owner_id(name)));

-- report-evidence (비공개)
create policy "evidence_read_party" on storage.objects for select to authenticated
  using (bucket_id = 'report-evidence' and private.is_partnership_party(private.storage_owner_id(name)));
create policy "evidence_insert_club" on storage.objects for insert to authenticated
  with check (bucket_id = 'report-evidence'
              and private.partnership_side(private.storage_owner_id(name)) = 'club');
create policy "evidence_delete_club" on storage.objects for delete to authenticated
  using (bucket_id = 'report-evidence'
         and private.partnership_side(private.storage_owner_id(name)) = 'club');
