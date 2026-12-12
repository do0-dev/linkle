import { expect, test } from "@playwright/test";

test("첫 방문은 로그인 화면 → 역할별 로그인 → 내부에서 역할 전환, 로그아웃", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/login$/);

  // 업체로 로그인
  await page.getByRole("tab", { name: "업체" }).click();
  await page.getByRole("button", { name: /모닝브루 커피/ }).click();
  await page.getByRole("button", { name: "업체로 로그인" }).click();
  await expect(page).toHaveURL(/\/biz$/);
  await expect(
    page.getByRole("heading", { name: "모닝브루 커피" }),
  ).toBeVisible();

  // 내부에서 역할 바꾸기는 그대로
  await page
    .getByRole("button", { name: /역할 바꾸기/ })
    .filter({ visible: true })
    .first()
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: /^이지훈/ })
    .click();
  await expect(page.getByText("이지훈님, 안녕하세요")).toBeVisible();

  // 로그아웃하면 로그인 화면, 다시 운영진으로
  await page.goto("/my");
  await page.getByRole("button", { name: "로그아웃" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.getByRole("tab", { name: "동아리 운영진" }).click();
  await page.getByRole("button", { name: "동아리 운영진으로 로그인" }).click();
  await expect(page.getByText("김도영님, 안녕하세요")).toBeVisible();
});

test("일반 회원으로 로그인하면 부원 홈", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("tab", { name: "일반 회원" }).click();
  await page.getByRole("button", { name: "일반 회원으로 로그인" }).click();
  await expect(page.getByText("이지훈님, 안녕하세요")).toBeVisible();
});

test("이미 들어와 있어도 체험 칩·역할 시트에서 로그인 화면으로 갈 수 있다", async ({
  page,
}) => {
  await page.addInitScript(() =>
    window.sessionStorage.setItem("linkle-login-v3", "1"),
  );
  await page.goto("/");
  await page
    .getByRole("button", { name: "체험 모드 설정" })
    .filter({ visible: true })
    .first()
    .click();
  await page.getByRole("button", { name: "로그인 화면으로" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.getByRole("button", { name: "동아리 운영진으로 로그인" }).click();
  await page
    .getByRole("button", { name: /역할 바꾸기/ })
    .filter({ visible: true })
    .first()
    .click();
  await page.getByRole("button", { name: "로그인 화면으로 가기" }).click();
  await expect(page).toHaveURL(/\/login$/);
});

test("한 번 들어왔던 기기라도 새로 방문하면 로그인 화면부터", async ({
  page,
  context,
}) => {
  // 예전 버전이 기기에 남긴 로그인 기억이 있어도 무시한다
  await page.addInitScript(() =>
    window.localStorage.setItem("linkle-login-v2", "1"),
  );
  await page.goto("/");
  await expect(page).toHaveURL(/\/login$/);
  await page.getByRole("tab", { name: "일반 회원" }).click();
  await page.getByRole("button", { name: "일반 회원으로 로그인" }).click();
  await expect(page.getByText("이지훈님, 안녕하세요")).toBeVisible();

  // 같은 방문 안에서는 새로고침해도 그대로
  await page.reload();
  await expect(page.getByText("이지훈님, 안녕하세요")).toBeVisible();

  // 새 탭(QR로 다시 들어온 것과 같음)은 로그인 화면부터
  const again = await context.newPage();
  await again.goto("/");
  await expect(again).toHaveURL(/\/login$/);
});
