# v0 핸드오프 (Phase 4)

v0 에는 **화면의 모양**만 맡긴다. 데이터·권한·상태 규칙은 이미 DB 와 서버 코드에 있으며 바꾸면 안 된다.

## 개선해도 되는 영역
- `src/components/ui/*` — 프리미티브의 시각 표현(색·간격·모서리·애니메이션). props 시그니처는 유지
- `src/components/shared/*`, `src/components/layout/*` — 마크업·스타일. 단, 아래 "동작 규칙" 유지
- `src/app/**/page.tsx` 안의 JSX 구조와 Tailwind 클래스
- `src/app/globals.css` 의 토큰 값(색 대비 4.5:1 유지), 신규 토큰 추가
- 빈 상태·로딩 스켈레톤·일러스트(자체 제작 SVG만, AI 생성 이미지 금지)

## 변경 금지
- `supabase/**`, `src/lib/supabase/**`, `src/server/**`, `src/lib/domain/**`, `src/lib/demo/**`, `src/proxy.ts`, `scripts/**`, `tests/**`
- Server Action 시그니처와 폼 필드 `name` 값 (서버 zod 스키마와 연결됨)
- 조회 함수의 반환 타입(`ClubListItem` 등)을 바꾸는 것. 화면에 필요한 값이 없으면 v0 가 아니라 개발자가 쿼리를 확장한다
- 문구 중 정책 관련 내용: 위치정보 안내, "직접 입력" 표시, 데모 배지, 미리보기 배너, Bump 한계 고지

## 동작 규칙 (디자인 변경 시에도 유지)
- 세션/검색 파라미터를 읽는 컴포넌트는 `<Suspense>` 안 (Next 16 Cache Components)
- `usePathname()` 은 Suspense fallback 에서 호출하지 않는다
- 하단 탭 56px + safe-area, 터치 영역 44px 이상, 360px 에서 가로 스크롤 0
- 입력 필드 글자 16px 이상(iOS 확대 방지)
- 기능 없는 버튼을 만들지 않는다

## 우선 개선 대상 화면
1. 홈(로그인/비로그인), 탐색 목록 행, 동아리 상세 상단과 활동 지표
2. 캠페인 상세(조건 표)와 고정 CTA
3. 운영·업체 대시보드 타일
4. (Phase 3 이후) Bump 인증 화면, 성과 리포트

## 검증
v0 결과 반영 후 `npm run check && npm run test:e2e` 통과 + 360/390/430px, 1280px 스크린샷 비교.
