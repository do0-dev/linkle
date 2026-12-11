# 데이터베이스

마이그레이션: `supabase/migrations/` (파일 순서대로 적용) · 타입: `src/lib/supabase/database.types.ts` (`npm run db:types` 로 생성)

## 마이그레이션 구성
| 파일 | 내용 |
|---|---|
| 0100_foundation | 확장(pgcrypto, citext), `private` 스키마, QR 서명키, 학교·프로필·관리자·감사로그·알림 |
| 0200_organizations | 동아리·동아리 멤버십·업체·업체 비공개 정보·업체 멤버십, 권한 헬퍼, 가입 RPC |
| 0300_partnerships | 캠페인·제휴·조건(버전)·상태 이력·이행 항목·리포트·증빙, 상태 전이 RPC |
| 0400_bump | 일정·Bump 세션·인증·수동 승인·스캔 claim·시도 기록, QR/위치 RPC |
| 0500_community | 피드·댓글·반응·즐겨찾기·대화·메시지·신고, Realtime 등록 |
| 0600_storage | 버킷 4개와 경로 기반 정책 |
| 0700_grants | 테이블·열 단위 GRANT 재정의, 함수 실행 권한 |
| 0800_member_benefits | 부원용 혜택 조회, 공개 활동 지표(집계) |

## 프롬프트 초안 대비 변경과 근거
| 초안 | 실제 | 근거 |
|---|---|---|
| `partnership_proposals` + `partnerships` | `partnerships(status='proposed')` + `partnership_terms` v1 로 통합 | 제안~완료까지 ID 불변 → 양측 화면이 같은 레코드를 보고 FK·알림 링크가 단순 |
| `reports` | `partnership_reports` + 신고는 `moderation_reports` | '리포트'가 성과 리포트와 신고 두 의미라 분리 |
| – | `partnership_status_history` | 상태 변경 내역 저장 요구 |
| – | `business_private_info` | 사업자번호·연락처를 공개 프로필과 분리(구성원·관리자만 열람) |
| – | `bump_manual_requests`, `bump_attempts`, `private.bump_scan_claims` | 수동 승인 사유 기록, 요청 제한, QR/위치 2단계 인증 |
| – | `platform_admins` | 관리자 권한을 프로필 컬럼이 아닌 별도 테이블로 → API 로 자기 부여 불가 |
| – | `schools` | 학교 필터·표기 일관성 |

## 핵심 관계
```
auth.users 1─1 profiles
users ─< club_memberships >─ clubs ─< events ─< bump_sessions ─< bump_checkins
users ─< business_memberships >─ businesses ─1 business_private_info
businesses ─< campaigns
clubs ─< partnerships >─ businesses   (campaign_id 선택)
partnerships ─< partnership_terms (version)   partnerships.current_terms_id → 합의된 버전
partnerships ─< partnership_deliverables, partnership_status_history, 1─1 partnership_reports ─< report_evidence
partnerships 1─1 conversations ─< messages
bump_sessions.partnership_id → partnerships (제휴 성과 집계)
```

## 권한 헬퍼 (private 스키마, SECURITY DEFINER)
`is_platform_admin()`, `is_club_member(club)`, `is_club_staff(club)`, `is_business_member(biz)`, `is_business_manager(biz)`, `can_view_club`, `can_view_profile`, `partnership_side(p)` (결정 권한: 동아리 운영진 / 업체 owner·manager), `is_partnership_party(p)` (열람 권한: 업체 staff 포함), `can_view_post`, `can_access_conversation`

## RLS 요약
| 테이블 | anon | authenticated 읽기 | 쓰기 |
|---|---|---|---|
| schools, businesses | 전체 | 전체 | 관리자(SQL) / 업체 manager 가 자기 업체 열 일부 |
| clubs | public | public + 소속 비공개 | 생성: 본인=owner 자동, 수정: 운영진(허용 열만) |
| campaigns | open/closed | + 자기 업체 draft | 업체 manager |
| club_memberships | – | 본인, 소속 동아리 승인 부원, 운영진은 전체 | RPC 전용 |
| profiles | – | 본인, 같은 동아리/업체, 관리자 | 본인(허용 열만) |
| partnerships·terms·history·deliverables·reports | – | 당사자·관리자 | RPC 전용 |
| report_evidence | – | 당사자 | 동아리 측, 리포트 작성/수정 단계에서만 |
| events | 공개 동아리의 공개 일정 | + 부원, 제휴 당사자 | 운영진 |
| bump_sessions | – | 부원, 연결 제휴 당사자 | 운영진(시작 전만 수정), 상태는 RPC |
| bump_checkins | – | 본인, 운영진 (업체는 집계 RPC만) | 없음(RPC) |
| notifications | – | 본인 | 본인 read_at 만 |
| audit_logs, bump_attempts | – | 관리자 | 없음 |

## RPC 목록 (authenticated)
가입: `apply_to_club`, `decide_membership`, `leave_club`, `set_member_role`
제휴: `partnership_propose`, `partnership_counter`, `partnership_accept_terms`, `partnership_reject_terms`, `partnership_decline`, `partnership_cancel`, `partnership_start`, `partnership_save_report`, `partnership_submit_report`, `partnership_review_report`, `partnership_bump_summary`
Bump: `bump_issue_qr_token`, `bump_claim_qr`, `bump_checkin`, `bump_start_session`, `bump_end_session`, `bump_request_manual`, `bump_decide_manual`
조회: `my_club_benefits`, `club_activity_stats`(anon 포함, 집계만)

오류는 `raise exception '<CODE>'` 형태(`FORBIDDEN`, `INVALID_TRANSITION`, `CANNOT_ACCEPT_OWN_TERMS` …)이며 Server Action 이 사용자 문구로 변환한다. Bump RPC 는 실패도 기록해야 하므로 예외 대신 `{status}` JSON 을 반환한다.

## Bump QR 토큰
`L1.<세션 UUID 32hex>.<floor(epoch/15)>.<HMAC-SHA256(session:window, bump_qr_secret) 앞 32hex>`
- 유효: 서버 시각이 `[window*15 − 2s, (window+1)*15 + 5s)` 안
- 비밀키 교체: `update private.app_secrets set value = encode(extensions.gen_random_bytes(32),'hex') where key='bump_qr_secret';` (진행 중 세션 QR 은 다음 갱신부터 새 키)

## 개인정보 최소화
- `bump_checkins`/`bump_attempts`/`bump_scan_claims` 에 위경도 컬럼 없음(테스트로 보장). RPC 인자 좌표는 거리 계산에만 쓰이고 저장되지 않는다.
- 운영 시 Supabase 로그(PostgREST 요청 로그)에 RPC 인자가 남을 수 있는지 확인하고, 필요하면 로그 보존 기간을 최소화한다. (Phase 6 점검 항목)

## 데모 데이터
`src/lib/demo/fixtures.ts` → `npm run db:seed:generate` → `supabase/seed.sql`. 날짜는 적용 시점 기준 상대값. 모든 행 `is_demo = true`. **운영 프로젝트에는 seed.sql 을 적용하지 않는다.**

## 운영 메모
- 새 public 함수는 Supabase 기본 권한 때문에 anon 실행 가능 상태로 생성된다 → 마이그레이션에서 revoke/grant 를 반드시 같이 쓴다.
- 관리자 부여: SQL Editor 에서 `insert into public.platform_admins (user_id, note) values ('<uuid>', '사유');`
