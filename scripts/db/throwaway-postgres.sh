#!/usr/bin/env bash
# 테스트 전용 임시 PostgreSQL 16 클러스터를 띄우고, Supabase 스텁 + 마이그레이션 + 시드를 적용한다.
# Docker 없이 CI/샌드박스에서 RLS·RPC를 검증하기 위한 스크립트다. (Linux, postgres 패키지 필요)
# 사용법: scripts/db/throwaway-postgres.sh up|down
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
PGBIN="${PGBIN:-$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -1)}"
DATA_DIR="${PGDATA_DIR:-/tmp/linkle-pgdata}"
PORT="${PGPORT_TEST:-54330}"
SOCK=/tmp
RUN_AS=()
if [ "$(id -u)" = "0" ]; then RUN_AS=(runuser -u postgres --); fi

case "${1:-up}" in
  up)
    if [ -d "$DATA_DIR" ]; then "${RUN_AS[@]}" "$PGBIN/pg_ctl" -D "$DATA_DIR" stop -m fast >/dev/null 2>&1 || true; rm -rf "$DATA_DIR"; fi
    mkdir -p "$DATA_DIR" && chown -R "${RUN_AS:+postgres}" "$DATA_DIR" 2>/dev/null || true
    "${RUN_AS[@]}" "$PGBIN/initdb" -D "$DATA_DIR" -U postgres --auth=trust -E UTF8 --locale=C.UTF-8 >/dev/null
    "${RUN_AS[@]}" "$PGBIN/pg_ctl" -D "$DATA_DIR" -o "-p $PORT -k $SOCK -c listen_addresses=localhost" -l "$DATA_DIR/log" start >/dev/null
    URL="postgresql://postgres@localhost:$PORT/postgres"
    psql "$URL" -v ON_ERROR_STOP=1 -q -c "create database linkle_test" >/dev/null
    DB="postgresql://postgres@localhost:$PORT/linkle_test"
    psql "$DB" -v ON_ERROR_STOP=1 -q -f "$ROOT/tests/db/supabase-stub.sql"
    for f in "$ROOT"/supabase/migrations/*.sql; do
      psql "$DB" -v ON_ERROR_STOP=1 -q -f "$f" || { echo "migration failed: $f"; exit 1; }
    done
    if [ -f "$ROOT/supabase/seed.sql" ]; then psql "$DB" -v ON_ERROR_STOP=1 -q -f "$ROOT/supabase/seed.sql"; fi
    echo "TEST_DATABASE_URL=$DB"
    ;;
  down)
    "${RUN_AS[@]}" "$PGBIN/pg_ctl" -D "$DATA_DIR" stop -m fast >/dev/null 2>&1 || true
    rm -rf "$DATA_DIR"
    ;;
esac
