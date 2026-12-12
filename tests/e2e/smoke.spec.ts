import { expect, test } from "@playwright/test";

// 첫 방문 안내 시트는 별도 테스트에서 확인하고, 나머지 흐름에서는 건너뛴다.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    window.sessionStorage.setItem("linkle-login-v3", "1"),
  );
});

test.describe("공개 탐색 (비로그인)", () => {
  test("홈에서 캠페인과 동아리 소식을 보여준다", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "마감 임박 협찬·제휴" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "동아리 소식" }),
    ).toBeVisible();
    await expect(page.getByText("데모").first()).toBeVisible();
    await expect(
      page.getByRole("button", { name: "체험 모드 설정" }).first(),
    ).toBeVisible();
    await expect(page.getByText("세종")).toHaveCount(0);
  });

  test("탐색: 탭 전환·필터·검색이 URL 상태로 동작한다", async ({ page }) => {
    await page.goto("/explore");
    await expect(page.getByText(/\d+개 동아리/)).toBeVisible();
    await page.getByRole("link", { name: "협찬·제휴", exact: true }).click();
    await expect(page).toHaveURL(/tab=campaigns/);
    await page.getByRole("link", { name: "시설 제휴", exact: true }).click();
    await expect(page).toHaveURL(/type=venue_partnership/);
    // 결과 목록에는 시설 제휴만 남는다
    await expect(
      page.locator("main li").filter({ hasText: "물품 협찬" }),
    ).toHaveCount(0);
    await expect(
      page.locator("main li").filter({ hasText: "시설 제휴" }).first(),
    ).toBeVisible();

    await page.goto("/explore?tab=clubs");
    await page.getByRole("searchbox").fill("골프");
    await page.getByRole("searchbox").press("Enter");
    await expect(page).toHaveURL(/q=%EA%B3%A8%ED%94%84/);
    await expect(page.getByRole("link", { name: /페어웨이/ })).toBeVisible();

    await page.goto("/explore?tab=clubs&q=존재하지않는동아리");
    await expect(page.getByText("조건에 맞는 결과가 없어요")).toBeVisible();
  });

  test("동아리 상세: Bump 집계 기반 활동 지표를 보여준다", async ({ page }) => {
    await page.goto("/clubs/fairway-golf");
    await expect(page.getByRole("heading", { name: "페어웨이" })).toBeVisible();
    await expect(page.getByText("리그 순위")).toBeVisible();
    await expect(
      page.getByText(/현장 참여 인증 기록을 집계한 값/),
    ).toBeVisible();
  });

  test("캠페인 상세: 조건과 이행 항목을 보여준다", async ({ page }) => {
    await page.goto("/campaigns/ca000000-0000-4000-8000-000000000001");
    await expect(
      page.getByRole("heading", { name: /겨울방학 골프 동아리/ }),
    ).toBeVisible();
    await expect(page.getByText("동아리가 이행할 내용")).toBeVisible();
    await expect(page.getByText("SNS 홍보 게시물 2건")).toBeVisible();
  });

  test("없는 동아리는 안내 화면", async ({ page }) => {
    await page.goto("/clubs/not-a-club");
    await expect(page.getByText("페이지를 찾을 수 없어요")).toBeVisible();
  });

  test("체험 모드: 비밀번호 없이 역할을 골라 들어가는 로그인 화면", async ({
    page,
  }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { name: "로그인" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "일반 회원" })).toBeVisible();
    await expect(
      page.getByRole("tab", { name: "동아리 운영진" }),
    ).toBeVisible();
    await expect(page.getByRole("tab", { name: "업체" })).toBeVisible();
  });
});

test.describe("모바일 레이아웃", () => {
  for (const width of [360, 430]) {
    test(`${width}px 에서 가로 스크롤이 생기지 않는다`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const path of [
        "/",
        "/explore?tab=campaigns",
        "/clubs/fairway-golf",
        "/campaigns/ca000000-0000-4000-8000-000000000003",
        "/signup",
      ]) {
        await page.goto(path);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, path).toBeLessThanOrEqual(0);
      }
    });
  }

  test("하단 내비게이션 터치 영역은 44px 이상", async ({ page, isMobile }) => {
    test.skip(!isMobile, "모바일 전용");
    await page.goto("/", { waitUntil: "networkidle" });
    const nav = page.getByRole("navigation", { name: "하단 메뉴" });
    await expect(nav.getByRole("link")).toHaveCount(5);
    for (const link of await nav.getByRole("link").all()) {
      const box = await link.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
      expect(box!.width).toBeGreaterThanOrEqual(44);
    }
  });
});
