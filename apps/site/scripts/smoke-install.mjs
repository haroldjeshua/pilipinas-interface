// Pilipinas Interface — registry acceptance harness.
// Creates a throwaway Next.js project in a temp dir, installs the requested
// @pilipinas items from a registry base URL with `shadcn add`, then runs
// tsc --noEmit and next build. Exits non-zero on failure.
//
// Usage:
//   node scripts/smoke-install.mjs <item> [item...] [--from <registry-base-url>] [--keep]
//
// Defaults to installing every item the registry index lists.

import { mkdtempSync, writeFileSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const raw = process.argv.slice(2);
let fromIdx = raw.indexOf("--from");
const from = fromIdx >= 0 ? raw[fromIdx + 1] : "https://pilipinas-interface.vercel.app/r";
const keep = raw.includes("--keep");
const positional = raw.filter((a, i) => !["--from", "--keep"].includes(a) && !(fromIdx >= 0 && i === fromIdx + 1));
// Drop empty-string artifacts from flag parsing.
const itemsArg = positional.filter((a) => a !== "");

async function main() {
  const registryUrl = from.replace(/\/$/, "");
  const index = await (await fetch(`${registryUrl}/registry.json`)).json();
  const available = index.items.map((i) => i.name);
  const chosen = itemsArg.length ? itemsArg : available;
  const missing = chosen.filter((n) => !available.includes(n));
  if (missing.length) {
    console.error("items not in registry at", registryUrl, ":", missing.join(", "));
    process.exit(2);
  }

  const dir = mkdtempSync(join(tmpdir(), "pilipinas-smoke-"));
  const appDir = join(dir, "app");
  mkdirSync(appDir, { recursive: true });

  writeFileSync(
    join(dir, "package.json"),
    JSON.stringify(
      {
        name: "pilipinas-smoke",
        version: "0.0.0",
        private: true,
        dependencies: {
          next: "^16",
          react: "^19",
          "react-dom": "^19",
          tailwindcss: "^4",
          "@tailwindcss/postcss": "^4",
          postcss: "^8",
          "class-variance-authority": "^0.7.1",
          clsx: "^2.1.1",
          "tailwind-merge": "^3.6.0",
          motion: "^14.14.0",
          "@base-ui/react": "^1.9.0",
          "@hugeicons/react": "^1.1.10",
          "@hugeicons/core-free-icons": "^4.4.0",
        },
        devDependencies: {
          typescript: "^5",
          "@types/node": "^22",
          "@types/react": "^19",
          "@types/react-dom": "^19",
        },
      },
      null,
      2,
    ),
  );
  writeFileSync(
    join(dir, "components.json"),
    JSON.stringify(
      {
        $schema: "https://ui.shadcn.com/schema.json",
        style: "base-nova",
        rsc: true,
        tsx: true,
        tailwind: { config: "", css: "app/globals.css", baseColor: "neutral", cssVariables: true, prefix: "" },
        iconLibrary: "hugeicons",
        rtl: false,
        aliases: {
          components: "@/components",
          utils: "@/lib/utils",
          ui: "@/components/ui",
          lib: "@/lib",
          hooks: "@/hooks",
        },
        registries: { "@pilipinas": `${registryUrl}/{name}.json` },
      },
      null,
      2,
    ),
  );
  writeFileSync(join(dir, "postcss.config.mjs"), 'const config = { plugins: { "@tailwindcss/postcss": {} } };\nexport default config;\n');
  writeFileSync(join(dir, "app/globals.css"), '@import "tailwindcss";\n');
  writeFileSync(
    join(dir, "app/layout.tsx"),
    'export default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang="en">\n      <body>{children}</body>\n    </html>\n  );\n}\n',
  );
  writeFileSync(join(dir, "app/page.tsx"), 'export default function Page() {\n  return <main>registry smoke</main>;\n}\n');
  writeFileSync(
    join(dir, "tsconfig.json"),
    JSON.stringify(
      {
        compilerOptions: {
          target: "ES2022",
          lib: ["dom", "dom.iterable", "esnext"],
          allowJs: true,
          skipLibCheck: true,
          strict: true,
          noEmit: true,
          esModuleInterop: true,
          module: "esnext",
          moduleResolution: "bundler",
          resolveJsonModule: true,
          isolatedModules: true,
          jsx: "react-jsx",
          baseUrl: ".",
          paths: { "@/*": ["./*"] },
        },
        include: ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
      },
      null,
      2,
    ),
  );
  writeFileSync(join(dir, "next.config.ts"), "import type { NextConfig } from \"next\";\nconst nextConfig: NextConfig = {};\nexport default nextConfig;\n");

  const run = (label, cmd, args, opts = {}) => {
    process.stdout.write(`[smoke] ${label}\n`);
    const res = spawnSync(cmd, args, { cwd: dir, stdio: "inherit", shell: process.platform === "win32", ...opts });
    if (res.status !== 0) {
      console.error(`[smoke] FAILED: ${label} (exit ${res.status})`);
      if (!keep) rmSync(dir, { recursive: true, force: true });
      process.exit(res.status ?? 1);
    }
  };

  run("install deps", "npx", ["--yes", "pnpm@10.33.4", "install"]);
  run("add items", "npx", ["--yes", "shadcn@latest", "add", ...chosen.map((n) => `@pilipinas/${n}`), "-o", "-y"]);
  run("typecheck", "npx", ["--yes", "tsc", "--noEmit"]);
  run("build", "npx", ["--yes", "next", "build"]);

  if (keep) {
    console.log("[smoke] kept harness at", dir);
  } else {
    rmSync(dir, { recursive: true, force: true });
  }
  console.log("[smoke] OK —", chosen.length, "items from", registryUrl);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
