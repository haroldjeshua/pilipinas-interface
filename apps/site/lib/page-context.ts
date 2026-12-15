// Clipboard payloads for agent-facing copy actions. Every builder here is
// pure data-in, string-out so the exact text a button copies can be tested
// without a browser. Content is composed from the same catalogs and
// guidance the docs pages render, never hand-written per call site.

import { COMPONENT_ITEMS } from "@/lib/docs-nav";

export const SITE_ORIGIN = "https://pilipinas-interface.vercel.app";

/** Fixed project conventions, condensed from AGENTS.md and SKILL.md. Appended
 *  to page context so an agent receiving a page also receives the rules that
 *  govern every other page. */
export const PROJECT_CONVENTIONS = [
  "Pilipinas Interface is an MIT, shadcn-compatible registry. Install items with the shadcn CLI; never vendor a hand-written equivalent of a shipped component.",
  "Register the namespace once per project: npx shadcn@latest registry add @pilipinas https://pilipinas-interface.vercel.app/r/{name}.json",
  "After every add, verify: npx tsc --noEmit && npx next build. A component is done when a clean project installs, type-checks and builds it.",
  "Use semantic tokens (--background, --foreground, --surface-*, --fs-*). The --ph-* national scales are reference values, never direct component colours.",
  "Use existing variants and supported props. Layout utilities are the consumer's job; colour, radius, padding and states belong to the component.",
  "Foundations routes: /docs/foundations/colors, /typography, /icons, /layout, /radius, /shadows, /states, /motion, /expressions.",
].join("\n");

const PATTERN_DOCS: Record<string, string> = {
  "location-selector": "/patterns/ph-address-input",
  "government-id-input": "/patterns/government-id-input",
};

/** The docs URL a registry item's install should point at, when one exists. */
export function docsPathForItem(name: string): string | undefined {
  if (PATTERN_DOCS[name]) return PATTERN_DOCS[name];
  return COMPONENT_ITEMS.some((item) => item.slug === name) ? `/docs/components/${name}` : undefined;
}

/**
 * The full copy payload behind an Install action: the command itself, the
 * one-time namespace registration, the mandatory verification step, and,
 * when the item has a docs page, its URL. The visible command in the UI
 * stays the short form; only the clipboard gets the context.
 */
export function installPayload(command: string, opts?: { docsPath?: string }): string {
  const itemMatch = command.match(/@pilipinas\/([a-z0-9-]+)/);
  const name = itemMatch?.[1];
  const isRegistryAdd = command.includes("registry add");
  const docsPath = opts?.docsPath ?? (name ? docsPathForItem(name) : undefined);

  const lines: string[] = [];
  if (isRegistryAdd) {
    lines.push(
      "Register the Pilipinas Interface namespace (once per project):",
      "",
      command,
      "",
      "Replace {name} with an item name, for example button, field, dialog or location-selector.",
      "Cross-registry dependencies resolve automatically on add."
    );
  } else if (name) {
    lines.push(
      `Install @pilipinas/${name} (Pilipinas Interface, shadcn registry):`,
      "",
      "1. Register the namespace once per project (skip if already registered):",
      "npx shadcn@latest registry add @pilipinas https://pilipinas-interface.vercel.app/r/{name}.json",
      "",
      "2. Add the component:",
      command,
      "",
      "3. Verify (required after every add):",
      "npx tsc --noEmit && npx next build"
    );
  } else {
    lines.push(command, "", "Verify after installing:", "npx tsc --noEmit && npx next build");
  }

  if (docsPath) {
    lines.push("", `Documentation: ${SITE_ORIGIN}${docsPath}`);
  }
  return lines.join("\n");
}

export interface ComponentContextInput {
  title: string;
  install?: string;
  code: string;
  usage?: string;
  doText?: string;
  dontText?: string;
  mayChange?: readonly string[];
  componentOwns?: readonly string[];
  contractNote?: string;
  docsPath: string;
}

/** The "Copy component context" payload: identity, install, usage rules,
 *  the customization boundary, and a working snippet. Composed from the
 *  same catalog, guidance and contract data the page itself renders. */
export function componentContextPayload(input: ComponentContextInput): string {
  const lines: string[] = [
    `# ${input.title} — Pilipinas Interface component context`,
    "",
    `Docs: ${SITE_ORIGIN}${input.docsPath}`,
  ];

  if (input.install) {
    lines.push("", "## Install", "", installPayload(input.install, { docsPath: input.docsPath }));
  }

  if (input.usage) {
    lines.push("", "## Usage", "", input.usage);
  }

  const rules: string[] = [];
  if (input.doText) rules.push(`Do: ${input.doText}`);
  if (input.dontText) rules.push(`Don't: ${input.dontText}`);
  if (rules.length > 0) {
    lines.push("", "## Rules", "", ...rules);
  }

  if (input.mayChange?.length) {
    lines.push("", "## What you may change", "", ...input.mayChange.map((item) => `- ${item}`));
  }
  if (input.componentOwns?.length) {
    lines.push("", "## What the component owns", "", ...input.componentOwns.map((item) => `- ${item}`));
  }
  if (input.contractNote) {
    lines.push("", input.contractNote);
  }

  lines.push("", "## Example", "", "```tsx", input.code, "```", "", "## Project conventions", "", PROJECT_CONVENTIONS);
  return lines.join("\n");
}

export interface PageContextInput {
  title: string;
  path: string;
  category: string;
  lede?: string;
  sections: string[];
  concepts: string[];
  links: { text: string; href: string }[];
  /** Pre-built extra block (component pages pass component context). */
  extra?: string;
}

/** The "Get page context" payload for any docs page. The collector in
 *  page-context-copy.tsx gathers title, lede, headings, code tokens and
 *  first-party links from the rendered page; this composer owns the shape. */
export function pageContextPayload(input: PageContextInput): string {
  const lines: string[] = [
    `# ${input.title} — Pilipinas Interface docs`,
    "",
    `URL: ${SITE_ORIGIN}${input.path}`,
    `Category: ${input.category}`,
  ];

  if (input.lede) {
    lines.push("", "## Purpose", "", input.lede);
  }

  if (input.sections.length > 0) {
    lines.push("", "## Sections", "", ...input.sections.map((section) => `- ${section}`));
  }

  if (input.concepts.length > 0) {
    lines.push(
      "",
      "## Key concepts and tokens used on this page",
      "",
      input.concepts.map((concept) => `\`${concept}\``).join(" · ")
    );
  }

  if (input.links.length > 0) {
    lines.push("", "## Related documentation", "", ...input.links.map((link) => `- ${link.text}: ${SITE_ORIGIN}${link.href}`));
  }

  if (input.extra) {
    lines.push("", "---", "", input.extra);
  }

  lines.push("", "---", "", "## Project conventions", "", PROJECT_CONVENTIONS);
  return lines.join("\n");
}
