import { expect, test, type Page } from "@playwright/test";

/** DEC-35 — no dark flash from the menu, Términos or "Volver". */

const CREAM = "rgb(241, 237, 218)"; // --color-surface #F1EDDA

async function signInAsMica(page: Page) {
  const res = await page.request.post("/api/dev/session", {
    data: { userId: "user-mica" },
  });
  expect(res.ok()).toBeTruthy();
  await page.goto("/app");
  await expect(page.getByRole("navigation", { name: "Principal" })).toBeVisible();
}

async function pageBackgrounds(page: Page) {
  return page.evaluate(() => ({
    html: getComputedStyle(document.documentElement).backgroundColor,
    body: getComputedStyle(document.body).backgroundColor,
    tapHighlight: getComputedStyle(document.documentElement).getPropertyValue(
      "-webkit-tap-highlight-color",
    ),
  }));
}

test.describe("DEC-35 no dark flash", () => {
  for (const width of [375, 1280] as const) {
    test(`page base is cream at ${width}px, tap highlight off`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await signInAsMica(page);
      const bg = await pageBackgrounds(page);
      expect(bg.html).toBe(CREAM);
      expect(bg.body).toBe(CREAM);
      expect(bg.tapHighlight).toBe("rgba(0, 0, 0, 0)");
    });

    test(`menu → Términos → Volver returns to the app without a reload at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await signInAsMica(page);
      // A full reload would wipe this marker.
      await page.evaluate(() => {
        (window as unknown as { __noReload?: boolean }).__noReload = true;
      });

      await page.getByRole("button", { name: "Abrir menú" }).click();
      await page
        .getByRole("navigation", { name: "Menú" })
        .getByRole("link", { name: "Términos" })
        .click();
      await expect(page).toHaveURL(/\/legal\/terminos$/);

      await page.getByRole("link", { name: /Volver/ }).click();
      await expect(page).toHaveURL(/\/app\/?$/);
      await expect(page.getByRole("navigation", { name: "Principal" })).toBeVisible();
      const marker = await page.evaluate(
        () => (window as unknown as { __noReload?: boolean }).__noReload,
      );
      expect(marker).toBe(true);
    });
  }

  test("menu → Privacidad → Volver returns to the app", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await signInAsMica(page);
    await page.evaluate(() => {
      (window as unknown as { __noReload?: boolean }).__noReload = true;
    });
    await page.getByRole("button", { name: "Abrir menú" }).click();
    await page
      .getByRole("navigation", { name: "Menú" })
      .getByRole("link", { name: "Privacidad" })
      .click();
    await expect(page).toHaveURL(/\/legal\/privacidad$/);
    await page.getByRole("link", { name: /Volver/ }).click();
    await expect(page).toHaveURL(/\/app\/?$/);
    await expect(page.getByRole("navigation", { name: "Principal" })).toBeVisible();
    const marker = await page.evaluate(
      () => (window as unknown as { __noReload?: boolean }).__noReload,
    );
    expect(marker).toBe(true);
  });

  test("Términos opened directly → Volver goes to the landing", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/legal/terminos");
    await page.getByRole("link", { name: /Volver/ }).click();
    await expect(page).toHaveURL(/\/entrar$/);
  });

  test("open menu closes on an outside tap through the backdrop", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await signInAsMica(page);
    await page.getByRole("button", { name: "Abrir menú" }).click();
    const menu = page.getByRole("navigation", { name: "Menú" });
    await expect(menu).toBeVisible();
    await expect(page.getByTestId("menu-backdrop")).toHaveCount(1);
    await page.mouse.click(187, 600);
    await expect(menu).toHaveCount(0);
    await expect(page.getByTestId("menu-backdrop")).toHaveCount(0);
  });
});
