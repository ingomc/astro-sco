import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: ["darts.test.js", "dart-live.spec.js", "dart-live-model.test.ts"],
  fullyParallel: true,
  workers: 2,
  use: {
    baseURL: "http://localhost:4330",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile-chromium",
      use: { ...devices["Pixel 5"] },
    },
  ],
  webServer: {
    command: "pnpm run dev",
    url: "http://localhost:4330",
    reuseExistingServer: false,
    env: {
      CONTENT_SOURCE: "astro",
      STAGING: "1",
      PORT: "4330",
    },
  },
});
