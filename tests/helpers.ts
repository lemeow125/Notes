import { expect, type Locator, type Page } from "@playwright/test";

const DEFAULT_BASE_URL = "http://localhost:3000";

export const baseURL = (): string => process.env.BASE_URL ?? DEFAULT_BASE_URL;

const isSameOrigin = (url: string): boolean => {
  try {
    return new URL(url).origin === new URL(baseURL()).origin;
  } catch {
    return false;
  }
};

/**
 * Records console errors, uncaught page errors and same-origin 4xx/5xx
 * responses for the lifetime of the page. Returns the live array, so read it
 * at the end of the test.
 */
export function watchForErrors(page: Page): string[] {
  const errors: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("requestfailed", (req) => {
    if (isSameOrigin(req.url())) {
      errors.push(`requestfailed: ${req.url()} ${req.failure()?.errorText ?? ""}`);
    }
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && isSameOrigin(res.url())) {
      errors.push(`${res.status()} ${res.url()}`);
    }
  });

  return errors;
}

/** Loose "this page actually rendered" assertions, reusable across targets. */
export async function expectPageSane(page: Page, errors: string[]): Promise<void> {
  await expect(page, `expected a non-empty <title> on ${page.url()}`).toHaveTitle(/\S{4,}/);

  const text = (await page.locator("body").innerText()).trim();
  expect(text.length, `visible body text on ${page.url()}`).toBeGreaterThan(200);

  expect(
    await page.locator("h1, h2").count(),
    `expected at least one heading on ${page.url()}`
  ).toBeGreaterThan(0);

  expect(errors, `console/page/network errors on ${page.url()}`).toEqual([]);
}

/**
 * Finds a link by its accessible name (never by href) and clicks it.
 * Navbar dropdown children are hidden until their trigger is hovered/clicked,
 * so we try direct lookup first and then poke every dropdown trigger.
 */
async function resolveVisibleLink(page: Page, pattern: RegExp): Promise<Locator> {
  const tryFind = async (): Promise<Locator | null> => {
    const link = page.getByRole("link", { name: pattern }).first();
    if ((await link.count()) > 0 && (await link.isVisible())) return link;
    return null;
  };

  const direct = await tryFind();
  if (direct) return direct;

  const triggers = page.locator("nav [aria-haspopup], nav .dropdown");
  const triggerCount = await triggers.count();

  for (const action of ["hover", "click"] as const) {
    for (let i = 0; i < triggerCount; i++) {
      const trigger = triggers.nth(i);
      if (!(await trigger.isVisible())) continue;
      await trigger[action]();
      const found = await tryFind();
      if (found) return found;
    }
  }

  throw new Error(`no visible link matching ${pattern} on ${page.url()}`);
}

/** Clicks the link matching `pattern` and waits for the navigation to land. */
export async function clickByAccessibleName(page: Page, pattern: RegExp): Promise<string> {
  const before = page.url();
  const link = await resolveVisibleLink(page, pattern);

  await link.click();
  await page.waitForURL((url) => url.toString() !== before, { timeout: 15_000 });
  await page.waitForLoadState("load");

  return page.url();
}
