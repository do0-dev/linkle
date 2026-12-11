#!/usr/bin/env bash
# 임시 Postgres 에 스키마·RLS·RPC 를 올리고 DB 테스트를 실행한 뒤 정리한다.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
trap '"$ROOT/scripts/db/throwaway-postgres.sh" down' EXIT
URL=$("$ROOT/scripts/db/throwaway-postgres.sh" up | grep TEST_DATABASE_URL | cut -d= -f2-)
TEST_DATABASE_URL="$URL" npx vitest run tests/db "$@"
