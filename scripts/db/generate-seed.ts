/**
 * src/lib/demo/fixtures.ts → supabase/seed.sql
 * 실행: npm run db:seed:generate
 *
 * seed.sql 은 로컬(supabase db reset)과 데모용 Supabase 프로젝트(SQL Editor / psql)에서 사용한다.
 * 운영 프로젝트에는 적용하지 않는다.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  DEMO_PASSWORD,
  DEMO_TABLES,
  PARTNERSHIP_CURRENT_TERMS,
  demoTable,
  demoUsers,
  type Row,
} from "../../src/lib/demo/fixtures";
import { isRelative, relativeToSql } from "../../src/lib/demo/relative-time";

function lit(value: Row[string]): string {
  if (value === null || value === undefined) return "null";
  if (isRelative(value)) return relativeToSql(value);
  if (typeof value === "number") return String(value);
  if (typeof value === "boolean") return value ? "true" : "false";
  if (Array.isArray(value)) {
    const items = value.map((v) => `"${String(v).replace(/(["\\])/g, "\\$1")}"`).join(",");
    return `'{${items.replace(/'/g, "''")}}'`;
  }
  return `'${String(value).replace(/'/g, "''")}'`;
}

function insert(table: string, rows: Row[], schema = "public"): string {
  if (rows.length === 0) return "";
  const columns = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  const values = rows
    .map((r) => `  (${columns.map((c) => (c in r ? lit(r[c]) : "default")).join(", ")})`)
    .join(",\n");
  return `insert into ${schema}.${table} (${columns.join(", ")}) values\n${values}\non conflict do nothing;\n`;
}

const out: string[] = [];
out.push(`-- =============================================================================
-- LINKLE 데모 시드 (자동 생성 파일 — 직접 수정하지 말 것)
-- 원천: src/lib/demo/fixtures.ts · 생성: npm run db:seed:generate
-- 모든 학교/동아리/업체/인물은 가상이며 is_demo = true 로 표시된다.
-- 데모 로그인 비밀번호: ${DEMO_PASSWORD}  (데모/로컬 프로젝트 전용)
-- =============================================================================
begin;
`);

// 1) auth.users + identities (프로필은 트리거가 생성)
for (const u of demoUsers) {
  const password = u.can_login ? `'${DEMO_PASSWORD}'` : `encode(extensions.gen_random_bytes(24), 'hex')`;
  out.push(`insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, confirmation_token, recovery_token, email_change_token_new, email_change, created_at, updated_at)
values ('00000000-0000-0000-0000-000000000000', '${u.id}', 'authenticated', 'authenticated', '${u.email}',
  extensions.crypt(${password}, extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', ${lit(JSON.stringify({ display_name: u.display_name }))}::jsonb,
  '', '', '', '', now(), now())
on conflict (id) do nothing;
insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values ('${u.id}', '${u.id}', ${lit(JSON.stringify({ sub: u.id, email: u.email, email_verified: true }))}::jsonb, 'email', now(), now(), now())
on conflict do nothing;`);
}

// 2) 테이블 데이터 (학교를 먼저 넣고 프로필을 보강한 뒤 나머지를 넣는다)
for (const { table, rows } of DEMO_TABLES) {
  out.push(`\n-- ${table} (${rows.length})`);
  out.push(insert(table, rows));
  if (table === "schools") {
    // 프로필 보강
    out.push("\n-- 프로필 보강");
    for (const u of demoUsers) {
      const sets = Object.entries(u.profile).map(([k, v]) => `${k} = ${lit(v)}`);
      sets.push(`display_name = ${lit(u.display_name)}`, "is_demo = true");
      out.push(`update public.profiles set ${sets.join(", ")} where id = '${u.id}';`);
    }
  }
}

// 3) 파생 데이터: 합의 조건 연결, 이행 항목, 리포트 초안, 상태 이력
out.push("\n-- 파생 데이터");
for (const [partnershipId, termsId] of Object.entries(PARTNERSHIP_CURRENT_TERMS)) {
  out.push(`update public.partnerships set current_terms_id = '${termsId}' where id = '${partnershipId}';`);
  out.push(`do $$ begin perform private.sync_deliverables('${partnershipId}', '${termsId}'); end $$;`);
}
for (const p of demoTable("partnerships")) {
  out.push(
    `insert into public.partnership_status_history (partnership_id, from_status, to_status, actor_side, note)
select '${p.id}', null, 'proposed', '${p.initiated_by}', '데모 데이터'
where not exists (select 1 from public.partnership_status_history where partnership_id = '${p.id}');`,
  );
  if (p.status === "in_progress") {
    out.push(`insert into public.partnership_reports (partnership_id) values ('${p.id}') on conflict do nothing;`);
  }
}

out.push("\ncommit;\n");

const target = resolve(__dirname, "../../supabase/seed.sql");
writeFileSync(target, out.join("\n"));
console.log(`seed.sql written (${demoUsers.length} users, ${DEMO_TABLES.reduce((n, t) => n + t.rows.length, 0)} rows)`);
