/* ------------------------------------------------------------------ */
/*  Token type contracts                                              */
/*  These types define the shape of a theme and allow IDE autocom-    */
/*  pletion and compile-time checking for theme consumers.            */
/* ------------------------------------------------------------------ */

/** Primitive color token values */
export interface PrimitiveColors {
  /** Brand blue — based on PH flag blue #0032A0 */
  "--ph-blue-50": string;
  "--ph-blue-100": string;
  "--ph-blue-200": string;
  "--ph-blue-300": string;
  "--ph-blue-400": string;
  "--ph-blue-500": string;
  "--ph-blue-600": string;
  "--ph-blue-700": string;
  "--ph-blue-800": string;
  "--ph-blue-900": string;

  /** Flag accent red */
  "--ph-red-500": string;

  /** Flag accent yellow */
  "--ph-yellow-500": string;

  /** Neutral / gray ramp */
  "--ph-neutral-50": string;
  "--ph-neutral-100": string;
  "--ph-neutral-200": string;
  "--ph-neutral-300": string;
  "--ph-neutral-400": string;
  "--ph-neutral-500": string;
  "--ph-neutral-600": string;
  "--ph-neutral-700": string;
  "--ph-neutral-800": string;
  "--ph-neutral-900": string;

  /** Status colors */
  "--ph-success": string;
  "--ph-warning": string;
  "--ph-error": string;
  "--ph-info": string;
}

/** Primitive spacing token values */
export interface PrimitiveSpacing {
  "--ph-space-0": string;
  "--ph-space-1": string;
  "--ph-space-2": string;
  "--ph-space-3": string;
  "--ph-space-4": string;
  "--ph-space-5": string;
  "--ph-space-6": string;
  "--ph-space-8": string;
  "--ph-space-10": string;
  "--ph-space-12": string;
  "--ph-space-16": string;
  "--ph-space-20": string;
  "--ph-space-24": string;
}

/** Primitive typography token values */
export interface PrimitiveTypography {
  "--ph-font-family": string;
  "--ph-font-size-xs": string;
  "--ph-font-size-sm": string;
  "--ph-font-size-base": string;
  "--ph-font-size-lg": string;
  "--ph-font-size-xl": string;
  "--ph-font-size-2xl": string;
  "--ph-font-size-3xl": string;
  "--ph-font-size-4xl": string;
  "--ph-line-height-xs": string;
  "--ph-line-height-sm": string;
  "--ph-line-height-base": string;
  "--ph-line-height-lg": string;
  "--ph-line-height-xl": string;
  "--ph-line-height-2xl": string;
  "--ph-line-height-3xl": string;
  "--ph-line-height-4xl": string;
  "--ph-font-weight-regular": string;
  "--ph-font-weight-medium": string;
  "--ph-font-weight-semibold": string;
  "--ph-font-weight-bold": string;
}

/** Primitive border-radius token values */
export interface PrimitiveRadii {
  "--ph-radius-none": string;
  "--ph-radius-sm": string;
  "--ph-radius-md": string;
  "--ph-radius-lg": string;
  "--ph-radius-xl": string;
  "--ph-radius-full": string;
}

/** Primitive motion token values */
export interface PrimitiveMotion {
  "--ph-duration-instant": string;
  "--ph-duration-fast": string;
  "--ph-duration-normal": string;
  "--ph-duration-slow": string;
  "--ph-duration-slower": string;
  "--ph-ease-out": string;
  "--ph-ease-in-out": string;
  "--ph-ease-linear": string;
}

/** All primitive tokens combined */
export interface PrimitiveTokens
  extends PrimitiveColors,
    PrimitiveSpacing,
    PrimitiveTypography,
    PrimitiveRadii,
    PrimitiveMotion {}

/* ------------------------------------------------------------------ */
/*  Semantic tokens                                                    */
/* ------------------------------------------------------------------ */

export interface SemanticSurface {
  "--ph-surface-page": string;
  "--ph-surface-page-alt": string;
  "--ph-surface-card": string;
  "--ph-surface-modal": string;
  "--ph-surface-tooltip": string;
  "--ph-surface-elevated": string;
}

export interface SemanticText {
  "--ph-text-primary": string;
  "--ph-text-secondary": string;
  "--ph-text-tertiary": string;
  "--ph-text-disabled": string;
  "--ph-text-inverse": string;
  "--ph-text-link": string;
}

export interface SemanticBorder {
  "--ph-border-default": string;
  "--ph-border-hover": string;
  "--ph-border-focus": string;
  "--ph-border-disabled": string;
}

export interface SemanticStatus {
  "--ph-status-info": string;
  "--ph-status-info-bg": string;
  "--ph-status-success": string;
  "--ph-status-success-bg": string;
  "--ph-status-warning": string;
  "--ph-status-warning-bg": string;
  "--ph-status-error": string;
  "--ph-status-error-bg": string;
}

export interface SemanticTrust {
  "--ph-trust-verified": string;
  "--ph-trust-verified-bg": string;
  "--ph-trust-pending": string;
  "--ph-trust-pending-bg": string;
  "--ph-trust-unverified": string;
  "--ph-trust-unverified-bg": string;
  "--ph-trust-official": string;
  "--ph-trust-official-bg": string;
}

export interface SemanticUrgency {
  "--ph-urgent-critical": string;
  "--ph-urgent-critical-bg": string;
  "--ph-urgent-high": string;
  "--ph-urgent-high-bg": string;
  "--ph-urgent-medium": string;
  "--ph-urgent-medium-bg": string;
  "--ph-urgent-low": string;
  "--ph-urgent-low-bg": string;
}

/** All semantic tokens combined */
export interface SemanticTokens
  extends SemanticSurface,
    SemanticText,
    SemanticBorder,
    SemanticStatus,
    SemanticTrust,
    SemanticUrgency {}

/* ------------------------------------------------------------------ */
/*  Full theme                                                         */
/* ------------------------------------------------------------------ */

export type ThemeTokens = PrimitiveTokens & SemanticTokens;

/** A complete theme definition (light or dark) */
export interface ThemeDefinition {
  name: string;
  tokens: Partial<ThemeTokens>;
}

/** Supported theme modes */
export type ThemeMode = "light" | "dark";

/** Configuration for the theme provider */
export interface ThemeConfig {
  defaultMode: ThemeMode;
}
