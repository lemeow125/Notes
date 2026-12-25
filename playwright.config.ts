import { defineConfig, devices } from "@playwright/test";

// BASE_URL is injected by the Woodpecker steps:
//   pre-deployment  -> http://site          (service container of the built image)
//   post-deployment -> https://blog.06222001.xyz
// Locally, point it at `npm start` (http://localhost:3000).
const baseURL = process.env.BASE_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [["list"]],
  timeout: 30_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
