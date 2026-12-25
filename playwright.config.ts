import { defineConfig } from "@playwright/test";

const baseURL = "http://localhost:3000";
export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL, reducedMotion: "reduce" },
  webServer: {
    command: "pnpm dev --hostname localhost --port 3000",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    env: { DATA_SOURCE: "demo" },
  },
});
