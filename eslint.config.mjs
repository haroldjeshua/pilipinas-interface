import nextPlugin from "@next/eslint-plugin-next";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "**/.next/**",
      "**/node_modules/**",
      "**/.source/**",
      "**/next-env.d.ts",
      "**/dist/**",
      "**/.turbo/**",
    ],
  },
  {
    name: "apps/site",
    files: ["apps/site/**/*.{ts,tsx,mjs}"],
    plugins: {
      "@next/next": nextPlugin,
      "react-hooks": reactHooksPlugin,
    },
    rules: {
      ...nextPlugin.configs["core-web-vitals"].rules,
      ...reactHooksPlugin.configs.recommended.rules,
      "@next/next/no-html-link-for-pages": "off",
      "@next/next/no-page-custom-font": "off",
    },
  },
  {
    name: "packages/themes",
    files: ["packages/themes/**/*.{ts,tsx}"],
    rules: {
      ...tseslint.configs.recommended.rules,
    },
  },
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ["apps/site/**/*.{ts,tsx,mjs}", "packages/themes/**/*.{ts,tsx}"],
  }))
);
