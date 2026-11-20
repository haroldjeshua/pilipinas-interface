"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useShapeContext } from "@/lib/shape-context";
import { useSizeContext } from "@/lib/size-context";
import {
  DEFAULT_PREFERENCES,
  applyPreferences,
  commitPreferences,
  getPreferencesSnapshot,
  getServerPreferencesSnapshot,
  subscribePreferences,
  type PreferenceKey,
  type Preferences,
} from "@/lib/preferences";

interface PreferencesContextValue {
  preferences: Preferences;
  setPreference: <K extends PreferenceKey>(key: K, value: Preferences[K]) => void;
  reset: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

/**
 * Owns the single preferences object and bridges it into the seams that
 * already exist: the DOM tokens (via applyPreferences) plus ShapeProvider and
 * SizeProvider. useSyncExternalStore keeps SSR and the first client render on
 * defaults, then adopts the stored snapshot before paint — the inline
 * bootstrap in layout.tsx has already painted those stored values.
 */
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const preferences = useSyncExternalStore(
    subscribePreferences,
    getPreferencesSnapshot,
    getServerPreferencesSnapshot
  );
  const { setShape } = useShapeContext();
  const { setSize } = useSizeContext();

  useEffect(() => {
    applyPreferences(preferences);
  }, [preferences]);

  // Shape and control size are React contexts; push the preference into them
  // so a stored pill/compact choice is not overwritten by the default.
  useEffect(() => {
    setShape(preferences.shape);
  }, [preferences.shape, setShape]);

  useEffect(() => {
    setSize(preferences.density === "compact" ? "compact" : "default");
  }, [preferences.density, setSize]);

  // When following the OS, react to a live appearance change.
  useEffect(() => {
    if (preferences.appearance !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyPreferences(preferences);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [preferences]);

  const setPreference = useCallback(
    <K extends PreferenceKey>(key: K, value: Preferences[K]) => {
      const current = getPreferencesSnapshot();
      if (current[key] === value) return;
      commitPreferences({ ...current, [key]: value });
    },
    []
  );

  const reset = useCallback(() => {
    commitPreferences({ ...DEFAULT_PREFERENCES });
  }, []);

  const value = useMemo(
    () => ({ preferences, setPreference, reset }),
    [preferences, setPreference, reset]
  );

  return (
    <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error("usePreferences must be used within a PreferencesProvider");
  return ctx;
}
