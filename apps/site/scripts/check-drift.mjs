// Pilipinas Interface — drift guard.
// Catches the facts that have drifted in this repo before:
//   1. a component imports a package its registry item never declares
//      (code-block shipped without `sugar-high` in its dependencies)
//   2. SKILL.md lists an inventory that disagrees with registry.json
//   3. a docs component page exists with no registry item, or a registry
//      item has no docs page and no declared home elsewhere
//   4. SKILL.md denies an item that does ship
//   5. a docs catalog install command points at a non-existent item
//   6. a component contract names a page or item that does not exist
//   7. a registry:ui item missing its docs page, demo, catalog entry,
//      guidance entry or component contract
//
// Usage: node scripts/check-drift.mjs
// No dependencies. Reads generated artifacts only; never edits them.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const REPO = resolve(ROOT, "..", "..");
const R_DIR = resolve(ROOT, "public", "r");
const readRepo = (rel) => readFileSync(resolve(REPO, rel), "utf-8");

const index = JSON.parse(readFileSync(resolve(R_DIR, "registry.json"), "utf-8"));
const byName = new Map(index.items.map((item) => [item.name, item]));

const findings = [];
const flag = (check, message) => findings.push({ check, message });

// Packages every consumer project already has. Declaring these per item
// would be noise; the smoke harness installs the same baseline.
const HOST_PACKAGES = new Set(["react", "react-dom", "next"]);

// Docs pages intentionally outside the component catalog.
const SITE_ONLY_DOCS = new Set(["not-found"]);

const DOCUMENTED_ELSEWHERE = new Map([
  ["core", "/docs/registry"],
  ["base-css", "/docs/foundations/installation"],
  ["input", "/docs/components/field"],
  ["textarea", "/docs/components/field"],
  ["location-selector", "/patterns/ph-address-input"],
  ["government-id-input", "/patterns/government-id-input"],
  ["ph-gov-theme", "/docs/foundations/expressions"],
  ["calendar", "/docs/components/date-picker"],
]);

// ---------------------------------------------------------------------------
// 1. Declared dependencies vs. bare imports in shipped source.
// ---------------------------------------------------------------------------

const packageOf = (specifier) => {
  if (specifier.startsWith("@")) return specifier.split("/").slice(0, 2).join("/");
  return specifier.split("/")[0];
};

