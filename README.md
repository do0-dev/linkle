# LINKLE (링클)

동아리를 양방향으로 잇고, 협찬의 실행을 증명하다.
대학 동아리와 제휴업체를 연결하고, 제휴 조건 협의부터 현장 참여 인증(Bump), 성과 리포트까지 관리하는 모바일 우선 웹 서비스입니다.

- 기획: [`docs/PRD.md`](docs/PRD.md) · 구조: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) · DB: [`docs/DATABASE.md`](docs/DATABASE.md)
- 진행 상황: [`docs/PROGRESS.md`](docs/PROGRESS.md) · 로드맵: [`docs/ROADMAP.md`](docs/ROADMAP.md)
- 개발 지침(AI 에이전트 포함): [`CLAUDE.md`](CLAUDE.md)

## 요구 사항
- Node.js 20.9 이상 (22 권장), npm
- Supabase: 로컬 개발은 [Supabase CLI](https://supabase.com/docs/guides/local-development) + Docker, 또는 supabase.com 프로젝트

## 1) 바로 써보기 — 체험 모드 (DB 없이, 로그인 없이)
```bash
npm install
npm run dev        # http://localhost:3000
```
Supabase 환경변수가 없으면 **체험 모드**로 실행됩니다. 상단 역할 버튼으로 부원·동아리 운영진·업체를 바꿔가며 가입, 제휴 제안·협의, Bump 인증, 리포트 작성·검토까지 모두 써볼 수 있고, 데이터는 브라우저(localStorage)에만 저장됩니다. 배포 주소: https://linkle-pablo1128-5138s-projects.vercel.app

> 위치(Bump)·카메라(QR 스캔)는 https 또는 localhost 에서만 동작합니다.

## 2) 로컬 Supabase 로 전체 기능 실행 (권장)
```bash
npx supabase start            # Docker 필요. 마이그레이션 + supabase/seed.sql 자동 적용
npx supabase status           # API URL, Publishable key 확인
cp .env.example .env.local    # NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY 입력
npm run dev
```
- 스키마를 다시 만들고 데모 데이터를 넣으려면 `npx supabase db reset`
- 가입 인증 메일은 로컬 메일 확인 도구(`supabase status` 의 Mailpit/Inbucket URL)에서 확인

### 데모 계정 (데모/로컬 전용, 비밀번호 `linkle-demo-1234`)
| 이메일 | 역할 |
|---|---|
| member@demo.linkle.test | 일반 부원 (페어웨이·새벽달리기 소속, 빛담 가입 신청 중) |
| club@demo.linkle.test | 페어웨이 회장 (상단 모드 전환 → "페어웨이 운영") |
| business@demo.linkle.test | 스윙랩 스크린골프 대표 |
| admin@demo.linkle.test | 플랫폼 관리자 |

모든 학교·동아리·업체·인물은 가상이며 화면에 "데모" 배지가 붙습니다.

## 3) supabase.com 프로젝트에 연결
1. 프로젝트 생성 (무료 플랜으로 시작 가능, 리전은 Seoul 권장)
2. 스키마 적용: `npx supabase link --project-ref <ref>` → `npx supabase db push`
3. **데모용 프로젝트에만** 데모 데이터 적용: SQL Editor 에 `supabase/seed.sql` 내용을 붙여 실행 (운영 프로젝트에는 적용 금지)
4. Authentication → URL Configuration
   - Site URL: 배포 주소 (예: `https://linkle.vercel.app`)
   - Redirect URLs: `https://<도메인>/auth/callback`, `http://localhost:3000/auth/callback`
5. Authentication → Providers → Email: 비밀번호 최소 길이 8, 이메일 확인 사용 권장
6. 운영 메일 발송은 Supabase 기본 SMTP 제한이 있으므로 출시 전 커스텀 SMTP 설정
7. `.env.local` (또는 Vercel 환경변수)에 URL·publishable key 입력

관리자 지정: SQL Editor 에서 `insert into public.platform_admins (user_id, note) values ('<auth.users id>', '운영팀');`

## 4) Vercel 배포
1. GitHub 저장소를 Vercel 에 Import (Framework: Next.js, 기본 설정)
2. Environment Variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL`
3. 배포 도메인을 Supabase Redirect URLs 에 추가
> 위치 인증(Geolocation)과 카메라는 https 에서만 동작합니다. Vercel 배포 주소나 로컬 `localhost` 에서 테스트하세요.

## 스크립트
| 명령 | 설명 |
|---|---|
| `npm run dev` / `build` / `start` | 개발 서버 / 프로덕션 빌드 / 실행 |
| `npm run typecheck` / `lint` | 타입 검사 / ESLint |
| `npm run test:unit` | 도메인 로직 단위 테스트 |
| `npm run test:db` | 임시 Postgres 에 마이그레이션·시드를 올려 RLS·RPC 테스트 (Linux + postgresql 패키지) |
| `npm run test:e2e` | Playwright 스모크 (먼저 `npm run build`) |
| `npm run check` | typecheck + lint + 단위 테스트 + build |
| `npm run db:seed:generate` | `src/lib/demo/fixtures.ts` → `supabase/seed.sql` |
| `npm run db:types` | DB 에서 `database.types.ts` 생성 (`TEST_DATABASE_URL` 필요). Supabase CLI 가 있으면 `npx supabase gen types typescript --local` 도 가능 |

## 폴더 구조
```
supabase/migrations   스키마·RLS·RPC (권한의 최종 집행자)
supabase/seed.sql     데모 데이터 (자동 생성)
src/app               라우트 ((app): 앱 셸, (auth): 인증)
src/components        ui(디자인 시스템) · layout(셸) · shared
src/lib/domain        순수 비즈니스 규칙 (+ 테스트)
src/lib/supabase      클라이언트 · 타입
src/server            viewer(권한 DAL) · queries(읽기) · actions(쓰기)
tests/db, tests/e2e   DB 테스트 · E2E
docs/                 기획·설계·진행 문서
```

## 출시 전 확인 (요약)
개인정보 처리방침·이용약관·위치정보 이용 동의 확정본, 위치기반서비스사업자 신고 필요 여부, 데모/운영 프로젝트 분리, CSP 적용 — 자세한 목록은 `docs/PRD.md` 11절.
