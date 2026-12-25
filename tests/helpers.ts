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
    if (msg.type() !== "error") return;
    const text = msg.text();
    // The browser's own "Failed to load resource" line carries no URL and
    // duplicates the network handlers below, which do the origin filtering.
    if (text.startsWith("Failed to load resource")) return;
    errors.push(`console.error: ${text}`);
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));

  // Same-origin failures are ours to fix; cross-origin ones are just noise
  // (Cloudflare's analytics beacon, for one), but we still print them so
  // they show up in the CI log.
  const noteFailure = (url: string, detail: string) => {
    if (isSameOrigin(url)) errors.push(`${detail} ${url}`);
    else console.log(`[ignored cross-origin failure] ${detail} ${url}`);
  };

  page.on("requestfailed", (req) =>
    noteFailure(req.url(), `requestfailed: ${req.failure()?.errorText ?? ""}`)
  );
  page.on("response", (res) => {
    if (res.status() >= 400) noteFailure(res.url(), `${res.status()}`);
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
// The app can still be mounting right after `load` (the dev server renders
// client-side), so every lookup waits instead of asking once.
const DIRECT_TIMEOUT = 5_000;
const DROPDOWN_TIMEOUT = 1_000;

async function resolveVisibleLink(page: Page, pattern: RegExp): Promise<Locator> {
  const tryFind = async (timeout: number): Promise<Locator | null> => {
    const link = page.getByRole("link", { name: pattern }).first();
    try {
      await link.waitFor({ state: "visible", timeout });
      return link;
    } catch {
      return null;
    }
  };

  const direct = await tryFind(DIRECT_TIMEOUT);
  if (direct) return direct;

  const triggers = page.locator("nav [aria-haspopup], nav .dropdown");
  const triggerCount = await triggers.count();

  for (const action of ["hover", "click"] as const) {
    for (let i = 0; i < triggerCount; i++) {
      const trigger = triggers.nth(i);
      if (!(await trigger.isVisible())) continue;
      await trigger[action]();
      const found = await tryFind(DROPDOWN_TIMEOUT);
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

