import { test } from "@playwright/test";
import { clickByAccessibleName, expectPageSane, watchForErrors } from "./helpers";

// No hrefs here on purpose: the point is that a human can find and click these
// from the landing page. Matched against the link's accessible name.
const LANDING_TARGETS = [
  { name: "work with me", pattern: /work(ing)?\s+with\s+me/i },
  { name: "articles", pattern: /articles/i },
  { name: "blog", pattern: /blog/i },
  { name: "case studies", pattern: /case\s+studies/i },
];

for (const target of LANDING_TARGETS) {
  test(`landing -> ${target.name}`, async ({ page }) => {
    const errors = watchForErrors(page);

    await page.goto("/", { waitUntil: "load" });
    await clickByAccessibleName(page, target.pattern);
    await expectPageSane(page, errors);
  });
}

test("work with me -> rates", async ({ page }) => {
  const errors = watchForErrors(page);

  await page.goto("/", { waitUntil: "load" });
  await clickByAccessibleName(page, /work(ing)?\s+with\s+me/i);
  await clickByAccessibleName(page, /rates|bands|pricing/i);
  await expectPageSane(page, errors);
});
