// Counts shown in public copy, derived from the artifacts that already decide
// them: the generated registry index, the typed docs catalog, the pattern
// routes on disk, and the systems registry. Nothing here is hand-written, so a
// new component (or a site-only page such as Not Found) cannot leave a stale
// number behind. Evaluated once per build; every consumer is a server
// component.

import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { COMPONENT_ITEMS } from "@/lib/docs-nav";
import { ACTIVE_SYSTEM_SLUGS } from "@/lib/systems";

interface RegistryIndex {
  items: { name: string; type: string }[];
}

function registryIndex(): RegistryIndex {
  const file = resolve(process.cwd(), "public", "r", "registry.json");
  return JSON.parse(readFileSync(file, "utf8")) as RegistryIndex;
}

const registry = registryIndex();

/** Every installable item in the generated registry index, in index order. */
export const REGISTRY_ITEMS: readonly { name: string; type: string }[] = registry.items;

/** Every installable item in the generated registry index. */
export const REGISTRY_ITEM_COUNT = registry.items.length;

/** Registry items that ship a component (registry:ui). */
export const REGISTRY_UI_COUNT = registry.items.filter((item) => item.type === "registry:ui").length;

/** Documented component pages, from the typed catalog in docs-nav. */
export const COMPONENT_PAGE_COUNT = COMPONENT_ITEMS.length;

/** Pattern routes on disk: one directory per pattern under app/patterns. */
export const PATTERN_COUNT = readdirSync(resolve(process.cwd(), "app", "patterns"), {
  withFileTypes: true,
}).filter((entry) => entry.isDirectory()).length;

/** Systems with a live route today. The rest are labeled proposals. */
export const ACTIVE_SYSTEM_COUNT = ACTIVE_SYSTEM_SLUGS.size;
