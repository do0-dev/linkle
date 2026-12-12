# LINKLE — 개발 운영 지침

대학 동아리와 제휴업체를 잇고, 협찬의 실행을 Bump 참여 데이터로 증명하는 모바일 우선 웹 서비스.
제휴 매칭이 핵심 비즈니스, Bump와 성과 리포트가 핵심 차별점, 커뮤니티는 유입·리텐션 담당이다. 이 우선순위를 바꾸지 않는다.
**Bump 의 주 목적은 재미(흔들기·점수·리그·친구)다. 인증이 아니다.** QR·위치 확인은 리그를 공정하게 만드는 보조 장치로, 부원 화면에서는 뒤로 숨기고 "인증" 대신 "Bump" 언어를 쓴다. 업체 리포트에서만 방식별 건수를 정직하게 보여준다.

@AGENTS.md

## 세션 시작 시 반드시
1. `docs/PROGRESS.md` 로 현재 상태와 다음 작업을 확인한다.
2. 바꾸려는 영역의 문서를 읽는다 (DB → `docs/DATABASE.md`, 화면 → `docs/DESIGN_SYSTEM.md`, 구조 → `docs/ARCHITECTURE.md`).
3. Next.js 16 은 학습 데이터와 다르다. API를 쓰기 전 `node_modules/next/dist/docs/` 를 확인한다 (Cache Components, `proxy.ts`, async request APIs).

## 절대 원칙
- 동작하는 기능을 임의로 제거하거나 전면 재작성하지 않는다. 변경 범위와 의존성을 먼저 확인한다.
- **권한의 최종 판단은 DB(RLS + SECURITY DEFINER RPC)** 가 한다. 클라이언트·Server Action 의 검사는 UX용이다.
- 상태가 있는 비즈니스 데이터(제휴 상태, 조건, Bump 인증, 멤버십)는 테이블에 직접 쓰지 않고 RPC 로만 변경한다.
- service_role / secret key 를 앱 코드에 두지 않는다. 브라우저에는 URL 과 publishable(anon) key 만 노출된다.
- Bump: 원본 좌표를 저장·로그하지 않는다. 업체에는 집계만 준다. Bump 를 "법적 출석 증명"으로 표현하지 않는다.
- 확인되지 않은 수치(SNS 노출 수, 매출 기여 등)를 만들지 않는다. 사용자 입력 수치는 화면에서 "직접 입력"으로 구분한다.
- 실존 동아리·업체를 제휴 관계처럼 보이게 하지 않는다. 데모 데이터는 `is_demo = true` + "데모" 배지.
- 실행하지 않은 테스트를 통과했다고 기록하지 않는다.

## DB 변경 절차
1. 새 마이그레이션 파일을 `supabase/migrations/` 에 추가한다 (기존 파일 수정 금지, 배포 후에는 특히).
2. 새 public 함수는 `revoke execute ... from public, anon;` 후 필요한 역할에만 grant 한다 (Supabase 기본 권한이 anon 에게 열어둔다).
3. 새 테이블은 RLS 활성화 + 정책 + 열 단위 grant 를 같은 마이그레이션에 둔다.
4. 상태 전이 규칙을 바꾸면 `src/lib/domain/partnership.ts` 와 SQL `private.partnership_transition_allowed` 를 함께 바꾼다.
5. `npm run test:db` → `npm run db:types` (타입 재생성) → `npm run check`.
6. 데모 데이터는 `src/lib/demo/fixtures.ts` 만 고치고 `npm run db:seed:generate` 로 seed.sql 을 재생성한다.

## 코드 구조 규칙
- `src/components/ui` — 디자인 시스템 프리미티브 (비즈니스 로직 없음, v0 개선 대상)
- `src/components/layout`, `src/components/shared` — 앱 셸과 공용 표시 컴포넌트
- `src/lib/domain` — 순수 비즈니스 규칙 (React/Supabase 의존 금지, 단위 테스트 필수)
- `src/server/queries` — 읽기 (server-only), `src/server/actions` — 쓰기 (Server Action, zod 검증)
- `src/server/viewer.ts` — 현재 사용자·조직 권한(Data Access Layer). 세션은 여기서만 읽는다.
- 세션/쿠키/검색 파라미터를 읽는 컴포넌트는 반드시 `<Suspense>` 안에 둔다 (Cache Components).

## 완료 기준 (매 작업 후)
`npm run typecheck && npm run lint && npm run test:unit && npm run build`, DB 변경 시 `npm run test:db`, 화면 변경 시 `npm run test:e2e` (빌드 후).
결과와 남은 작업은 `docs/PROGRESS.md` 에 기록한다.

## 문체
UI 문구는 자연스러운 해요체 한국어. 불필요한 영어·번역투·이모지 금지. 버튼은 동사로 끝낸다 ("신청 보내기").
