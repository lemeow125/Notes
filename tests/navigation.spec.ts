import { test } from "@playwright/test";
import { clickByAccessibleName, expectPageSane, watchForErrors } from "./helpers";

// No hrefs here on purpose: the point is that a human can find and click these
// from the landing page. Matched against the link's accessible name.
// `steps` are clicked in order, always starting from "/" — so a deeper journey
// is just another entry in this list, not a separate test.
const LANDING_TARGETS = [
  { name: "landing -> working with me", steps: [/work(ing)?\s+with\s+me/i] },
  { name: "landing -> working with me -> rates", steps: [/work(ing)?\s+with\s+me/i, /rates|bands|pricing/i] },
  { name: "landing -> articles", steps: [/articles/i] },
  { name: "landing -> blog", steps: [/blog/i] },
  { name: "landing -> case studies", steps: [/case\s+studies/i] },
];

for (const target of LANDING_TARGETS) {
  test(target.name, async ({ page }) => {
    const errors = watchForErrors(page);

    await page.goto("/", { waitUntil: "load" });
    for (const pattern of target.steps) {
      await clickByAccessibleName(page, pattern);
    }
    await expectPageSane(page, errors);
  });
}

