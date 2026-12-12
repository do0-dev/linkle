import { expect, test, type Page } from "@playwright/test";

// 첫 방문 안내 시트는 별도 테스트에서 확인하고, 나머지 흐름에서는 건너뛴다.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    window.sessionStorage.setItem("linkle-login-v3", "1"),
  );
});

// 체험 모드(로그인 없음) 핵심 흐름. 상태는 브라우저 컨텍스트(localStorage)마다 새로 시작한다.

async function switchRole(page: Page, option: RegExp) {
  await page
    .getByRole("button", { name: /역할 바꾸기/ })
    .filter({ visible: true })
    .first()
    .click();
  const sheet = page.getByRole("dialog");
  await sheet.getByRole("button", { name: option }).click();
  await expect(sheet).toBeHidden();
}

test.describe("체험 모드 · 역할 전환", () => {
  test("첫 화면은 페어웨이 운영진(김도영), 부원에게는 협찬 캠페인이 보이지 않는다", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByText("김도영님, 안녕하세요")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "지금 할 일 1" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "마감 임박 협찬·제휴" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "동아리 소식" }),
    ).toBeVisible();

    await switchRole(page, /^이지훈/);
    await expect(page.getByText("이지훈님, 안녕하세요")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "이런 동아리는 어때요" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "마감 임박 협찬·제휴" }),
    ).toHaveCount(0);
    await page.goto("/explore?tab=campaigns");
    await expect(page.getByText("협찬·제휴는 운영진 화면이에요")).toBeVisible();
  });

  test("부원 → 동아리 운영진 → 업체로 바꾸면 내비게이션이 바뀐다", async ({
    page,
  }) => {
    await page.goto("/");
    await switchRole(page, /^이지훈/);
    await expect(page.getByText("이지훈님, 안녕하세요")).toBeVisible();
    await switchRole(page, /^페어웨이/);
    await expect(page.getByText("김도영님, 안녕하세요")).toBeVisible();
    await page.getByRole("link", { name: "부원 관리" }).click();
    await expect(page).toHaveURL(/\/manage$/);
    await expect(page.getByRole("heading", { name: "페어웨이" })).toBeVisible();
    await switchRole(page, /^스윙랩 스크린골프/);
    await expect(page).toHaveURL(/\/biz$/);
    await expect(
      page.getByRole("heading", { name: "스윙랩 스크린골프" }),
    ).toBeVisible();
  });
});

test.describe("체험 모드 · 제휴", () => {
  test("동아리가 캠페인에 신청 → 업체가 합의 → 확정", async ({ page }) => {
    await page.goto("/");
    await switchRole(page, /^주사위/);
    await page.goto("/campaigns/ca000000-0000-4000-8000-000000000004");
    await page.getByRole("link", { name: "제휴 신청서 작성하기" }).click();
    await expect(page.getByLabel("협찬 품목·서비스")).toHaveValue(
      "스터디룸 무료 대관",
    );
    await page.getByRole("button", { name: "제안 보내기" }).click();
    await expect(page).toHaveURL(/\/partnerships\/[0-9a-f-]{36}$/);
    await expect(page.getByText("응답을 기다리고 있어요")).toBeVisible();

    await page
      .getByRole("button", { name: /모닝브루 커피 역할로 응답해보기/ })
      .click();
    await page.getByRole("button", { name: "이 조건으로 합의하기" }).click();
    await expect(page.getByText("제휴 확정").first()).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /합의된 조건 · v1/ }),
    ).toBeVisible();
  });

  test("리포트 작성·제출 → 업체 수정 요청 → 재제출 → 승인", async ({
    page,
  }) => {
    await page.goto("/");
    await switchRole(page, /^페어웨이/);
    await page.goto("/partnerships/da000000-0000-4000-8000-000000000001");
    await page
      .getByLabel("활동 결과 설명")
      .fill("정기 라운딩 1회차에 18명이 참여했고 클리닉을 진행했어요.");
    await page.getByLabel("노출·도달 수").fill("1500");
    await page.getByRole("button", { name: "제출하기" }).click();
    await expect(page.getByText(/리포트를 검토하고 있어요/)).toBeVisible();

    await switchRole(page, /^스윙랩 스크린골프/);
    await page.goto("/partnerships/da000000-0000-4000-8000-000000000001");
    await page.getByRole("button", { name: "수정 요청" }).click();
    await page
      .getByRole("dialog")
      .getByRole("textbox")
      .fill("단체 사진을 추가해 주세요");
    await page.getByRole("button", { name: "수정 요청 보내기" }).click();
    await expect(page.getByText("리포트 수정 요청").first()).toBeVisible();

    await switchRole(page, /^페어웨이/);
    await page.goto("/partnerships/da000000-0000-4000-8000-000000000001");
    await expect(
      page.getByText("업체 수정 요청: 단체 사진을 추가해 주세요"),
    ).toBeVisible();
    await page.getByRole("button", { name: "제출하기" }).click();

    await switchRole(page, /^스윙랩 스크린골프/);
    await page.goto(
      "/partnerships/da000000-0000-4000-8000-000000000001/report",
    );
    await expect(page.getByText("1,500 (직접 입력)")).toBeVisible();
    await expect(page.getByText(/자동\(위치 확인\) \d+건/)).toBeVisible();
    await page.getByRole("button", { name: "승인 · 제휴 완료" }).click();
    await expect(page.getByText("제휴 완료").first()).toBeVisible();
  });
});

