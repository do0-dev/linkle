import { Pool, type PoolClient } from "pg";

export const DB_URL = process.env.TEST_DATABASE_URL;
export const hasDb = Boolean(DB_URL);

let pool: Pool | null = null;
function getPool() {
  if (!pool) pool = new Pool({ connectionString: DB_URL, max: 4 });
  return pool;
}

export async function closePool() {
  await pool?.end();
  pool = null;
}

export type Tx = {
  /** 로그인 사용자(authenticated)로 전환. null 이면 anon */
  as: (userId: string | null) => Promise<void>;
  /** 슈퍼유저로 복귀 (테스트 준비용) */
  su: () => Promise<void>;
  q: <T extends Record<string, unknown> = Record<string, unknown>>(
    sql: string,
    params?: unknown[],
  ) => Promise<T[]>;
  one: <T extends Record<string, unknown> = Record<string, unknown>>(
    sql: string,
    params?: unknown[],
  ) => Promise<T>;
  /** 실패를 기대하는 쿼리: savepoint 로 감싸 트랜잭션을 유지하고 에러 메시지를 반환 */
  fails: (sql: string, params?: unknown[]) => Promise<string>;
};

/** 각 테스트는 트랜잭션 안에서 실행되고 항상 롤백된다 (시드 데이터 보존) */
export async function tx<T>(fn: (t: Tx) => Promise<T>): Promise<T> {
  const client: PoolClient = await getPool().connect();
  let sp = 0;
  try {
    await client.query("begin");
    const t: Tx = {
      as: async (userId) => {
        await client.query("reset role");
        await client.query(
          `set local role ${userId ? "authenticated" : "anon"}`,
        );
        await client.query(
          "select set_config('request.jwt.claim.sub', $1, true)",
          [userId ?? ""],
        );
      },
      su: async () => {
        await client.query("reset role");
        await client.query(
          "select set_config('request.jwt.claim.sub', '', true)",
        );
      },
      q: async (sql, params) => (await client.query(sql, params)).rows,
      one: async (sql, params) => {
        const rows = (await client.query(sql, params)).rows;
        if (rows.length !== 1)
          throw new Error(`expected 1 row, got ${rows.length}: ${sql}`);
        return rows[0];
      },
      fails: async (sql, params) => {
        const name = `sp_${++sp}`;
        await client.query(`savepoint ${name}`);
        try {
          await client.query(sql, params);
        } catch (e) {
          await client.query(`rollback to savepoint ${name}`);
          return (e as Error).message;
        }
        await client.query(`release savepoint ${name}`);
        throw new Error(`expected failure but succeeded: ${sql}`);
      },
    };
    return await fn(t);
  } finally {
    await client.query("rollback").catch(() => {});
    client.release();
  }
}

/** 테스트 전용 신규 사용자 (트랜잭션 롤백 시 함께 사라짐) */
export async function createUser(t: Tx, name = "외부 사용자"): Promise<string> {
  await t.su();
  const row = await t.one<{ id: string }>(
    `insert into auth.users (id, email, raw_user_meta_data)
     values (gen_random_uuid(), gen_random_uuid()::text || '@test.local', jsonb_build_object('display_name', $1::text))
     returning id`,
    [name],
  );
  return row.id;
}
