# 디자인 시스템

토큰 원천: `src/app/globals.css` (`@theme`). 컴포넌트: `src/components/ui`.

## 방향
- 소비자 커뮤니티의 친근함 + B2B 관리 도구의 신뢰감. 장식보다 정보 위계.
- **카드 남발 금지**: 페이지는 흰 섹션(`Section`)과 회색 8px 간격으로 나누고, 목록은 구분선(`divide-y`)으로 표현한다. 그림자는 바텀시트·팝오버에만.
- 그라데이션·글로우·글래스모피즘·이모지·AI 생성 이미지 사용 안 함. 로고가 없는 조직은 첫 글자 + 카테고리 톤(`OrgAvatar`).
- 모든 버튼은 실제로 동작해야 한다. 아직 없는 기능은 버튼 대신 한 줄 안내 문구로 쓴다.

## 색
| 토큰 | 값 | 용도 |
|---|---|---|
| brand-600 | #1C60EF | 주요 행동, 선택 상태, 링크 (흰 배경 대비 5.3:1) |
| brand-700 | #154ECB | hover, 작은 글씨의 브랜드 텍스트 |
| brand-50 | #EEF4FE | 보조 버튼·강조 배경 (기획안 Light Blue #EAF1FC 를 살짝 조정) |
| navy-900 | #182B49 | 브랜드 헤드라인, 안내 배너 |
| gray-50 | #F7F8FA | 앱 배경 |
| gray-900 / 600 / 500 | 본문 / 보조 / 메타 텍스트 (gray-500 흰 배경 대비 4.6:1) |
| gray-400 | 플레이스홀더·비활성 전용 (본문 텍스트 금지) |
| success-600 #0F7A43 / warning-600 #B45D06 / danger-600 #D43A3F | 상태 배지·검증 메시지 (모두 흰 배경 4.5:1 이상) |

브랜드 블루는 화면당 주요 행동 1~2곳에만. 상태 구분은 색 + 텍스트(배지 문구)로 함께 표현한다.

## 타이포그래피 (Pretendard Variable)
| 토큰 | 크기/행간 | 용도 |
|---|---|---|
| display | 26/36 | 인증 화면 제목, 큰 숫자 |
| heading | 21/30 | 상세 화면 제목 |
| title | 17/24 | 섹션 제목, 목록 강조 |
| body | 15/24 | 본문 |
| label | 13/20 | 보조 설명, 폼 라벨 |
| caption | 12/18 | 메타 정보 |
- 한글 줄바꿈 `word-break: keep-all`. 입력 필드는 16px(iOS 확대 방지). 숫자는 `tabular`.

## 간격·모양
- 좌우 여백 20px(`px-5`), 목록 행 상하 16px. 터치 영역 최소 44px(하단 탭 56px, 버튼 md 40/lg 48).
- 반경: sm 6 / md 10(버튼·입력) / lg 14(아바타) / xl 20(바텀시트).

## 레이아웃
- 모바일(기본): 상단 바 52px(sticky) + 하단 탭 56px + safe-area. 콘텐츠 최대 폭 672px.
- 데스크톱(lg ≥1024px): 좌측 사이드바 240px + 가운데 콘텐츠 칼럼(테두리). 하단 탭 숨김.
- 고정 CTA(`StickyCta`)는 하단 탭 위에 붙고, 데스크톱에서는 본문 흐름으로 들어간다.
- 필터는 가로 스크롤 칩(의도된 스크롤, 페이지 전체 가로 스크롤은 0이어야 함 — E2E 로 검사).

## 내비게이션 (컨텍스트별)
| 컨텍스트 | 탭 |
|---|---|
| 부원/비로그인 | 홈 · 탐색 · Bump · 제휴 · MY |
| 동아리 운영 | 운영 · 탐색 · Bump · 제휴 · MY |
| 업체 | 대시보드 · 동아리 찾기 · 제휴 · MY |
모드 전환은 상단 알약 버튼(모바일)/사이드바(데스크톱) → 바텀시트.

## 컴포넌트
`Button`(primary/secondary/neutral/outline/ghost/danger/link × sm/md/lg/icon), `Input`/`Textarea`/`Select`/`Field`, `Badge`(tone × size), `BottomSheet`, `Section`, `EmptyState`, `Skeleton`/`ListSkeleton`, `OrgAvatar`/`PersonAvatar`, `Logo`/`LogoLockup`(공식 로고).

## 상태 디자인 체크리스트
모든 데이터 화면은 로딩(스켈레톤) · 빈 상태(이유 + 다음 행동) · 오류(재시도) · 권한 없음(로그인/모드 전환 안내)을 가진다. Bump 는 위치 권한 거부·정확도 낮음·QR 만료 각각의 안내 문구를 `src/lib/domain/bump.ts` 에 정의해 두었다.

## 로고
공식 로고(두 고리가 맞물린 심볼 + 반짝임, `Linkle` / `링클` 워드마크)를 쓴다.
- 파일: `public/brand/` — `linkle-mark.png`(심볼), `linkle-wordmark(-ko).png`, `linkle-lockup(-ko).png`(세로형). 흰 배경을 투명 처리한 PNG
- 컴포넌트: `Logo`(가로형: 심볼+워드마크, 헤더·사이드바), `LogoLockup`(세로형, 소개 화면)
- 앱 아이콘·파비콘: `public/icons/*`, `src/app/icon.png`, `public/favicon.ico` — 흰 바탕 위 심볼
- 공유 미리보기: `src/app/opengraph-image.tsx` (흰 바탕 + 세로형 로고)
- 브랜드 색: 로고 파랑 `#0054E9` = `brand-600`. 화면 안 서비스 이름 표기는 "링클"
- 로고 위에 어두운 배경을 깔지 않는다(진한 파랑 심볼이 묻힌다)