test.describe("체험 모드 · Bump", () => {
  test.use({
    geolocation: { latitude: 37.5864, longitude: 127.0291, accuracy: 20 },
    permissions: ["geolocation"],
  });

  test("부원: 체험 세션에서 QR 확인 → 위치 확인 → 인증 완료, 재인증 불가", async ({
    page,
  }) => {
    await page.goto("/");
    await switchRole(page, /^이지훈/);
    await page.getByRole("link", { name: /지금 Bump 할 수 있어요/ }).click();
    await page
      .getByRole("button", { name: /체험 세션: QR 없이 체험용으로 Bump/ })
      .click();
    await expect(page.getByText("Bump!", { exact: true })).toBeVisible();
    await expect(page.getByText(/페어웨이 이번 주 Bump League/)).toBeVisible();
    await expect(
      page.getByRole("link", { name: "리그 순위 보기" }),
    ).toBeVisible();
    await page.goto("/bump");
    await expect(
      page.getByText("진행 중인 활동은 모두 Bump 했어요"),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "최근 Bump 기록" }),
    ).toBeVisible();
  });

  test("흔들어서 Bump: Bump 홈에서 폰을 흔들면 위치 확인 후 인증", async ({
    page,
  }) => {
    await page.goto("/");
    await switchRole(page, /^이지훈/);
    await page.goto("/bump");
    // 센서가 있는 기기처럼 평소 움직임 값을 한 번 보낸다
    await expect(page.getByRole("button", { name: "Bump 하기" })).toBeVisible();
    await page.evaluate(() =>
      window.dispatchEvent(
        new DeviceMotionEvent("devicemotion", {
          acceleration: { x: 0.1, y: 0.1, z: 0 },
          accelerationIncludingGravity: { x: 0.1, y: 0.1, z: 9.8 },
          interval: 16,
        }),
      ),
    );
    await expect(page.getByText("폰을 흔들어도 Bump 돼요")).toBeVisible();
    // 실제 기기 대신 가속도 센서 이벤트를 흉내 낸다 (0.3초 간격 강한 흔들림 3번)
    await page.evaluate(async () => {
      for (let i = 0; i < 3; i++) {
        window.dispatchEvent(
          new DeviceMotionEvent("devicemotion", {
            acceleration: { x: i % 2 ? -16 : 16, y: 2, z: 1 },
            accelerationIncludingGravity: { x: 16, y: 2, z: 10.8 },
            interval: 16,
          }),
        );
        await new Promise((r) => setTimeout(r, 300));
      }
    });
    await expect(page).toHaveURL(/via=shake/);
    await expect(page.getByText("Bump!", { exact: true })).toBeVisible();
    await expect(page.getByText(/번째로 Bump 했어요 · 흔들어서/)).toBeVisible();
  });

  test("Bump 화면: 흔들 때마다 링이 차고 세 번째에 Bump!", async ({ page }) => {
    await page.goto("/");
    await switchRole(page, /^이지훈/);
    await page.goto("/bump/check/f1000000-0000-4000-8000-0000000000aa");
    await expect(page.getByText("흔들어서 Bump!")).toBeVisible();
    await page.getByRole("button", { name: "흔들어서 Bump 시작" }).click();
    await expect(
      page.getByText(/지금 흔들어요!|가운데를 눌러 Bump!/),
    ).toBeVisible();
    const shake = (x: number) =>
      page.evaluate(
        (ax) =>
          window.dispatchEvent(
            new DeviceMotionEvent("devicemotion", {
              acceleration: { x: ax, y: 1, z: 1 },
              accelerationIncludingGravity: { x: ax, y: 1, z: 10.8 },
              interval: 16,
            }),
          ),
        x,
      );
    await shake(16);
    await expect(page.getByText("좋아요, 두 번 더")).toBeVisible();
    await page.waitForTimeout(250);
    await shake(-16);
    await expect(page.getByText("한 번 더!")).toBeVisible();
    await page.waitForTimeout(250);
    await shake(16);
    await expect(page.getByText("Bump!", { exact: true })).toBeVisible();
    await expect(page.getByText(/번째로 Bump 했어요 · 흔들어서/)).toBeVisible();
  });

  test("흔들기 대신 버튼으로도 Bump 할 수 있고, 운영진이 끄면 QR만 남는다", async ({
    page,
  }) => {
    await page.goto("/");
    await switchRole(page, /^페어웨이/);
    await page.goto("/bump/sessions/f1000000-0000-4000-8000-0000000000aa");
    await page.getByRole("checkbox", { name: /흔들어서 Bump 허용/ }).uncheck();
    await expect(
      page.getByRole("status").getByText("이 활동은 QR로만 Bump 해요"),
    ).toBeVisible();
    await switchRole(page, /^이지훈/);
    await page.goto("/bump");
    await expect(page.getByText("폰을 흔들어도 Bump 돼요")).toHaveCount(0);
    await page.getByRole("button", { name: "Bump 하기" }).click();
    await expect(
      page.getByRole("button", { name: "흔들어서 Bump 시작" }),
    ).toHaveCount(0);
    await expect(page.getByText("오늘은 QR로 Bump 해요")).toBeVisible();
  });

  test("운영진: 현재 위치로 세션 열기 → 15초 QR 표시 → 부원이 링크로 인증", async ({
    page,
  }) => {
    await page.goto("/");
    await switchRole(page, /^페어웨이/);
    await page.goto("/bump/sessions/new");
    await page.getByRole("button", { name: "현재 위치로 설정" }).click();
    await expect(page.getByText(/설정됨/)).toBeVisible();
    await page.getByRole("button", { name: "세션 열기" }).click();
    await expect(page).toHaveURL(/\/bump\/sessions\//);
    const qr = page.getByRole("img", { name: /15초마다 바뀌는 Bump 인증 QR/ });
    await expect(qr).toBeVisible();
    await expect(page.getByText(/초 후 새 QR/)).toBeVisible();

    // QR 이 담은 링크로 부원 인증 (카메라 앱으로 찍은 것과 같은 진입)
    const link = await qr.getAttribute("data-token-url");
    expect(link).toMatch(/\/bump\/scan\?t=D1\./);
    await switchRole(page, /^이지훈/);
    await page.goto(link!);
    await expect(page.getByText("Bump!", { exact: true })).toBeVisible();

    // 같은 QR 재사용 → 이미 인증
    await page.goto(link!);
    await expect(page.getByText("이미 Bump 했어요")).toBeVisible();
  });
});

