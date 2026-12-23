import { defineConfig, devices } from "@playwright/test";

const previewUrl = process.env.PREVIEW_URL;
const localUrl = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: previewUrl ?? localUrl,
    trace: "on-first-retry",
  },
  webServer: previewUrl
    ? undefined
    : {
        command: process.env.CI
          ? "npm run preview -- --port 4173 --host 127.0.0.1"
          : "npm run build && npm run preview -- --port 4173 --host 127.0.0.1",
        url: localUrl,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
