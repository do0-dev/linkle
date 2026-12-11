import { defineConfig, devices } from "@playwright/test";

// 기본 실행: 미리보기 모드(Supabase 미연결) 빌드를 대상으로 하는 스모크 테스트.
// 로그인·제휴·Bump E2E 는 Supabase 로컬/데모 프로젝트 연결 후 tests/e2e/auth.*.spec.ts 로 추가한다 (docs/TEST_PLAN.md).
const port = Number(process.env.E2E_PORT ?? 3100);
const chromePath = process.env.PLAYWRIGHT_CHROME_PATH;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 30_000,
  fullyParallel: true,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${port}`,
    locale: "ko-KR",
    timezoneId: "Asia/Seoul",
    launchOptions: chromePath ? { executablePath: chromePath, args: ["--no-sandbox"] } : undefined,
  },
  projects: [
    { name: "mobile", use: { ...devices["Pixel 7"], browserName: "chromium" } },
    { name: "desktop", use: { viewport: { width: 1280, height: 860 }, browserName: "chromium" } },
  ],
  webServer: {
    command: `npx next start -p ${port}`,
    port,
    reuseExistingServer: false, // 이전 빌드 서버 재사용으로 인한 오탐 방지
  },
});
