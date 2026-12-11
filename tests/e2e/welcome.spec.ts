import { expect, test } from "@playwright/test";

test("첫 방문: 안내 시트에서 부원을 고르면 부원 홈으로 시작한다", async ({ page }) => {
  await page.goto("/");
  const sheet = page.getByRole("dialog", { name: "LINKLE 체험에 오신 걸 환영해요" });
  await expect(sheet).toBeVisible();
  await sheet.getByRole("button", { name: /일반 부원/ }).click();
  await expect(sheet).toBeHidden();
  await expect(page.getByText("이지훈님, 안녕하세요")).toBeVisible();

  // 다시 들어와도 시트는 한 번만
  await page.reload();
  await expect(page.getByText("이지훈님, 안녕하세요")).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
