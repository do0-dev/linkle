-- =============================================================================
-- LINKLE 데모 시드 (자동 생성 파일 — 직접 수정하지 말 것)
-- 원천: src/lib/demo/fixtures.ts · 생성: npm run db:seed:generate
-- 모든 학교/동아리/업체/인물은 가상이며 is_demo = true 로 표시된다.
-- 데모 로그인 비밀번호: linkle-demo-1234  (데모/로컬 프로젝트 전용)
-- =============================================================================
begin;

insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'aa000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'member@demo.linkle.test',
  extensions.crypt('linkle-demo-1234', extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"이지훈"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('aa000000-0000-4000-8000-000000000001', 'aa000000-0000-4000-8000-000000000001', '{"sub":"aa000000-0000-4000-8000-000000000001","email":"member@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'aa000000-0000-4000-8000-000000000002', 'authenticated', 'authenticated', 'club@demo.linkle.test',
  extensions.crypt('linkle-demo-1234', extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"김도영"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('aa000000-0000-4000-8000-000000000002', 'aa000000-0000-4000-8000-000000000002', '{"sub":"aa000000-0000-4000-8000-000000000002","email":"club@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'aa000000-0000-4000-8000-000000000003', 'authenticated', 'authenticated', 'business@demo.linkle.test',
  extensions.crypt('linkle-demo-1234', extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"최서은"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('aa000000-0000-4000-8000-000000000003', 'aa000000-0000-4000-8000-000000000003', '{"sub":"aa000000-0000-4000-8000-000000000003","email":"business@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'aa000000-0000-4000-8000-000000000004', 'authenticated', 'authenticated', 'admin@demo.linkle.test',
  extensions.crypt('linkle-demo-1234', extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"운영 관리자"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('aa000000-0000-4000-8000-000000000004', 'aa000000-0000-4000-8000-000000000004', '{"sub":"aa000000-0000-4000-8000-000000000004","email":"admin@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'member01@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"김○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000001', '{"sub":"ab000000-0000-4000-8000-000000000001","email":"member01@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000002', 'authenticated', 'authenticated', 'member02@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"이○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000002', '{"sub":"ab000000-0000-4000-8000-000000000002","email":"member02@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000003', 'authenticated', 'authenticated', 'member03@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"박○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000003', '{"sub":"ab000000-0000-4000-8000-000000000003","email":"member03@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000004', 'authenticated', 'authenticated', 'member04@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"최○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000004', '{"sub":"ab000000-0000-4000-8000-000000000004","email":"member04@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000005', 'authenticated', 'authenticated', 'member05@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"정○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000005', '{"sub":"ab000000-0000-4000-8000-000000000005","email":"member05@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000006', 'authenticated', 'authenticated', 'member06@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"강○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000006', '{"sub":"ab000000-0000-4000-8000-000000000006","email":"member06@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000007', 'authenticated', 'authenticated', 'member07@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"조○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000007', '{"sub":"ab000000-0000-4000-8000-000000000007","email":"member07@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000008', 'authenticated', 'authenticated', 'member08@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"윤○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000008', '{"sub":"ab000000-0000-4000-8000-000000000008","email":"member08@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000009', 'authenticated', 'authenticated', 'member09@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"장○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000009', '{"sub":"ab000000-0000-4000-8000-000000000009","email":"member09@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000010', 'authenticated', 'authenticated', 'member10@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"임○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000010', '{"sub":"ab000000-0000-4000-8000-000000000010","email":"member10@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000011', 'authenticated', 'authenticated', 'member11@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"한○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000011', '{"sub":"ab000000-0000-4000-8000-000000000011","email":"member11@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000012', 'authenticated', 'authenticated', 'member12@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"오○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000012', '{"sub":"ab000000-0000-4000-8000-000000000012","email":"member12@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000013', 'authenticated', 'authenticated', 'member13@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"서○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000013', '{"sub":"ab000000-0000-4000-8000-000000000013","email":"member13@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000014', 'authenticated', 'authenticated', 'member14@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"신○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000014', '{"sub":"ab000000-0000-4000-8000-000000000014","email":"member14@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000015', 'authenticated', 'authenticated', 'member15@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"권○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000015', '{"sub":"ab000000-0000-4000-8000-000000000015","email":"member15@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000016', 'authenticated', 'authenticated', 'member16@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"황○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000016', '{"sub":"ab000000-0000-4000-8000-000000000016","email":"member16@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000017', 'authenticated', 'authenticated', 'member17@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"안○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000017', '{"sub":"ab000000-0000-4000-8000-000000000017","email":"member17@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000018', 'authenticated', 'authenticated', 'member18@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"송○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000018', '{"sub":"ab000000-0000-4000-8000-000000000018","email":"member18@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000019', 'authenticated', 'authenticated', 'member19@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"김○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000019', '{"sub":"ab000000-0000-4000-8000-000000000019","email":"member19@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000020', 'authenticated', 'authenticated', 'member20@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"이○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000020', '{"sub":"ab000000-0000-4000-8000-000000000020","email":"member20@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000021', 'authenticated', 'authenticated', 'member21@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"박○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000021', '{"sub":"ab000000-0000-4000-8000-000000000021","email":"member21@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000022', 'authenticated', 'authenticated', 'member22@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"최○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000022', '{"sub":"ab000000-0000-4000-8000-000000000022","email":"member22@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000023', 'authenticated', 'authenticated', 'member23@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"정○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000023', '{"sub":"ab000000-0000-4000-8000-000000000023","email":"member23@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000024', 'authenticated', 'authenticated', 'member24@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"강○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000024', '{"sub":"ab000000-0000-4000-8000-000000000024","email":"member24@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000025', 'authenticated', 'authenticated', 'member25@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"조○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000025', '{"sub":"ab000000-0000-4000-8000-000000000025","email":"member25@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000026', 'authenticated', 'authenticated', 'member26@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"윤○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000026', '{"sub":"ab000000-0000-4000-8000-000000000026","email":"member26@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000027', 'authenticated', 'authenticated', 'member27@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"장○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000027', '{"sub":"ab000000-0000-4000-8000-000000000027","email":"member27@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000028', 'authenticated', 'authenticated', 'member28@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"임○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000028', '{"sub":"ab000000-0000-4000-8000-000000000028","email":"member28@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000029', 'authenticated', 'authenticated', 'member29@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"한○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000029', 'ab000000-0000-4000-8000-000000000029', '{"sub":"ab000000-0000-4000-8000-000000000029","email":"member29@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000030', 'authenticated', 'authenticated', 'member30@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"오○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000030', 'ab000000-0000-4000-8000-000000000030', '{"sub":"ab000000-0000-4000-8000-000000000030","email":"member30@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000031', 'authenticated', 'authenticated', 'member31@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"서○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000031', 'ab000000-0000-4000-8000-000000000031', '{"sub":"ab000000-0000-4000-8000-000000000031","email":"member31@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000032', 'authenticated', 'authenticated', 'member32@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"신○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000032', 'ab000000-0000-4000-8000-000000000032', '{"sub":"ab000000-0000-4000-8000-000000000032","email":"member32@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000033', 'authenticated', 'authenticated', 'member33@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"권○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000033', 'ab000000-0000-4000-8000-000000000033', '{"sub":"ab000000-0000-4000-8000-000000000033","email":"member33@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000034', 'authenticated', 'authenticated', 'member34@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"황○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000034', 'ab000000-0000-4000-8000-000000000034', '{"sub":"ab000000-0000-4000-8000-000000000034","email":"member34@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000035', 'authenticated', 'authenticated', 'member35@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"안○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000035', 'ab000000-0000-4000-8000-000000000035', '{"sub":"ab000000-0000-4000-8000-000000000035","email":"member35@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000036', 'authenticated', 'authenticated', 'member36@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"송○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000036', 'ab000000-0000-4000-8000-000000000036', '{"sub":"ab000000-0000-4000-8000-000000000036","email":"member36@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000037', 'authenticated', 'authenticated', 'member37@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"김○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000037', 'ab000000-0000-4000-8000-000000000037', '{"sub":"ab000000-0000-4000-8000-000000000037","email":"member37@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000038', 'authenticated', 'authenticated', 'member38@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"이○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000038', 'ab000000-0000-4000-8000-000000000038', '{"sub":"ab000000-0000-4000-8000-000000000038","email":"member38@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000039', 'authenticated', 'authenticated', 'member39@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"박○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000039', 'ab000000-0000-4000-8000-000000000039', '{"sub":"ab000000-0000-4000-8000-000000000039","email":"member39@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000040', 'authenticated', 'authenticated', 'member40@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"최○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000040', 'ab000000-0000-4000-8000-000000000040', '{"sub":"ab000000-0000-4000-8000-000000000040","email":"member40@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000041', 'authenticated', 'authenticated', 'member41@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"정○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000041', 'ab000000-0000-4000-8000-000000000041', '{"sub":"ab000000-0000-4000-8000-000000000041","email":"member41@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000042', 'authenticated', 'authenticated', 'member42@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"강○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000042', 'ab000000-0000-4000-8000-000000000042', '{"sub":"ab000000-0000-4000-8000-000000000042","email":"member42@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000043', 'authenticated', 'authenticated', 'member43@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"조○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000043', 'ab000000-0000-4000-8000-000000000043', '{"sub":"ab000000-0000-4000-8000-000000000043","email":"member43@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000044', 'authenticated', 'authenticated', 'member44@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"윤○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000044', 'ab000000-0000-4000-8000-000000000044', '{"sub":"ab000000-0000-4000-8000-000000000044","email":"member44@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000045', 'authenticated', 'authenticated', 'member45@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"장○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000045', 'ab000000-0000-4000-8000-000000000045', '{"sub":"ab000000-0000-4000-8000-000000000045","email":"member45@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000046', 'authenticated', 'authenticated', 'member46@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"임○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000046', 'ab000000-0000-4000-8000-000000000046', '{"sub":"ab000000-0000-4000-8000-000000000046","email":"member46@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000047', 'authenticated', 'authenticated', 'member47@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"한○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000047', 'ab000000-0000-4000-8000-000000000047', '{"sub":"ab000000-0000-4000-8000-000000000047","email":"member47@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000048', 'authenticated', 'authenticated', 'member48@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"오○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000048', 'ab000000-0000-4000-8000-000000000048', '{"sub":"ab000000-0000-4000-8000-000000000048","email":"member48@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000049', 'authenticated', 'authenticated', 'member049@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"최○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000049', 'ab000000-0000-4000-8000-000000000049', '{"sub":"ab000000-0000-4000-8000-000000000049","email":"member049@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000050', 'authenticated', 'authenticated', 'member050@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"한○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000050', 'ab000000-0000-4000-8000-000000000050', '{"sub":"ab000000-0000-4000-8000-000000000050","email":"member050@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000051', 'authenticated', 'authenticated', 'member051@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"송○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000051', 'ab000000-0000-4000-8000-000000000051', '{"sub":"ab000000-0000-4000-8000-000000000051","email":"member051@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000052', 'authenticated', 'authenticated', 'member052@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"조○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000052', 'ab000000-0000-4000-8000-000000000052', '{"sub":"ab000000-0000-4000-8000-000000000052","email":"member052@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000053', 'authenticated', 'authenticated', 'member053@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"신○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000053', 'ab000000-0000-4000-8000-000000000053', '{"sub":"ab000000-0000-4000-8000-000000000053","email":"member053@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000054', 'authenticated', 'authenticated', 'member054@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"박○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000054', 'ab000000-0000-4000-8000-000000000054', '{"sub":"ab000000-0000-4000-8000-000000000054","email":"member054@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000055', 'authenticated', 'authenticated', 'member055@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"임○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000055', 'ab000000-0000-4000-8000-000000000055', '{"sub":"ab000000-0000-4000-8000-000000000055","email":"member055@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000056', 'authenticated', 'authenticated', 'member056@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"안○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000056', 'ab000000-0000-4000-8000-000000000056', '{"sub":"ab000000-0000-4000-8000-000000000056","email":"member056@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000057', 'authenticated', 'authenticated', 'member057@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"강○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000057', 'ab000000-0000-4000-8000-000000000057', '{"sub":"ab000000-0000-4000-8000-000000000057","email":"member057@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000058', 'authenticated', 'authenticated', 'member058@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"서○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000058', 'ab000000-0000-4000-8000-000000000058', '{"sub":"ab000000-0000-4000-8000-000000000058","email":"member058@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000059', 'authenticated', 'authenticated', 'member059@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"이○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000059', 'ab000000-0000-4000-8000-000000000059', '{"sub":"ab000000-0000-4000-8000-000000000059","email":"member059@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000060', 'authenticated', 'authenticated', 'member060@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"장○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000060', 'ab000000-0000-4000-8000-000000000060', '{"sub":"ab000000-0000-4000-8000-000000000060","email":"member060@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000061', 'authenticated', 'authenticated', 'member061@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"황○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000061', 'ab000000-0000-4000-8000-000000000061', '{"sub":"ab000000-0000-4000-8000-000000000061","email":"member061@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000062', 'authenticated', 'authenticated', 'member062@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"정○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000062', 'ab000000-0000-4000-8000-000000000062', '{"sub":"ab000000-0000-4000-8000-000000000062","email":"member062@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000063', 'authenticated', 'authenticated', 'member063@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"오○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000063', 'ab000000-0000-4000-8000-000000000063', '{"sub":"ab000000-0000-4000-8000-000000000063","email":"member063@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000064', 'authenticated', 'authenticated', 'member064@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"김○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000064', 'ab000000-0000-4000-8000-000000000064', '{"sub":"ab000000-0000-4000-8000-000000000064","email":"member064@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000065', 'authenticated', 'authenticated', 'member065@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"윤○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000065', 'ab000000-0000-4000-8000-000000000065', '{"sub":"ab000000-0000-4000-8000-000000000065","email":"member065@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000066', 'authenticated', 'authenticated', 'member066@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"권○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000066', 'ab000000-0000-4000-8000-000000000066', '{"sub":"ab000000-0000-4000-8000-000000000066","email":"member066@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000067', 'authenticated', 'authenticated', 'member067@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"최○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000067', 'ab000000-0000-4000-8000-000000000067', '{"sub":"ab000000-0000-4000-8000-000000000067","email":"member067@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000068', 'authenticated', 'authenticated', 'member068@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"한○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000068', 'ab000000-0000-4000-8000-000000000068', '{"sub":"ab000000-0000-4000-8000-000000000068","email":"member068@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000069', 'authenticated', 'authenticated', 'member069@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"송○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000069', 'ab000000-0000-4000-8000-000000000069', '{"sub":"ab000000-0000-4000-8000-000000000069","email":"member069@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000070', 'authenticated', 'authenticated', 'member070@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"조○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000070', 'ab000000-0000-4000-8000-000000000070', '{"sub":"ab000000-0000-4000-8000-000000000070","email":"member070@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000071', 'authenticated', 'authenticated', 'member071@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"신○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000071', 'ab000000-0000-4000-8000-000000000071', '{"sub":"ab000000-0000-4000-8000-000000000071","email":"member071@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000072', 'authenticated', 'authenticated', 'member072@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"박○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000072', 'ab000000-0000-4000-8000-000000000072', '{"sub":"ab000000-0000-4000-8000-000000000072","email":"member072@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000073', 'authenticated', 'authenticated', 'member073@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"임○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000073', 'ab000000-0000-4000-8000-000000000073', '{"sub":"ab000000-0000-4000-8000-000000000073","email":"member073@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000074', 'authenticated', 'authenticated', 'member074@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"안○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000074', 'ab000000-0000-4000-8000-000000000074', '{"sub":"ab000000-0000-4000-8000-000000000074","email":"member074@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000075', 'authenticated', 'authenticated', 'member075@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"강○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000075', 'ab000000-0000-4000-8000-000000000075', '{"sub":"ab000000-0000-4000-8000-000000000075","email":"member075@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000076', 'authenticated', 'authenticated', 'member076@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"서○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000076', 'ab000000-0000-4000-8000-000000000076', '{"sub":"ab000000-0000-4000-8000-000000000076","email":"member076@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000077', 'authenticated', 'authenticated', 'member077@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"이○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000077', 'ab000000-0000-4000-8000-000000000077', '{"sub":"ab000000-0000-4000-8000-000000000077","email":"member077@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000078', 'authenticated', 'authenticated', 'member078@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"장○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000078', 'ab000000-0000-4000-8000-000000000078', '{"sub":"ab000000-0000-4000-8000-000000000078","email":"member078@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000079', 'authenticated', 'authenticated', 'member079@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"황○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000079', 'ab000000-0000-4000-8000-000000000079', '{"sub":"ab000000-0000-4000-8000-000000000079","email":"member079@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000080', 'authenticated', 'authenticated', 'member080@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"정○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000080', 'ab000000-0000-4000-8000-000000000080', '{"sub":"ab000000-0000-4000-8000-000000000080","email":"member080@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000081', 'authenticated', 'authenticated', 'member081@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"오○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000081', 'ab000000-0000-4000-8000-000000000081', '{"sub":"ab000000-0000-4000-8000-000000000081","email":"member081@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000082', 'authenticated', 'authenticated', 'member082@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"김○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000082', 'ab000000-0000-4000-8000-000000000082', '{"sub":"ab000000-0000-4000-8000-000000000082","email":"member082@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000083', 'authenticated', 'authenticated', 'member083@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"윤○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000083', 'ab000000-0000-4000-8000-000000000083', '{"sub":"ab000000-0000-4000-8000-000000000083","email":"member083@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000084', 'authenticated', 'authenticated', 'member084@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"권○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000084', 'ab000000-0000-4000-8000-000000000084', '{"sub":"ab000000-0000-4000-8000-000000000084","email":"member084@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000085', 'authenticated', 'authenticated', 'member085@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"최○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000085', 'ab000000-0000-4000-8000-000000000085', '{"sub":"ab000000-0000-4000-8000-000000000085","email":"member085@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000086', 'authenticated', 'authenticated', 'member086@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"한○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000086', 'ab000000-0000-4000-8000-000000000086', '{"sub":"ab000000-0000-4000-8000-000000000086","email":"member086@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000087', 'authenticated', 'authenticated', 'member087@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"송○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000087', 'ab000000-0000-4000-8000-000000000087', '{"sub":"ab000000-0000-4000-8000-000000000087","email":"member087@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000088', 'authenticated', 'authenticated', 'member088@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"조○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000088', 'ab000000-0000-4000-8000-000000000088', '{"sub":"ab000000-0000-4000-8000-000000000088","email":"member088@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000089', 'authenticated', 'authenticated', 'member089@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"신○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000089', 'ab000000-0000-4000-8000-000000000089', '{"sub":"ab000000-0000-4000-8000-000000000089","email":"member089@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000090', 'authenticated', 'authenticated', 'member090@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"박○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000090', 'ab000000-0000-4000-8000-000000000090', '{"sub":"ab000000-0000-4000-8000-000000000090","email":"member090@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000091', 'authenticated', 'authenticated', 'member091@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"임○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000091', 'ab000000-0000-4000-8000-000000000091', '{"sub":"ab000000-0000-4000-8000-000000000091","email":"member091@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000092', 'authenticated', 'authenticated', 'member092@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"안○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000092', 'ab000000-0000-4000-8000-000000000092', '{"sub":"ab000000-0000-4000-8000-000000000092","email":"member092@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000093', 'authenticated', 'authenticated', 'member093@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"강○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000093', 'ab000000-0000-4000-8000-000000000093', '{"sub":"ab000000-0000-4000-8000-000000000093","email":"member093@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000094', 'authenticated', 'authenticated', 'member094@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"서○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000094', 'ab000000-0000-4000-8000-000000000094', '{"sub":"ab000000-0000-4000-8000-000000000094","email":"member094@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000095', 'authenticated', 'authenticated', 'member095@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"이○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000095', 'ab000000-0000-4000-8000-000000000095', '{"sub":"ab000000-0000-4000-8000-000000000095","email":"member095@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000096', 'authenticated', 'authenticated', 'member096@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"장○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000096', 'ab000000-0000-4000-8000-000000000096', '{"sub":"ab000000-0000-4000-8000-000000000096","email":"member096@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000097', 'authenticated', 'authenticated', 'member097@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"황○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000097', 'ab000000-0000-4000-8000-000000000097', '{"sub":"ab000000-0000-4000-8000-000000000097","email":"member097@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000098', 'authenticated', 'authenticated', 'member098@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"정○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000098', 'ab000000-0000-4000-8000-000000000098', '{"sub":"ab000000-0000-4000-8000-000000000098","email":"member098@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000099', 'authenticated', 'authenticated', 'member099@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"오○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000099', 'ab000000-0000-4000-8000-000000000099', '{"sub":"ab000000-0000-4000-8000-000000000099","email":"member099@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000100', 'authenticated', 'authenticated', 'member100@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"김○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000100', 'ab000000-0000-4000-8000-000000000100', '{"sub":"ab000000-0000-4000-8000-000000000100","email":"member100@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000101', 'authenticated', 'authenticated', 'member101@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"윤○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000101', 'ab000000-0000-4000-8000-000000000101', '{"sub":"ab000000-0000-4000-8000-000000000101","email":"member101@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000102', 'authenticated', 'authenticated', 'member102@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"권○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000102', 'ab000000-0000-4000-8000-000000000102', '{"sub":"ab000000-0000-4000-8000-000000000102","email":"member102@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000103', 'authenticated', 'authenticated', 'member103@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"최○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000103', 'ab000000-0000-4000-8000-000000000103', '{"sub":"ab000000-0000-4000-8000-000000000103","email":"member103@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000104', 'authenticated', 'authenticated', 'member104@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"한○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000104', 'ab000000-0000-4000-8000-000000000104', '{"sub":"ab000000-0000-4000-8000-000000000104","email":"member104@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000105', 'authenticated', 'authenticated', 'member105@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"송○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000105', 'ab000000-0000-4000-8000-000000000105', '{"sub":"ab000000-0000-4000-8000-000000000105","email":"member105@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000106', 'authenticated', 'authenticated', 'member106@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"조○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000106', 'ab000000-0000-4000-8000-000000000106', '{"sub":"ab000000-0000-4000-8000-000000000106","email":"member106@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000107', 'authenticated', 'authenticated', 'member107@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"신○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000107', 'ab000000-0000-4000-8000-000000000107', '{"sub":"ab000000-0000-4000-8000-000000000107","email":"member107@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000108', 'authenticated', 'authenticated', 'member108@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"박○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000108', 'ab000000-0000-4000-8000-000000000108', '{"sub":"ab000000-0000-4000-8000-000000000108","email":"member108@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000109', 'authenticated', 'authenticated', 'member109@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"임○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000109', 'ab000000-0000-4000-8000-000000000109', '{"sub":"ab000000-0000-4000-8000-000000000109","email":"member109@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000110', 'authenticated', 'authenticated', 'member110@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"안○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000110', 'ab000000-0000-4000-8000-000000000110', '{"sub":"ab000000-0000-4000-8000-000000000110","email":"member110@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000111', 'authenticated', 'authenticated', 'member111@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"강○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000111', 'ab000000-0000-4000-8000-000000000111', '{"sub":"ab000000-0000-4000-8000-000000000111","email":"member111@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000112', 'authenticated', 'authenticated', 'member112@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"서○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000112', 'ab000000-0000-4000-8000-000000000112', '{"sub":"ab000000-0000-4000-8000-000000000112","email":"member112@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000113', 'authenticated', 'authenticated', 'member113@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"이○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000113', 'ab000000-0000-4000-8000-000000000113', '{"sub":"ab000000-0000-4000-8000-000000000113","email":"member113@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000114', 'authenticated', 'authenticated', 'member114@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"장○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000114', 'ab000000-0000-4000-8000-000000000114', '{"sub":"ab000000-0000-4000-8000-000000000114","email":"member114@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000115', 'authenticated', 'authenticated', 'member115@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"황○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000115', 'ab000000-0000-4000-8000-000000000115', '{"sub":"ab000000-0000-4000-8000-000000000115","email":"member115@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000116', 'authenticated', 'authenticated', 'member116@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"정○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000116', 'ab000000-0000-4000-8000-000000000116', '{"sub":"ab000000-0000-4000-8000-000000000116","email":"member116@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000117', 'authenticated', 'authenticated', 'member117@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"오○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000117', 'ab000000-0000-4000-8000-000000000117', '{"sub":"ab000000-0000-4000-8000-000000000117","email":"member117@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000118', 'authenticated', 'authenticated', 'member118@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"김○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000118', 'ab000000-0000-4000-8000-000000000118', '{"sub":"ab000000-0000-4000-8000-000000000118","email":"member118@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000119', 'authenticated', 'authenticated', 'member119@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"윤○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000119', 'ab000000-0000-4000-8000-000000000119', '{"sub":"ab000000-0000-4000-8000-000000000119","email":"member119@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000120', 'authenticated', 'authenticated', 'member120@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"권○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000120', 'ab000000-0000-4000-8000-000000000120', '{"sub":"ab000000-0000-4000-8000-000000000120","email":"member120@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000121', 'authenticated', 'authenticated', 'member121@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"최○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000121', 'ab000000-0000-4000-8000-000000000121', '{"sub":"ab000000-0000-4000-8000-000000000121","email":"member121@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000122', 'authenticated', 'authenticated', 'member122@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"한○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000122', 'ab000000-0000-4000-8000-000000000122', '{"sub":"ab000000-0000-4000-8000-000000000122","email":"member122@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000123', 'authenticated', 'authenticated', 'member123@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"송○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000123', 'ab000000-0000-4000-8000-000000000123', '{"sub":"ab000000-0000-4000-8000-000000000123","email":"member123@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000124', 'authenticated', 'authenticated', 'member124@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"조○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000124', 'ab000000-0000-4000-8000-000000000124', '{"sub":"ab000000-0000-4000-8000-000000000124","email":"member124@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000125', 'authenticated', 'authenticated', 'member125@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"신○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000125', 'ab000000-0000-4000-8000-000000000125', '{"sub":"ab000000-0000-4000-8000-000000000125","email":"member125@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000126', 'authenticated', 'authenticated', 'member126@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"박○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000126', 'ab000000-0000-4000-8000-000000000126', '{"sub":"ab000000-0000-4000-8000-000000000126","email":"member126@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000127', 'authenticated', 'authenticated', 'member127@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"임○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000127', 'ab000000-0000-4000-8000-000000000127', '{"sub":"ab000000-0000-4000-8000-000000000127","email":"member127@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', 'ab000000-0000-4000-8000-000000000128', 'authenticated', 'authenticated', 'member128@demo.linkle.test',
  extensions.crypt(encode(extensions.gen_random_bytes(24), 'hex'), extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{"display_name":"안○○"}'::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('ab000000-0000-4000-8000-000000000128', 'ab000000-0000-4000-8000-000000000128', '{"sub":"ab000000-0000-4000-8000-000000000128","email":"member128@demo.linkle.test","email_verified":true}'::jsonb, 'email', now(), now(), now())
on conflict do nothing;

-- schools (1)
insert into public.schools (id, name, campus, region, is_demo) values
  ('5c000000-0000-4000-8000-000000000001', '고려대학교', null, '서울', true)
on conflict do nothing;


-- 프로필 보강
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = '경영학', bio = '주말엔 골프, 평일 아침엔 러닝', intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -60) + time '10:00') at time zone 'Asia/Seoul'), display_name = '이지훈', is_demo = true where id = 'aa000000-0000-4000-8000-000000000001';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = '경제학', bio = '페어웨이 회장', intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -200) + time '10:00') at time zone 'Asia/Seoul'), display_name = '김도영', is_demo = true where id = 'aa000000-0000-4000-8000-000000000002';
update public.profiles set school_id = null, major = null, bio = '스윙랩 안암점 마케팅 담당', intent = 'business', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -120) + time '10:00') at time zone 'Asia/Seoul'), display_name = '최서은', is_demo = true where id = 'aa000000-0000-4000-8000-000000000003';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -300) + time '10:00') at time zone 'Asia/Seoul'), display_name = '운영 관리자', is_demo = true where id = 'aa000000-0000-4000-8000-000000000004';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -90) + time '12:00') at time zone 'Asia/Seoul'), display_name = '김○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000001';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -89) + time '12:00') at time zone 'Asia/Seoul'), display_name = '이○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000002';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -88) + time '12:00') at time zone 'Asia/Seoul'), display_name = '박○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000003';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -87) + time '12:00') at time zone 'Asia/Seoul'), display_name = '최○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000004';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -86) + time '12:00') at time zone 'Asia/Seoul'), display_name = '정○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000005';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -85) + time '12:00') at time zone 'Asia/Seoul'), display_name = '강○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000006';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -84) + time '12:00') at time zone 'Asia/Seoul'), display_name = '조○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000007';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -83) + time '12:00') at time zone 'Asia/Seoul'), display_name = '윤○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000008';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -82) + time '12:00') at time zone 'Asia/Seoul'), display_name = '장○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000009';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -81) + time '12:00') at time zone 'Asia/Seoul'), display_name = '임○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000010';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -80) + time '12:00') at time zone 'Asia/Seoul'), display_name = '한○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000011';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -79) + time '12:00') at time zone 'Asia/Seoul'), display_name = '오○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000012';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -78) + time '12:00') at time zone 'Asia/Seoul'), display_name = '서○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000013';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -77) + time '12:00') at time zone 'Asia/Seoul'), display_name = '신○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000014';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -76) + time '12:00') at time zone 'Asia/Seoul'), display_name = '권○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000015';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -75) + time '12:00') at time zone 'Asia/Seoul'), display_name = '황○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000016';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -74) + time '12:00') at time zone 'Asia/Seoul'), display_name = '안○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000017';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -73) + time '12:00') at time zone 'Asia/Seoul'), display_name = '송○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000018';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -72) + time '12:00') at time zone 'Asia/Seoul'), display_name = '김○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000019';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -71) + time '12:00') at time zone 'Asia/Seoul'), display_name = '이○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000020';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -70) + time '12:00') at time zone 'Asia/Seoul'), display_name = '박○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000021';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -69) + time '12:00') at time zone 'Asia/Seoul'), display_name = '최○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000022';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -68) + time '12:00') at time zone 'Asia/Seoul'), display_name = '정○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000023';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -67) + time '12:00') at time zone 'Asia/Seoul'), display_name = '강○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000024';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -66) + time '12:00') at time zone 'Asia/Seoul'), display_name = '조○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000025';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -65) + time '12:00') at time zone 'Asia/Seoul'), display_name = '윤○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000026';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -64) + time '12:00') at time zone 'Asia/Seoul'), display_name = '장○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000027';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -63) + time '12:00') at time zone 'Asia/Seoul'), display_name = '임○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000028';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -62) + time '12:00') at time zone 'Asia/Seoul'), display_name = '한○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000029';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -61) + time '12:00') at time zone 'Asia/Seoul'), display_name = '오○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000030';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -60) + time '12:00') at time zone 'Asia/Seoul'), display_name = '서○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000031';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -59) + time '12:00') at time zone 'Asia/Seoul'), display_name = '신○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000032';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -58) + time '12:00') at time zone 'Asia/Seoul'), display_name = '권○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000033';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -57) + time '12:00') at time zone 'Asia/Seoul'), display_name = '황○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000034';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -56) + time '12:00') at time zone 'Asia/Seoul'), display_name = '안○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000035';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -55) + time '12:00') at time zone 'Asia/Seoul'), display_name = '송○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000036';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -54) + time '12:00') at time zone 'Asia/Seoul'), display_name = '김○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000037';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -53) + time '12:00') at time zone 'Asia/Seoul'), display_name = '이○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000038';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -52) + time '12:00') at time zone 'Asia/Seoul'), display_name = '박○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000039';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -51) + time '12:00') at time zone 'Asia/Seoul'), display_name = '최○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000040';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -90) + time '12:00') at time zone 'Asia/Seoul'), display_name = '정○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000041';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -89) + time '12:00') at time zone 'Asia/Seoul'), display_name = '강○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000042';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -88) + time '12:00') at time zone 'Asia/Seoul'), display_name = '조○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000043';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -87) + time '12:00') at time zone 'Asia/Seoul'), display_name = '윤○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000044';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -86) + time '12:00') at time zone 'Asia/Seoul'), display_name = '장○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000045';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -85) + time '12:00') at time zone 'Asia/Seoul'), display_name = '임○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000046';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -84) + time '12:00') at time zone 'Asia/Seoul'), display_name = '한○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000047';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -83) + time '12:00') at time zone 'Asia/Seoul'), display_name = '오○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000048';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), display_name = '최○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000049';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -119) + time '12:00') at time zone 'Asia/Seoul'), display_name = '한○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000050';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -118) + time '12:00') at time zone 'Asia/Seoul'), display_name = '송○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000051';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), display_name = '조○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000052';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -116) + time '12:00') at time zone 'Asia/Seoul'), display_name = '신○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000053';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -115) + time '12:00') at time zone 'Asia/Seoul'), display_name = '박○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000054';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), display_name = '임○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000055';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -113) + time '12:00') at time zone 'Asia/Seoul'), display_name = '안○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000056';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -112) + time '12:00') at time zone 'Asia/Seoul'), display_name = '강○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000057';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -111) + time '12:00') at time zone 'Asia/Seoul'), display_name = '서○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000058';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -110) + time '12:00') at time zone 'Asia/Seoul'), display_name = '이○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000059';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -109) + time '12:00') at time zone 'Asia/Seoul'), display_name = '장○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000060';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -108) + time '12:00') at time zone 'Asia/Seoul'), display_name = '황○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000061';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -107) + time '12:00') at time zone 'Asia/Seoul'), display_name = '정○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000062';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -106) + time '12:00') at time zone 'Asia/Seoul'), display_name = '오○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000063';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -105) + time '12:00') at time zone 'Asia/Seoul'), display_name = '김○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000064';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -104) + time '12:00') at time zone 'Asia/Seoul'), display_name = '윤○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000065';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -103) + time '12:00') at time zone 'Asia/Seoul'), display_name = '권○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000066';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -102) + time '12:00') at time zone 'Asia/Seoul'), display_name = '최○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000067';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -101) + time '12:00') at time zone 'Asia/Seoul'), display_name = '한○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000068';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -100) + time '12:00') at time zone 'Asia/Seoul'), display_name = '송○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000069';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -99) + time '12:00') at time zone 'Asia/Seoul'), display_name = '조○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000070';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -98) + time '12:00') at time zone 'Asia/Seoul'), display_name = '신○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000071';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -97) + time '12:00') at time zone 'Asia/Seoul'), display_name = '박○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000072';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -96) + time '12:00') at time zone 'Asia/Seoul'), display_name = '임○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000073';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -95) + time '12:00') at time zone 'Asia/Seoul'), display_name = '안○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000074';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -94) + time '12:00') at time zone 'Asia/Seoul'), display_name = '강○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000075';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -93) + time '12:00') at time zone 'Asia/Seoul'), display_name = '서○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000076';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -92) + time '12:00') at time zone 'Asia/Seoul'), display_name = '이○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000077';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -91) + time '12:00') at time zone 'Asia/Seoul'), display_name = '장○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000078';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -90) + time '12:00') at time zone 'Asia/Seoul'), display_name = '황○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000079';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -89) + time '12:00') at time zone 'Asia/Seoul'), display_name = '정○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000080';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -88) + time '12:00') at time zone 'Asia/Seoul'), display_name = '오○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000081';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -87) + time '12:00') at time zone 'Asia/Seoul'), display_name = '김○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000082';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -86) + time '12:00') at time zone 'Asia/Seoul'), display_name = '윤○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000083';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -85) + time '12:00') at time zone 'Asia/Seoul'), display_name = '권○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000084';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -84) + time '12:00') at time zone 'Asia/Seoul'), display_name = '최○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000085';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -83) + time '12:00') at time zone 'Asia/Seoul'), display_name = '한○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000086';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -82) + time '12:00') at time zone 'Asia/Seoul'), display_name = '송○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000087';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -81) + time '12:00') at time zone 'Asia/Seoul'), display_name = '조○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000088';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -80) + time '12:00') at time zone 'Asia/Seoul'), display_name = '신○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000089';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -79) + time '12:00') at time zone 'Asia/Seoul'), display_name = '박○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000090';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -78) + time '12:00') at time zone 'Asia/Seoul'), display_name = '임○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000091';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -77) + time '12:00') at time zone 'Asia/Seoul'), display_name = '안○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000092';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -76) + time '12:00') at time zone 'Asia/Seoul'), display_name = '강○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000093';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -75) + time '12:00') at time zone 'Asia/Seoul'), display_name = '서○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000094';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -74) + time '12:00') at time zone 'Asia/Seoul'), display_name = '이○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000095';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -73) + time '12:00') at time zone 'Asia/Seoul'), display_name = '장○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000096';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -72) + time '12:00') at time zone 'Asia/Seoul'), display_name = '황○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000097';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -71) + time '12:00') at time zone 'Asia/Seoul'), display_name = '정○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000098';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -70) + time '12:00') at time zone 'Asia/Seoul'), display_name = '오○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000099';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -69) + time '12:00') at time zone 'Asia/Seoul'), display_name = '김○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000100';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -68) + time '12:00') at time zone 'Asia/Seoul'), display_name = '윤○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000101';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -67) + time '12:00') at time zone 'Asia/Seoul'), display_name = '권○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000102';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -66) + time '12:00') at time zone 'Asia/Seoul'), display_name = '최○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000103';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -65) + time '12:00') at time zone 'Asia/Seoul'), display_name = '한○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000104';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -64) + time '12:00') at time zone 'Asia/Seoul'), display_name = '송○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000105';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -63) + time '12:00') at time zone 'Asia/Seoul'), display_name = '조○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000106';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -62) + time '12:00') at time zone 'Asia/Seoul'), display_name = '신○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000107';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -61) + time '12:00') at time zone 'Asia/Seoul'), display_name = '박○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000108';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), display_name = '임○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000109';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -119) + time '12:00') at time zone 'Asia/Seoul'), display_name = '안○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000110';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -118) + time '12:00') at time zone 'Asia/Seoul'), display_name = '강○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000111';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), display_name = '서○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000112';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -116) + time '12:00') at time zone 'Asia/Seoul'), display_name = '이○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000113';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -115) + time '12:00') at time zone 'Asia/Seoul'), display_name = '장○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000114';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), display_name = '황○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000115';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -113) + time '12:00') at time zone 'Asia/Seoul'), display_name = '정○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000116';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -112) + time '12:00') at time zone 'Asia/Seoul'), display_name = '오○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000117';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -111) + time '12:00') at time zone 'Asia/Seoul'), display_name = '김○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000118';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -110) + time '12:00') at time zone 'Asia/Seoul'), display_name = '윤○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000119';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -109) + time '12:00') at time zone 'Asia/Seoul'), display_name = '권○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000120';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -108) + time '12:00') at time zone 'Asia/Seoul'), display_name = '최○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000121';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -107) + time '12:00') at time zone 'Asia/Seoul'), display_name = '한○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000122';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -106) + time '12:00') at time zone 'Asia/Seoul'), display_name = '송○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000123';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -105) + time '12:00') at time zone 'Asia/Seoul'), display_name = '조○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000124';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -104) + time '12:00') at time zone 'Asia/Seoul'), display_name = '신○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000125';
update public.profiles set school_id = null, major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -103) + time '12:00') at time zone 'Asia/Seoul'), display_name = '박○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000126';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -102) + time '12:00') at time zone 'Asia/Seoul'), display_name = '임○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000127';
update public.profiles set school_id = '5c000000-0000-4000-8000-000000000001', major = null, bio = null, intent = 'member', onboarded_at = ((((now() at time zone 'Asia/Seoul')::date + -101) + time '12:00') at time zone 'Asia/Seoul'), display_name = '안○○', is_demo = true where id = 'ab000000-0000-4000-8000-000000000128';