test.describe("체험 모드 · 2차 기능", () => {
  test("업체 홈에 협찬 성과 요약, 부원은 부원증을 띄울 수 있다", async ({
    page,
  }) => {
    await page.goto("/");
    await switchRole(page, /^스윙랩 스크린골프/);
    await expect(
      page.getByRole("heading", { name: "협찬 성과 요약" }),
    ).toBeVisible();
    await expect(page.getByText("인증 1건당 협찬 가치")).toBeVisible();

    await switchRole(page, /^이지훈/);
    await page.goto("/partnerships");
    await page.getByRole("button", { name: "부원증 보여주기" }).first().click();
    await expect(page.getByText("링클 인증 부원")).toBeVisible();
  });

  test("동아리 페이지 일정·제휴 이력 탭", async ({ page }) => {
    await page.goto("/clubs/fairway-golf");
    await page.getByRole("tab", { name: "일정" }).click();
    await expect(
      page.getByRole("heading", { name: "다가오는 활동" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "지난 활동" }),
    ).toBeVisible();
    await page.getByRole("tab", { name: "제휴 이력" }).click();
    await expect(page.getByText(/현장 인증 \d+건/).first()).toBeVisible();
  });

  test("소개·Bump 설명 페이지", async ({ page }) => {
    await page.goto("/about");
    await expect(
      page.getByRole("heading", { name: /협찬의 실행을 증명해요/ }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Bump 즐기는 법" }).click();
    await expect(page.getByText("원본 위치는 저장하지 않아요")).toBeVisible();
  });
});

test.describe("Phase 2 · Bump League·마켓", () => {
  test("리그: 총점/참여율 전환, 분야 필터, 내 동아리 표시", async ({
    page,
  }) => {
    await page.goto("/");
    await switchRole(page, /^이지훈/);
    await page.goto("/bump/league");
    await expect(
      page.getByRole("list", { name: "상위 3개 동아리" }),
    ).toBeVisible();
    await expect(page.getByText("내 동아리").first()).toBeVisible();
    await page.getByRole("radio", { name: "참여율" }).click();
    await expect(page.getByText(/부원 수가 적은 동아리도/)).toBeVisible();
    await page.getByRole("button", { name: "봉사" }).click();
    await expect(
      page.getByRole("link", { name: /온기/ }).first(),
    ).toBeVisible();
    await page.getByRole("button", { name: "점수 규칙" }).click();
    await expect(page.getByText(/한 사람당 한 번만/).first()).toBeVisible();
  });

  test("운영진 제휴 탭: 협찬 마켓 필터 → 캠페인 상세, 내 제휴에서 다음 할 일", async ({
    page,
  }) => {
    await page.goto("/partnerships");
    await expect(page.getByRole("tab", { name: "협찬 마켓" })).toBeVisible();
    await page.getByRole("tab", { name: "협찬 마켓" }).click();
    await expect(
      page.getByRole("heading", { name: "페어웨이에 맞는 협찬" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "식음료" }).click();
    await expect(
      page.getByRole("link", { name: /단백질 음료/ }).first(),
    ).toBeVisible();
    await page.getByRole("tab", { name: /내 제휴/ }).click();
    await expect(
      page.getByText("활동이 끝나면 성과 리포트를 제출해 주세요").first(),
    ).toBeVisible();
  });

  test("하단 가운데 Bump 버튼", async ({ page, isMobile }) => {
    test.skip(!isMobile, "모바일 하단 내비");
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "하단 메뉴" })
      .getByRole("link", { name: "Bump" })
      .click();
    await expect(page).toHaveURL(/\/bump$/);
  });
});

test.describe("Phase 3 · 상세·탐색·MY", () => {
  test("운영진이 동아리 프로필에서 활동 소식을 올리고 고치고 지운다", async ({
    page,
  }) => {
    page.on("dialog", (d) => d.accept());
    await page.goto("/clubs/fairway-golf");
    await expect(page.getByRole("tab", { name: "활동" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await page
      .getByLabel("활동 소식 올리기")
      .fill("이번 주 스크린 라운드 정말 즐거웠어요. 다음에도 함께해요!");
    await page.getByRole("button", { name: "올리기" }).click();
    const post = page
      .locator("article")
      .filter({ hasText: "이번 주 스크린 라운드" });
    await expect(post).toBeVisible();

    await post.getByRole("button", { name: "게시물 관리" }).click();
    await page.getByRole("button", { name: "수정하기" }).click();
    await post
      .getByLabel("게시물 내용 수정")
      .fill("이번 주 스크린 라운드 후기: 다음 주 토요일에 또 모여요.");
    await post.getByRole("button", { name: "저장" }).click();
    await expect(page.getByText("다음 주 토요일에 또 모여요")).toBeVisible();
    await expect(post.getByText(/수정됨/)).toBeVisible();

    await post.getByRole("button", { name: "게시물 관리" }).click();
    await page.getByRole("button", { name: "삭제하기" }).click();
    await expect(page.getByText("다음 주 토요일에 또 모여요")).toHaveCount(0);

    await page.getByRole("tab", { name: "제휴 이력" }).click();
    await expect(page.getByText(/현장 인증/).first()).toBeVisible();
  });

  test("부원은 동아리를 관심 저장하고 MY에서 다시 본다", async ({ page }) => {
    await page.goto("/");
    await switchRole(page, /^이지훈/);
    await page.goto("/explore?tab=clubs&sort=bump");
    await expect(
      page.getByRole("heading", { name: "이번 주 Bump 상위 동아리" }),
    ).toBeVisible();
    await expect(
      page.getByText(/이번 주 Bump .*점 · \d+위/).first(),
    ).toBeVisible();
    await page.getByRole("button", { name: "안암 FC 관심 저장" }).click();
    await expect(
      page.getByRole("button", { name: "안암 FC 관심 해제" }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByRole("status").getByText("안암 FC를 관심 저장했어요"),
    ).toBeVisible();
    await page.goto("/my");
    await expect(page.getByRole("list", { name: "활동 배지" })).toBeVisible();
    await expect(page.getByRole("link", { name: /안암 FC/ })).toBeVisible();
  });

  test("캠페인 상세: 혜택·진행 절차", async ({ page }) => {
    await page.goto("/partnerships");
    await page.getByRole("tab", { name: "협찬 마켓" }).click();
    await page
      .getByRole("link", { name: /단백질 음료/ })
      .first()
      .click();
    await expect(page.getByText("우리 동아리가 받는 혜택")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "진행 절차" }),
    ).toBeVisible();
  });

  test("운영진 MY: 운영 메뉴", async ({ page }) => {
    await page.goto("/my");
    await expect(page.getByRole("link", { name: /부원 관리/ })).toBeVisible();
    await expect(
      page.getByRole("link", { name: /활동 소식 올리기/ }),
    ).toBeVisible();
  });
});

test.describe("Phase 4 · 데이터·검색·피드백", () => {
  test("탐색: 확장된 동아리, 검색어 지우기, 결과 없을 때 추천 키워드", async ({
    page,
  }) => {
    await page.goto("/explore?tab=clubs");
    await expect(page.getByText(/^\d+개 동아리$/)).toHaveText(
      /2[5-9]개 동아리|3\d개 동아리/,
    );
    await page.goto("/explore?tab=clubs&q=테니스");
    await expect(page.getByRole("link", { name: /세컨드서브/ })).toBeVisible();
    await page.getByRole("link", { name: "검색어 지우기" }).click();
    await expect(page).toHaveURL(/tab=clubs$/);
    await page.goto("/explore?tab=clubs&q=없는키워드");
    await expect(page.getByText("조건에 맞는 결과가 없어요")).toBeVisible();
    await page.getByRole("link", { name: "독서" }).click();
    await expect(page.getByRole("link", { name: /책갈피/ })).toBeVisible();
  });

  test("운영진이 소식을 올리면 결과 안내가 뜬다", async ({ page }) => {
    await page.goto("/clubs/fairway-golf");
    await page
      .getByLabel("활동 소식 올리기")
      .fill("다음 주 라운딩 조 편성 공지 올렸어요.");
    await page.getByRole("button", { name: "올리기" }).click();
    await expect(
      page.getByRole("status").getByText("활동 소식을 올렸어요"),
    ).toBeVisible();
  });

  test("로그인 화면의 동아리 목록은 더 보기로 펼친다", async ({ page }) => {
    await page.goto("/login");
    await expect(
      page.getByRole("button", { name: /동아리 \d+곳 더 보기/ }),
    ).toBeVisible();
    await page.getByRole("button", { name: /동아리 \d+곳 더 보기/ }).click();
    await expect(page.getByRole("button", { name: /한솥/ })).toBeVisible();
  });
});

test.describe("피드 반응·이날 Bump", () => {
  test("동아리 게시물: 이날 Bump, 좋아요, 댓글, 공유", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "share", {
        configurable: true,
        value: async (data: ShareData) => {
          (window as unknown as { __shared?: ShareData }).__shared = data;
        },
      });
    });
    await page.goto("/clubs/anam-second-serve");
    const post = page
      .locator("article")
      .filter({ hasText: "오늘 아침 랠리반" });
    await expect(post.getByText(/이날 Bump \d+번/)).toBeVisible();

    const like = post.getByRole("button", { name: /^좋아요/ });
    const before = Number((await like.innerText()).trim());
    await like.click();
    await expect(
      post.getByRole("button", { name: /^좋아요 취소/ }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(post.getByRole("button", { name: /^좋아요 취소/ })).toHaveText(
      String(before + 1),
    );

    await post.getByRole("button", { name: /^댓글/ }).click();
    const sheet = page.getByRole("dialog");
    await sheet.getByLabel("댓글 입력").fill("다음 랠리 때 저도 갈게요");
    await sheet.getByRole("button", { name: "댓글 올리기" }).click();
    await expect(sheet.getByText("다음 랠리 때 저도 갈게요")).toBeVisible();
    await sheet.getByRole("button", { name: "댓글 삭제" }).last().click();
    await expect(sheet.getByText("다음 랠리 때 저도 갈게요")).toHaveCount(0);
    await page.keyboard.press("Escape");

    await post.getByRole("button", { name: "공유" }).click();
    const shared = await page.evaluate(
      () => (window as unknown as { __shared?: ShareData }).__shared,
    );
    expect(shared?.url).toMatch(/\/clubs\/anam-second-serve#post-/);
  });

  test("홈 피드 카드에도 이날 Bump와 반응 버튼이 보인다", async ({ page }) => {
    await page.goto("/");
    const feed = page.getByRole("list", { name: "동아리 소식" });
    await expect(feed.getByText(/이날 Bump \d+번/).first()).toBeVisible();
    await expect(
      feed.getByRole("button", { name: /^좋아요/ }).first(),
    ).toBeVisible();
    await expect(
      feed.getByRole("button", { name: /^댓글/ }).first(),
    ).toBeVisible();
  });
});
