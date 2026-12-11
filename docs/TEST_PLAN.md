# 테스트 계획

| 층 | 도구 | 위치 | 실행 |
|---|---|---|---|
| 도메인 단위 | Vitest | `src/**/*.test.ts` | `npm run test:unit` |
| DB (RLS·RPC·제약) | Vitest + pg, 임시 Postgres + Supabase 스텁 | `tests/db/*.test.ts` | `npm run test:db` (Linux, postgres 패키지 필요) |
| E2E | Playwright (mobile/desktop 프로젝트) | `tests/e2e/*.spec.ts` | `npm run build && npm run test:e2e` |
| 정적 | tsc, ESLint, next build | – | `npm run check` |

DB 테스트는 각 테스트를 트랜잭션 안에서 실행하고 항상 롤백한다(시드 보존). `t.as(userId)` 로 `authenticated` 역할 + JWT sub 를 흉내 낸다.
macOS 등 로컬: `supabase start` 후 `TEST_DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:54322/postgres npx vitest run tests/db` (seed 적용된 상태 필요).

## 현재 커버리지 (Phase 1)
### 권한
- anon: 공개 데이터만, 제휴·멤버십·프로필·Bump 접근 불가, 생성 불가
- 부원이 동아리 수정 불가 / 운영진은 자기 동아리만 / 보호 컬럼 수정 불가
- 멤버십 권한 상승·관리자 자기부여·서명함수 호출 불가
- 프로필·사업자정보·제휴 열람 범위, 관리자 전체 열람
- 업체는 Bump 개인 기록 불가·집계만 / 원본 좌표 컬럼 부재 / 인증 기록 직접 생성·수정 불가(불변 트리거)
- Storage: 동아리 미디어 운영진만, 비UUID 경로 거부, 증빙은 당사자만 읽고 동아리만 업로드
### 비즈니스 흐름
- 가입 신청 → 중복 차단 → 승인 권한 → 부원 수 반영 → 알림 / owner 탈퇴 금지 / 임명은 owner 만
- 제휴 전체 흐름(제안→협의→확정→진행→Bump→리포트→수정요청→재제출→승인), 상태 이력 8단계 일치
- 자기 조건 수락 금지, 응답 대기 중 재제안 금지, 캠페인 중복 신청 금지, 마감 캠페인 거부, 조건 불변, 확정 후 변경 거절 시 기존 합의 유지, 거절/철회 권한, 단계 건너뛰기 금지, 종료 후 전이 금지
### Bump
- 토큰 형식(개인정보 없음), 발급 권한, 변조·형식 오류·윈도 위조, 2분 전 토큰 만료, 비부원, 세션 종료 후
- success / too_far / uncertain / low_accuracy / stale_location / invalid_location, 재인증 차단, claim 재사용·타인 claim 불가, 시도 제한
- 세션 시작 후 기준 잠금(RLS + 트리거), 수동 승인(사유·승인자·감사로그), 자기 승인 금지
### 화면 (미리보기 모드)
- 홈·탐색(탭/필터/검색/빈 결과)·상세 3종·404·로그인 필요 화면·가입 서버 검증
- 360px/430px 가로 스크롤 없음, 하단 탭 터치 영역

## Phase 2~3 에 추가할 테스트
- [ ] 로컬 Supabase E2E: 가입 → 메일(Inbucket/Mailpit) 링크 → 온보딩 → 동아리 가입 신청 → 운영진 승인
- [ ] 업체 캠페인 생성 → 동아리 신청 → 조건 협의 → 확정 (두 브라우저 컨텍스트, 양측 화면 일치)
- [ ] Bump: 운영진 QR 화면 + 부원 스캔(Playwright `context.setGeolocation`, 카메라 대신 URL 진입), 권한 거부(`permissions: []`), QR 만료(시계 이동)
- [ ] 동시성: 같은 사용자 동시 checkin 10회 → 1건만 생성
- [ ] 리포트 제출 → 업체 수정 요청 → 재제출 → 승인, 인쇄 화면 스냅샷
- [ ] 모의 위치 기능은 `NODE_ENV !== 'production'` 및 테스트 프로젝트에서만 활성 (운영 우회 불가 테스트)
- [ ] 실기기: iOS Safari(위치 정확도·카메라·safe area·키보드), Android Chrome
- [ ] 접근성: axe 검사, 키보드 탐색, 스크린리더 라벨