-- clubs (28)
insert into public.clubs (id, slug, name, short_description, description, school_id, is_intercollegiate, region, category, tags, visibility, is_recruiting, open_to_partnerships, founded_year, instagram_url, verification_status, is_demo, created_by) values
  ('c1000000-0000-4000-8000-000000000001', 'fairway-golf', '페어웨이', '서울 대학생 골프 연합동아리, 안암 기반', '고려대 학생을 중심으로 서울 대학생이 함께하는 골프 연합동아리입니다. 격주 스크린 정기 라운딩, 학기당 한 번 필드 라운딩을 진행합니다. 처음 채를 잡는 분도 운영진이 레슨 일정을 함께 잡아드려요.', '5c000000-0000-4000-8000-000000000001', true, '서울', 'sports', '{"골프","연합동아리","입문 환영"}', 'public', true, true, 2021, null, 'verified', true, 'aa000000-0000-4000-8000-000000000002'),
  ('c1000000-0000-4000-8000-000000000002', 'anam-fc', '안암 FC', '주 2회 풋살, 교내 리그 3연패', '화·목 저녁 교내 풋살장에서 정기 경기를 합니다. 학기마다 서울 지역 대학 교류전을 열고 있어요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'sports', '{"풋살","교류전"}', 'public', false, true, 2016, null, 'verified', true, 'ab000000-0000-4000-8000-000000000001'),
  ('c1000000-0000-4000-8000-000000000003', 'anam-dawn-run', '새벽달리기', '매주 수요일 아침 6시 반, 개운산 5km', '고려대 러닝크루입니다. 페이스별로 조를 나눠 개운산 둘레길을 달리고, 달리고 나면 다 같이 아침을 먹어요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'sports', '{"러닝","아침 루틴"}', 'public', true, true, 2022, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000002'),
  ('c1000000-0000-4000-8000-000000000004', 'seoul-howling', '하울링', '서울 대학생 연합 록밴드, 학기마다 정기공연', '보컬, 기타, 베이스, 드럼, 키보드 5개 파트로 활동합니다. 매 학기 말 홍대 공연장에서 정기공연을 열어요.', null, true, '서울', 'culture_arts', '{"밴드","공연"}', 'public', false, true, 1998, null, 'verified', true, 'ab000000-0000-4000-8000-000000000003'),
  ('c1000000-0000-4000-8000-000000000005', 'anam-bitdam', '빛담', '필름과 디지털을 오가는 사진 동아리', '월 1회 출사와 학기말 사진전을 엽니다. 카메라가 없어도 동아리 장비를 빌려 쓸 수 있어요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'culture_arts', '{"사진","출사","전시"}', 'public', true, true, 2009, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000004'),
  ('c1000000-0000-4000-8000-000000000006', 'anam-invest', '안암 투자연구회', '기업 분석 세미나와 모의투자 대회', '매주 산업·기업 분석 세미나를 진행하고, 학기마다 리서치 리포트를 발간합니다.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'academic', '{"금융","세미나","리서치"}', 'public', true, false, 2012, null, 'verified', true, 'ab000000-0000-4000-8000-000000000005'),
  ('c1000000-0000-4000-8000-000000000007', 'seoul-dice', '주사위', '금요일 저녁마다 열리는 보드게임 연합 모임', '전략 게임부터 파티 게임까지 200여 종을 보유하고 있어요. 매주 금요일 저녁 안암역 근처 모임 공간에서 만납니다.', null, true, '서울', 'hobby', '{"보드게임"}', 'public', true, true, 2015, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000006'),
  ('c1000000-0000-4000-8000-000000000008', 'anam-ongi', '온기', '지역 아동센터 학습 멘토링 봉사', '성북구 지역아동센터 세 곳과 협력해 주 1회 학습 멘토링을 합니다. 방학에는 캠프를 운영해요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'volunteer', '{"봉사","멘토링"}', 'public', true, true, 2011, null, 'verified', true, 'ab000000-0000-4000-8000-000000000007'),
  ('c1000000-0000-4000-8000-000000000009', 'anam-second-serve', '세컨드서브', '주 3회 아침 테니스, 입문 레슨반 운영', '월·수·금 아침 7시에 교내 코트에서 칩니다. 라켓이 없어도 첫 달은 동아리 라켓을 빌려 드려요. 학기마다 입문반과 랠리반을 나눠 운영합니다.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'sports', '{"테니스","입문 환영","아침 운동"}', 'public', true, true, 2014, null, 'verified', true, 'ab000000-0000-4000-8000-000000000049'),
  ('c1000000-0000-4000-8000-000000000010', 'seoul-groove', '그루브', '서울 대학생 스트릿댄스 연합, 힙합·걸스힙합·팝핀', '장르별 팀으로 나눠 주 2회 연습하고, 학기 말에 쇼케이스를 엽니다. 처음 춤추는 분을 위한 기초반이 따로 있어요.', null, true, '서울', 'culture_arts', '{"스트릿댄스","쇼케이스","연합동아리"}', 'public', true, true, 2017, null, 'verified', true, 'ab000000-0000-4000-8000-000000000050'),
  ('c1000000-0000-4000-8000-000000000011', 'anam-launchpad', '론치패드', '아이디어를 MVP까지, 고려대 창업 학회', '학기마다 3~4팀이 문제 정의부터 MVP, 사용자 인터뷰까지 진행합니다. 격주로 현직 창업가 특강과 데모데이를 엽니다.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'academic', '{"창업","MVP","데모데이"}', 'public', true, true, 2019, null, 'verified', true, 'ab000000-0000-4000-8000-000000000051'),
  ('c1000000-0000-4000-8000-000000000012', 'anam-bookmark', '책갈피', '한 달에 한 권, 목요일 밤 독서 모임', '매달 함께 고른 책 한 권을 읽고 목요일 저녁에 이야기를 나눕니다. 다 못 읽어도 와서 듣기만 해도 괜찮아요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'hobby', '{"독서","토론","소모임"}', 'public', true, true, 2020, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000052'),
  ('c1000000-0000-4000-8000-000000000013', 'seoul-hold', '홀드', '실내 볼더링 연합, 화·토 정기 등반', '서울 실내 암장을 돌며 볼더링을 합니다. 처음 오시면 운영진이 기본 동작과 낙법부터 알려드려요.', null, true, '서울', 'sports', '{"클라이밍","볼더링"}', 'public', true, true, 2021, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000053'),
  ('c1000000-0000-4000-8000-000000000014', 'anam-mulgyeol', '물결', '평일 저녁 수영, 마스터즈 대회 출전', '화·목 저녁 교내 수영장에서 레인을 나눠 훈련합니다. 매년 봄 대학 마스터즈 대회에 나갑니다.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'sports', '{"수영","대회"}', 'public', false, true, 2008, null, 'verified', true, 'ab000000-0000-4000-8000-000000000054'),
  ('c1000000-0000-4000-8000-000000000015', 'seoul-pedal', '페달', '주말 한강·북악 라이딩 연합', '토요일 아침 한강 코스, 일요일 북악스카이웨이 코스를 번갈아 달립니다. 속도별로 조를 나눠 안전하게 움직여요.', null, true, '서울', 'sports', '{"자전거","라이딩","주말"}', 'public', true, true, 2018, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000055'),
  ('c1000000-0000-4000-8000-000000000016', 'anam-sudam', '수담', '바둑·오목 친목 모임, 초보 환영', '학생회관 동아리방에서 매주 화요일 저녁에 둡니다. 규칙만 알면 누구나 함께할 수 있어요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'hobby', '{"바둑","친목"}', 'public', true, false, 2003, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000056'),
  ('c1000000-0000-4000-8000-000000000017', 'anam-ullim', '울림', '혼성 합창단, 학기마다 정기 연주회', '소프라노·알토·테너·베이스 네 파트로 매주 두 번 연습합니다. 연말에는 교내 성탄 연주회를 열어요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'culture_arts', '{"합창","연주회"}', 'public', false, true, 1995, null, 'verified', true, 'ab000000-0000-4000-8000-000000000057'),
  ('c1000000-0000-4000-8000-000000000018', 'anam-filmlog', '필름로그', '영화 보고 이야기하고, 단편도 찍어요', '격주로 영화를 함께 보고 이야기하는 감상반과, 학기마다 단편 한 편을 찍는 제작반이 있습니다.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'culture_arts', '{"영화","단편 제작"}', 'public', true, true, 2016, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000058'),
  ('c1000000-0000-4000-8000-000000000019', 'anam-commit', '커밋', '웹·앱 개발 프로젝트 동아리', '기초 스터디와 팀 프로젝트로 나눠 활동합니다. 학기 말에는 프로젝트 발표회와 24시간 해커톤을 엽니다.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'academic', '{"개발","해커톤","프로젝트"}', 'public', true, true, 2015, null, 'verified', true, 'ab000000-0000-4000-8000-000000000059'),
  ('c1000000-0000-4000-8000-000000000020', 'anam-nongaek', '논객', '매주 수요일 정책 토론', '시사 주제로 찬반을 나눠 토론하고, 학기마다 대학 토론대회에 나갑니다.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'academic', '{"토론","시사"}', 'public', true, false, 2010, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000060'),
  ('c1000000-0000-4000-8000-000000000021', 'seoul-banjuk', '반죽', '공유 주방에서 굽는 베이킹 연합', '한 달에 두 번 공유 주방을 빌려 빵과 쿠키를 굽고, 남은 건 지역 아동센터에 나눕니다.', null, true, '서울', 'hobby', '{"베이킹","나눔"}', 'public', true, true, 2022, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000061'),
  ('c1000000-0000-4000-8000-000000000022', 'anam-neungseon', '능선', '격주 토요일 서울 근교 산행', '북한산·관악산·도봉산 등 서울 근교 산을 격주로 오릅니다. 방학에는 1박 2일 산행을 갑니다.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'sports', '{"등산","주말"}', 'public', true, true, 2007, null, 'verified', true, 'ab000000-0000-4000-8000-000000000062'),
  ('c1000000-0000-4000-8000-000000000023', 'anam-shuttle', '셔틀', '화·목 저녁 배드민턴, 교내 대회 주최', '체육관 코트 6면을 빌려 급수별로 경기합니다. 학기마다 교내 배드민턴 대회를 직접 엽니다.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'sports', '{"배드민턴","교내 대회"}', 'public', true, true, 2005, null, 'verified', true, 'ab000000-0000-4000-8000-000000000063'),
  ('c1000000-0000-4000-8000-000000000024', 'seoul-jupging', '줍깅', '달리며 쓰레기 줍는 플로깅 연합', '한 달에 두 번 성북천·청계천을 걷거나 뛰며 쓰레기를 줍습니다. 모은 양은 사진으로 기록해요.', null, true, '서울', 'volunteer', '{"플로깅","환경"}', 'public', true, true, 2021, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000064'),
  ('c1000000-0000-4000-8000-000000000025', 'anam-daon', '다온', '유기동물 보호소 산책·청소 봉사', '격주 일요일에 경기 북부 보호소를 찾아 산책과 청소를 돕습니다. 이동은 함께 대절 차량으로 해요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'volunteer', '{"유기동물","봉사"}', 'public', true, true, 2019, null, 'verified', true, 'ab000000-0000-4000-8000-000000000065'),
  ('c1000000-0000-4000-8000-000000000026', 'anam-talk-lounge', '토크라운지', '교환학생과 함께하는 영어 회화 모임', '매주 금요일 오후 교환학생과 섞여 주제별 대화를 나눕니다. 실력보다 꾸준히 나오는 게 중요해요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'academic', '{"영어","교류"}', 'public', true, true, 2018, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000066'),
  ('c1000000-0000-4000-8000-000000000027', 'seoul-moderato', '모데라토', '재즈 앙상블 연합, 분기마다 클럽 공연', '피아노·베이스·드럼·관악 파트가 모여 스탠더드 곡을 연주합니다. 분기마다 작은 재즈 클럽에서 공연해요.', null, true, '서울', 'culture_arts', '{"재즈","합주"}', 'public', false, true, 2012, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000067'),
  ('c1000000-0000-4000-8000-000000000028', 'anam-hansot', '한솥', '자취생을 위한 한 끼 요리 모임', '자취하면서 해 먹기 좋은 요리를 같이 만들고 나눠 먹습니다. 레시피는 모아서 공유해요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'hobby', '{"요리","자취"}', 'public', true, true, 2023, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000068')
on conflict do nothing;


-- club_memberships (425)
insert into public.club_memberships (id, club_id, user_id, role, status, joined_at, decided_at, message) values
  ('cb000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'aa000000-0000-4000-8000-000000000002', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000025', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000030', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000004', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000035', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000040', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000045', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000007', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000002', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000007', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000009', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000012', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000017', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000011', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000022', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000012', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000027', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000032', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000014', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000037', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000042', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -111) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -111) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000047', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -108) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -108) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000017', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000004', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -105) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -105) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000018', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000009', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -102) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -102) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000014', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -99) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -99) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000020', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000019', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -96) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -96) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000021', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000024', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -93) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -93) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000029', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -90) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -90) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000023', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000034', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -87) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -87) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000024', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000001', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000020', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000025', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000027', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000030', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000035', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000029', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000040', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000045', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000031', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000002', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000032', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000007', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000033', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000012', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000034', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000017', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000035', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000022', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000036', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000027', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000037', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000032', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000038', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000037', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -111) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -111) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000039', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000042', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -108) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -108) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000040', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000047', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -105) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -105) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000041', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000004', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -102) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -102) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000042', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000009', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -99) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -99) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000043', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000002', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000044', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000029', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000045', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000034', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000046', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000039', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000047', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000044', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000048', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000001', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000049', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000006', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000050', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000011', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000051', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000016', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000052', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000021', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000053', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000026', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000054', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000031', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000055', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000036', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000056', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000041', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000057', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000046', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -111) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -111) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000058', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000003', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000059', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000004', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000060', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000009', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000061', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000014', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000062', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000019', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000063', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000024', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000064', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000029', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000065', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000034', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000066', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000039', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000067', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000044', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000068', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000004', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000069', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000042', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000070', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000047', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000071', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000009', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000072', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000014', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000073', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000019', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000074', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000024', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000075', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000029', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000076', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000034', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000077', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000039', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000078', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000044', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000079', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000001', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000080', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000006', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000081', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000005', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000082', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000013', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000083', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000018', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000084', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000023', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000085', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000028', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000086', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000033', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000087', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000038', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000088', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000043', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000089', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000048', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000090', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000010', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000091', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000015', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000092', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000020', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000093', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000025', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -117) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000094', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000030', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000095', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000035', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -111) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -111) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000096', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000040', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -108) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -108) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000097', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000045', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -105) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -105) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000098', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000006', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000099', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000029', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000100', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000034', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000101', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000039', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000102', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000044', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000103', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000001', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000104', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000011', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000105', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000016', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000106', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000021', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000107', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000007', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -180) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000108', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000006', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000109', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000011', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -147) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000110', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000016', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000111', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000021', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -141) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000112', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000026', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000113', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000031', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -135) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000114', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000036', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000115', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000041', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -129) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000116', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000046', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000117', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000003', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -123) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000118', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000008', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000119', 'c1000000-0000-4000-8000-000000000001', 'aa000000-0000-4000-8000-000000000001', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -55) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -55) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000120', 'c1000000-0000-4000-8000-000000000003', 'aa000000-0000-4000-8000-000000000001', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -40) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -40) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000121', 'c1000000-0000-4000-8000-000000000005', 'aa000000-0000-4000-8000-000000000001', 'member', 'pending', null, null, '필름 카메라 입문하고 싶어요!'),
  ('cb000000-0000-4000-8000-000000000122', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000049', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000123', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000080', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000124', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000087', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000125', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000094', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000126', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000101', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000127', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000108', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000128', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000115', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000129', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000122', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000130', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000001', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000131', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000008', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000132', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000015', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000133', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000022', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000134', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000029', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000135', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000036', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000136', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000043', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000137', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000078', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000138', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000085', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000139', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000092', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000140', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000099', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000141', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000106', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -124) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -124) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000142', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000083', 'member', 'pending', null, null, '활동 일정 보고 신청했어요. 잘 부탁드려요!'),
  ('cb000000-0000-4000-8000-000000000143', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000050', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000144', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000078', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000145', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000089', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000146', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000100', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000147', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000111', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000148', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000122', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000149', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000005', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000150', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000016', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000151', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000027', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000152', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000038', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000153', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000077', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000154', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000088', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000155', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000099', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000156', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000110', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000157', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000121', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000158', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000004', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000159', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000015', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000160', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000026', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000161', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000037', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000162', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000048', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -124) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -124) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000163', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000087', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -122) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -122) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000164', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000098', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000165', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000109', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -118) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -118) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000166', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000120', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -116) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -116) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000167', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000003', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000168', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000014', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -112) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -112) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000169', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000051', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000170', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000029', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000171', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000042', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000172', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000083', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000173', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000096', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000174', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000109', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000175', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000122', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000176', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000007', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000177', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000020', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000178', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000033', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000179', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000046', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000180', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000087', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000181', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000100', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000182', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000113', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000183', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000126', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000184', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000011', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000185', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000024', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000186', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000037', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000187', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000052', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000188', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000011', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000189', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000018', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000190', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000025', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000191', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000032', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000192', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000039', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000193', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000046', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000194', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000081', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000195', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000088', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000196', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000095', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000197', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000102', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000198', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000053', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000199', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000081', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000200', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000092', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000201', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000103', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000202', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000114', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000203', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000125', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000204', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000008', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000205', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000019', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000206', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000030', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000207', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000041', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000208', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000080', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000209', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000091', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000210', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000102', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000211', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000113', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000212', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000124', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000213', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000084', 'member', 'pending', null, null, '활동 일정 보고 신청했어요. 잘 부탁드려요!'),
  ('cb000000-0000-4000-8000-000000000214', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000054', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000215', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000002', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000216', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000015', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000217', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000028', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000218', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000041', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000219', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000082', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000220', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000095', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000221', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000108', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000222', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000121', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000223', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000006', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000224', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000019', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000225', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000032', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000226', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000045', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000227', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000055', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000228', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000004', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000229', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000011', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000230', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000018', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000231', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000025', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000232', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000032', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000233', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000039', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000234', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000046', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000235', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000081', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000236', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000088', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000237', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000095', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000238', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000102', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000239', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000109', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000240', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000116', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000241', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000123', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000242', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000002', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000243', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000009', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000244', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000056', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000245', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000003', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000246', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000014', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000247', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000025', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000248', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000036', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000249', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000047', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000250', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000086', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000251', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000057', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000252', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000096', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000253', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000109', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000254', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000122', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000255', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000007', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000256', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000020', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000257', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000033', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000258', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000046', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000259', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000087', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000260', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000100', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000261', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000113', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000262', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000126', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000263', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000011', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000264', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000024', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000265', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000037', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000266', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000078', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000267', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000091', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000268', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000104', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000269', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000117', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000270', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000002', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -124) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -124) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000271', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000015', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -122) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -122) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000272', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000028', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000273', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000041', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -118) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -118) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000274', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000058', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000275', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000097', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000276', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000104', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000277', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000111', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000278', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000118', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000279', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000125', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000280', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000004', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000281', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000011', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000282', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000018', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000283', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000025', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000284', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000032', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000285', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000039', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000286', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000046', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000287', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000081', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000288', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000059', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000289', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000035', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000290', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000046', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000291', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000085', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000292', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000096', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000293', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000107', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000294', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000118', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000295', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000001', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000296', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000012', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000297', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000023', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000298', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000034', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000299', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000045', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000300', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000084', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000301', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000095', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000302', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000106', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000303', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000117', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000304', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000128', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000305', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000011', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000306', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000022', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000307', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000033', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -124) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -124) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000308', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000044', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -122) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -122) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000309', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000060', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000310', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000029', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000311', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000042', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000312', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000083', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000313', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000096', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000314', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000109', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000315', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000122', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000316', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000007', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000317', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000020', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000318', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000033', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000319', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000061', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000320', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000025', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000321', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000032', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000322', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000039', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000323', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000046', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000324', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000081', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000325', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000088', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000326', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000095', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000327', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000102', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000328', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000109', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000329', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000116', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000330', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000123', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000331', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000028', 'member', 'pending', null, null, '활동 일정 보고 신청했어요. 잘 부탁드려요!'),
  ('cb000000-0000-4000-8000-000000000332', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000062', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000333', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000081', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000334', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000092', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000335', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000103', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000336', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000114', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000337', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000125', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000338', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000008', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000339', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000019', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000340', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000030', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000341', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000041', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000342', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000080', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000343', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000091', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000344', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000102', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000345', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000113', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000346', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000124', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000347', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000007', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000348', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000063', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000349', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000027', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000350', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000040', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000351', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000081', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000352', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000094', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000353', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000107', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000354', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000120', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000355', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000005', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000356', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000018', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000357', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000031', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000358', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000044', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000359', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000085', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000360', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000098', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000361', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000111', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -136) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000362', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000124', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -134) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000363', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000009', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -132) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000364', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000022', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -130) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000365', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000035', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -128) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000366', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000048', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -126) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000367', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000089', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -124) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -124) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000368', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000102', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -122) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -122) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000369', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000115', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -120) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000370', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000128', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -118) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -118) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000371', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000013', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -116) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -116) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000372', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000026', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -114) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000373', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000064', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000374', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000095', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000375', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000102', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000376', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000109', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000377', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000116', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000378', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000123', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000379', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000002', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000380', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000009', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000381', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000016', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000382', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000023', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000383', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000030', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000384', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000037', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000385', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000044', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -138) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000386', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000065', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000387', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000096', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000388', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000107', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000389', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000118', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000390', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000001', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000391', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000012', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000392', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000023', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000393', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000034', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000394', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000045', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000395', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000099', 'member', 'pending', null, null, '활동 일정 보고 신청했어요. 잘 부탁드려요!'),
  ('cb000000-0000-4000-8000-000000000396', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000066', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000397', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000005', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000398', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000018', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000399', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000031', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000400', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000044', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000401', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000085', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000402', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000098', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000403', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000111', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000404', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000124', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000405', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000009', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000406', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000022', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -142) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000407', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000035', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -140) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000408', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000067', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000409', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000042', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000410', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000077', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000411', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000084', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000412', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000091', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000413', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000098', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000414', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000105', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000415', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000112', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000416', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000119', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -146) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000417', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000126', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -144) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000418', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000068', 'owner', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -200) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000419', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000125', 'manager', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -160) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000420', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000008', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -158) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000421', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000019', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -156) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000422', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000030', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -154) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000423', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000041', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -152) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000424', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000080', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -150) + time '12:00') at time zone 'Asia/Seoul'), default),
  ('cb000000-0000-4000-8000-000000000425', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000091', 'member', 'approved', ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -148) + time '12:00') at time zone 'Asia/Seoul'), default)
on conflict do nothing;


-- businesses (13)
insert into public.businesses (id, slug, name, short_description, description, category, region, address, website_url, instagram_url, open_to_partnerships, verification_status, is_demo, created_by) values
  ('b1000000-0000-4000-8000-000000000001', 'swinglab-anam', '스윙랩 스크린골프', '안암역 인근 스크린골프·레슨 스튜디오', '최신 시뮬레이터 8개 타석과 레슨 타석을 운영합니다. 대학생 단체 이용 시 평일 낮 시간대를 우대합니다.', 'venue_space', '서울', '서울 성북구 안암동 (데모 주소)', null, null, true, 'verified', true, 'aa000000-0000-4000-8000-000000000003'),
  ('b1000000-0000-4000-8000-000000000002', 'morning-brew', '모닝브루 커피', '안암 캠퍼스 앞 스페셜티 로스터리 카페', '직접 로스팅한 원두로 커피를 내립니다. 동아리 회의·스터디 단체 예약을 받아요.', 'food_beverage', '서울', null, null, null, true, 'verified', true, 'ab000000-0000-4000-8000-000000000041'),
  ('b1000000-0000-4000-8000-000000000003', 'fiton-protein', '핏온 프로틴', '운동하는 대학생을 위한 단백질 음료', '저당 단백질 음료와 프로틴 바를 만듭니다. 운동 동아리 대상 시음 협찬을 진행합니다.', 'health_fitness', '서울', null, null, null, true, 'pending', true, 'ab000000-0000-4000-8000-000000000042'),
  ('b1000000-0000-4000-8000-000000000004', 'on-the-court', '온더코트', '팀 유니폼·트레이닝복 제작 브랜드', '동아리 단체복과 유니폼을 제작합니다. 디자인 시안은 무료로 받아볼 수 있어요.', 'sports_leisure', '서울', null, null, null, true, 'verified', true, 'ab000000-0000-4000-8000-000000000043'),
  ('b1000000-0000-4000-8000-000000000005', 'book-and-note', '북앤노트', '대학가 문구·인쇄 전문점', '포스터, 리플렛, 현수막 인쇄와 문구류를 취급합니다. 동아리 홍보물 인쇄 할인을 제공합니다.', 'education_books', '서울', null, null, null, true, 'unverified', true, 'ab000000-0000-4000-8000-000000000044'),
  ('b1000000-0000-4000-8000-000000000006', 'haru-hanki', '하루한끼', '단체 도시락·케이터링', '20인 이상 단체 도시락과 행사 케이터링을 준비합니다. 봉사·행사 동아리 협찬 경험이 많아요.', 'food_beverage', '서울', null, null, null, true, 'verified', true, 'ab000000-0000-4000-8000-000000000045'),
  ('b1000000-0000-4000-8000-000000000007', 'green-court', '그린코트 실내테니스', '안암 실내 테니스 코트·레슨', '실내 하드코트 2면을 운영합니다. 평일 오전 시간대 동아리 단체 이용을 환영해요.', 'sports_leisure', '서울', null, null, null, true, 'verified', true, 'ab000000-0000-4000-8000-000000000069'),
  ('b1000000-0000-4000-8000-000000000008', 'move-studio', '무브 댄스스튜디오', '거울·음향 갖춘 연습실 대관', '30평 연습실 두 곳을 시간 단위로 빌려드립니다. 공연 준비 동아리 야간 대관 문의가 많아요.', 'venue_space', '서울', null, null, null, true, 'verified', true, 'ab000000-0000-4000-8000-000000000070'),
  ('b1000000-0000-4000-8000-000000000009', 'moimteo-anam', '모임터 안암', '세미나룸·스터디룸 대관', '8인·20인 세미나룸과 빔프로젝터를 갖췄습니다. 학회·스터디 정기 모임 장소로 많이 찾으세요.', 'venue_space', '서울', null, null, null, true, 'unverified', true, 'ab000000-0000-4000-8000-000000000071'),
  ('b1000000-0000-4000-8000-000000000010', 'book-afternoon', '책방 오후', '음료를 파는 동네 책방', '인문·에세이 위주 동네 책방이에요. 작은 테이블 공간에서 독서 모임을 열 수 있습니다.', 'education_books', '서울', null, null, null, true, 'unverified', true, 'ab000000-0000-4000-8000-000000000072'),
  ('b1000000-0000-4000-8000-000000000011', 'boulderie', '볼더리 클라이밍', '초보 친화 실내 볼더링장', '초보 코스가 넉넉한 볼더링장입니다. 첫 방문 단체에는 강습과 장비 대여를 묶어 드려요.', 'sports_leisure', '서울', null, null, null, true, 'verified', true, 'ab000000-0000-4000-8000-000000000073'),
  ('b1000000-0000-4000-8000-000000000012', 'bread-lab', '브레드랩', '당일 구운 빵과 구움과자', '매일 아침 구운 빵을 팝니다. 동아리 행사 간식 단체 주문을 받아요.', 'food_beverage', '서울', null, null, null, true, 'verified', true, 'ab000000-0000-4000-8000-000000000074'),
  ('b1000000-0000-4000-8000-000000000013', 'pixel-lab', '픽셀랩', '노트북·모니터 단기 대여', '노트북, 모니터, 촬영 장비를 하루 단위로 빌려드립니다. 해커톤·발표회 장비 대여가 많아요.', 'it_electronics', '서울', null, null, null, true, 'unverified', true, 'ab000000-0000-4000-8000-000000000075')
on conflict do nothing;


-- business_memberships (13)
insert into public.business_memberships (id, business_id, user_id, role) values
  ('bb000000-0000-4000-8000-000000000001', 'b1000000-0000-4000-8000-000000000001', 'aa000000-0000-4000-8000-000000000003', 'owner'),
  ('bb000000-0000-4000-8000-000000000002', 'b1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000041', 'owner'),
  ('bb000000-0000-4000-8000-000000000003', 'b1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000042', 'owner'),
  ('bb000000-0000-4000-8000-000000000004', 'b1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000043', 'owner'),
  ('bb000000-0000-4000-8000-000000000005', 'b1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000044', 'owner'),
  ('bb000000-0000-4000-8000-000000000006', 'b1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000045', 'owner'),
  ('bb000000-0000-4000-8000-000000000007', 'b1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000069', 'owner'),
  ('bb000000-0000-4000-8000-000000000008', 'b1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000070', 'owner'),
  ('bb000000-0000-4000-8000-000000000009', 'b1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000071', 'owner'),
  ('bb000000-0000-4000-8000-000000000010', 'b1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000072', 'owner'),
  ('bb000000-0000-4000-8000-000000000011', 'b1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000073', 'owner'),
  ('bb000000-0000-4000-8000-000000000012', 'b1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000074', 'owner'),
  ('bb000000-0000-4000-8000-000000000013', 'b1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000075', 'owner')
on conflict do nothing;


-- campaigns (14)
insert into public.campaigns (id, business_id, type, title, summary, description, offer_items, offer_value_krw, quantity, target_categories, target_regions, min_members, target_participants, sns_posts_required, product_photos_required, slots, apply_deadline, activity_start, activity_end, status, is_demo, created_by) values
  ('ca000000-0000-4000-8000-000000000001', 'b1000000-0000-4000-8000-000000000001', 'venue_partnership', '겨울방학 골프 동아리 정기 라운딩 대관', '평일 낮 4시간 단체 대관 40% 할인, 레슨 프로 1회 무료 클리닉', '겨울방학 동안 정기 라운딩을 진행할 골프 동아리를 찾습니다. 평일 오전 10시~오후 4시 사이 4시간 단체 대관을 40% 할인하고, 첫 회차에는 레슨 프로 클리닉을 무료로 제공합니다.

활동 후 단체 사진과 SNS 게시물 2건을 부탁드립니다.', '단체 대관 40% 할인 + 1회 무료 클리닉', 360000, null, '{"sports"}', '{"서울"}', 10, 16, 2, 0, 3, ((now() at time zone 'Asia/Seoul')::date + 24), ((now() at time zone 'Asia/Seoul')::date + 10), ((now() at time zone 'Asia/Seoul')::date + 70), 'open', true, 'aa000000-0000-4000-8000-000000000003'),
  ('ca000000-0000-4000-8000-000000000002', 'b1000000-0000-4000-8000-000000000003', 'product_sponsorship', '운동 동아리 단백질 음료 시음 협찬', '정기 운동 날 참여 인원만큼 단백질 음료 제공 (최대 40병)', '러닝·풋살·헬스 등 운동 동아리의 정기 활동에 단백질 음료를 제공합니다. 활동 당일 Bump 참여 인원을 기준으로 수량을 정산합니다.', '핏온 저당 프로틴 음료', 120000, 40, '{"sports"}', '{}', 8, 20, 1, 3, 10, ((now() at time zone 'Asia/Seoul')::date + 30), ((now() at time zone 'Asia/Seoul')::date + 7), ((now() at time zone 'Asia/Seoul')::date + 60), 'open', true, 'ab000000-0000-4000-8000-000000000042'),
  ('ca000000-0000-4000-8000-000000000003', 'b1000000-0000-4000-8000-000000000004', 'product_sponsorship', '동아리 단체복 제작비 30% 지원', '15벌 이상 제작 시 30% 지원, 로고 자수 무료', '새 학기 단체복을 준비하는 동아리를 지원합니다. 제작 후 단체 사진과 착용 후기 게시물을 부탁드려요.', '단체복 제작비 30% 지원', null, null, '{"sports","culture_arts","hobby"}', '{}', 15, null, 1, 2, 8, ((now() at time zone 'Asia/Seoul')::date + 40), ((now() at time zone 'Asia/Seoul')::date + 14), ((now() at time zone 'Asia/Seoul')::date + 90), 'open', true, 'ab000000-0000-4000-8000-000000000043'),
  ('ca000000-0000-4000-8000-000000000004', 'b1000000-0000-4000-8000-000000000002', 'venue_partnership', '시험기간 스터디룸 무료 대관', '평일 저녁 2층 스터디룸(12인) 무료 대관, 음료 1인 1잔 주문', '학술·스터디 동아리의 세미나 장소로 2층 스터디룸을 무료로 빌려드립니다.', '스터디룸 무료 대관', 50000, null, '{"academic","hobby"}', '{"서울"}', 5, 10, 1, 0, 6, ((now() at time zone 'Asia/Seoul')::date + 18), ((now() at time zone 'Asia/Seoul')::date + 3), ((now() at time zone 'Asia/Seoul')::date + 45), 'open', true, 'ab000000-0000-4000-8000-000000000041'),
  ('ca000000-0000-4000-8000-000000000005', 'b1000000-0000-4000-8000-000000000005', 'product_sponsorship', '공연·전시 홍보물 인쇄 협찬', 'A2 포스터 30장 + 리플렛 300부 무료 인쇄', '정기공연이나 전시를 준비하는 문화예술 동아리의 홍보물 인쇄를 지원합니다.', 'A2 포스터 30장, 리플렛 300부', 210000, 1, '{"culture_arts"}', '{"서울"}', null, null, 1, 1, 4, ((now() at time zone 'Asia/Seoul')::date + 21), ((now() at time zone 'Asia/Seoul')::date + 7), ((now() at time zone 'Asia/Seoul')::date + 60), 'open', true, 'ab000000-0000-4000-8000-000000000044'),
  ('ca000000-0000-4000-8000-000000000006', 'b1000000-0000-4000-8000-000000000006', 'product_sponsorship', '봉사활동 날 점심 도시락 지원', '봉사 동아리 활동일 도시락 최대 30개', '지역 봉사활동을 하는 동아리에 활동일 점심 도시락을 지원합니다.', '단체 도시락', 240000, 30, '{"volunteer"}', '{"서울"}', 8, 20, 1, 2, 5, ((now() at time zone 'Asia/Seoul')::date + 35), ((now() at time zone 'Asia/Seoul')::date + 10), ((now() at time zone 'Asia/Seoul')::date + 80), 'open', true, 'ab000000-0000-4000-8000-000000000045'),
  ('ca000000-0000-4000-8000-000000000007', 'b1000000-0000-4000-8000-000000000001', 'venue_partnership', '가을학기 골프 동아리 입문 클리닉', '신입 부원 대상 입문 클리닉 2회 무료', '가을학기 신입 부원 대상 입문 클리닉 캠페인 (마감)', '입문 클리닉 2회', 200000, null, '{"sports"}', '{"서울"}', 10, 12, 1, 0, 2, ((now() at time zone 'Asia/Seoul')::date + -60), ((now() at time zone 'Asia/Seoul')::date + -90), ((now() at time zone 'Asia/Seoul')::date + -40), 'closed', true, 'aa000000-0000-4000-8000-000000000003'),
  ('ca000000-0000-4000-8000-000000000008', 'b1000000-0000-4000-8000-000000000007', 'venue_partnership', '평일 오전 테니스 코트 동아리 대관', '평일 오전 7~10시 코트 2면 대관 50% 할인', '평일 오전 시간에 정기 연습을 하는 테니스 동아리를 찾습니다. 코트 2면을 3시간 단위로 빌려드리고, 첫 달은 볼 박스를 무료로 드립니다.', '코트 대관 50% 할인 + 첫 달 볼 무료', 240000, null, '{"sports"}', '{"서울"}', 8, 12, 1, 1, 2, ((now() at time zone 'Asia/Seoul')::date + 3), ((now() at time zone 'Asia/Seoul')::date + 7), ((now() at time zone 'Asia/Seoul')::date + 60), 'open', true, 'ab000000-0000-4000-8000-000000000069'),
  ('ca000000-0000-4000-8000-000000000009', 'b1000000-0000-4000-8000-000000000008', 'venue_partnership', '공연 준비 동아리 야간 연습실 지원', '밤 10시 이후 연습실 월 4회 무료 대관', '쇼케이스·정기공연을 준비하는 동아리에 야간 연습실을 무료로 빌려드립니다. 공연 영상에 연습실 이름을 함께 소개해 주세요.', '야간 연습실 월 4회 무료', 200000, null, '{"culture_arts"}', '{"서울"}', 10, 15, 2, 0, 3, ((now() at time zone 'Asia/Seoul')::date + 12), ((now() at time zone 'Asia/Seoul')::date + 5), ((now() at time zone 'Asia/Seoul')::date + 45), 'open', true, 'ab000000-0000-4000-8000-000000000070'),
  ('ca000000-0000-4000-8000-000000000010', 'b1000000-0000-4000-8000-000000000009', 'venue_partnership', '학회 정기 세미나 공간 지원', '20인 세미나룸 학기 중 주 1회 30% 할인', '학기 중 매주 같은 시간에 세미나를 여는 학회·스터디를 찾습니다. 빔프로젝터와 화이트보드를 함께 쓰실 수 있어요.', '20인 세미나룸 30% 할인', 150000, null, '{"academic"}', '{"서울"}', 10, 14, 1, 0, 4, ((now() at time zone 'Asia/Seoul')::date + 5), ((now() at time zone 'Asia/Seoul')::date + 10), ((now() at time zone 'Asia/Seoul')::date + 100), 'open', true, 'ab000000-0000-4000-8000-000000000071'),
  ('ca000000-0000-4000-8000-000000000011', 'b1000000-0000-4000-8000-000000000010', 'product_sponsorship', '독서 모임 이달의 책 지원', '모임 인원만큼 이달의 책 20% 할인, 음료 1잔 무료', '책방에서 독서 모임을 여는 동아리에 이달의 책 할인과 음료를 드립니다. 모임 후기를 책방 계정에 태그해 주세요.', '이달의 책 20% 할인 + 음료 1잔', 80000, 12, '{"hobby","academic"}', '{"서울"}', 5, 8, 1, 2, 2, ((now() at time zone 'Asia/Seoul')::date + 20), ((now() at time zone 'Asia/Seoul')::date + 4), ((now() at time zone 'Asia/Seoul')::date + 40), 'open', true, 'ab000000-0000-4000-8000-000000000072'),
  ('ca000000-0000-4000-8000-000000000012', 'b1000000-0000-4000-8000-000000000011', 'venue_partnership', '첫 볼더링 단체 체험', '강습 1시간 + 암벽화 대여 포함 1일권 40% 할인', '클라이밍을 처음 해보는 동아리도 환영합니다. 강사가 기본 동작을 알려드리고 장비는 모두 빌려드려요.', '강습 포함 1일권 40% 할인', 180000, null, '{"sports","hobby"}', '{"서울"}', 6, 10, 1, 2, 5, ((now() at time zone 'Asia/Seoul')::date + 26), ((now() at time zone 'Asia/Seoul')::date + 3), ((now() at time zone 'Asia/Seoul')::date + 50), 'open', true, 'ab000000-0000-4000-8000-000000000073'),
  ('ca000000-0000-4000-8000-000000000013', 'b1000000-0000-4000-8000-000000000012', 'product_sponsorship', '동아리 행사 간식 빵 협찬', '행사 참여 인원만큼 구움과자 세트 제공 (최대 30인분)', '정기공연, 발표회, 봉사 등 동아리 행사 간식을 지원합니다. 수량은 행사 당일 Bump 참여 인원으로 맞춰요.', '구움과자 세트', 90000, 30, '{}', '{"서울"}', 8, 20, 1, 2, 6, ((now() at time zone 'Asia/Seoul')::date + 9), ((now() at time zone 'Asia/Seoul')::date + 5), ((now() at time zone 'Asia/Seoul')::date + 45), 'open', true, 'ab000000-0000-4000-8000-000000000074'),
  ('ca000000-0000-4000-8000-000000000014', 'b1000000-0000-4000-8000-000000000013', 'product_sponsorship', '해커톤·발표회 장비 대여 지원', '노트북 10대·모니터 5대 1일 무료 대여', '해커톤이나 프로젝트 발표회를 여는 동아리에 장비를 하루 빌려드립니다. 반납 상태 확인 후 다음 행사에도 이어서 지원할 수 있어요.', '노트북 10대 + 모니터 5대 1일 대여', 300000, 15, '{"academic"}', '{"서울"}', 10, 20, 1, 3, 2, ((now() at time zone 'Asia/Seoul')::date + 15), ((now() at time zone 'Asia/Seoul')::date + 14), ((now() at time zone 'Asia/Seoul')::date + 70), 'open', true, 'ab000000-0000-4000-8000-000000000075')
on conflict do nothing;


-- partnerships (8)
insert into public.partnerships (id, club_id, business_id, campaign_id, type, title, message, initiated_by, initiated_user_id, status, confirmed_at, is_demo) values
  ('da000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'b1000000-0000-4000-8000-000000000001', 'ca000000-0000-4000-8000-000000000001', 'venue_partnership', '페어웨이 × 스윙랩 겨울 정기 라운딩', '격주 화요일 오후에 16명 내외로 정기 라운딩을 진행하고 싶습니다.', 'club', 'aa000000-0000-4000-8000-000000000002', 'in_progress', ((((now() at time zone 'Asia/Seoul')::date + -12) + time '15:00') at time zone 'Asia/Seoul'), true),
  ('da000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000003', 'b1000000-0000-4000-8000-000000000003', 'ca000000-0000-4000-8000-000000000002', 'product_sponsorship', '새벽달리기 × 핏온 러닝데이 시음', '수요일 아침 러닝 후에 시음 행사를 함께하면 좋겠습니다.', 'business', 'ab000000-0000-4000-8000-000000000042', 'proposed', default, true),
  ('da000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000002', 'b1000000-0000-4000-8000-000000000004', 'ca000000-0000-4000-8000-000000000003', 'product_sponsorship', '안암 FC × 온더코트 유니폼', '교류전용 원정 유니폼 20벌 제작을 희망합니다.', 'club', 'ab000000-0000-4000-8000-000000000001', 'negotiating', default, true),
  ('da000000-0000-4000-8000-000000000004', 'c1000000-0000-4000-8000-000000000009', 'b1000000-0000-4000-8000-000000000007', 'ca000000-0000-4000-8000-000000000008', 'venue_partnership', '세컨드서브 × 그린코트 아침 정기 연습', '월·수·금 아침 7시부터 12명 정도 연습하려고 합니다.', 'club', 'ab000000-0000-4000-8000-000000000049', 'proposed', default, true),
  ('da000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000010', 'b1000000-0000-4000-8000-000000000008', 'ca000000-0000-4000-8000-000000000009', 'venue_partnership', '그루브 × 무브 쇼케이스 야간 연습', '겨울 쇼케이스까지 매주 목요일 밤에 쓰고 싶어요.', 'club', 'ab000000-0000-4000-8000-000000000050', 'confirmed', ((((now() at time zone 'Asia/Seoul')::date + -3) + time '18:00') at time zone 'Asia/Seoul'), true),
  ('da000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000011', 'b1000000-0000-4000-8000-000000000013', 'ca000000-0000-4000-8000-000000000014', 'product_sponsorship', '론치패드 × 픽셀랩 데모데이 장비', '학기 말 데모데이 발표 장비를 빌리고 싶습니다.', 'club', 'ab000000-0000-4000-8000-000000000051', 'negotiating', default, true),
  ('da000000-0000-4000-8000-000000000007', 'c1000000-0000-4000-8000-000000000012', 'b1000000-0000-4000-8000-000000000010', 'ca000000-0000-4000-8000-000000000011', 'product_sponsorship', '책갈피 × 책방 오후 이달의 책', '목요일 저녁 모임을 책방에서 열고 싶어요.', 'business', 'ab000000-0000-4000-8000-000000000072', 'proposed', default, true),
  ('da000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000013', 'b1000000-0000-4000-8000-000000000011', 'ca000000-0000-4000-8000-000000000012', 'venue_partnership', '홀드 × 볼더리 신입 체험', '신입 부원 체험 날로 쓰고 싶습니다.', 'club', 'ab000000-0000-4000-8000-000000000053', 'declined', default, true)
on conflict do nothing;


-- partnership_terms (10)
insert into public.partnership_terms (id, partnership_id, version, proposed_by, proposed_user_id, status, sponsored_items, quantity, sponsorship_value_krw, activity_date, target_participants, sns_posts_required, product_photos_required, other_conditions, submission_deadline, note, responded_user_id, responded_at) values
  ('de000000-0000-4000-8000-000000000001', 'da000000-0000-4000-8000-000000000001', 1, 'club', 'aa000000-0000-4000-8000-000000000002', 'accepted', '평일 4시간 단체 대관 40% 할인 + 첫 회 무료 클리닉', null, 360000, ((now() at time zone 'Asia/Seoul')::date + -5), 16, 2, 0, '단체 사진 1장 이상, 매장 태그 포함', ((now() at time zone 'Asia/Seoul')::date + 20), null, 'aa000000-0000-4000-8000-000000000003', ((((now() at time zone 'Asia/Seoul')::date + -12) + time '15:00') at time zone 'Asia/Seoul')),
  ('de000000-0000-4000-8000-000000000002', 'da000000-0000-4000-8000-000000000002', 1, 'business', 'ab000000-0000-4000-8000-000000000042', 'proposed', '핏온 저당 프로틴 음료', 25, 75000, ((now() at time zone 'Asia/Seoul')::date + 9), 20, 1, 3, null, ((now() at time zone 'Asia/Seoul')::date + 16), null, null, null),
  ('de000000-0000-4000-8000-000000000003', 'da000000-0000-4000-8000-000000000003', 1, 'club', 'ab000000-0000-4000-8000-000000000001', 'superseded', '원정 유니폼 20벌 제작비 30% 지원', 20, null, ((now() at time zone 'Asia/Seoul')::date + 25), 18, 1, 2, null, ((now() at time zone 'Asia/Seoul')::date + 40), null, 'ab000000-0000-4000-8000-000000000043', ((((now() at time zone 'Asia/Seoul')::date + -2) + time '11:00') at time zone 'Asia/Seoul')),
  ('de000000-0000-4000-8000-000000000004', 'da000000-0000-4000-8000-000000000003', 2, 'business', 'ab000000-0000-4000-8000-000000000043', 'proposed', '원정 유니폼 20벌 제작비 30% 지원 + 등번호 무료', 20, null, ((now() at time zone 'Asia/Seoul')::date + 25), 18, 2, 2, '교류전 단체 사진에 유니폼 착용', ((now() at time zone 'Asia/Seoul')::date + 40), 'SNS 게시물을 2건으로 부탁드려요.', null, null),
  ('de000000-0000-4000-8000-000000000005', 'da000000-0000-4000-8000-000000000004', 1, 'club', 'ab000000-0000-4000-8000-000000000049', 'proposed', '평일 오전 코트 2면 50% 할인 + 첫 달 볼 무료', null, 240000, ((now() at time zone 'Asia/Seoul')::date + 8), 12, 1, 1, null, ((now() at time zone 'Asia/Seoul')::date + 18), null, null, null),
  ('de000000-0000-4000-8000-000000000006', 'da000000-0000-4000-8000-000000000005', 1, 'club', 'ab000000-0000-4000-8000-000000000050', 'accepted', '목요일 밤 연습실 월 4회 무료', null, 200000, ((now() at time zone 'Asia/Seoul')::date + 6), 15, 2, 0, '쇼케이스 영상 설명에 연습실 이름 표기', ((now() at time zone 'Asia/Seoul')::date + 16), null, 'ab000000-0000-4000-8000-000000000070', ((((now() at time zone 'Asia/Seoul')::date + -3) + time '18:00') at time zone 'Asia/Seoul')),
  ('de000000-0000-4000-8000-000000000007', 'da000000-0000-4000-8000-000000000006', 1, 'club', 'ab000000-0000-4000-8000-000000000051', 'superseded', '노트북 10대 + 모니터 5대 1일 대여', 15, 300000, ((now() at time zone 'Asia/Seoul')::date + 18), 20, 1, 3, null, ((now() at time zone 'Asia/Seoul')::date + 28), null, 'ab000000-0000-4000-8000-000000000075', ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:00') at time zone 'Asia/Seoul')),
  ('de000000-0000-4000-8000-000000000008', 'da000000-0000-4000-8000-000000000006', 2, 'business', 'ab000000-0000-4000-8000-000000000075', 'proposed', '노트북 8대 + 모니터 5대 1일 대여', 13, 260000, ((now() at time zone 'Asia/Seoul')::date + 18), 20, 1, 3, '반납 시 상태 확인서 작성', ((now() at time zone 'Asia/Seoul')::date + 28), '노트북은 8대까지 가능해요. 대신 모니터는 그대로 드릴게요.', null, null),
  ('de000000-0000-4000-8000-000000000009', 'da000000-0000-4000-8000-000000000007', 1, 'business', 'ab000000-0000-4000-8000-000000000072', 'proposed', '이달의 책 20% 할인 + 음료 1잔', 10, 70000, ((now() at time zone 'Asia/Seoul')::date + 6), 8, 1, 2, null, ((now() at time zone 'Asia/Seoul')::date + 16), null, null, null),
  ('de000000-0000-4000-8000-000000000010', 'da000000-0000-4000-8000-000000000008', 1, 'club', 'ab000000-0000-4000-8000-000000000053', 'proposed', '강습 포함 1일권 40% 할인', null, 180000, ((now() at time zone 'Asia/Seoul')::date + 4), 10, 1, 2, null, ((now() at time zone 'Asia/Seoul')::date + 14), null, null, null)
on conflict do nothing;


-- events (35)
insert into public.events (id, club_id, partnership_id, title, description, starts_at, ends_at, place_name, visibility, is_demo, created_by) values
  ('e1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', null, '정기 스크린 라운딩 (1차)', null, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '18:00') at time zone 'Asia/Seoul'), '스윙랩 안암점', 'public', true, 'aa000000-0000-4000-8000-000000000002'),
  ('e1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', null, '정기 스크린 라운딩 (2차)', null, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '18:00') at time zone 'Asia/Seoul'), '스윙랩 안암점', 'public', true, 'aa000000-0000-4000-8000-000000000002'),
  ('e1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'da000000-0000-4000-8000-000000000001', '스윙랩 제휴 라운딩 1회차', '무료 클리닉 포함', ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '15:00') at time zone 'Asia/Seoul'), '스윙랩 안암점', 'public', true, 'aa000000-0000-4000-8000-000000000002'),
  ('e1000000-0000-4000-8000-000000000004', 'c1000000-0000-4000-8000-000000000001', 'da000000-0000-4000-8000-000000000001', '스윙랩 제휴 라운딩 2회차', null, ((((now() at time zone 'Asia/Seoul')::date + 9) + time '11:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 9) + time '15:00') at time zone 'Asia/Seoul'), '스윙랩 안암점', 'public', true, 'aa000000-0000-4000-8000-000000000002'),
  ('e1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', null, '수요 새벽 5km', null, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '07:30') at time zone 'Asia/Seoul'), '개운산 둘레길 입구', 'public', true, 'ab000000-0000-4000-8000-000000000002'),
  ('e1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', null, '수요 아침 랠리', null, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '09:00') at time zone 'Asia/Seoul'), '교내 테니스장', 'public', true, 'ab000000-0000-4000-8000-000000000049'),
  ('e1000000-0000-4000-8000-000000000007', 'c1000000-0000-4000-8000-000000000009', null, '금요 아침 입문반', null, ((((now() at time zone 'Asia/Seoul')::date + 2) + time '07:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 2) + time '09:00') at time zone 'Asia/Seoul'), '교내 테니스장', 'public', true, 'ab000000-0000-4000-8000-000000000049'),
  ('e1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', null, '쇼케이스 팀 연습', null, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '22:00') at time zone 'Asia/Seoul'), '안암 연습실', 'public', true, 'ab000000-0000-4000-8000-000000000050'),
  ('e1000000-0000-4000-8000-000000000009', 'c1000000-0000-4000-8000-000000000010', 'da000000-0000-4000-8000-000000000005', '무브 제휴 야간 연습 1회차', null, ((((now() at time zone 'Asia/Seoul')::date + 6) + time '22:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 6) + time '23:00') at time zone 'Asia/Seoul'), '안암 연습실', 'public', true, 'ab000000-0000-4000-8000-000000000050'),
  ('e1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', null, '데모데이 리허설', null, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '21:00') at time zone 'Asia/Seoul'), '안암 세미나실', 'public', true, 'ab000000-0000-4000-8000-000000000051'),
  ('e1000000-0000-4000-8000-000000000011', 'c1000000-0000-4000-8000-000000000011', null, '현직 창업가 특강', null, ((((now() at time zone 'Asia/Seoul')::date + 5) + time '19:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 5) + time '21:30') at time zone 'Asia/Seoul'), '안암 세미나실', 'public', true, 'ab000000-0000-4000-8000-000000000051'),
  ('e1000000-0000-4000-8000-000000000012', 'c1000000-0000-4000-8000-000000000012', null, '12월 책 모임', null, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '21:30') at time zone 'Asia/Seoul'), '안암 북카페', 'public', true, 'ab000000-0000-4000-8000-000000000052'),
  ('e1000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000013', null, '토요 볼더링', null, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '16:00') at time zone 'Asia/Seoul'), '안암 실내 암장', 'public', true, 'ab000000-0000-4000-8000-000000000053'),
  ('e1000000-0000-4000-8000-000000000014', 'c1000000-0000-4000-8000-000000000013', null, '화요 저녁 등반', null, ((((now() at time zone 'Asia/Seoul')::date + 3) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 3) + time '21:00') at time zone 'Asia/Seoul'), '안암 실내 암장', 'public', true, 'ab000000-0000-4000-8000-000000000053'),
  ('e1000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000014', null, '목요 레인 훈련', null, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '21:00') at time zone 'Asia/Seoul'), '교내 수영장', 'public', true, 'ab000000-0000-4000-8000-000000000054'),
  ('e1000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000015', null, '한강 라이딩 40km', null, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '10:00') at time zone 'Asia/Seoul'), '안암역 2번 출구 앞', 'public', true, 'ab000000-0000-4000-8000-000000000055'),
  ('e1000000-0000-4000-8000-000000000017', 'c1000000-0000-4000-8000-000000000015', null, '북악 라이딩', null, ((((now() at time zone 'Asia/Seoul')::date + 4) + time '08:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 4) + time '10:00') at time zone 'Asia/Seoul'), '안암역 2번 출구 앞', 'public', true, 'ab000000-0000-4000-8000-000000000055'),
  ('e1000000-0000-4000-8000-000000000018', 'c1000000-0000-4000-8000-000000000016', null, '화요 대국', null, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '20:30') at time zone 'Asia/Seoul'), '학생회관 동아리방', 'public', true, 'ab000000-0000-4000-8000-000000000056'),
  ('e1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', null, '성탄 연주회 리허설', null, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:00') at time zone 'Asia/Seoul'), '음악관 연습실', 'public', true, 'ab000000-0000-4000-8000-000000000057'),
  ('e1000000-0000-4000-8000-000000000020', 'c1000000-0000-4000-8000-000000000017', null, '성탄 연주회', null, ((((now() at time zone 'Asia/Seoul')::date + 10) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 10) + time '21:00') at time zone 'Asia/Seoul'), '음악관 연습실', 'public', true, 'ab000000-0000-4000-8000-000000000057'),
  ('e1000000-0000-4000-8000-000000000021', 'c1000000-0000-4000-8000-000000000018', null, '감상반 상영회', null, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -8) + time '21:00') at time zone 'Asia/Seoul'), '인문관 시청각실', 'public', true, 'ab000000-0000-4000-8000-000000000058'),
  ('e1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', null, '프로젝트 중간 발표', null, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '21:00') at time zone 'Asia/Seoul'), '공학관 실습실', 'public', true, 'ab000000-0000-4000-8000-000000000059'),
  ('e1000000-0000-4000-8000-000000000023', 'c1000000-0000-4000-8000-000000000019', null, '24시간 해커톤', null, ((((now() at time zone 'Asia/Seoul')::date + 12) + time '10:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 12) + time '12:00') at time zone 'Asia/Seoul'), '공학관 실습실', 'public', true, 'ab000000-0000-4000-8000-000000000059'),
  ('e1000000-0000-4000-8000-000000000024', 'c1000000-0000-4000-8000-000000000020', null, '수요 정책 토론', null, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '20:30') at time zone 'Asia/Seoul'), '법학관 세미나실', 'public', true, 'ab000000-0000-4000-8000-000000000060'),
  ('e1000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000021', null, '크리스마스 쿠키 굽기', null, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '16:00') at time zone 'Asia/Seoul'), '안암 공유 주방', 'public', true, 'ab000000-0000-4000-8000-000000000061'),
  ('e1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', null, '북한산 백운대 산행', null, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '10:30') at time zone 'Asia/Seoul'), '정릉 탐방지원센터', 'public', true, 'ab000000-0000-4000-8000-000000000062'),
  ('e1000000-0000-4000-8000-000000000027', 'c1000000-0000-4000-8000-000000000022', null, '관악산 연주대 산행', null, ((((now() at time zone 'Asia/Seoul')::date + 7) + time '08:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 7) + time '10:30') at time zone 'Asia/Seoul'), '정릉 탐방지원센터', 'public', true, 'ab000000-0000-4000-8000-000000000062'),
  ('e1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', null, '화요 급수별 경기', null, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '21:00') at time zone 'Asia/Seoul'), '교내 체육관', 'public', true, 'ab000000-0000-4000-8000-000000000063'),
  ('e1000000-0000-4000-8000-000000000029', 'c1000000-0000-4000-8000-000000000023', null, '교내 대회 예선', null, ((((now() at time zone 'Asia/Seoul')::date + 8) + time '13:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 8) + time '15:00') at time zone 'Asia/Seoul'), '교내 체육관', 'public', true, 'ab000000-0000-4000-8000-000000000063'),
  ('e1000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000024', null, '성북천 플로깅', null, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '12:00') at time zone 'Asia/Seoul'), '성북천 산책로', 'public', true, 'ab000000-0000-4000-8000-000000000064'),
  ('e1000000-0000-4000-8000-000000000031', 'c1000000-0000-4000-8000-000000000025', null, '보호소 산책 봉사', null, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '11:00') at time zone 'Asia/Seoul'), '안암역 3번 출구 앞', 'public', true, 'ab000000-0000-4000-8000-000000000065'),
  ('e1000000-0000-4000-8000-000000000032', 'c1000000-0000-4000-8000-000000000025', null, '보호소 청소 봉사', null, ((((now() at time zone 'Asia/Seoul')::date + 7) + time '09:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 7) + time '11:00') at time zone 'Asia/Seoul'), '안암역 3번 출구 앞', 'public', true, 'ab000000-0000-4000-8000-000000000065'),
  ('e1000000-0000-4000-8000-000000000033', 'c1000000-0000-4000-8000-000000000026', null, '금요 토크라운지', null, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:00') at time zone 'Asia/Seoul'), '국제관 라운지', 'public', true, 'ab000000-0000-4000-8000-000000000066'),
  ('e1000000-0000-4000-8000-000000000034', 'c1000000-0000-4000-8000-000000000027', null, '분기 공연 합주', null, ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -9) + time '22:00') at time zone 'Asia/Seoul'), '안암 합주실', 'public', true, 'ab000000-0000-4000-8000-000000000067'),
  ('e1000000-0000-4000-8000-000000000035', 'c1000000-0000-4000-8000-000000000028', null, '자취 반찬 만들기', null, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '20:00') at time zone 'Asia/Seoul'), '안암 공유 주방', 'public', true, 'ab000000-0000-4000-8000-000000000068')
