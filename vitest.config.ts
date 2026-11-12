import path from "node:path";
import { defineConfig } from "vitest/config";

// Projects formerly declared in vitest.workspace.ts (deprecated).
// Same behavior, same names, same environments.
export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "site",
          root: "apps/site",
          include: ["lib/**/*.test.{ts,tsx}", "components/**/*.test.{ts,tsx}"],
          environment: "jsdom",
        },
        resolve: {
          alias: {
            "@": path.resolve(__dirname, "apps/site"),
          },
        },
      },
      {
        extends: true,
        test: {
          name: "themes",
          root: "packages/themes",
          include: ["src/**/*.test.{ts,tsx}"],
          exclude: ["src/**/provider/**/*.test.{ts,tsx}"],
        },
      },
      {
        extends: true,
        test: {
          name: "themes-provider",
          root: "packages/themes",
          include: ["src/**/provider/**/*.test.{ts,tsx}"],
          environment: "jsdom",
          setupFiles: ["./src/provider/test-setup.ts"],
        },
      },
    ],
  },
});
