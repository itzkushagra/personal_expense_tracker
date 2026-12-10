import { defineConfig, devices } from "@playwright/test";
import { loadEnvConfig } from "@next/env";

/**
 * Layout preview: every app page at phone and tablet sizes, filled with made-up data
 * (e2e/layout-data.ts) and no sign-in. Run with `npm run test:layout`; screenshots land in
 * test-results/layout. Nothing reaches Supabase: the tests answer every /api request themselves.
 */
loadEnvConfig(process.cwd(), true);
const PORT = Number(process.env.LAYOUT_PORT ?? 3124);

const sizes = {
  "phone-375": { width: 375, height: 812 },
  "phone-414": { width: 414, height: 896 },
  "tablet-768": { width: 768, height: 1024 },
  "tablet-1024": { width: 1024, height: 768 },
} as const;

export default defineConfig({
  testDir: "./e2e",
  testMatch: /layout\.spec\.ts/,
  outputDir: "./test-results/layout",
  fullyParallel: true,
  workers: 3,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, screenshot: "off", trace: "off", video: "off" },
  projects: Object.entries(sizes).map(([name, viewport]) => ({
    name,
    use: {
      ...devices["Desktop Chrome"],
      viewport,
      isMobile: viewport.width < 768,
      hasTouch: viewport.width < 1100,
      colorScheme: "dark" as const,
      theme: "dark" as const,
    },
  })),
  webServer: {
    command: `npm run dev -- --port ${PORT}`,
    url: `http://localhost:${PORT}/login`,
    // A fresh server, so the preview flag below is definitely on.
    reuseExistingServer: false,
    timeout: 180_000,
    env: { SPENDWISE_LAYOUT_PREVIEW: "1" },
  },
});