on conflict do nothing;


-- bump_sessions (35)
insert into public.bump_sessions (id, club_id, event_id, partnership_id, title, place_name, center_lat, center_lng, radius_m, max_accuracy_m, opens_at, closes_at, expected_participants, status, started_at, ended_at, is_demo, created_by) values
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'e1000000-0000-4000-8000-000000000001', null, '정기 스크린 라운딩 (1차)', '스윙랩 안암점', 37.5864, 127.0291, 100, 100, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '13:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '15:00') at time zone 'Asia/Seoul'), 16, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -26) + time '13:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '15:00') at time zone 'Asia/Seoul'), true, 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'e1000000-0000-4000-8000-000000000002', null, '정기 스크린 라운딩 (2차)', '스윙랩 안암점', 37.5864, 127.0291, 100, 100, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '13:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '15:00') at time zone 'Asia/Seoul'), 16, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -12) + time '13:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '15:00') at time zone 'Asia/Seoul'), true, 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'e1000000-0000-4000-8000-000000000003', 'da000000-0000-4000-8000-000000000001', '스윙랩 제휴 라운딩 1회차', '스윙랩 안암점', 37.5864, 127.0291, 100, 100, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '10:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '12:00') at time zone 'Asia/Seoul'), 16, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -5) + time '10:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '12:00') at time zone 'Asia/Seoul'), true, 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000004', 'c1000000-0000-4000-8000-000000000001', 'e1000000-0000-4000-8000-000000000004', 'da000000-0000-4000-8000-000000000001', '스윙랩 제휴 라운딩 2회차', '스윙랩 안암점', 37.5864, 127.0291, 100, 100, ((((now() at time zone 'Asia/Seoul')::date + 9) + time '10:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 9) + time '12:00') at time zone 'Asia/Seoul'), 16, 'scheduled', null, null, true, 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'e1000000-0000-4000-8000-000000000005', null, '수요 새벽 5km', '개운산 둘레길 입구', 37.5925, 127.0255, 150, 100, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:20') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '07:00') at time zone 'Asia/Seoul'), 12, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:20') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '07:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'e1000000-0000-4000-8000-000000000006', null, '수요 아침 랠리', '교내 테니스장', 37.5836, 127.02665, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '08:00') at time zone 'Asia/Seoul'), 14, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '08:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000049'),
  ('f1000000-0000-4000-8000-000000000007', 'c1000000-0000-4000-8000-000000000009', 'e1000000-0000-4000-8000-000000000007', null, '금요 아침 입문반', '교내 테니스장', 37.5836, 127.02665, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + 2) + time '07:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 2) + time '08:00') at time zone 'Asia/Seoul'), 14, 'scheduled', null, null, true, 'ab000000-0000-4000-8000-000000000049'),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'e1000000-0000-4000-8000-000000000008', null, '쇼케이스 팀 연습', '안암 연습실', 37.5847, 127.02795, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '21:00') at time zone 'Asia/Seoul'), 18, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '21:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000050'),
  ('f1000000-0000-4000-8000-000000000009', 'c1000000-0000-4000-8000-000000000010', 'e1000000-0000-4000-8000-000000000009', 'da000000-0000-4000-8000-000000000005', '무브 제휴 야간 연습 1회차', '안암 연습실', 37.5847, 127.02795, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + 6) + time '22:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 6) + time '23:00') at time zone 'Asia/Seoul'), 18, 'scheduled', null, null, true, 'ab000000-0000-4000-8000-000000000050'),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'e1000000-0000-4000-8000-000000000010', null, '데모데이 리허설', '안암 세미나실', 37.5858, 127.02925, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '20:00') at time zone 'Asia/Seoul'), 13, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '20:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000051'),
  ('f1000000-0000-4000-8000-000000000011', 'c1000000-0000-4000-8000-000000000011', 'e1000000-0000-4000-8000-000000000011', null, '현직 창업가 특강', '안암 세미나실', 37.5858, 127.02925, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + 5) + time '19:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 5) + time '20:30') at time zone 'Asia/Seoul'), 13, 'scheduled', null, null, true, 'ab000000-0000-4000-8000-000000000051'),
  ('f1000000-0000-4000-8000-000000000012', 'c1000000-0000-4000-8000-000000000012', 'e1000000-0000-4000-8000-000000000012', null, '12월 책 모임', '안암 북카페', 37.5869, 127.03055, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '20:30') at time zone 'Asia/Seoul'), 8, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '20:30') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000052'),
  ('f1000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000013', 'e1000000-0000-4000-8000-000000000013', null, '토요 볼더링', '안암 실내 암장', 37.588, 127.02665, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '15:00') at time zone 'Asia/Seoul'), 11, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '15:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000053'),
  ('f1000000-0000-4000-8000-000000000014', 'c1000000-0000-4000-8000-000000000013', 'e1000000-0000-4000-8000-000000000014', null, '화요 저녁 등반', '안암 실내 암장', 37.588, 127.02665, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + 3) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 3) + time '20:00') at time zone 'Asia/Seoul'), 11, 'scheduled', null, null, true, 'ab000000-0000-4000-8000-000000000053'),
  ('f1000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000014', 'e1000000-0000-4000-8000-000000000015', null, '목요 레인 훈련', '교내 수영장', 37.5836, 127.02795, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '20:00') at time zone 'Asia/Seoul'), 9, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '20:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000054'),
  ('f1000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000015', 'e1000000-0000-4000-8000-000000000016', null, '한강 라이딩 40km', '안암역 2번 출구 앞', 37.5847, 127.02925, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '09:00') at time zone 'Asia/Seoul'), 12, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '09:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000055'),
  ('f1000000-0000-4000-8000-000000000017', 'c1000000-0000-4000-8000-000000000015', 'e1000000-0000-4000-8000-000000000017', null, '북악 라이딩', '안암역 2번 출구 앞', 37.5847, 127.02925, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + 4) + time '08:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 4) + time '09:00') at time zone 'Asia/Seoul'), 12, 'scheduled', null, null, true, 'ab000000-0000-4000-8000-000000000055'),
  ('f1000000-0000-4000-8000-000000000018', 'c1000000-0000-4000-8000-000000000016', 'e1000000-0000-4000-8000-000000000018', null, '화요 대국', '학생회관 동아리방', 37.5858, 127.03055, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:30') at time zone 'Asia/Seoul'), 5, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:30') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000056'),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'e1000000-0000-4000-8000-000000000019', null, '성탄 연주회 리허설', '음악관 연습실', 37.5869, 127.02665, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '19:00') at time zone 'Asia/Seoul'), 16, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '19:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000057'),
  ('f1000000-0000-4000-8000-000000000020', 'c1000000-0000-4000-8000-000000000017', 'e1000000-0000-4000-8000-000000000020', null, '성탄 연주회', '음악관 연습실', 37.5869, 127.02665, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + 10) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 10) + time '20:00') at time zone 'Asia/Seoul'), 16, 'scheduled', null, null, true, 'ab000000-0000-4000-8000-000000000057'),
  ('f1000000-0000-4000-8000-000000000021', 'c1000000-0000-4000-8000-000000000018', 'e1000000-0000-4000-8000-000000000021', null, '감상반 상영회', '인문관 시청각실', 37.588, 127.02795, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -8) + time '20:00') at time zone 'Asia/Seoul'), 10, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -8) + time '20:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000058'),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'e1000000-0000-4000-8000-000000000022', null, '프로젝트 중간 발표', '공학관 실습실', 37.5836, 127.02925, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '20:00') at time zone 'Asia/Seoul'), 15, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '20:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000059'),
  ('f1000000-0000-4000-8000-000000000023', 'c1000000-0000-4000-8000-000000000019', 'e1000000-0000-4000-8000-000000000023', null, '24시간 해커톤', '공학관 실습실', 37.5836, 127.02925, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + 12) + time '10:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 12) + time '11:00') at time zone 'Asia/Seoul'), 15, 'scheduled', null, null, true, 'ab000000-0000-4000-8000-000000000059'),
  ('f1000000-0000-4000-8000-000000000024', 'c1000000-0000-4000-8000-000000000020', 'e1000000-0000-4000-8000-000000000024', null, '수요 정책 토론', '법학관 세미나실', 37.5847, 127.03055, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:30') at time zone 'Asia/Seoul'), 7, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:30') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000060'),
  ('f1000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000021', 'e1000000-0000-4000-8000-000000000025', null, '크리스마스 쿠키 굽기', '안암 공유 주방', 37.5858, 127.02665, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '15:00') at time zone 'Asia/Seoul'), 8, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '15:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000061'),
  ('f1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', 'e1000000-0000-4000-8000-000000000026', null, '북한산 백운대 산행', '정릉 탐방지원센터', 37.5869, 127.02795, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:30') at time zone 'Asia/Seoul'), 11, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:30') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000062'),
  ('f1000000-0000-4000-8000-000000000027', 'c1000000-0000-4000-8000-000000000022', 'e1000000-0000-4000-8000-000000000027', null, '관악산 연주대 산행', '정릉 탐방지원센터', 37.5869, 127.02795, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + 7) + time '08:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 7) + time '09:30') at time zone 'Asia/Seoul'), 11, 'scheduled', null, null, true, 'ab000000-0000-4000-8000-000000000062'),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'e1000000-0000-4000-8000-000000000028', null, '화요 급수별 경기', '교내 체육관', 37.588, 127.02925, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '20:00') at time zone 'Asia/Seoul'), 18, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '20:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000063'),
  ('f1000000-0000-4000-8000-000000000029', 'c1000000-0000-4000-8000-000000000023', 'e1000000-0000-4000-8000-000000000029', null, '교내 대회 예선', '교내 체육관', 37.588, 127.02925, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + 8) + time '13:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 8) + time '14:00') at time zone 'Asia/Seoul'), 18, 'scheduled', null, null, true, 'ab000000-0000-4000-8000-000000000063'),
  ('f1000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000024', 'e1000000-0000-4000-8000-000000000030', null, '성북천 플로깅', '성북천 산책로', 37.5836, 127.03055, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '11:00') at time zone 'Asia/Seoul'), 9, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '11:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000064'),
  ('f1000000-0000-4000-8000-000000000031', 'c1000000-0000-4000-8000-000000000025', 'e1000000-0000-4000-8000-000000000031', null, '보호소 산책 봉사', '안암역 3번 출구 앞', 37.5847, 127.02665, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '10:00') at time zone 'Asia/Seoul'), 6, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '10:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000065'),
  ('f1000000-0000-4000-8000-000000000032', 'c1000000-0000-4000-8000-000000000025', 'e1000000-0000-4000-8000-000000000032', null, '보호소 청소 봉사', '안암역 3번 출구 앞', 37.5847, 127.02665, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + 7) + time '09:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 7) + time '10:00') at time zone 'Asia/Seoul'), 6, 'scheduled', null, null, true, 'ab000000-0000-4000-8000-000000000065'),
  ('f1000000-0000-4000-8000-000000000033', 'c1000000-0000-4000-8000-000000000026', 'e1000000-0000-4000-8000-000000000033', null, '금요 토크라운지', '국제관 라운지', 37.5858, 127.02795, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '17:00') at time zone 'Asia/Seoul'), 8, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '17:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000066'),
  ('f1000000-0000-4000-8000-000000000034', 'c1000000-0000-4000-8000-000000000027', 'e1000000-0000-4000-8000-000000000034', null, '분기 공연 합주', '안암 합주실', 37.5869, 127.02925, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -9) + time '21:00') at time zone 'Asia/Seoul'), 7, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -9) + time '21:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000067'),
  ('f1000000-0000-4000-8000-000000000035', 'c1000000-0000-4000-8000-000000000028', 'e1000000-0000-4000-8000-000000000035', null, '자취 반찬 만들기', '안암 공유 주방', 37.588, 127.03055, 120, 100, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:00') at time zone 'Asia/Seoul'), 6, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000068')
