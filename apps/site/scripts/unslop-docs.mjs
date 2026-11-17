// One-shot unslop pass: replace " — " with "; " in user-visible docs prose.
// Authoring copies in apps/site/app/docs only; inherited Fluid comments are untouched.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (/page\.tsx$|demo\.tsx$/.test(entry.name)) yield p;
  }
}

let changed = 0;
for (const file of walk("app/docs")) {
  const src = readFileSync(file, "utf8");
  const hits = src.split(" — ").length - 1;
  if (hits === 0) continue;
  writeFileSync(file, src.split(" — ").join("; "));
  console.log("fixed", hits, "in", file);
  changed++;
}
console.log("files changed:", changed);
