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

-- clubs (8)
insert into public.clubs (id, slug, name, short_description, description, school_id, is_intercollegiate, region, category, tags, visibility, is_recruiting, open_to_partnerships, founded_year, instagram_url, verification_status, is_demo, created_by) values
  ('c1000000-0000-4000-8000-000000000001', 'fairway-golf', '페어웨이', '서울 대학생 골프 연합동아리, 안암 기반', '고려대 학생을 중심으로 서울 대학생이 함께하는 골프 연합동아리입니다. 격주 스크린 정기 라운딩, 학기당 한 번 필드 라운딩을 진행합니다. 처음 채를 잡는 분도 운영진이 레슨 일정을 함께 잡아드려요.', '5c000000-0000-4000-8000-000000000001', true, '서울', 'sports', '{"골프","연합동아리","입문 환영"}', 'public', true, true, 2021, null, 'verified', true, 'aa000000-0000-4000-8000-000000000002'),
  ('c1000000-0000-4000-8000-000000000002', 'anam-fc', '안암 FC', '주 2회 풋살, 교내 리그 3연패', '화·목 저녁 교내 풋살장에서 정기 경기를 합니다. 학기마다 서울 지역 대학 교류전을 열고 있어요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'sports', '{"풋살","교류전"}', 'public', false, true, 2016, null, 'verified', true, 'ab000000-0000-4000-8000-000000000001'),
  ('c1000000-0000-4000-8000-000000000003', 'anam-dawn-run', '새벽달리기', '매주 수요일 아침 6시 반, 개운산 5km', '고려대 러닝크루입니다. 페이스별로 조를 나눠 개운산 둘레길을 달리고, 달리고 나면 다 같이 아침을 먹어요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'sports', '{"러닝","아침 루틴"}', 'public', true, true, 2022, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000002'),
  ('c1000000-0000-4000-8000-000000000004', 'seoul-sorimadang', '소리마당', '서울 대학생 연합 록밴드, 학기마다 정기공연', '보컬, 기타, 베이스, 드럼, 키보드 5개 파트로 활동합니다. 매 학기 말 홍대 공연장에서 정기공연을 열어요.', null, true, '서울', 'culture_arts', '{"밴드","공연"}', 'public', false, true, 1998, null, 'verified', true, 'ab000000-0000-4000-8000-000000000003'),
  ('c1000000-0000-4000-8000-000000000005', 'anam-bitdam', '빛담', '필름과 디지털을 오가는 사진 동아리', '월 1회 출사와 학기말 사진전을 엽니다. 카메라가 없어도 동아리 장비를 빌려 쓸 수 있어요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'culture_arts', '{"사진","출사","전시"}', 'public', true, true, 2009, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000004'),
  ('c1000000-0000-4000-8000-000000000006', 'anam-invest', '안암 투자연구회', '기업 분석 세미나와 모의투자 대회', '매주 산업·기업 분석 세미나를 진행하고, 학기마다 리서치 리포트를 발간합니다.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'academic', '{"금융","세미나","리서치"}', 'public', true, false, 2012, null, 'verified', true, 'ab000000-0000-4000-8000-000000000005'),
  ('c1000000-0000-4000-8000-000000000007', 'seoul-dice', '주사위', '금요일 저녁마다 열리는 보드게임 연합 모임', '전략 게임부터 파티 게임까지 200여 종을 보유하고 있어요. 매주 금요일 저녁 안암역 근처 모임 공간에서 만납니다.', null, true, '서울', 'hobby', '{"보드게임"}', 'public', true, true, 2015, null, 'unverified', true, 'ab000000-0000-4000-8000-000000000006'),
  ('c1000000-0000-4000-8000-000000000008', 'anam-ongi', '온기', '지역 아동센터 학습 멘토링 봉사', '성북구 지역아동센터 세 곳과 협력해 주 1회 학습 멘토링을 합니다. 방학에는 캠프를 운영해요.', '5c000000-0000-4000-8000-000000000001', false, '서울', 'volunteer', '{"봉사","멘토링"}', 'public', true, true, 2011, null, 'verified', true, 'ab000000-0000-4000-8000-000000000007')
on conflict do nothing;


-- club_memberships (121)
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
  ('cb000000-0000-4000-8000-000000000121', 'c1000000-0000-4000-8000-000000000005', 'aa000000-0000-4000-8000-000000000001', 'member', 'pending', null, null, '필름 카메라 입문하고 싶어요!')
on conflict do nothing;


-- businesses (6)
insert into public.businesses (id, slug, name, short_description, description, category, region, address, website_url, instagram_url, open_to_partnerships, verification_status, is_demo, created_by) values
  ('b1000000-0000-4000-8000-000000000001', 'swinglab-anam', '스윙랩 스크린골프', '안암역 인근 스크린골프·레슨 스튜디오', '최신 시뮬레이터 8개 타석과 레슨 타석을 운영합니다. 대학생 단체 이용 시 평일 낮 시간대를 우대합니다.', 'venue_space', '서울', '서울 성북구 안암동 (데모 주소)', null, null, true, 'verified', true, 'aa000000-0000-4000-8000-000000000003'),
  ('b1000000-0000-4000-8000-000000000002', 'morning-brew', '모닝브루 커피', '안암 캠퍼스 앞 스페셜티 로스터리 카페', '직접 로스팅한 원두로 커피를 내립니다. 동아리 회의·스터디 단체 예약을 받아요.', 'food_beverage', '서울', null, null, null, true, 'verified', true, 'ab000000-0000-4000-8000-000000000041'),
  ('b1000000-0000-4000-8000-000000000003', 'fiton-protein', '핏온 프로틴', '운동하는 대학생을 위한 단백질 음료', '저당 단백질 음료와 프로틴 바를 만듭니다. 운동 동아리 대상 시음 협찬을 진행합니다.', 'health_fitness', '서울', null, null, null, true, 'pending', true, 'ab000000-0000-4000-8000-000000000042'),
  ('b1000000-0000-4000-8000-000000000004', 'on-the-court', '온더코트', '팀 유니폼·트레이닝복 제작 브랜드', '동아리 단체복과 유니폼을 제작합니다. 디자인 시안은 무료로 받아볼 수 있어요.', 'sports_leisure', '서울', null, null, null, true, 'verified', true, 'ab000000-0000-4000-8000-000000000043'),
  ('b1000000-0000-4000-8000-000000000005', 'book-and-note', '북앤노트', '대학가 문구·인쇄 전문점', '포스터, 리플렛, 현수막 인쇄와 문구류를 취급합니다. 동아리 홍보물 인쇄 할인을 제공합니다.', 'education_books', '서울', null, null, null, true, 'unverified', true, 'ab000000-0000-4000-8000-000000000044'),
  ('b1000000-0000-4000-8000-000000000006', 'haru-hanki', '하루한끼', '단체 도시락·케이터링', '20인 이상 단체 도시락과 행사 케이터링을 준비합니다. 봉사·행사 동아리 협찬 경험이 많아요.', 'food_beverage', '서울', null, null, null, true, 'verified', true, 'ab000000-0000-4000-8000-000000000045')
on conflict do nothing;


-- business_memberships (6)
insert into public.business_memberships (id, business_id, user_id, role) values
  ('bb000000-0000-4000-8000-000000000001', 'b1000000-0000-4000-8000-000000000001', 'aa000000-0000-4000-8000-000000000003', 'owner'),
  ('bb000000-0000-4000-8000-000000000002', 'b1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000041', 'owner'),
  ('bb000000-0000-4000-8000-000000000003', 'b1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000042', 'owner'),
  ('bb000000-0000-4000-8000-000000000004', 'b1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000043', 'owner'),
  ('bb000000-0000-4000-8000-000000000005', 'b1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000044', 'owner'),
  ('bb000000-0000-4000-8000-000000000006', 'b1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000045', 'owner')
on conflict do nothing;


-- campaigns (7)
insert into public.campaigns (id, business_id, type, title, summary, description, offer_items, offer_value_krw, quantity, target_categories, target_regions, min_members, target_participants, sns_posts_required, product_photos_required, slots, apply_deadline, activity_start, activity_end, status, is_demo, created_by) values
  ('ca000000-0000-4000-8000-000000000001', 'b1000000-0000-4000-8000-000000000001', 'venue_partnership', '겨울방학 골프 동아리 정기 라운딩 대관', '평일 낮 4시간 단체 대관 40% 할인, 레슨 프로 1회 무료 클리닉', '겨울방학 동안 정기 라운딩을 진행할 골프 동아리를 찾습니다. 평일 오전 10시~오후 4시 사이 4시간 단체 대관을 40% 할인하고, 첫 회차에는 레슨 프로 클리닉을 무료로 제공합니다.

활동 후 단체 사진과 SNS 게시물 2건을 부탁드립니다.', '단체 대관 40% 할인 + 1회 무료 클리닉', 360000, null, '{"sports"}', '{"서울"}', 10, 16, 2, 0, 3, ((now() at time zone 'Asia/Seoul')::date + 24), ((now() at time zone 'Asia/Seoul')::date + 10), ((now() at time zone 'Asia/Seoul')::date + 70), 'open', true, 'aa000000-0000-4000-8000-000000000003'),
  ('ca000000-0000-4000-8000-000000000002', 'b1000000-0000-4000-8000-000000000003', 'product_sponsorship', '운동 동아리 단백질 음료 시음 협찬', '정기 운동 날 참여 인원만큼 단백질 음료 제공 (최대 40병)', '러닝·풋살·헬스 등 운동 동아리의 정기 활동에 단백질 음료를 제공합니다. 활동 당일 Bump 참여 인원을 기준으로 수량을 정산합니다.', '핏온 저당 프로틴 음료', 120000, 40, '{"sports"}', '{}', 8, 20, 1, 3, 10, ((now() at time zone 'Asia/Seoul')::date + 30), ((now() at time zone 'Asia/Seoul')::date + 7), ((now() at time zone 'Asia/Seoul')::date + 60), 'open', true, 'ab000000-0000-4000-8000-000000000042'),
  ('ca000000-0000-4000-8000-000000000003', 'b1000000-0000-4000-8000-000000000004', 'product_sponsorship', '동아리 단체복 제작비 30% 지원', '15벌 이상 제작 시 30% 지원, 로고 자수 무료', '새 학기 단체복을 준비하는 동아리를 지원합니다. 제작 후 단체 사진과 착용 후기 게시물을 부탁드려요.', '단체복 제작비 30% 지원', null, null, '{"sports","culture_arts","hobby"}', '{}', 15, null, 1, 2, 8, ((now() at time zone 'Asia/Seoul')::date + 40), ((now() at time zone 'Asia/Seoul')::date + 14), ((now() at time zone 'Asia/Seoul')::date + 90), 'open', true, 'ab000000-0000-4000-8000-000000000043'),
  ('ca000000-0000-4000-8000-000000000004', 'b1000000-0000-4000-8000-000000000002', 'venue_partnership', '시험기간 스터디룸 무료 대관', '평일 저녁 2층 스터디룸(12인) 무료 대관, 음료 1인 1잔 주문', '학술·스터디 동아리의 세미나 장소로 2층 스터디룸을 무료로 빌려드립니다.', '스터디룸 무료 대관', 50000, null, '{"academic","hobby"}', '{"서울"}', 5, 10, 1, 0, 6, ((now() at time zone 'Asia/Seoul')::date + 18), ((now() at time zone 'Asia/Seoul')::date + 3), ((now() at time zone 'Asia/Seoul')::date + 45), 'open', true, 'ab000000-0000-4000-8000-000000000041'),
  ('ca000000-0000-4000-8000-000000000005', 'b1000000-0000-4000-8000-000000000005', 'product_sponsorship', '공연·전시 홍보물 인쇄 협찬', 'A2 포스터 30장 + 리플렛 300부 무료 인쇄', '정기공연이나 전시를 준비하는 문화예술 동아리의 홍보물 인쇄를 지원합니다.', 'A2 포스터 30장, 리플렛 300부', 210000, 1, '{"culture_arts"}', '{"서울"}', null, null, 1, 1, 4, ((now() at time zone 'Asia/Seoul')::date + 21), ((now() at time zone 'Asia/Seoul')::date + 7), ((now() at time zone 'Asia/Seoul')::date + 60), 'open', true, 'ab000000-0000-4000-8000-000000000044'),
  ('ca000000-0000-4000-8000-000000000006', 'b1000000-0000-4000-8000-000000000006', 'product_sponsorship', '봉사활동 날 점심 도시락 지원', '봉사 동아리 활동일 도시락 최대 30개', '지역 봉사활동을 하는 동아리에 활동일 점심 도시락을 지원합니다.', '단체 도시락', 240000, 30, '{"volunteer"}', '{"서울"}', 8, 20, 1, 2, 5, ((now() at time zone 'Asia/Seoul')::date + 35), ((now() at time zone 'Asia/Seoul')::date + 10), ((now() at time zone 'Asia/Seoul')::date + 80), 'open', true, 'ab000000-0000-4000-8000-000000000045'),
  ('ca000000-0000-4000-8000-000000000007', 'b1000000-0000-4000-8000-000000000001', 'venue_partnership', '가을학기 골프 동아리 입문 클리닉', '신입 부원 대상 입문 클리닉 2회 무료', '가을학기 신입 부원 대상 입문 클리닉 캠페인 (마감)', '입문 클리닉 2회', 200000, null, '{"sports"}', '{"서울"}', 10, 12, 1, 0, 2, ((now() at time zone 'Asia/Seoul')::date + -60), ((now() at time zone 'Asia/Seoul')::date + -90), ((now() at time zone 'Asia/Seoul')::date + -40), 'closed', true, 'aa000000-0000-4000-8000-000000000003')
on conflict do nothing;


-- partnerships (3)
insert into public.partnerships (id, club_id, business_id, campaign_id, type, title, message, initiated_by, initiated_user_id, status, confirmed_at, is_demo) values
  ('da000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'b1000000-0000-4000-8000-000000000001', 'ca000000-0000-4000-8000-000000000001', 'venue_partnership', '페어웨이 × 스윙랩 겨울 정기 라운딩', '격주 화요일 오후에 16명 내외로 정기 라운딩을 진행하고 싶습니다.', 'club', 'aa000000-0000-4000-8000-000000000002', 'in_progress', ((((now() at time zone 'Asia/Seoul')::date + -12) + time '15:00') at time zone 'Asia/Seoul'), true),
  ('da000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000003', 'b1000000-0000-4000-8000-000000000003', 'ca000000-0000-4000-8000-000000000002', 'product_sponsorship', '새벽달리기 × 핏온 러닝데이 시음', '수요일 아침 러닝 후에 시음 행사를 함께하면 좋겠습니다.', 'business', 'ab000000-0000-4000-8000-000000000042', 'proposed', default, true),
  ('da000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000002', 'b1000000-0000-4000-8000-000000000004', 'ca000000-0000-4000-8000-000000000003', 'product_sponsorship', '안암 FC × 온더코트 유니폼', '교류전용 원정 유니폼 20벌 제작을 희망합니다.', 'club', 'ab000000-0000-4000-8000-000000000001', 'negotiating', default, true)
on conflict do nothing;


-- partnership_terms (4)
insert into public.partnership_terms (id, partnership_id, version, proposed_by, proposed_user_id, status, sponsored_items, quantity, sponsorship_value_krw, activity_date, target_participants, sns_posts_required, product_photos_required, other_conditions, submission_deadline, note, responded_user_id, responded_at) values
  ('de000000-0000-4000-8000-000000000001', 'da000000-0000-4000-8000-000000000001', 1, 'club', 'aa000000-0000-4000-8000-000000000002', 'accepted', '평일 4시간 단체 대관 40% 할인 + 첫 회 무료 클리닉', null, 360000, ((now() at time zone 'Asia/Seoul')::date + -5), 16, 2, 0, '단체 사진 1장 이상, 매장 태그 포함', ((now() at time zone 'Asia/Seoul')::date + 20), null, 'aa000000-0000-4000-8000-000000000003', ((((now() at time zone 'Asia/Seoul')::date + -12) + time '15:00') at time zone 'Asia/Seoul')),
  ('de000000-0000-4000-8000-000000000002', 'da000000-0000-4000-8000-000000000002', 1, 'business', 'ab000000-0000-4000-8000-000000000042', 'proposed', '핏온 저당 프로틴 음료', 25, 75000, ((now() at time zone 'Asia/Seoul')::date + 9), 20, 1, 3, null, ((now() at time zone 'Asia/Seoul')::date + 16), null, null, null),
  ('de000000-0000-4000-8000-000000000003', 'da000000-0000-4000-8000-000000000003', 1, 'club', 'ab000000-0000-4000-8000-000000000001', 'superseded', '원정 유니폼 20벌 제작비 30% 지원', 20, null, ((now() at time zone 'Asia/Seoul')::date + 25), 18, 1, 2, null, ((now() at time zone 'Asia/Seoul')::date + 40), null, 'ab000000-0000-4000-8000-000000000043', ((((now() at time zone 'Asia/Seoul')::date + -2) + time '11:00') at time zone 'Asia/Seoul')),
  ('de000000-0000-4000-8000-000000000004', 'da000000-0000-4000-8000-000000000003', 2, 'business', 'ab000000-0000-4000-8000-000000000043', 'proposed', '원정 유니폼 20벌 제작비 30% 지원 + 등번호 무료', 20, null, ((now() at time zone 'Asia/Seoul')::date + 25), 18, 2, 2, '교류전 단체 사진에 유니폼 착용', ((now() at time zone 'Asia/Seoul')::date + 40), 'SNS 게시물을 2건으로 부탁드려요.', null, null)
on conflict do nothing;


-- events (5)
insert into public.events (id, club_id, partnership_id, title, description, starts_at, ends_at, place_name, visibility, is_demo, created_by) values
  ('e1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', null, '정기 스크린 라운딩 (1차)', null, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '14:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '18:00') at time zone 'Asia/Seoul'), '스윙랩 안암점', 'public', true, 'aa000000-0000-4000-8000-000000000002'),
  ('e1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', null, '정기 스크린 라운딩 (2차)', null, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '14:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '18:00') at time zone 'Asia/Seoul'), '스윙랩 안암점', 'public', true, 'aa000000-0000-4000-8000-000000000002'),
  ('e1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'da000000-0000-4000-8000-000000000001', '스윙랩 제휴 라운딩 1회차', '무료 클리닉 포함', ((((now() at time zone 'Asia/Seoul')::date + -5) + time '11:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '15:00') at time zone 'Asia/Seoul'), '스윙랩 안암점', 'public', true, 'aa000000-0000-4000-8000-000000000002'),
  ('e1000000-0000-4000-8000-000000000004', 'c1000000-0000-4000-8000-000000000001', 'da000000-0000-4000-8000-000000000001', '스윙랩 제휴 라운딩 2회차', null, ((((now() at time zone 'Asia/Seoul')::date + 9) + time '11:00') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 9) + time '15:00') at time zone 'Asia/Seoul'), '스윙랩 안암점', 'public', true, 'aa000000-0000-4000-8000-000000000002'),
  ('e1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', null, '수요 새벽 5km', null, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:30') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '07:30') at time zone 'Asia/Seoul'), '개운산 둘레길 입구', 'public', true, 'ab000000-0000-4000-8000-000000000002')
on conflict do nothing;


-- bump_sessions (5)
insert into public.bump_sessions (id, club_id, event_id, partnership_id, title, place_name, center_lat, center_lng, radius_m, max_accuracy_m, opens_at, closes_at, expected_participants, status, started_at, ended_at, is_demo, created_by) values
  ('f1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'e1000000-0000-4000-8000-000000000001', null, '정기 스크린 라운딩 (1차)', '스윙랩 안암점', 37.5864, 127.0291, 100, 100, ((((now() at time zone 'Asia/Seoul')::date + -26) + time '13:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '15:00') at time zone 'Asia/Seoul'), 16, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -26) + time '13:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -26) + time '15:00') at time zone 'Asia/Seoul'), true, 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000001', 'e1000000-0000-4000-8000-000000000002', null, '정기 스크린 라운딩 (2차)', '스윙랩 안암점', 37.5864, 127.0291, 100, 100, ((((now() at time zone 'Asia/Seoul')::date + -12) + time '13:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '15:00') at time zone 'Asia/Seoul'), 16, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -12) + time '13:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -12) + time '15:00') at time zone 'Asia/Seoul'), true, 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000001', 'e1000000-0000-4000-8000-000000000003', 'da000000-0000-4000-8000-000000000001', '스윙랩 제휴 라운딩 1회차', '스윙랩 안암점', 37.5864, 127.0291, 100, 100, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '10:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '12:00') at time zone 'Asia/Seoul'), 16, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -5) + time '10:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -5) + time '12:00') at time zone 'Asia/Seoul'), true, 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000004', 'c1000000-0000-4000-8000-000000000001', 'e1000000-0000-4000-8000-000000000004', 'da000000-0000-4000-8000-000000000001', '스윙랩 제휴 라운딩 2회차', '스윙랩 안암점', 37.5864, 127.0291, 100, 100, ((((now() at time zone 'Asia/Seoul')::date + 9) + time '10:50') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + 9) + time '12:00') at time zone 'Asia/Seoul'), 16, 'scheduled', null, null, true, 'aa000000-0000-4000-8000-000000000002'),
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'e1000000-0000-4000-8000-000000000005', null, '수요 새벽 5km', '개운산 둘레길 입구', 37.5925, 127.0255, 150, 100, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:20') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '07:00') at time zone 'Asia/Seoul'), 12, 'ended', ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:20') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '07:00') at time zone 'Asia/Seoul'), true, 'ab000000-0000-4000-8000-000000000002')
on conflict do nothing;


