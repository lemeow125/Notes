import { expect, test } from "@playwright/test";
import { baseURL } from "./helpers";

// Walks the site breadth-first starting at the landing page: scrape every
// internal <a href>, visit it, and repeat from there. Anything that comes back
// 4xx/5xx (including the .md links Docusaurus can't rewrite) fails the test.
const MAX_PAGES = 300;
const MAX_DEPTH = 4;

const SKIP_EXT =
  /\.(png|jpe?g|gif|svg|webp|avif|ico|pdf|zip|mp4|webm|css|js|mjs|json|xml|txt|rss|atom)$/i;

type Crawled = { url: string; depth: number; from: string | null };

test("every page reachable from the landing page resolves", async ({ page }) => {
  test.setTimeout(10 * 60_000);

  const origin = new URL(baseURL()).origin;
  const landing = `${origin}/`;

  const queue: Crawled[] = [{ url: landing, depth: 0, from: null }];
  const seen = new Set<string>([landing]);
  const failures: string[] = [];
  const visited: string[] = [];

  // Throttled progress: the crawl is slow and silent otherwise. Every 25 pages
  // plus a line the moment something breaks.
  const PROGRESS_EVERY = 25;
  const noteProgress = (current: string) => {
    if (visited.length % PROGRESS_EVERY !== 0) return;
    console.log(
      `[crawl] ${visited.length} pages, ${queue.length} queued, ${failures.length} broken — at ${current}`
    );
  };

  const normalize = (href: string, currentUrl: string): string | null => {
    let raw = href.trim();
    if (!raw || raw.startsWith("#")) return null;
    if (/^(mailto:|tel:|javascript:)/i.test(raw)) return null;

    let url: URL;
    try {
      url = new URL(raw, currentUrl);
    } catch {
      return null;
    }

    if (url.origin !== origin) return null; // external, not ours to police
    if (SKIP_EXT.test(url.pathname)) return null; // assets, not pages

    url.hash = "";
    url.search = "";
    const path = url.pathname.replace(/\/+$/, "") || "/";
    return `${origin}${path}`;
  };

  while (queue.length > 0 && visited.length < MAX_PAGES) {
    const node = queue.shift()!;
    visited.push(node.url);
    noteProgress(node.url);

    const response = await page.goto(node.url, { waitUntil: "load" });
    const status = response?.status() ?? 0;

    if (!response || status >= 400) {
      const failure =
        `${status || "no response"} ${node.url}` +
        (node.from ? ` (linked from ${node.from})` : "");
      failures.push(failure);
      console.log(`[crawl] BROKEN ${failure}`);
      continue;
    }

    if (node.depth >= MAX_DEPTH) continue;

    // Dev server renders client-side, so `load` can fire before React has
    // mounted the DOM. Wait for the nav before scraping or we read an empty page.
    await page.locator("nav a[href]").first().waitFor({ state: "attached", timeout: 10_000 });

    const hrefs = await page.$$eval("a[href]", (anchors) =>
      anchors.map((a) => a.getAttribute("href") ?? "")
    );

    for (const href of hrefs) {
      const next = normalize(href, page.url());
      if (!next || seen.has(next)) continue;
      seen.add(next);
      queue.push({ url: next, depth: node.depth + 1, from: node.url });
    }
  }

  console.log(
    `[crawl] done: ${visited.length} pages crawled, ${failures.length} broken links`
  );

  // Guard against the crawl silently collapsing to nothing.
  expect(visited.length, "pages crawled").toBeGreaterThan(20);

  expect(failures, `broken links reachable from ${landing}`).toEqual([]);
});

