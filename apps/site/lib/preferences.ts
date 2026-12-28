// ---------------------------------------------------------------------------
// Pilipinas Interface preferences — one small, persisted object that drives the existing
// token/architecture seams. It does not invent a second theme system:
//
//   appearance  -> `.dark` + `color-scheme` (applied by PreferencesProvider)
//   density     -> `--spacing` + `SizeProvider` (compact controls)
//   shape       -> `ShapeProvider` (existing radius hierarchy)
//   accent      -> `--fluid-accent` / `--focus-ring`
//   textSize    -> `--text-scale` (the `--fs-*` / `--lh-*` token ladder)
//   direction   -> `data-direction` CSS overrides (surface direction: default / paper)
//   typeSet     -> `data-type-set` CSS overrides (the --font-sans/display/
//                  serif/mono family tokens; Editorial is the default)
//
// PreferencesProvider mirrors the stored object onto <html> after hydration.
// This module is framework-free and safe to import anywhere.
// ---------------------------------------------------------------------------

export const PREFS_KEY = "ph-int-preferences";
export const LEGACY_THEME_KEY = "theme";

export const APPEARANCES = ["light", "dark", "system"] as const;
export const DENSITIES = ["compact", "default", "spacious"] as const;
export const SHAPES = ["sharp", "rounded", "pill"] as const;
export const ACCENTS = ["neutral", "kahel", "cobalt", "crimson", "sun"] as const;
export const TEXT_SIZES = ["default", "larger", "largest"] as const;
export const DIRECTIONS = ["default", "civic"] as const;
export const TYPE_SET_PREFERENCES = ["editorial", "interface", "geist", "document"] as const;

export type Appearance = (typeof APPEARANCES)[number];
export type Density = (typeof DENSITIES)[number];
export type ShapePreference = (typeof SHAPES)[number];
export type AccentPreference = (typeof ACCENTS)[number];
export type TextSize = (typeof TEXT_SIZES)[number];
export type DirectionPreference = (typeof DIRECTIONS)[number];
export type TypeSetPreference = (typeof TYPE_SET_PREFERENCES)[number];

export interface Preferences {
  appearance: Appearance;
  density: Density;
  shape: ShapePreference;
  accent: AccentPreference;
  textSize: TextSize;
  direction: DirectionPreference;
  typeSet: TypeSetPreference;
}

export type PreferenceKey = keyof Preferences;

/** Sensible defaults: follow the OS, keep the Pilipinas Interface baseline untouched. */
export const DEFAULT_PREFERENCES: Preferences = {
  appearance: "system",
  density: "default",
  shape: "rounded",
  accent: "neutral",
  textSize: "default",
  direction: "default",
  typeSet: "editorial",
};

function pick<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return typeof value === "string" && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : fallback;
}

/** Parse an untrusted stored value into a complete, valid Preferences object. */
export function parsePreferences(raw: string | null): Preferences {
  if (!raw) return { ...DEFAULT_PREFERENCES };
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
  if (!parsed || typeof parsed !== "object") return { ...DEFAULT_PREFERENCES };
  const value = parsed as Partial<Preferences>;
  return {
    appearance: pick(value.appearance, APPEARANCES, DEFAULT_PREFERENCES.appearance),
    density: pick(value.density, DENSITIES, DEFAULT_PREFERENCES.density),
    shape: pick(value.shape, SHAPES, DEFAULT_PREFERENCES.shape),
    // "pilipinas" was the orange accent's old name; migrate it to "kahel"
    // instead of resetting a stored preference to the default.
    accent: pick(
      (value.accent as string | undefined) === "pilipinas" ? "kahel" : value.accent,
      ACCENTS,
      DEFAULT_PREFERENCES.accent
    ),
    textSize: pick(value.textSize, TEXT_SIZES, DEFAULT_PREFERENCES.textSize),
    direction: pick(value.direction, DIRECTIONS, DEFAULT_PREFERENCES.direction),
    typeSet: pick(value.typeSet, TYPE_SET_PREFERENCES, DEFAULT_PREFERENCES.typeSet),
  };
}

/** Read the persisted object, migrating the legacy `theme` key on first run. */
export function readPreferences(): Preferences {
  if (typeof window === "undefined") return { ...DEFAULT_PREFERENCES };
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (raw) return parsePreferences(raw);

    const legacy = window.localStorage.getItem(LEGACY_THEME_KEY);
    if (legacy === "light" || legacy === "dark") {
      return { ...DEFAULT_PREFERENCES, appearance: legacy };
    }

    // Storage can be blocked (private mode); read any current DOM attributes.
    const root = document.documentElement;
    const attr = (name: string) => root.getAttribute(`data-${name}`);
    return {
      appearance: pick(attr("appearance"), APPEARANCES, DEFAULT_PREFERENCES.appearance),
      density: pick(attr("density"), DENSITIES, DEFAULT_PREFERENCES.density),
      shape: pick(attr("shape"), SHAPES, DEFAULT_PREFERENCES.shape),
      accent: pick(attr("accent"), ACCENTS, DEFAULT_PREFERENCES.accent),
      textSize: pick(attr("text-size"), TEXT_SIZES, DEFAULT_PREFERENCES.textSize),
      direction: pick(attr("direction"), DIRECTIONS, DEFAULT_PREFERENCES.direction),
      typeSet: pick(attr("type-set"), TYPE_SET_PREFERENCES, DEFAULT_PREFERENCES.typeSet),
    };
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

/** Persist both the new object and the legacy key (older readers still work). */
export function writePreferences(preferences: Preferences): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(preferences));
    window.localStorage.setItem(LEGACY_THEME_KEY, preferences.appearance);
  } catch {
    // private mode — in-memory state and DOM tokens still apply this session
  }
}

export function prefersDark(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

export function resolvesDark(appearance: Appearance): boolean {
  return appearance === "dark" || (appearance === "system" && prefersDark());
}

// ---------------------------------------------------------------------------
// Tiny external store. useSyncExternalStore reads it so server and first
// client render agree on defaults (no hydration mismatch), then picks up the
// persisted snapshot before paint. No state setter lives inside an effect.
// ---------------------------------------------------------------------------

type Listener = () => void;
const listeners = new Set<Listener>();
let cached: Preferences | null = null;

export function subscribePreferences(callback: Listener): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

export function getPreferencesSnapshot(): Preferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  if (cached === null) cached = readPreferences();
  return cached;
}

export function getServerPreferencesSnapshot(): Preferences {
  return DEFAULT_PREFERENCES;
}

export function commitPreferences(next: Preferences): void {
  cached = next;
  writePreferences(next);
  for (const listener of listeners) listener();
}

export function applyPreferences(preferences: Preferences): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const dark = resolvesDark(preferences.appearance);

  root.classList.toggle("dark", dark);
  root.style.setProperty("color-scheme", dark ? "dark" : "light");

  const attrs: Record<string, string> = {
    appearance: preferences.appearance,
    density: preferences.density,
    shape: preferences.shape,
    accent: preferences.accent,
    "text-size": preferences.textSize,
    direction: preferences.direction,
    "type-set": preferences.typeSet,
  };
  for (const [key, value] of Object.entries(attrs)) {
    root.setAttribute(`data-${key}`, value);
  }
}