const importPattern = /(?:from\s*|import\s*\(|require\s*\()\s*["']([^"']+)["']/g;

function declaredWithDependencies(itemName) {
  const allowed = new Set();
  const seen = new Set();
  const visit = (name) => {
    if (seen.has(name)) return;
    seen.add(name);
    const item = byName.get(name);
    if (!item) return;
    for (const dep of item.dependencies ?? []) allowed.add(packageOf(dep));
    for (const url of item.registryDependencies ?? []) {
      visit(url.split("/").pop().replace(/\.json$/, ""));
    }
  };
  visit(itemName);
  return allowed;
}

for (const item of index.items) {
  const detail = JSON.parse(readFileSync(resolve(R_DIR, `${item.name}.json`), "utf-8"));
  const allowed = declaredWithDependencies(item.name);
  const imports = new Set();
  for (const file of detail.files ?? []) {
    for (const match of (file.content ?? "").matchAll(importPattern)) {
      const specifier = match[1];
      if (specifier.startsWith("@/") || specifier.startsWith(".") || specifier.startsWith("node:")) continue;
      imports.add(packageOf(specifier));
    }
  }
  for (const name of imports) {
    if (HOST_PACKAGES.has(name) || allowed.has(name)) continue;
    flag("dependencies", `${item.name}: imports "${name}" but no item in its dependency chain declares it`);
  }
}

// ---------------------------------------------------------------------------
// 2. SKILL.md inventory vs. registry inventory.
// ---------------------------------------------------------------------------

const skillNames = new Set();
const deniedSkillNames = new Set();
for (const line of readRepo("SKILL.md").split(/\r?\n/)) {
  // A negative statement is a claim that an item does NOT ship. Check those
  // claims instead of skipping them: a false "there is no X" is worse than a
  // missing inventory line, because an agent will believe the denial.
  const target = /there is no/i.test(line) ? deniedSkillNames : skillNames;
  for (const match of line.matchAll(/@pilipinas\/([a-z0-9-]+)/g)) target.add(match[1]);
}
for (const name of skillNames) {
  if (!byName.has(name)) flag("skill", `SKILL.md lists @pilipinas/${name}, which is not in the registry`);
}
for (const name of byName.keys()) {
  if (!skillNames.has(name)) flag("skill", `registry item "${name}" is missing from SKILL.md`);
}
for (const name of deniedSkillNames) {
  if (byName.has(name)) {
    flag("skill", `SKILL.md says there is no @pilipinas/${name}, but it is in the registry`);
  }
}

// ---------------------------------------------------------------------------
// 2b. Install commands in the component catalog vs. the registry inventory.
//     Site-only examples carry no install command at all.
// ---------------------------------------------------------------------------

const catalogSource = readRepo("apps/site/lib/component-catalog.ts");
for (const match of catalogSource.matchAll(/install\(\s*"([a-z0-9-]+)"\s*\)/g)) {
  const name = match[1];
  if (!byName.has(name)) {
    flag("catalog", `component-catalog.ts offers an install command for ${name}, which is not in the registry`);
  }
}

// ---------------------------------------------------------------------------
// 3. Docs component pages vs. registry inventory.
// ---------------------------------------------------------------------------

const docsSlugs = readdirSync(resolve(ROOT, "app", "docs", "components"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

for (const slug of docsSlugs) {
  if (byName.has(slug) || SITE_ONLY_DOCS.has(slug)) continue;
  flag("docs", `/docs/components/${slug} has no matching registry item and is not marked site-only`);
}
for (const name of byName.keys()) {
  if (docsSlugs.includes(name) || DOCUMENTED_ELSEWHERE.has(name)) continue;
  flag("docs", `registry item "${name}" has no docs page and no documented home`);
}

// ---------------------------------------------------------------------------
// 4. Docs navigation vs. docs pages. The IA lives in one typed module; every
//    component page must have a nav item and every nav item a page.
// ---------------------------------------------------------------------------

const navSource = readRepo("apps/site/lib/docs-nav.ts");
const componentBlock = navSource.split("export const COMPONENT_ITEMS")[1]?.split("] as const")[0] ?? "";
const navSlugs = new Set(
  [...componentBlock.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((match) => match[1])
);
for (const slug of docsSlugs) {
  if (!navSlugs.has(slug)) flag("nav", `docs-nav.ts has no component item for ${slug}`);
}
for (const slug of navSlugs) {
  if (!docsSlugs.includes(slug)) flag("nav", `docs-nav.ts lists ${slug}, which has no docs page`);
}

// ---------------------------------------------------------------------------
// 5. Component contracts vs. docs pages and registry items.
// ---------------------------------------------------------------------------

const contractSource = readRepo("apps/site/lib/component-contracts.ts");
const contractSlugs = new Set(
  [...contractSource.matchAll(/^\s+['"]?([a-z0-9-]+)['"]?:\s*\{/gm)].map((match) => match[1])
);
for (const slug of contractSlugs) {
  if (!docsSlugs.includes(slug)) flag("contract", `component-contracts.ts has no docs page for ${slug}`);
  if (!byName.has(slug)) flag("contract", `component-contracts.ts has no registry item for ${slug}`);
}

// ---------------------------------------------------------------------------
// 6. DoD facts for every component item. Items documented elsewhere and the
//    explicitly exempted facts below are declared, not silently skipped.
//    See docs/backlogs/component-dod-guard.md for the reasons.
// ---------------------------------------------------------------------------

const DOD_EXEMPTIONS = new Map([
  ["badge", { facts: ["demo file"], reason: "its specimen is inline in page.tsx" }],
]);

const guidanceSource = readRepo("apps/site/lib/component-guidance.ts");
const hasKey = (source, name) => new RegExp(`^\\s+['"]?${name}['"]?:\\s*\\{`, "m").test(source);
const isDemoFile = (file) => /-?demo.*\.tsx$/i.test(file);

for (const item of index.items) {
  if (item.type !== "registry:ui" || DOCUMENTED_ELSEWHERE.has(item.name)) continue;
  const name = item.name;
  const dir = resolve(ROOT, "app", "docs", "components", name);
  const files = existsSync(dir) ? readdirSync(dir) : [];
  const exempted = DOD_EXEMPTIONS.get(name)?.facts ?? [];
  const requireFact = (fact, present) => {
    if (!present && !exempted.includes(fact)) {
      flag("dod", `registry item "${name}" has no ${fact}`);
    }
  };
  requireFact("docs page", files.includes("page.tsx"));
  requireFact("demo file", files.some(isDemoFile));
  requireFact("catalog entry", hasKey(catalogSource, name));
  requireFact("guidance entry", hasKey(guidanceSource, name));
  requireFact("component contract", contractSlugs.has(name));
}

// ---------------------------------------------------------------------------
// 7. Agent integration docs and official skill files.
// ---------------------------------------------------------------------------

const requiredRepoFiles = [
  "AGENTS.md",
  "DESIGN.md",
  "SKILLS.md",
  "SKILL.md",
  "templates/agent-project/README.md",
  "templates/agent-project/AGENTS.md",
  "templates/agent-project/DESIGN.md",
  "templates/agent-project/SKILLS.md",
];
for (const rel of requiredRepoFiles) {
  if (!existsSync(resolve(REPO, rel))) flag("agent-docs", `missing required file ${rel}`);
}

const skillManifest = readRepo("SKILLS.md");
const manifestPaths = [...skillManifest.matchAll(/\((\.\/[^)]+\.md)\)/g)].map((m) => m[1].replace(/^\.\//, ""));
for (const rel of manifestPaths) {
  if (!existsSync(resolve(REPO, rel))) {
    flag("skills", `SKILLS.md references ${rel}, but the file does not exist`);
  }
}

function parseFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const fields = new Map();
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([a-zA-Z0-9_-]+):\s*(.+)$/);
    if (m) fields.set(m[1], m[2].trim());
  }
  return fields;
}

const officialSkillFiles = ["SKILL.md", "skills/design-review/SKILL.md", "skills/documentation-authoring/SKILL.md"];
for (const rel of officialSkillFiles) {
  if (!existsSync(resolve(REPO, rel))) continue;
  const fm = parseFrontmatter(readRepo(rel));
  if (!fm) {
    flag("skills", `${rel} is missing YAML frontmatter`);
    continue;
  }
  for (const key of ["name", "description"]) {
    if (!fm.get(key)) flag("skills", `${rel} frontmatter is missing "${key}"`);
  }
  if (!skillManifest.includes(rel) && rel !== "SKILL.md") {
    flag("skills", `${rel} exists but is not referenced by SKILLS.md`);
  }
}
if (existsSync(resolve(REPO, "SKILL.md")) && !skillManifest.includes("./SKILL.md")) {
  flag("skills", "SKILLS.md does not reference the canonical root SKILL.md");
}

const skillsPageSource = readRepo("apps/site/lib/skills.ts");
for (const rel of ["SKILL.md", "skills/design-review/SKILL.md", "skills/documentation-authoring/SKILL.md"]) {
  if (!skillsPageSource.includes(rel.replace(/^skills\//, "skills/")) && !skillsPageSource.includes(rel)) {
    flag("skills-page", `apps/site/lib/skills.ts does not reference ${rel}`);
  }
}

// ---------------------------------------------------------------------------
// Report.
// ---------------------------------------------------------------------------

if (findings.length) {
  console.error(`drift detected (${findings.length}):`);
  for (const { check, message } of findings) console.error(`  [${check}] ${message}`);
  process.exit(1);
}
console.log(
  `drift guard OK - ${index.items.length} registry items, ${docsSlugs.length} component pages, ${skillNames.size} skill names, ${officialSkillFiles.length} official skill files`,
);
