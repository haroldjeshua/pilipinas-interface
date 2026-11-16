// Pilipinas Interface — registry build
// Emits public/r/<name>.json items and public/r/registry.json.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const PUBLIC = resolve(ROOT, "public", "r");
mkdirSync(PUBLIC, { recursive: true });

function src(rel) { return readFileSync(resolve(ROOT, rel), "utf-8"); }

const FLUID = "https://www.fluidfunctionalism.com/r";
const f = (name) => `${FLUID}/${name}.json`;
const fb = (name) => `${FLUID}/base/${name}.json`;

const SHARED_FILES = [
  { name: "utils",            target: "lib/utils.ts",          deps: ["clsx", "tailwind-merge"] },
  { name: "springs",          target: "lib/springs.ts" },
  { name: "fluid-provider",   target: "lib/fluid-provider.tsx",deps: ["motion"] },
  { name: "font-weight",      target: "lib/font-weight.ts" },
  { name: "shape-context",    target: "lib/shape-context.tsx" },
  { name: "size-context",     target: "lib/size-context.tsx" },
  { name: "icon-context",     target: "lib/icon-context.tsx" },
  { name: "icons-hugeicons",  target: "lib/icons-hugeicons.tsx",deps: ["@hugeicons/react", "@hugeicons/core-free-icons"] },
  { name: "omit",             target: "lib/omit.ts" },
  { name: "elevated",         target: "lib/elevated.tsx" },
  { name: "popup",            target: "lib/popup.ts" },
  { name: "surface-context",  target: "lib/surface-context.tsx" },
  { name: "surface-classes",  target: "lib/surface-classes.ts" },
  { name: "type-scale",       target: "lib/type-scale.ts" },
  { name: "key-cap",          target: "lib/key-cap.tsx" },
  { name: "use-fluid-hover",  target: "hooks/use-fluid-hover.ts" },
  { name: "use-merge-split",  target: "hooks/use-merge-split.tsx" },
  { name: "use-touch-primary",target: "hooks/use-touch-primary.tsx" },
  { name: "use-keyboard-nav-gate",target:"hooks/use-keyboard-nav-gate.ts" },
  { name: "fluid-hover-highlight",target:"components/fluid-hover-highlight.tsx" },
];

function readShipped(target) {
  return src(target);
}

const ITEMS = [
  {
    name: "core",
    title: "Pilipinas Interface Core",
    description:
      "The shared lib + hook modules every Pilipinas Interface component depends on. Installed offline — no Fluid fetch required.",
    type: "registry:lib",
    dependencies: [
      "motion", "next-themes", "class-variance-authority", "@base-ui/react",
      "lucide-react", "@hugeicons/react", "@hugeicons/core-free-icons",
      "clsx", "tailwind-merge",
    ],
    files: SHARED_FILES.map(({ target }) => ({
      path: `registry/default/${target.startsWith("hooks/") ? "hooks" : "lib"}/${target.split("/").pop()}`,
      content: readShipped(target),
      type: "registry:lib",
      target,
    })),
    categories: ["lib"],
  },
  {
    name: "button",
    title: "Button",
    description:
      "Button with variants (primary, secondary, tertiary, ghost, destructive), sizes (default/compact/icon), loading state, and icon slots. Installed source — not a package dependency.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react", "class-variance-authority"],
    registryDependencies: [f("springs"), f("tokens"), fb("button")],
    files: [
      { path: "registry/default/ui/button.tsx", content: src("components/ui/button.tsx"), type: "registry:ui", target: "components/ui/button.tsx" },
    ],
    // The button file spins up two @keyframes; re-emit them verbatim here
    // so the stdlib CSS utilities ship with the component.
    css: {
      "@keyframes spinner-turn": { to: { transform: "rotate(360deg)" } },
      "@keyframes spinner-breathe": {
        "0%, 100%": { "stroke-dasharray": "0.01 49.99", "stroke-dashoffset": "-25" },
        "50%": { "stroke-dasharray": "26 24", "stroke-dashoffset": "-12" },
      },
    },
    categories: ["components"],
  },
  {
    name: "input",
    title: "Input",
    description:
      "Text input. Use <Field> to wrap it for label / description / error wiring.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [f("springs"), f("tokens")],
    files: [
      { path: "registry/default/ui/input.tsx", content: src("components/ui/input.tsx"), type: "registry:ui", target: "components/ui/input.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "textarea",
    title: "Textarea",
    description:
      "Multi-line text field. Use <Field> to wrap it for label / description / error wiring.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [f("springs"), f("tokens")],
    files: [
      { path: "registry/default/ui/textarea.tsx", content: src("components/ui/textarea.tsx"), type: "registry:ui", target: "components/ui/textarea.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "field",
    title: "Field",
    description:
      "Label + control + description / error row with aria-describedby wiring. The row every form uses.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [f("springs"), f("tokens")],
    files: [
      { path: "registry/default/ui/field.tsx", content: src("components/ui/field.tsx"), type: "registry:ui", target: "components/ui/field.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "combobox",
    title: "Combobox",
    description:
      "Type-to-filter field, keyboard highlight, spring open/close, fluid hover. Philippine-context consumer-injected options.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react", "class-variance-authority"],
    registryDependencies: [f("springs"), f("tokens"), fb("combobox")],
    files: [
      { path: "registry/default/ui/combobox.tsx", content: src("components/ui/combobox.tsx"), type: "registry:ui", target: "components/ui/combobox.tsx" },
    ],
    categories: ["components"],
  },
];

mkdirSync(PUBLIC, { recursive: true });
for (const item of ITEMS) {
  const file = resolve(PUBLIC, `${item.name}.json`);
  writeFileSync(file, JSON.stringify(item, null, 2) + "\n");
}

const index = {
  "$schema": "https://ui.shadcn.com/schema/registry.json",
  name: "pilipinas-interface",
  homepage: "https://pilipinas-interface.vercel.app",
  items: ITEMS.map(({ name, title, description, type, dependencies, registryDependencies, categories }) => ({
    name, title, description, type, dependencies, registryDependencies, categories,
  })),
};
writeFileSync(resolve(PUBLIC, "registry.json"), JSON.stringify(index, null, 2) + "\n");

console.log(`Wrote ${ITEMS.length} items to public/r/`);
