import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, join } from "node:path";

const packageDir = new URL("..", import.meta.url);
const tempDir = mkdtempSync(join(tmpdir(), "pilipinas-themes-"));

try {
  const packOutput = execFileSync("pnpm", ["pack", "--pack-destination", tempDir], {
    cwd: packageDir,
    encoding: "utf8",
    shell: process.platform === "win32",
  });
  const tarballName = packOutput.trim().split(/\r?\n/).at(-1);
  const tarballPath = isAbsolute(tarballName) ? tarballName : join(tempDir, tarballName);

  writeFileSync(
    join(tempDir, "package.json"),
    JSON.stringify({
      private: true,
      type: "module",
      dependencies: { "@pilipinas/themes": `file:${tarballPath}` },
    })
  );
  execFileSync("pnpm", ["install", "--ignore-scripts"], {
    cwd: tempDir,
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  const packageJson = JSON.parse(
    readFileSync(join(tempDir, "node_modules", "@pilipinas", "themes", "package.json"), "utf8")
  );
  const packedFiles = execFileSync("tar", ["-tf", tarballPath], { encoding: "utf8" });

  const expectedExports = {
    "./index.css": "./dist/index.css",
    "./tokens.css": "./dist/tokens/index.css",
    "./theme.css": "./dist/theme.css",
    "./themes/default": "./dist/themes/default/light.css",
    "./package.json": "./package.json",
  };
  const expectedRootExport = {
    types: "./dist/index.d.ts",
    import: "./dist/index.js",
  };

  if (packageJson.main !== "./dist/index.js" || packageJson.types !== "./dist/index.d.ts") {
    throw new Error("Packed package entry points do not target dist");
  }
  if (JSON.stringify(packageJson.exports?.["."]) !== JSON.stringify(expectedRootExport)) {
    throw new Error("Unexpected root export contract");
  }
  const expectedExportKeys = [".", ...Object.keys(expectedExports)].sort();
  const actualExportKeys = Object.keys(packageJson.exports ?? {}).sort();
  if (JSON.stringify(actualExportKeys) !== JSON.stringify(expectedExportKeys)) {
    throw new Error("Packed package exposes an unexpected subpath");
  }
  if (packedFiles.includes("package/src/") || packedFiles.includes(".test.")) {
    throw new Error("Packed package contains source or test files");
  }
  if (packedFiles.includes("package/dist/themes/sectors/")) {
    throw new Error("Packed package contains deferred sector themes");
  }

  for (const [subpath, target] of Object.entries(expectedExports)) {
    if (packageJson.exports?.[subpath] !== target) {
      throw new Error(`Unexpected export target for ${subpath}`);
    }
    readFileSync(
      join(tempDir, "node_modules", "@pilipinas", "themes", target.replace(/^\.\//, "")),
      "utf8"
    );
  }

  const packageModule = await import("@pilipinas/themes");
  if (
    typeof packageModule.PhThemeProvider !== "function" ||
    typeof packageModule.useTheme !== "function"
  ) {
    throw new Error("Packed package is missing its public React exports");
  }

  console.log("Packed package export map and clean-consumer installation verified");
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
