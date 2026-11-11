import { defineConfig } from "tsup";
import { copyFileSync, mkdirSync, readdirSync, statSync } from "fs";
import { join, dirname, relative } from "path";

function copyCSS(srcDir: string, outDir: string) {
  for (const entry of readdirSync(srcDir)) {
    const fullPath = join(srcDir, entry);
    if (statSync(fullPath).isDirectory()) {
      if (relative("src", fullPath) === join("themes", "sectors")) continue;
      copyCSS(fullPath, outDir);
    } else if (entry.endsWith(".css")) {
      const rel = relative("src", fullPath);
      const dest = join(outDir, rel);
      mkdirSync(dirname(dest), { recursive: true });
      copyFileSync(fullPath, dest);
    }
  }
}

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  outDir: "dist",
  async onSuccess() {
    copyCSS("src", "dist");
    console.log("Copied CSS files to dist/");
  },
});
