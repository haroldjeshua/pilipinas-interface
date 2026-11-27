import nextPlugin from "@next/eslint-plugin-next";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import { plugin as shadcn } from "@shadcn/lint";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: ["**/.next/**", "**/node_modules/**", "**/.source/**", "**/next-env.d.ts", "packages/**"],
  },
  {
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
  ...tseslint.configs.recommended,
  // Non-disruptive pilot: report design-system drift at the site layer without
  // failing a build. Components style their own internals, so no-restyle is
  // scoped to consumers only. no-inline-styles is deliberately not enabled:
  // motion, CSS-variable injection and font variation settings need it.
  {
    files: ["apps/site/**/*.{ts,tsx}"],
    plugins: { shadcn },
    settings: {
      shadcn: {
        ui: "@/components/ui",
        componentImports: ["^@/components/"],
        note: "Use a semantic role from /docs/foundations/colors and a supported variant; see the component's Customization boundary.",
      },
    },
    rules: {
      "shadcn/no-restyle": ["warn", { allow: ["layout"] }],
      "shadcn/no-unknown-classes": "warn",
    },
  },
  // The value-level rules are evaluated only on the pilot set: Button, Text
  // Field and Card, plus their sources. Their warnings elsewhere are real but
  // too numerous to read, and several are deliberate presentation choices.
  {
    files: [
      "apps/site/app/docs/components/{button,field,card}/**/*.{ts,tsx}",
      "apps/site/components/ui/{button,field,input,textarea,card}.tsx",
    ],
    rules: {
      "shadcn/no-raw-colors": "warn",
      "shadcn/no-arbitrary-values": "warn",
      "shadcn/require-static-classes": "warn",
    },
  },
  {
    files: ["apps/site/components/ui/**"],
    rules: { "shadcn/no-restyle": "off" },
  },
);
