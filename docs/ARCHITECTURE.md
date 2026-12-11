# 아키텍처

## 스택과 버전 (2026-12-11 확인)
| 영역 | 선택 | 비고 |
|---|---|---|
| 프레임워크 | Next.js 16.5.1 (App Router, Turbopack) | `cacheComponents` + `partialPrefetching` 활성. `middleware` → `proxy.ts` |
| 언어 | TypeScript 5 (strict) | |
| UI | React 19.3, Tailwind CSS 4.3, radix-ui, vaul(바텀시트), lucide-react | shadcn/ui 방식의 자체 컴포넌트(`src/components/ui`) — CLI 레지스트리 접근이 막혀 직접 작성, `components.json` 없이도 shadcn 패턴과 호환 |
| 폰트 | Pretendard Variable (dynamic subset, 자체 호스팅) | 필요한 글자 범위만 내려받음 |
| 백엔드 | Supabase (Postgres, Auth, Storage, Realtime) | `@supabase/ssr` 0.12, `@supabase/supabase-js` 2.120 |
| 검증 | zod 4 | Server Action 입력 |
| 테스트 | Vitest 5, Playwright 1.66, 임시 Postgres 16 | |
| 배포 | Vercel | |

**스택 변경 없음.** 마스터 프롬프트 권장 스택을 그대로 쓰되, 별도 API 서버를 두지 않고 *Postgres 함수(RPC) + RLS* 를 비즈니스 규칙의 최종 집행자로 삼았다. 이유: (1) 브라우저에서 Supabase 를 직접 호출해도 규칙이 우회되지 않음, (2) 동시성(중복 인증·중복 신청)을 DB 제약으로 원자적으로 막을 수 있음, (3) 향후 네이티브 앱이 같은 RPC를 그대로 사용 가능.

## 계층
```
Browser ──(Server Components / Server Actions)──► Next.js (Vercel)
   │                                                 │  createServerClient(publishable key + 사용자 세션 쿠키)
   │                                                 ▼
   └──(필요 시 Realtime 구독, 같은 세션)───────► Supabase PostgREST / Auth / Storage
                                                     │
                                                     ▼
                                   Postgres: RLS 정책 · 열 단위 GRANT · SECURITY DEFINER RPC
                                             private 스키마(헬퍼·비밀키, API 비노출)
```
- **읽기**: `src/server/queries/*` (server-only). 모든 행 범위는 RLS.
- **쓰기**: `src/server/actions/*` → zod 검증 → `supabase.rpc(...)` 또는 RLS 허용 컬럼만 update.
- **세션**: `src/proxy.ts` 가 매 요청 `auth.getClaims()` 로 토큰 검증·갱신, 보호 경로는 `/login?next=` 로 리다이렉트.
- **현재 사용자/권한**: `src/server/viewer.ts` (React `cache` 로 요청당 1회). 활동 컨텍스트 쿠키(`linkle_ctx`)는 "선택"일 뿐이며 매번 실제 멤버십으로 재검증한다.

## Cache Components 규칙
- 세션·쿠키·`searchParams`·`params`·현재 시각을 쓰는 컴포넌트는 `<Suspense>` 안에서만 렌더한다.
- 레이아웃은 `getViewer()` promise 를 기다리지 않고 `NavProvider` 로 넘긴다 → 본문은 세션을 기다리지 않고 스트리밍, 내비게이션만 해석 후 교체.
- 공개 조회 함수는 `await connection()` 으로 요청 시점 실행(D-day 계산 등).
- 클라이언트 `usePathname()` 은 Suspense 안에서만 호출(fallback 에서는 호출 금지).

## 미리보기 모드
`NEXT_PUBLIC_SUPABASE_URL` 이 없으면 공개 화면은 `src/lib/demo/fixtures.ts` 를 읽기 전용으로 사용하고 상단에 "미리보기 모드" 배너를 띄운다. 로그인·신청 등 쓰기 기능은 동작하지 않음을 명시한다. 데모 시드(seed.sql)도 같은 파일에서 생성되므로 구조가 항상 일치한다.

## 보안 설계
| 위협 | 대응 |
|---|---|
| 관리자 권한 탈취 | `platform_admins` 는 정책상 INSERT 불가(API 경로 없음). SQL/서비스 롤로만 부여 |
| 타 조직 데이터 접근 | 모든 테이블 RLS, 헬퍼는 항상 `auth.uid()` 기준(SECURITY DEFINER, `search_path=''`) |
| 보호 컬럼 변조 | 열 단위 GRANT: `member_count`, `is_demo`, `verification_status`, `status` 등은 클라이언트 UPDATE 불가 |
| 제휴 상태 조작 | 상태 전이는 RPC 전용 + 전이 표 검증 + 측(side)별 권한 + 이력/감사로그 |
| 합의 조건 변조 | `partnership_terms` 는 내용 변경 트리거로 차단(불변), 변경은 새 버전 + 상대 수락 |
| Bump 조작 | 인증 기록 INSERT/UPDATE 권한 없음, RPC 에서 서명·시간·멤버십·위치·중복 검증, `UNIQUE`, 불변 트리거, 시도 제한 |
| QR 재사용 | 15초 윈도 HMAC(비밀키는 `private.app_secrets`, 어떤 API 역할도 읽기 불가) |
| 오픈 리다이렉트 | `safeNextPath()` 로 내부 경로만 허용 |
| XSS | React 기본 이스케이프, `dangerouslySetInnerHTML` 미사용, 외부 링크 `rel="noopener noreferrer nofollow"` |
| 클릭재킹 등 | `X-Frame-Options: DENY`, `Permissions-Policy`(camera/geolocation self), HSTS. **CSP 는 Phase 6** |
| 파일 업로드 | 버킷별 MIME·용량 제한(서버 강제), 경로 첫 폴더=소유 엔티티 UUID 로 정책 검사, 증빙 버킷 비공개 |
| 비밀값 | service_role 키 미사용. `.env.local` 은 git 제외, `.env.example` 에 공개 가능 값만 |
| 요청 제한 | Bump 는 DB 기반 제한. 일반 API 제한은 Supabase Auth 기본 제한 + Phase 6 에 Vercel Firewall/미들웨어 검토 |

## 확장 설계
- **네이티브 앱**: 모든 쓰기가 RPC 이므로 앱이 같은 함수를 호출하면 된다. PWA manifest 포함(서비스워커는 Phase 6).
- **Bump 인증 수단 확장**: `checkin_method` enum 과 `bump_scan_claims`(인증 수단과 무관한 1단계 증표)를 분리해 BLE/NFC 를 claim 발급 방식만 추가해 붙일 수 있다.
- **과금**: 캠페인·제휴 단위 기록이 있어 구독/수수료/건당 과금 모두 테이블 추가로 대응.