on conflict do nothing;


-- bump_checkins (279)
insert into public.bump_checkins (session_id, club_id, user_id, method, distance_m, accuracy_m, measured_at, server_received_at, manual_reason, approved_by) values
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'aa000000-0000-4000-8000-000000000002', 'qr_gps', 18, 29, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000025', 'qr_gps', 62, 28, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000030', 'qr_gps', 24, 27, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000035', 'qr_gps', 10, 16, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000040', 'qr_gps', 39, 11, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000045', 'qr_gps', 15, 12, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000002', 'qr_gps', 52, 21, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000007', 'qr_gps', 32, 36, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000012', 'qr_gps', 9, 38, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000017', 'qr_gps', 50, 29, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000022', 'qr_gps', 44, 35, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000027', 'qr_gps', 19, 36, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000032', 'qr_gps', 43, 34, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000037', 'qr_gps', 10, 33, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000042', 'qr_gps', 66, 16, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000047', 'qr_gps', 8, 34, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000004', 'manual', null, null, null, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:05') at time zone 'Asia/Seoul'), '지하 타석이라 위치 정확도가 낮아 수동 확인', 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'aa000000-0000-4000-8000-000000000002', 'qr_gps', 45, 38, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000025', 'qr_gps', 23, 33, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000030', 'qr_gps', 57, 16, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000035', 'qr_gps', 45, 33, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000040', 'qr_gps', 52, 21, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000045', 'qr_gps', 23, 20, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000002', 'qr_gps', 63, 19, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000007', 'qr_gps', 36, 21, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000012', 'qr_gps', 33, 27, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000017', 'qr_gps', 10, 13, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000022', 'qr_gps', 45, 18, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000027', 'qr_gps', 31, 24, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000032', 'qr_gps', 29, 30, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000037', 'qr_gps', 31, 21, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000042', 'qr_gps', 27, 26, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000047', 'qr_gps', 49, 13, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000004', 'qr_gps', 45, 17, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000009', 'manual', null, null, null, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), '지하 타석이라 위치 정확도가 낮아 수동 확인', 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000014', 'manual', null, null, null, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:03') at time zone 'Asia/Seoul'), '지하 타석이라 위치 정확도가 낮아 수동 확인', 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'aa000000-0000-4000-8000-000000000002', 'qr_gps', 59, 30, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000025', 'qr_gps', 64, 34, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000030', 'qr_gps', 43, 27, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000035', 'qr_gps', 58, 26, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000040', 'qr_gps', 9, 32, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000045', 'qr_gps', 11, 30, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000002', 'qr_gps', 55, 23, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000007', 'qr_gps', 60, 26, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000012', 'qr_gps', 17, 18, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000017', 'qr_gps', 59, 18, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000022', 'qr_gps', 47, 31, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000027', 'qr_gps', 42, 18, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000032', 'qr_gps', 10, 34, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000037', 'qr_gps', 10, 38, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000042', 'qr_gps', 30, 38, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000047', 'qr_gps', 19, 36, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000004', 'qr_gps', 28, 32, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'ab000000-0000-4000-8000-000000000009', 'manual', null, null, null, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:04') at time zone 'Asia/Seoul'), '지하 타석이라 위치 정확도가 낮아 수동 확인', 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000002', 'qr_gps', 28, 18, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000029', 'qr_gps', 49, 27, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000034', 'qr_gps', 47, 14, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000039', 'qr_gps', 66, 21, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000044', 'qr_gps', 8, 28, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000001', 'qr_gps', 58, 17, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000006', 'qr_gps', 50, 34, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000011', 'qr_gps', 13, 37, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000016', 'qr_gps', 11, 20, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000021', 'qr_gps', 55, 12, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000026', 'qr_gps', 51, 11, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000031', 'qr_gps', 21, 33, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000036', 'qr_gps', 25, 25, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000049', 'qr_gps', 55, 17, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000080', 'qr_gps', 38, 35, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000087', 'qr_gps', 49, 30, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000094', 'qr_gps', 20, 19, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000101', 'qr_gps', 25, 19, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000108', 'qr_gps', 54, 37, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000115', 'qr_gps', 36, 40, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000122', 'qr_gps', 48, 30, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000001', 'qr_gps', 18, 39, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000008', 'qr_gps', 35, 37, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000015', 'qr_gps', 24, 13, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000022', 'qr_gps', 29, 38, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000029', 'qr_gps', 19, 28, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000036', 'qr_gps', 65, 25, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000043', 'qr_gps', 65, 31, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '07:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000050', 'qr_gps', 16, 32, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000078', 'qr_gps', 55, 38, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000089', 'qr_gps', 67, 36, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000100', 'qr_gps', 21, 23, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000111', 'qr_gps', 18, 26, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000122', 'qr_gps', 28, 32, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000005', 'qr_gps', 34, 32, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000016', 'qr_gps', 52, 18, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000027', 'qr_gps', 56, 32, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000038', 'qr_gps', 34, 35, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000077', 'qr_gps', 62, 14, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000088', 'qr_gps', 33, 16, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000099', 'qr_gps', 29, 22, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000110', 'qr_gps', 57, 34, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000121', 'qr_gps', 16, 22, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000004', 'qr_gps', 14, 35, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000015', 'qr_gps', 45, 24, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000026', 'qr_gps', 27, 39, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000037', 'qr_gps', 22, 17, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000048', 'qr_gps', 43, 17, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000087', 'qr_gps', 27, 25, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000098', 'qr_gps', 26, 22, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000051', 'qr_gps', 46, 30, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000029', 'qr_gps', 56, 25, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000042', 'qr_gps', 21, 14, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000083', 'qr_gps', 28, 11, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000096', 'qr_gps', 68, 20, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000109', 'qr_gps', 42, 33, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000122', 'qr_gps', 15, 38, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000007', 'qr_gps', 22, 31, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000020', 'qr_gps', 59, 28, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000033', 'qr_gps', 31, 15, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000046', 'qr_gps', 51, 38, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000087', 'qr_gps', 30, 20, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000100', 'qr_gps', 11, 36, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000012', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000052', 'qr_gps', 51, 27, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000012', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000011', 'qr_gps', 19, 28, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000012', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000018', 'qr_gps', 25, 21, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000012', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000025', 'qr_gps', 9, 35, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000012', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000032', 'qr_gps', 39, 34, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000012', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000039', 'qr_gps', 43, 27, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000012', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000046', 'qr_gps', 47, 34, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '19:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000053', 'qr_gps', 61, 10, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000081', 'qr_gps', 14, 32, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000092', 'qr_gps', 18, 30, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000103', 'qr_gps', 41, 34, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000114', 'qr_gps', 30, 12, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000125', 'qr_gps', 26, 22, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000008', 'qr_gps', 31, 35, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000019', 'qr_gps', 9, 11, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000030', 'qr_gps', 35, 20, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000054', 'qr_gps', 64, 15, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000002', 'qr_gps', 53, 16, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000015', 'qr_gps', 65, 14, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000028', 'qr_gps', 67, 28, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000041', 'qr_gps', 42, 12, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000082', 'qr_gps', 44, 14, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000095', 'qr_gps', 24, 21, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000108', 'qr_gps', 64, 20, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000121', 'qr_gps', 53, 17, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000055', 'qr_gps', 36, 28, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000004', 'qr_gps', 36, 17, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000011', 'qr_gps', 46, 38, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000018', 'qr_gps', 21, 13, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000025', 'qr_gps', 37, 15, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000032', 'qr_gps', 34, 11, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000039', 'qr_gps', 47, 38, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000046', 'qr_gps', 58, 12, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000081', 'qr_gps', 36, 22, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -3) + time '08:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000018', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000056', 'qr_gps', 40, 34, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000018', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000003', 'qr_gps', 43, 20, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000018', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000014', 'qr_gps', 37, 39, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000018', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000025', 'qr_gps', 59, 19, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000018', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000036', 'qr_gps', 16, 11, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '18:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000057', 'qr_gps', 52, 14, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000096', 'qr_gps', 39, 29, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000109', 'qr_gps', 33, 29, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000122', 'qr_gps', 25, 25, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000007', 'qr_gps', 30, 23, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000020', 'qr_gps', 27, 26, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000033', 'qr_gps', 61, 21, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000046', 'qr_gps', 59, 21, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000087', 'qr_gps', 12, 24, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000100', 'qr_gps', 32, 28, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000113', 'qr_gps', 22, 22, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000126', 'qr_gps', 60, 39, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000011', 'qr_gps', 46, 31, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000024', 'qr_gps', 45, 37, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000037', 'qr_gps', 64, 39, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000078', 'qr_gps', 24, 10, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000091', 'qr_gps', 9, 33, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000104', 'qr_gps', 54, 28, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000117', 'qr_gps', 63, 25, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000002', 'qr_gps', 58, 33, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000015', 'qr_gps', 64, 11, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000021', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000058', 'qr_gps', 44, 32, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000021', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000097', 'qr_gps', 31, 17, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000021', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000104', 'qr_gps', 42, 12, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000021', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000111', 'qr_gps', 27, 24, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000021', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000118', 'qr_gps', 61, 17, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000021', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000125', 'qr_gps', 32, 12, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000021', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000004', 'qr_gps', 28, 30, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -8) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000059', 'qr_gps', 43, 21, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000035', 'qr_gps', 14, 11, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000046', 'qr_gps', 31, 20, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000085', 'qr_gps', 54, 29, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000096', 'qr_gps', 55, 21, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000107', 'qr_gps', 22, 13, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000118', 'qr_gps', 25, 38, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000001', 'qr_gps', 42, 27, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000012', 'qr_gps', 33, 17, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000023', 'qr_gps', 62, 25, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000034', 'qr_gps', 51, 11, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000045', 'qr_gps', 8, 15, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000084', 'qr_gps', 21, 13, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000095', 'qr_gps', 62, 35, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000106', 'qr_gps', 53, 20, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000117', 'qr_gps', 63, 28, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000128', 'qr_gps', 46, 18, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000024', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000060', 'qr_gps', 66, 20, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000024', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000029', 'qr_gps', 46, 14, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000024', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000042', 'qr_gps', 58, 16, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000024', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000083', 'qr_gps', 20, 30, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000024', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000096', 'qr_gps', 61, 19, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000024', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000109', 'qr_gps', 26, 24, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000061', 'qr_gps', 37, 13, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000025', 'qr_gps', 45, 33, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000032', 'qr_gps', 61, 24, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000039', 'qr_gps', 45, 19, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000046', 'qr_gps', 45, 32, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000081', 'qr_gps', 57, 13, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000088', 'qr_gps', 31, 25, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000095', 'qr_gps', 42, 39, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000102', 'qr_gps', 19, 35, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '14:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000062', 'qr_gps', 49, 21, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000081', 'qr_gps', 11, 25, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000092', 'qr_gps', 18, 21, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000103', 'qr_gps', 51, 12, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000114', 'qr_gps', 46, 40, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000125', 'qr_gps', 14, 31, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000008', 'qr_gps', 19, 27, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000019', 'qr_gps', 19, 38, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000030', 'qr_gps', 8, 23, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000041', 'qr_gps', 11, 38, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:34') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000063', 'qr_gps', 50, 11, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000027', 'qr_gps', 65, 37, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000040', 'qr_gps', 28, 39, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000081', 'qr_gps', 44, 26, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000094', 'qr_gps', 40, 27, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000107', 'qr_gps', 21, 11, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000120', 'qr_gps', 27, 35, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000005', 'qr_gps', 67, 11, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000018', 'qr_gps', 28, 24, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000031', 'qr_gps', 54, 25, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000044', 'qr_gps', 49, 20, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000085', 'qr_gps', 41, 40, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000098', 'qr_gps', 45, 26, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000111', 'qr_gps', 59, 18, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000124', 'qr_gps', 56, 17, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000009', 'qr_gps', 51, 10, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000022', 'qr_gps', 45, 30, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000035', 'qr_gps', 46, 30, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000064', 'qr_gps', 20, 31, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000095', 'qr_gps', 16, 27, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000102', 'qr_gps', 58, 32, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000109', 'qr_gps', 55, 22, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000116', 'qr_gps', 58, 38, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000123', 'qr_gps', 24, 13, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000002', 'qr_gps', 37, 18, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000009', 'qr_gps', 30, 37, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -6) + time '10:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000031', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000065', 'qr_gps', 15, 21, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000031', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000096', 'qr_gps', 23, 16, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000031', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000107', 'qr_gps', 54, 30, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000031', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000118', 'qr_gps', 21, 33, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000031', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000001', 'qr_gps', 61, 17, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000031', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000012', 'qr_gps', 10, 28, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000031', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000023', 'qr_gps', 63, 38, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '09:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000033', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000066', 'qr_gps', 31, 17, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000033', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000005', 'qr_gps', 11, 11, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000033', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000018', 'qr_gps', 62, 24, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000033', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000031', 'qr_gps', 12, 35, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000033', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000044', 'qr_gps', 16, 26, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000033', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000085', 'qr_gps', 22, 14, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000033', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000098', 'qr_gps', 20, 34, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -1) + time '16:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000034', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000067', 'qr_gps', 62, 39, ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000034', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000042', 'qr_gps', 11, 28, ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000034', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000077', 'qr_gps', 64, 20, ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000034', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000084', 'qr_gps', 38, 27, ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000034', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000091', 'qr_gps', 20, 12, ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000034', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000098', 'qr_gps', 45, 28, ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000034', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000105', 'qr_gps', 59, 32, ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000035', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000068', 'qr_gps', 67, 19, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000035', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000125', 'qr_gps', 15, 39, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000035', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000008', 'qr_gps', 67, 31, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000035', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000019', 'qr_gps', 52, 20, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000035', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000030', 'qr_gps', 17, 22, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), null, null),
  ('f1000000-0000-4000-8000-000000000035', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000041', 'qr_gps', 26, 17, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -4) + time '18:04') at time zone 'Asia/Seoul'), null, null)
on conflict do nothing;


-- posts (36)
insert into public.posts (id, club_id, author_id, event_id, body, visibility, is_demo, created_at) values
  ('9a000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'aa000000-0000-4000-8000-000000000002', 'e1000000-0000-4000-8000-000000000003', '스윙랩 제휴 라운딩 1회차 끝! 클리닉 덕분에 신입 부원들 드라이버 비거리가 눈에 띄게 늘었어요. 다음 회차는 2주 뒤입니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '16:10') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000002', 'e1000000-0000-4000-8000-000000000005', '영하의 날씨에도 15명이 나왔습니다. 다음 주부터는 6시 40분 출발로 바뀌어요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000003', null, '겨울 정기공연 셋리스트 확정했습니다. 합주실 대관 일정은 공지 채널 확인해주세요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '21:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000004', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000004', null, '12월 출사는 경복궁이었어요. 한복 입은 방문객이 많아 인물 사진 연습하기 좋았습니다. 학기말 사진전에 걸 작품은 이번 주까지 골라주세요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:30') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000001', null, '서울 지역 대학 교류전 3경기 2승 1무로 마무리했습니다. 다음 학기 교류전 장소를 찾고 있어요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '22:10') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000007', null, '겨울방학 학습 캠프 멘토 18명이 모였어요. 1월 둘째 주부터 성북구 지역아동센터 세 곳에서 진행합니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000007', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000005', null, '이번 주 세미나 주제는 2차전지 소재 기업 비교였습니다. 발표 자료는 부원 게시판에 올려두었어요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '21:30') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000006', null, '금요 모임에 신입 7명이 처음 왔어요. 다음 주에는 입문용 전략 게임 위주로 테이블을 꾸릴게요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '23:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000009', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000049', null, '오늘 아침 랠리반 15명 나왔어요. 바람이 세서 공이 자꾸 날아갔지만 다들 끝까지 쳤습니다. 금요일 입문반은 라켓 빌려드리니 빈손으로 오셔도 돼요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '09:10') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000010', 'c1000000-0000-4000-8000-000000000009', 'ab000000-0000-4000-8000-000000000049', null, '그린코트에 평일 오전 대관 제휴를 신청했어요. 결과 나오면 바로 공지할게요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '21:40') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000011', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000050', null, '쇼케이스 D-17. 힙합팀 2절 동선 바꿨으니 영상 꼭 보고 오세요. 연습 끝나고 다 같이 먹은 떡볶이가 오늘의 하이라이트.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '23:20') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000012', 'c1000000-0000-4000-8000-000000000010', 'ab000000-0000-4000-8000-000000000050', null, '무브 스튜디오랑 야간 연습실 제휴가 확정됐어요! 다음 주 목요일 밤부터 거울 넓은 곳에서 연습합니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '19:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000013', 'c1000000-0000-4000-8000-000000000011', 'ab000000-0000-4000-8000-000000000051', null, '데모데이 리허설 끝. 세 팀 모두 발표 시간이 길어서 5분으로 줄이는 중입니다. 피드백 주신 선배님들 감사해요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '22:30') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000014', 'c1000000-0000-4000-8000-000000000012', 'ab000000-0000-4000-8000-000000000052', null, '12월 책은 단편집이라 다들 좋아하는 작품이 달라서 이야기가 길어졌어요. 1월 책 후보는 투표 링크로 올려둘게요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '22:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000015', 'c1000000-0000-4000-8000-000000000013', 'ab000000-0000-4000-8000-000000000053', null, '토요 볼더링 9명 참여! 처음 온 두 분이 초록 문제를 완등했어요. 손바닥 까진 분들은 다음엔 초크 넉넉히 챙기세요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '18:20') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000016', 'c1000000-0000-4000-8000-000000000014', 'ab000000-0000-4000-8000-000000000054', null, '목요 훈련 자유형 인터벌 10세트 완주. 봄 마스터즈 대회 계주 팀을 다음 주에 정합니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '21:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000017', 'c1000000-0000-4000-8000-000000000015', 'ab000000-0000-4000-8000-000000000055', null, '한강 40km 라이딩 무사히 다녀왔어요. 반포에서 잠깐 쉬고 돌아오는 코스였는데 날씨가 딱 좋았습니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '13:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000018', 'c1000000-0000-4000-8000-000000000016', 'ab000000-0000-4000-8000-000000000056', null, '화요 대국 결과 공유합니다. 이번 학기 리그 1위는 아직 안갯속이에요. 다음 주는 9줄 바둑 입문 시간도 있어요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '21:30') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000019', 'c1000000-0000-4000-8000-000000000017', 'ab000000-0000-4000-8000-000000000057', null, '성탄 연주회 리허설 마쳤습니다. 테너 파트 고음 정말 좋아졌어요. 연주회 당일은 5시까지 음악관으로 와 주세요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '21:10') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000020', 'c1000000-0000-4000-8000-000000000018', 'ab000000-0000-4000-8000-000000000058', null, '감상반 상영회 끝나고 결말 해석으로 한 시간 넘게 이야기했어요. 제작반은 겨울방학 단편 시나리오를 받고 있습니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '23:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000021', 'c1000000-0000-4000-8000-000000000019', 'ab000000-0000-4000-8000-000000000059', null, '중간 발표 다섯 팀 모두 데모까지 성공! 해커톤 주제는 ''캠퍼스 생활 불편 하나 해결하기''로 정했습니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '22:40') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000022', 'c1000000-0000-4000-8000-000000000020', 'ab000000-0000-4000-8000-000000000060', null, '이번 주 주제는 대학 등록금 동결 유지였어요. 반대 측 마지막 반론이 인상적이었습니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '21:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000023', 'c1000000-0000-4000-8000-000000000021', 'ab000000-0000-4000-8000-000000000061', null, '크리스마스 쿠키 120개 구워서 절반은 성북구 아동센터에 전달했어요. 오븐 두 대로 네 시간 걸렸습니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '19:30') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000024', 'c1000000-0000-4000-8000-000000000022', 'ab000000-0000-4000-8000-000000000062', null, '백운대 정상 찍고 왔어요. 바위 구간이 얼어 있어서 천천히 내려왔습니다. 다음 산행은 관악산이에요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '17:40') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000025', 'c1000000-0000-4000-8000-000000000023', 'ab000000-0000-4000-8000-000000000063', null, '화요 경기 A·B조 결과 정리했어요. 교내 대회 신청은 다음 주 월요일까지 받습니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '22:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000026', 'c1000000-0000-4000-8000-000000000024', 'ab000000-0000-4000-8000-000000000064', null, '성북천 2km 걸으며 쓰레기 봉투 6개 채웠어요. 담배꽁초가 제일 많았습니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '13:30') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000027', 'c1000000-0000-4000-8000-000000000025', 'ab000000-0000-4000-8000-000000000065', null, '보호소 강아지 열두 마리 산책시키고 왔어요. 겨울 담요 기부 받습니다. 동아리방에 두고 가셔도 돼요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '16:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000028', 'c1000000-0000-4000-8000-000000000026', 'ab000000-0000-4000-8000-000000000066', null, '이번 주 토크라운지에 교환학생 여섯 명이 함께했어요. 주제는 각 나라의 연말 풍경이었습니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '19:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000029', 'c1000000-0000-4000-8000-000000000027', 'ab000000-0000-4000-8000-000000000067', null, '분기 공연 셋리스트 맞추는 중입니다. 이번엔 보사노바 곡을 하나 넣어 봤어요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -9) + time '23:30') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000030', 'c1000000-0000-4000-8000-000000000028', 'ab000000-0000-4000-8000-000000000068', null, '자취 반찬 세 가지 만들었어요. 메추리알 장조림이 제일 반응 좋았고, 레시피는 공지에 올렸습니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '21:20') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000031', 'c1000000-0000-4000-8000-000000000001', 'aa000000-0000-4000-8000-000000000002', null, '겨울방학 필드 라운딩 수요 조사합니다. 1월 셋째 주 평일로 생각하고 있어요. 신입 부원도 같이 가요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -9) + time '20:30') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000032', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000001', null, '목요 정기 경기는 체육관 사정으로 30분 늦게 시작합니다. 7시 반까지 오세요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '12:10') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000033', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000002', null, '다음 주 수요일 러닝 후 아침은 학교 앞 국밥집이에요. 처음 오시는 분도 환영합니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '22:15') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000034', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000005', null, '모의투자 대회 최종 순위 나왔습니다. 수익률보다 리포트 논리로 평가받은 팀이 1등을 했어요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '18:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000035', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000007', null, '캠프 교재 인쇄를 마쳤어요. 멘토 오리엔테이션은 다음 주 월요일 저녁입니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -10) + time '19:40') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000036', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000006', null, '새로 들어온 협력 게임 두 개 테이블에 올려뒀어요. 규칙 설명은 운영진이 해 드립니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '18:30') at time zone 'Asia/Seoul'))
