import { defineWorkspace } from "vitest/config";
import path from "node:path";

export default defineWorkspace([
  {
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
    test: {
      name: "themes",
      root: "packages/themes",
      include: ["src/**/*.test.{ts,tsx}"],
      exclude: ["src/**/provider/**/*.test.{ts,tsx}"],
    },
  },
  {
    test: {
      name: "themes-provider",
      root: "packages/themes",
      include: ["src/**/provider/**/*.test.{ts,tsx}"],
      environment: "jsdom",
      setupFiles: ["./src/provider/test-setup.ts"],
    },
  },
]);
