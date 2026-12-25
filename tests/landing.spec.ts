import { expect, test } from "@playwright/test";
import { watchForErrors } from "./helpers";

test.describe("landing page", () => {
  test("loads with sane defaults", async ({ page }) => {
    const errors = watchForErrors(page);

    const response = await page.goto("/", { waitUntil: "load" });
    expect(response?.status(), "GET / status").toBe(200);

    // document metadata
    await expect(page).toHaveTitle(/\S{4,}/);
    expect(await page.locator("html").getAttribute("lang"), "html[lang]").toBeTruthy();
    expect(
      await page.locator('meta[name="description"]').first().getAttribute("content"),
      'meta[name="description"]'
    ).toBeTruthy();

    // something actually rendered
    expect(await page.locator("h1").count(), "<h1> count").toBeGreaterThan(0);
    const text = (await page.locator("body").innerText()).trim();
    expect(text.length, "visible body text").toBeGreaterThan(200);

    // chrome exists and has somewhere to go
    await expect(page.locator("nav").first()).toBeVisible();
    expect(await page.locator("nav a[href]").count(), "nav links").toBeGreaterThan(0);
    await expect(page.locator("footer")).toBeVisible();
    expect(await page.locator("footer a[href]").count(), "footer links").toBeGreaterThan(0);

    // no broken images
    const brokenImages = await page.evaluate(() =>
      Array.from(document.images)
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.currentSrc || img.src)
    );
    expect(brokenImages, "broken images").toEqual([]);

    // nothing scrolls sideways
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow, "horizontal overflow (px)").toBeLessThanOrEqual(1);

    expect(errors, "console/page/network errors").toEqual([]);
  });
});