on conflict do nothing;


-- platform_admins (1)
insert into public.platform_admins (user_id, note) values
  ('aa000000-0000-4000-8000-000000000004', '데모 관리자 계정')
on conflict do nothing;


-- 파생 데이터
update public.partnerships set current_terms_id = 'de000000-0000-4000-8000-000000000001' where id = 'da000000-0000-4000-8000-000000000001';
do $$ begin perform private.sync_deliverables('da000000-0000-4000-8000-000000000001', 'de000000-0000-4000-8000-000000000001'); end $$;
update public.partnerships set current_terms_id = 'de000000-0000-4000-8000-000000000006' where id = 'da000000-0000-4000-8000-000000000005';
do $$ begin perform private.sync_deliverables('da000000-0000-4000-8000-000000000005', 'de000000-0000-4000-8000-000000000006'); end $$;
insert into public.partnership_status_history (partnership_id, from_status, to_status, actor_side, note)
select 'da000000-0000-4000-8000-000000000001', null, 'proposed', 'club', '데모 데이터'
where not exists (select 1 from public.partnership_status_history where partnership_id = 'da000000-0000-4000-8000-000000000001');
insert into public.partnership_reports (partnership_id) values ('da000000-0000-4000-8000-000000000001') on conflict do nothing;
insert into public.partnership_status_history (partnership_id, from_status, to_status, actor_side, note)
select 'da000000-0000-4000-8000-000000000002', null, 'proposed', 'business', '데모 데이터'
where not exists (select 1 from public.partnership_status_history where partnership_id = 'da000000-0000-4000-8000-000000000002');
insert into public.partnership_status_history (partnership_id, from_status, to_status, actor_side, note)
select 'da000000-0000-4000-8000-000000000003', null, 'proposed', 'club', '데모 데이터'
where not exists (select 1 from public.partnership_status_history where partnership_id = 'da000000-0000-4000-8000-000000000003');
insert into public.partnership_status_history (partnership_id, from_status, to_status, actor_side, note)
select 'da000000-0000-4000-8000-000000000004', null, 'proposed', 'club', '데모 데이터'
where not exists (select 1 from public.partnership_status_history where partnership_id = 'da000000-0000-4000-8000-000000000004');
insert into public.partnership_status_history (partnership_id, from_status, to_status, actor_side, note)
select 'da000000-0000-4000-8000-000000000005', null, 'proposed', 'club', '데모 데이터'
where not exists (select 1 from public.partnership_status_history where partnership_id = 'da000000-0000-4000-8000-000000000005');
insert into public.partnership_status_history (partnership_id, from_status, to_status, actor_side, note)
select 'da000000-0000-4000-8000-000000000006', null, 'proposed', 'club', '데모 데이터'
where not exists (select 1 from public.partnership_status_history where partnership_id = 'da000000-0000-4000-8000-000000000006');
insert into public.partnership_status_history (partnership_id, from_status, to_status, actor_side, note)
select 'da000000-0000-4000-8000-000000000007', null, 'proposed', 'business', '데모 데이터'
where not exists (select 1 from public.partnership_status_history where partnership_id = 'da000000-0000-4000-8000-000000000007');
insert into public.partnership_status_history (partnership_id, from_status, to_status, actor_side, note)
select 'da000000-0000-4000-8000-000000000008', null, 'proposed', 'club', '데모 데이터'
where not exists (select 1 from public.partnership_status_history where partnership_id = 'da000000-0000-4000-8000-000000000008');

commit;
