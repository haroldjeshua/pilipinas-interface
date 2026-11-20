import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_PREFERENCES,
  LEGACY_THEME_KEY,
  PREFS_KEY,
  applyPreferences,
  parsePreferences,
  readPreferences,
  writePreferences,
} from "./preferences";

describe("parsePreferences", () => {
  it("returns defaults for missing or malformed input", () => {
    expect(parsePreferences(null)).toEqual(DEFAULT_PREFERENCES);
    expect(parsePreferences("not json")).toEqual(DEFAULT_PREFERENCES);
    expect(parsePreferences("null")).toEqual(DEFAULT_PREFERENCES);
  });

  it("keeps valid values and discards invalid ones", () => {
    const result = parsePreferences(
      JSON.stringify({
        appearance: "dark",
        shape: "pill",
        density: "huge",
        accent: "pilipinas",
        textSize: 4,
        direction: "civic",
      })
    );
    expect(result).toEqual({
      ...DEFAULT_PREFERENCES,
      appearance: "dark",
      shape: "pill",
      accent: "pilipinas",
      direction: "civic",
    });
  });
});

describe("storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("class");
    for (const name of [
      "appearance",
      "density",
      "shape",
      "accent",
      "text-size",
      "direction",
    ]) {
      document.documentElement.removeAttribute(`data-${name}`);
    }
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false })));
  });

  it("migrates the legacy theme key", () => {
    window.localStorage.setItem(LEGACY_THEME_KEY, "dark");
    expect(readPreferences().appearance).toBe("dark");
  });

  it("persists the object and the legacy key together", () => {
    const prefs = {
      ...DEFAULT_PREFERENCES,
      appearance: "dark" as const,
      accent: "pilipinas" as const,
    };
    writePreferences(prefs);
    expect(JSON.parse(window.localStorage.getItem(PREFS_KEY)!)).toEqual(prefs);
    expect(window.localStorage.getItem(LEGACY_THEME_KEY)).toBe("dark");
    expect(readPreferences()).toEqual(prefs);
  });

  it("projects preferences onto the document element", () => {
    applyPreferences({
      ...DEFAULT_PREFERENCES,
      appearance: "dark",
      accent: "pilipinas",
      textSize: "largest",
      direction: "civic",
      density: "compact",
    });
    const root = document.documentElement;
    expect(root.classList.contains("dark")).toBe(true);
    expect(root.style.colorScheme).toBe("dark");
    expect(root.getAttribute("data-accent")).toBe("pilipinas");
    expect(root.getAttribute("data-text-size")).toBe("largest");
    expect(root.getAttribute("data-direction")).toBe("civic");
    expect(root.getAttribute("data-density")).toBe("compact");
  });

  it("leaves dark off for Light and follows the OS for System", () => {
    applyPreferences({ ...DEFAULT_PREFERENCES, appearance: "light" });
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true })));
    applyPreferences({ ...DEFAULT_PREFERENCES, appearance: "system" });
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});
