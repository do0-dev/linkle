# 진행 상황

마지막 갱신: 2026-12-12 · 현재 단계: **Phase 1 완료 → Phase 2 준비**

## 배포
- GitHub: `do0-dev/linkle` (public, main) — Hobby 플랜 비공개 저장소의 공동 작성자 커밋 배포 차단을 피하려고 공개로 전환 (2026-12-12). 비밀값은 저장소에 없음, 데모 계정 비밀번호만 공개됨
- Vercel: 프로젝트 `linkle` → https://linkle-pablo1128-5138s-projects.vercel.app (main 푸시 시 자동 배포)
  - Deployment Protection: Vercel Authentication 은 Preview 배포에만 적용, Production 은 공개 (발표 시연용)
  - Hobby 플랜은 커밋 작성자가 계정 소유자 GitHub 계정이어야 자동 배포된다
- Supabase: 미연결 (Vercel 환경변수 없음 → 미리보기 모드로 동작)
- 데모 데이터: 서울·고려대 기준 (2026-12-12 변경)

## 완료 (실제로 동작·검증됨)
| 영역 | 내용 | 검증 |
|---|---|---|
| DB 스키마 | 30개 테이블, 22개 enum, 마이그레이션 8개 | 임시 Postgres 16 에 적용 성공 |
| RLS·권한 | 전 테이블 RLS, 열 단위 GRANT, 관리자 자기부여 차단 | DB 테스트 |
| 제휴 RPC | 제안·수정 제안·수락·거절·철회·변경요청·시작·리포트 저장/제출·검토, 상태 이력, 알림, 감사로그 | 전체 흐름 DB 테스트(제안→…→완료) |
| Bump RPC | QR 발급(HMAC 15초), claim, 위치 판정, 중복 차단, 시도 제한, 수동 승인, 세션 잠금, 업체용 집계 | DB 테스트 |
| 도메인 로직 | 제휴 상태 머신, Haversine/판정, 컨텍스트, QR 토큰 파서, Bump 안내 문구 | 단위 테스트 |
| 앱 셸 | 역할별 하단 탭/데스크톱 사이드바, 모드 전환 바텀시트, 상단 바, 미리보기 배너 | E2E·스크린샷 |
| 공개 탐색 | 홈, 탐색(동아리/캠페인/업체 + 검색·필터), 동아리·캠페인·업체 상세, 공개 활동 지표 | E2E (미리보기 모드) |
| 인증 | 가입(약관 동의)·로그인·로그아웃·이메일 콜백·온보딩·프로필 수정, 보호 경로 리다이렉트(proxy) | 빌드·폼 서버 검증 E2E. **실제 Supabase Auth 연동은 미검증** |
| 로그인 화면 | Bump 현황, 제휴 목록(부원: 혜택 / 운영진·업체: 제휴 현황), MY, 알림, 운영·업체 대시보드, 가입 신청 | 타입·빌드. **실데이터 렌더링은 Supabase 연결 후 확인 필요** |
| 데모 데이터 | 가상 학교 4·동아리 8·업체 6·캠페인 7·제휴 3(상태별)·Bump 세션 5·인증 67건, 데모 계정 4 | seed 적용 + DB 테스트 |
| PWA | manifest, 아이콘(임시) | 빌드 |

## 테스트 결과 (2026-12-11 실행)
- `tsc --noEmit` 통과 · `eslint` 통과
- `next build` 통과 (미리보기 모드 / Supabase 환경변수 설정 모드 두 가지)
- Vitest 단위 + DB: 4개 파일 64개 테스트 통과 (DB 테스트는 임시 Postgres 16 + Supabase 스텁)
- Playwright 스모크: 19 통과, 1 건너뜀(모바일 전용 항목의 데스크톱 실행) — 360/430px 가로 스크롤 없음, 하단 탭 터치 영역 ≥44px

## 미검증 / 외부 설정 필요
- 실제 Supabase(GoTrue·PostgREST·Storage) 연동: 이 작업 환경에서 Supabase 바이너리/Docker 를 쓸 수 없어 실행하지 못함. README 의 로컬 Supabase 절차로 확인 필요
  - 확인할 것: 가입 메일 → 콜백 → 온보딩, 데모 계정 로그인, 모드 전환, 가입 신청, 알림 배지
- DB 테스트의 auth/storage 는 스텁이다. 실제 Supabase 에서 Storage 정책(`storage.foldername`)과 Realtime publication 동작 재확인 필요
- 실기기(iOS Safari/Android Chrome) 테스트 미실시

## 알려진 제한
- 캠페인 신청·제휴 상세·Bump 스캔·리포트 화면은 아직 없음(DB 는 준비됨) → 해당 위치에 버튼 대신 안내 문구
- 업체 등록·동아리 생성 UI 없음 → 업체 의도로 가입한 사용자는 대시보드에서 안내만 봄
- 존재하지 않는 상세 URL 은 스트리밍 특성상 HTTP 200 + "페이지를 찾을 수 없어요" 화면 (noindex). 필요 시 상세 조회를 Suspense 밖으로 옮겨 404 상태코드 반환 검토
- 데스크톱은 가운데 칼럼(최대 672px) 레이아웃. 대시보드·리포트는 Phase 3~4 에서 넓은 레이아웃 검토
- CSP 미적용(Phase 6)

## 다음 작업 (Phase 2 첫 단계)
1. 로컬 Supabase 로 인증·데모 계정 흐름 확인 및 Playwright 로그인 E2E 추가
2. 업체 등록/동아리 생성 폼 + Storage 업로드
3. 캠페인 생성 폼 → 제휴 제안서 폼 → `/partnerships/[id]` 상세
