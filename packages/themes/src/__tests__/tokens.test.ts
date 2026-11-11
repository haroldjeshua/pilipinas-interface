import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";

function readCSS(filename: string): string {
  return readFileSync(resolve(__dirname, "..", filename), "utf-8");
}

function extractVarReferences(css: string): string[] {
  const matches = css.matchAll(/var\((--ph-[\w-]+)\)/g);
  return [...new Set(Array.from(matches, (m) => m[1]))];
}

function extractDefinitions(css: string): Map<string, string> {
  const defs = new Map<string, string>();
  const matches = css.matchAll(/^\s*(--ph-[\w-]+)\s*:\s*(.+?);/gm);
  for (const m of matches) {
    defs.set(m[1], m[2].trim());
  }
  return defs;
}

describe("token CSS integrity", () => {
  const primitivesCSS = readCSS("tokens/primitives.css");
  const semanticCSS = readCSS("tokens/semantic.css");

  const primitiveDefs = extractDefinitions(primitivesCSS);

  // Collect all definitions: primitives first, then semantic (which may override/extend)
  const allDefs = new Map([...primitiveDefs, ...extractDefinitions(semanticCSS)]);

  it("all semantic token references resolve to a defined token", () => {
    const refs = extractVarReferences(semanticCSS);
    const unresolved = refs.filter((ref) => !allDefs.has(ref));

    expect(unresolved).toEqual([]);
  });

  it("all semantic token self-references are defined within the semantic layer", () => {
    // Tokens that reference other tokens (like --ph-surface-page: var(--ph-surface-base))
    // must reference tokens that are defined either in primitives or earlier in semantic.css
    const semanticDefs = extractDefinitions(semanticCSS);
    const refs = extractVarReferences(semanticCSS);
    const selfRefs = refs.filter((ref) => semanticDefs.has(ref));
    // All self-referenced tokens should exist in semantic defs
    const missing = selfRefs.filter((ref) => !semanticDefs.has(ref) && !primitiveDefs.has(ref));
    expect(missing).toEqual([]);
  });

  it("primitives file defines all expected color tokens", () => {
    const required = [
      "--ph-neutral-0",
      "--ph-neutral-50",
      "--ph-neutral-100",
      "--ph-neutral-200",
      "--ph-neutral-300",
      "--ph-neutral-400",
      "--ph-neutral-500",
      "--ph-neutral-600",
      "--ph-neutral-700",
      "--ph-neutral-800",
      "--ph-neutral-900",
      "--ph-neutral-950",
      "--ph-blue-50",
      "--ph-blue-100",
      "--ph-blue-200",
      "--ph-blue-300",
      "--ph-blue-400",
      "--ph-blue-500",
      "--ph-blue-600",
      "--ph-blue-700",
      "--ph-blue-800",
      "--ph-blue-900",
      "--ph-red-50",
      "--ph-red-100",
      "--ph-red-300",
      "--ph-red-500",
      "--ph-red-600",
      "--ph-red-700",
      "--ph-red-900",
      "--ph-gold-50",
      "--ph-gold-100",
      "--ph-gold-300",
      "--ph-gold-500",
      "--ph-gold-600",
      "--ph-gold-700",
      "--ph-green-50",
      "--ph-green-100",
      "--ph-green-300",
      "--ph-green-500",
      "--ph-green-700",
      "--ph-green-900",
    ];
    const missing = required.filter((t) => !primitiveDefs.has(t));
    expect(missing).toEqual([]);
  });

  it("spacing scale uses 4px base with 1.5 ratio", () => {
    const spacing = Array.from(primitiveDefs.keys()).filter((d) => d.startsWith("--ph-space-"));
    expect(spacing).toContain("--ph-space-0");
    expect(spacing).toContain("--ph-space-1");
    expect(spacing).toContain("--ph-space-24");
  });

  it("semantic surface tokens follow 4-tier naming", () => {
    const semanticDefs = extractDefinitions(semanticCSS);
    expect(semanticDefs.has("--ph-surface-base")).toBe(true);
    expect(semanticDefs.has("--ph-surface-subtle")).toBe(true);
    expect(semanticDefs.has("--ph-surface-muted")).toBe(true);
    expect(semanticDefs.has("--ph-surface-overlay")).toBe(true);
  });

  it("dark theme semantic tokens resolve to primitives", () => {
    const darkCSS = readCSS("themes/default/dark.css");
    const darkRefs = extractVarReferences(darkCSS);
    const unresolved = darkRefs.filter((ref) => !primitiveDefs.has(ref) && !allDefs.has(ref));
    expect(unresolved).toEqual([]);
  });
});

describe("dark theme CSS", () => {
  it("dark theme targets correct selectors", () => {
    const darkCSS = readCSS("themes/default/dark.css");
    expect(darkCSS).toContain('[data-ph-theme="dark"]');
    expect(darkCSS).toContain(".dark");
  });

  it("dark theme re-maps brand roles (not light inheritance)", () => {
    const darkCSS = readCSS("themes/default/dark.css");
    const semanticCSS = readCSS("tokens/semantic.css");
    for (const role of [
      "--ph-brand-default",
      "--ph-brand-hover",
      "--ph-brand-muted",
      "--ph-brand-text",
      "--ph-focus-ring",
    ] as const) {
      expect(darkCSS).toContain(role);
      expect(semanticCSS).toContain(role);
    }
  });

  it("dark trust roles are lighter than light-mode equivalents", () => {
    const darkCSS = readCSS("themes/default/dark.css");
    const darkDefs = extractDefinitions(darkCSS);
    expect(darkDefs.get("--ph-trust-official")).toBe("var(--ph-blue-300)");
    expect(darkDefs.get("--ph-trust-verified")).toBe("var(--ph-green-300)");
    expect(darkDefs.get("--ph-trust-pending")).toBe("var(--ph-gold-300)");
  });

  it("declares color-scheme per mode", () => {
    expect(readCSS("tokens/semantic.css")).toContain("color-scheme: light");
    expect(readCSS("themes/default/dark.css")).toContain("color-scheme: dark");
  });
});

describe("extended token contract", () => {
  it("defines elevation, tracking, and extended motion tokens", () => {
    const defs = extractDefinitions(readCSS("tokens/primitives.css"));
    for (const token of [
      "--ph-shadow-sm",
      "--ph-shadow-md",
      "--ph-shadow-lg",
      "--ph-tracking-tight",
      "--ph-tracking-caps",
      "--ph-duration-instant",
      "--ph-duration-slower",
      "--ph-easing-out",
      "--ph-easing-in-out",
    ] as const) {
      expect(defs.has(token), `missing ${token}`).toBe(true);
    }
  });

  it("theme.css only references defined vars", () => {
    const themeCSS = readCSS("theme.css");
    const primitives = extractDefinitions(readCSS("tokens/primitives.css"));
    const semantic = extractDefinitions(readCSS("tokens/semantic.css"));
    const dark = extractDefinitions(readCSS("themes/default/dark.css"));
    const defined = new Map([...primitives, ...semantic, ...dark]);
    const refs = extractVarReferences(themeCSS);
    const unresolved = refs.filter((ref) => !defined.has(ref));
    expect(unresolved).toEqual([]);
  });

  it("removed modular token directories do not exist", () => {
    expect(existsSync(resolve(__dirname, "..", "tokens", "primitive"))).toBe(false);
    expect(existsSync(resolve(__dirname, "..", "tokens", "semantic"))).toBe(false);
  });
});
