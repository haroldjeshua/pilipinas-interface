export type PhTheme = "light" | "dark" | "system";

// Cultural themes — inspired by Philippine natural and cultural identity
// Do not build yet — typed now so the API shape is clear
export type PhCulturalTheme =
  | "amihan"
  | "habagat"
  | "dagat"
  | "sampaguita"
  | "narra"
  | "palay"
  | "mayon"
  | "kawayan"
  | "sierra"
  | "taal";

// Sector themes — domain-specific presets (Phase 2D+)
// Do not build yet — typed now so the API shape is clear
export type PhSectorTheme =
  | "default"
  | "agriculture"
  | "education"
  | "healthcare"
  | "disaster-response"
  | "tourism"
  | "culture";
