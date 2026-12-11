import { expect, test, type Page } from "@playwright/test";
import { stubSession } from "./helpers";

/** POST-09 (DEC-37): the owner reopens a post that expired under the old 7-day rule. */

async function signInAs(page: Page, userId: string) {
  const res = await page.request.post("/api/dev/session", { data: { userId } });
  expect(res.ok()).toBeTruthy();
}

test.describe.serial("POST-09 reopen expired post", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("non-owner cannot reopen and sees no button", async ({ page, request }) => {
    await stubSession(request, "user-mica");
    const res = await request.post("/api/posts/post-expired/reopen");
    expect(res.status()).toBe(403);

    await signInAs(page, "user-mica");
    await page.goto("/app/p/post-expired");
    await expect(page.getByText("Venció").first()).toBeVisible();
    await expect(page.getByRole("button", { name: "Volver a publicar" })).toHaveCount(0);
  });

  test("owner taps Volver a publicar and the post is open again", async ({ page }) => {
    await signInAs(page, "user-carlos");
    await page.goto("/app/p/post-expired");
    const reopen = page.getByRole("button", { name: "Volver a publicar" });
    await expect(reopen).toBeVisible();
    await reopen.click();

    await expect(reopen).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Retirar publicación" })).toBeVisible();
  });

  test("reopened post is open, has no expiry and is in the feed", async ({ request }) => {
    await stubSession(request, "user-lucia");
    const detail = await request.get("/api/posts/post-expired");
    const body = await detail.json();
    expect(body.status).toBe("open");
    expect(body.expiresAt).toBeNull();

    const feed = await request.get("/api/feed?type=pido");
    const ids = ((await feed.json()).posts as { id: string }[]).map((p) => p.id);
    expect(ids).toContain("post-expired");
  });

  test("an open post cannot be reopened", async ({ request }) => {
    await stubSession(request, "user-carlos");
    const again = await request.post("/api/posts/post-expired/reopen");
    expect(again.status()).toBe(409);
  });
});