-- bump_checkins (67)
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
  ('f1000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000036', 'qr_gps', 25, 25, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), ((((now() at time zone 'Asia/Seoul')::date + -7) + time '06:31') at time zone 'Asia/Seoul'), null, null)
on conflict do nothing;


-- posts (8)
insert into public.posts (id, club_id, author_id, event_id, body, visibility, is_demo, created_at) values
  ('9a000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000001', 'aa000000-0000-4000-8000-000000000002', 'e1000000-0000-4000-8000-000000000003', '스윙랩 제휴 라운딩 1회차 끝! 클리닉 덕분에 신입 부원들 드라이버 비거리가 눈에 띄게 늘었어요. 다음 회차는 2주 뒤입니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -5) + time '16:10') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000002', 'c1000000-0000-4000-8000-000000000003', 'ab000000-0000-4000-8000-000000000002', 'e1000000-0000-4000-8000-000000000005', '영하의 날씨에도 15명이 나왔습니다. 다음 주부터는 6시 40분 출발로 바뀌어요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -7) + time '08:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000003', 'c1000000-0000-4000-8000-000000000004', 'ab000000-0000-4000-8000-000000000003', null, '겨울 정기공연 셋리스트 확정했습니다. 합주실 대관 일정은 공지 채널 확인해주세요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -3) + time '21:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000004', 'c1000000-0000-4000-8000-000000000005', 'ab000000-0000-4000-8000-000000000004', null, '12월 출사는 경복궁이었어요. 한복 입은 방문객이 많아 인물 사진 연습하기 좋았습니다. 학기말 사진전에 걸 작품은 이번 주까지 골라주세요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -2) + time '19:30') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000005', 'c1000000-0000-4000-8000-000000000002', 'ab000000-0000-4000-8000-000000000001', null, '서울 지역 대학 교류전 3경기 2승 1무로 마무리했습니다. 다음 학기 교류전 장소를 찾고 있어요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -4) + time '22:10') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000006', 'c1000000-0000-4000-8000-000000000008', 'ab000000-0000-4000-8000-000000000007', null, '겨울방학 학습 캠프 멘토 18명이 모였어요. 1월 둘째 주부터 성북구 지역아동센터 세 곳에서 진행합니다.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -1) + time '20:00') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000007', 'c1000000-0000-4000-8000-000000000006', 'ab000000-0000-4000-8000-000000000005', null, '이번 주 세미나 주제는 2차전지 소재 기업 비교였습니다. 발표 자료는 부원 게시판에 올려두었어요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -6) + time '21:30') at time zone 'Asia/Seoul')),
  ('9a000000-0000-4000-8000-000000000008', 'c1000000-0000-4000-8000-000000000007', 'ab000000-0000-4000-8000-000000000006', null, '금요 모임에 신입 7명이 처음 왔어요. 다음 주에는 입문용 전략 게임 위주로 테이블을 꾸릴게요.', 'public', true, ((((now() at time zone 'Asia/Seoul')::date + -8) + time '23:00') at time zone 'Asia/Seoul'))
on conflict do nothing;


-- platform_admins (1)
insert into public.platform_admins (user_id, note) values
  ('aa000000-0000-4000-8000-000000000004', '데모 관리자 계정')
on conflict do nothing;


-- 파생 데이터
update public.partnerships set current_terms_id = 'de000000-0000-4000-8000-000000000001' where id = 'da000000-0000-4000-8000-000000000001';
do $$ begin perform private.sync_deliverables('da000000-0000-4000-8000-000000000001', 'de000000-0000-4000-8000-000000000001'); end $$;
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

commit;
