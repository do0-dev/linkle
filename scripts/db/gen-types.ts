/**
 * 실행 중인 DB(public 스키마)를 읽어 supabase-js 용 Database 타입을 생성한다.
 * Supabase CLI(`supabase gen types`)와 같은 형태이며, Docker 없이 쓰기 위해 직접 구현했다.
 * 실행: TEST_DATABASE_URL=... npm run db:types
 * Supabase CLI 를 쓸 수 있으면 `supabase gen types typescript --local > src/lib/supabase/database.types.ts` 로 대체해도 된다.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { Client } from "pg";

const url = process.env.TEST_DATABASE_URL ?? process.env.DATABASE_URL;
if (!url) throw new Error("TEST_DATABASE_URL 이 필요합니다");

const client = new Client({ connectionString: url });

function scalar(udt: string, enums: Set<string>): string {
  if (enums.has(udt)) return `Database["public"]["Enums"]["${udt}"]`;
  switch (udt) {
    case "int2":
    case "int4":
    case "int8":
    case "numeric":
    case "float4":
    case "float8":
      return "number";
    case "bool":
      return "boolean";
    case "json":
    case "jsonb":
      return "Json";
    default:
      return "string";
  }
}

function tsType(udt: string, enums: Set<string>): string {
  if (udt.startsWith("_")) return `${scalar(udt.slice(1), enums)}[]`;
  return scalar(udt, enums);
}

async function main() {
  await client.connect();

  const enumRows = (
    await client.query<{ name: string; values: string[] }>(`
      select t.typname as name, array_agg(e.enumlabel::text order by e.enumsortorder) as values
        from pg_type t join pg_enum e on e.enumtypid = t.oid
        join pg_namespace n on n.oid = t.typnamespace
       where n.nspname = 'public' group by t.typname order by t.typname`)
  ).rows;
  const enums = new Set(enumRows.map((e) => e.name));

  const columns = (
    await client.query<{
      table_name: string; column_name: string; udt_name: string; is_nullable: string;
      column_default: string | null; is_identity: string; is_generated: string;
    }>(`
      select c.table_name, c.column_name, c.udt_name, c.is_nullable, c.column_default, c.is_identity, c.is_generated
        from information_schema.columns c
        join information_schema.tables t on t.table_schema = c.table_schema and t.table_name = c.table_name
       where c.table_schema = 'public' and t.table_type = 'BASE TABLE'
       order by c.table_name, c.ordinal_position`)
  ).rows;

  const fks = (
    await client.query<{
      table_name: string; name: string; columns: string[]; ref_table: string; ref_columns: string[]; one_to_one: boolean;
    }>(`
      select cl.relname as table_name, con.conname as name,
             array(select attname from pg_attribute where attrelid = con.conrelid and attnum = any(con.conkey) order by attnum)::text[] as columns,
             rcl.relname as ref_table,
             array(select attname from pg_attribute where attrelid = con.confrelid and attnum = any(con.confkey) order by attnum)::text[] as ref_columns,
             exists (select 1 from pg_index i where i.indrelid = con.conrelid and i.indisunique and i.indpred is null
                       and i.indkey::int2[] @> con.conkey and cardinality(i.indkey::int2[]) = cardinality(con.conkey)) as one_to_one
        from pg_constraint con
        join pg_class cl on cl.oid = con.conrelid join pg_namespace n on n.oid = cl.relnamespace
        join pg_class rcl on rcl.oid = con.confrelid join pg_namespace rn on rn.oid = rcl.relnamespace
       where con.contype = 'f' and n.nspname = 'public' and rn.nspname = 'public'
       order by cl.relname, con.conname`)
  ).rows;

  const fns = (
    await client.query<{
      name: string; arg_names: string[] | null; arg_types: string[]; arg_modes: string[] | null;
      n_defaults: number; ret: string; retset: boolean; out_names: string[] | null; out_types: string[] | null;
    }>(`
      select p.proname as name, p.proargnames::text[] as arg_names,
             array(select format_type(unnest(p.proargtypes), null))::text[] as arg_types,
             p.proargmodes::text[] as arg_modes, p.pronargdefaults as n_defaults,
             format_type(p.prorettype, null) as ret, p.proretset as retset,
             case when p.proargmodes is not null then
               array(select p.proargnames[i] from generate_subscripts(p.proargmodes, 1) i where p.proargmodes[i] = 't')::text[] end as out_names,
             case when p.proargmodes is not null then
               array(select (select typname from pg_type where oid = p.proallargtypes[i]) from generate_subscripts(p.proargmodes, 1) i where p.proargmodes[i] = 't')::text[] end as out_types
        from pg_proc p join pg_namespace n on n.oid = p.pronamespace
       where n.nspname = 'public' and p.prokind = 'f'
       order by p.proname`)
  ).rows;
  const typeOid = (await client.query<{ fmt: string; typname: string }>(
    `select format_type(oid, null) as fmt, typname from pg_type`,
  )).rows;
  const fmtToUdt = new Map(typeOid.map((r) => [r.fmt, r.typname]));
  const udtOf = (fmt: string) => fmtToUdt.get(fmt) ?? fmtToUdt.get(fmt.replace(/^public\./, "")) ?? "text";

  await client.end();

  const out: string[] = [];
  out.push(`// 자동 생성 파일 — 직접 수정하지 말 것 (npm run db:types)
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  __InternalSupabase: { PostgrestVersion: "13" };
  public: {
    Tables: {`);

  const tables = Array.from(new Set(columns.map((c) => c.table_name)));
  for (const table of tables) {
    const cols = columns.filter((c) => c.table_name === table);
    const row = cols.map((c) => `          ${c.column_name}: ${tsType(c.udt_name, enums)}${c.is_nullable === "YES" ? " | null" : ""};`);
    const insert = cols
      .filter((c) => c.is_generated !== "ALWAYS")
      .map((c) => {
        const optional = c.is_nullable === "YES" || c.column_default !== null || c.is_identity === "YES";
        return `          ${c.column_name}${optional ? "?" : ""}: ${tsType(c.udt_name, enums)}${c.is_nullable === "YES" ? " | null" : ""};`;
      });
    const update = insert.map((l) => l.replace(/^(\s+\w+)\??:/, "$1?:"));
    const rels = fks
      .filter((f) => f.table_name === table)
      .map(
        (f) => `          {
            foreignKeyName: "${f.name}";
            columns: [${f.columns.map((c) => `"${c}"`).join(", ")}];
            isOneToOne: ${f.one_to_one};
            referencedRelation: "${f.ref_table}";
            referencedColumns: [${f.ref_columns.map((c) => `"${c}"`).join(", ")}];
          },`,
      );
    out.push(`      ${table}: {
        Row: {
${row.join("\n")}
        };
        Insert: {
${insert.join("\n")}
        };
        Update: {
${update.join("\n")}
        };
        Relationships: [
${rels.join("\n")}
        ];
      };`);
  }
  out.push(`    };
    Views: { [_ in never]: never };
    Functions: {`);

  for (const f of fns) {
    const modes = f.arg_modes ?? [];
    const inNames = (f.arg_names ?? []).filter((_, i) => !modes.length || modes[i] === "i");
    const nRequired = f.arg_types.length - f.n_defaults;
    const args = f.arg_types.map((t, i) => `${inNames[i]}${i >= nRequired ? "?" : ""}: ${tsType(udtOf(t), enums)}`);
    let returns: string;
    if (f.out_names && f.out_names.length) {
      const fields = f.out_names.map((n, i) => `${n}: ${tsType(f.out_types![i], enums)}`).join("; ");
      returns = `{ ${fields} }[]`;
    } else if (f.ret === "void") {
      returns = "undefined";
    } else {
      returns = tsType(udtOf(f.ret), enums) + (f.retset ? "[]" : "");
    }
    out.push(`      ${f.name}: {
        Args: ${args.length ? `{ ${args.join("; ")} }` : "never"};
        Returns: ${returns};
      };`);
  }

  out.push(`    };
    Enums: {`);
  for (const e of enumRows) {
    out.push(`      ${e.name}: ${e.values.map((v) => `"${v}"`).join(" | ")};`);
  }
  out.push(`    };
    CompositeTypes: { [_ in never]: never };
  };
};

type PublicSchema = Database["public"];
export type Tables<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Row"];
export type TablesInsert<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Insert"];
export type TablesUpdate<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Update"];
export type Enums<T extends keyof PublicSchema["Enums"]> = PublicSchema["Enums"][T];
`);

  const target = resolve(__dirname, "../../src/lib/supabase/database.types.ts");
  writeFileSync(target, out.join("\n"));
  console.log(`database.types.ts written: ${tables.length} tables, ${fns.length} functions, ${enumRows.length} enums`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
